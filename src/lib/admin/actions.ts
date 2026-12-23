"use server";

import { randomBytes } from "node:crypto";
import { revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import { authorise, NotAllowed } from "@/lib/admin/auth";
import { friendlyError, parseFields, type Values } from "@/lib/admin/fields";
import { findResource, type Resource } from "@/lib/admin/resources";
import { verifyStaffUpload } from "@/lib/admin/uploads";
import { slugify } from "@/lib/format";
import { serviceDb } from "@/lib/supabase/admin";
import { CONTENT_TAG } from "@/lib/supabase/public";
import { staffDb } from "@/lib/supabase/server";

export type ActionResult = { ok?: boolean; errors?: Record<string, string>; message?: string };

/** Clears cached public pages, so that a change is visible on the next visit. */
async function contentChanged() { revalidateTag(CONTENT_TAG, { expire: 0 }); }

/** The generic editor works with table names from resources.ts, which the typed client cannot follow. */
async function table(resource: Resource) {
  const db = await staffDb();
  return db.from(resource.table as "news");
}

const isId = (id: string) => /^[0-9a-f-]{36}$/.test(id);
const asMessage = (e: unknown): ActionResult => {
  if (e instanceof NotAllowed) return { message: e.message };
  throw e;
};

export async function saveRecord(key: string, id: string | null, form: FormData): Promise<ActionResult> {
  const resource = findResource(key);
  if (!resource || (id && !isId(id))) return { message: "This page is out of date. Reload it and try again." };
  let created: string | undefined;
  try {
    const staff = await authorise(resource.module);
    const { values, errors } = parseFields(resource.fields, form);
    if (Object.keys(errors).length) return { errors };

    for (const f of resource.fields.filter((x) => x.type === "image" || x.type === "pdf")) {
      const path = values[f.name];
      if (typeof path !== "string" || path.startsWith("/images/")) continue;
      if (!path.startsWith(`${resource.folder}/`)) return { errors: { [f.name]: "Upload the file again." } };
      const check = await verifyStaffUpload(path);
      if (check.error) return { errors: { [f.name]: check.error } };
    }

    const row: Values = { ...values };
    if (!id && resource.fixed) return { message: "This action is not available." };
    if (!id) {
      if (resource.slug) row.slug = await freeSlug(resource, String(values[resource.titleField]));
      if (["news", "notices", "alerts", "tenders", "vacancies", "documents"].includes(resource.key)) row.created_by = staff.id;
    }
    const query = await table(resource);
    const { data, error } = id
      ? await query.update(row as never).eq("id", id).select("id")
      : await query.insert(row as never).select("id");
    if (error) return { message: friendlyError(error) };
    if (!data?.length) return { message: "This record was not found, or you do not have permission to change it." };
    if (!id) created = data[0].id;
    await contentChanged();
  } catch (e) { return asMessage(e); }
  if (created) redirect(`/admin/content/${key}/${created}?created=1`);
  return { ok: true };
}

async function freeSlug(resource: Resource, title: string) {
  const base = slugify(title) || resource.singular;
  const { data } = await (await table(resource)).select("id").eq("slug", base).limit(1);
  return data?.length ? `${base}-${randomBytes(3).toString("hex")}` : base;
}

export async function setStatus(key: string, id: string, status: "draft" | "published" | "archived"): Promise<ActionResult> {
  const resource = findResource(key);
  if (!resource?.fields.some((f) => f.name === "status") || !isId(id) || !["draft", "published", "archived"].includes(status)) return { message: "This action is not available." };
  try {
    await authorise(resource.module);
    const { data, error } = await (await table(resource)).update({ status }).eq("id", id).select("id");
    if (error) return { message: friendlyError(error) };
    if (!data.length) return { message: "This record was not found." };
    await contentChanged();
    return { ok: true };
  } catch (e) { return asMessage(e); }
}

export async function deleteRecord(key: string, id: string): Promise<ActionResult> {
  const resource = findResource(key);
  if (!resource || resource.fixed || !isId(id)) return { message: "This action is not available." };
  try {
    await authorise(resource.module);
    const db = await staffDb();
    // Collect stored files first, because the rows that name them are deleted with the record.
    const files: string[] = [], media: string[] = [];
    if (resource.files === "versions") files.push(...((await db.from("document_versions").select("file_path").eq("document_id", id)).data ?? []).flatMap((v) => v.file_path ?? []));
    if (resource.files === "attachments") files.push(...((await db.from("attachments").select("file_path").eq(resource.key === "tenders" ? "tender_id" : "vacancy_id", id)).data ?? []).flatMap((v) => v.file_path ?? []));
    const { data, error } = await (await table(resource)).delete().eq("id", id).select("*");
    if (error) return { message: friendlyError(error) };
    if (!data.length) return { message: "This record was not found, or you do not have permission to delete it." };
    const gone = data[0] as unknown as Record<string, unknown>;
    if (typeof gone.file_path === "string") files.push(gone.file_path);
    if (typeof gone.image_path === "string" && !gone.image_path.startsWith("/")) media.push(gone.image_path);
    const storage = serviceDb().storage;
    if (files.length) await storage.from("documents").remove(files);
    if (media.length) await storage.from("media").remove(media);
    await contentChanged();
  } catch (e) { return asMessage(e); }
  redirect(`/admin/content/${key}?deleted=1`);
}

export async function addAttachment(key: string, id: string, path: string, title: string): Promise<ActionResult> {
  const resource = findResource(key);
  if (resource?.files !== "attachments" || !isId(id) || !path.startsWith(`${resource.folder}/`)) return { message: "This action is not available." };
  const name = title.trim();
  if (name.length < 2 || name.length > 200) return { message: "Give the file a title of 2 to 200 characters." };
  try {
    await authorise(resource.module);
    const file = await verifyStaffUpload(path);
    if (file.error) return { message: file.error };
    const parent = resource.key === "tenders" ? { tender_id: id } : { vacancy_id: id };
    const { error } = await (await staffDb()).from("attachments").insert({ ...parent, title: name, file_path: path, mime_type: file.mime, size_bytes: file.size });
    if (error) return { message: friendlyError(error) };
    await contentChanged();
    return { ok: true };
  } catch (e) { return asMessage(e); }
}

export async function removeAttachment(key: string, attachmentId: string): Promise<ActionResult> {
  const resource = findResource(key);
  if (resource?.files !== "attachments" || !isId(attachmentId)) return { message: "This action is not available." };
  try {
    await authorise(resource.module);
    const { data, error } = await (await staffDb()).from("attachments").delete().eq("id", attachmentId).select("file_path");
    if (error) return { message: friendlyError(error) };
    if (data[0]?.file_path) await serviceDb().storage.from("documents").remove([data[0].file_path]);
    await contentChanged();
    return { ok: true };
  } catch (e) { return asMessage(e); }
}

export async function addVersion(documentId: string, path: string, note: string): Promise<ActionResult> {
  if (!isId(documentId) || !path.startsWith("library/")) return { message: "This action is not available." };
  try {
    await authorise("documents");
    const file = await verifyStaffUpload(path);
    if (file.error) return { message: file.error };
    const { error } = await (await staffDb()).rpc("add_document_version", { p_document_id: documentId, p_file_path: path, p_mime_type: file.mime!, p_size_bytes: file.size ?? 0, p_change_note: note.slice(0, 300) });
    if (error) return { message: friendlyError(error) };
    await contentChanged();
    return { ok: true };
  } catch (e) { return asMessage(e); }
}

export async function restoreVersion(versionId: string): Promise<ActionResult> {
  if (!isId(versionId)) return { message: "This action is not available." };
  try {
    await authorise("documents");
    const { error } = await (await staffDb()).rpc("restore_document_version", { p_version_id: versionId });
    if (error) return { message: friendlyError(error) };
    await contentChanged();
    return { ok: true };
  } catch (e) { return asMessage(e); }
}

export async function saveSettings(form: FormData): Promise<ActionResult> {
  try {
    await authorise("settings");
    const db = await staffDb();
    const { data: current, error } = await db.from("site_settings").select("key, value");
    if (error) return { message: friendlyError(error) };
    const changes = current.map((s) => ({ key: s.key, before: s.value, value: String(form.get(s.key) ?? s.value).trim() })).filter((s) => s.before !== s.value);
    const errors: Record<string, string> = {};
    for (const c of changes) {
      if (c.value.length > 500) errors[c.key] = "Use at most 500 characters.";
      if (c.key.endsWith("_url") && c.value && !/^https:\/\/\S+$/.test(c.value)) errors[c.key] = "Enter a full address that starts with https://";
      if (!c.value && c.key !== "announcement" && !c.key.endsWith("_url")) errors[c.key] = "This setting cannot be empty.";
    }
    if (Object.keys(errors).length) return { errors };
    for (const c of changes) {
      const result = await db.from("site_settings").update({ value: c.value }).eq("key", c.key);
      if (result.error) return { message: friendlyError(result.error) };
    }
    await contentChanged();
    return { ok: true, message: changes.length ? undefined : "Nothing was changed." };
  } catch (e) { return asMessage(e); }
}
