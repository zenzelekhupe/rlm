"use server";

import { randomUUID } from "node:crypto";
import { authorise, NotAllowed, type Module } from "@/lib/admin/auth";
import { sniffType } from "@/lib/server-guard";
import { serviceDb } from "@/lib/supabase/admin";
import { staffDb } from "@/lib/supabase/server";

const kinds: Record<string, { ext: string; bucket: "media" | "documents"; max: number }> = {
  "image/jpeg": { ext: "jpg", bucket: "media", max: 8 }, "image/png": { ext: "png", bucket: "media", max: 8 }, "image/webp": { ext: "webp", bucket: "media", max: 8 },
  "application/pdf": { ext: "pdf", bucket: "documents", max: 50 },
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": { ext: "docx", bucket: "documents", max: 50 },
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": { ext: "xlsx", bucket: "documents", max: 50 },
};
const folders: Record<string, Module> = { news: "news", tourism: "tourism", leadership: "leadership", pages: "pages", departments: "departments", library: "documents", notices: "notices", tenders: "tenders", vacancies: "vacancies" };

/** Issues a one-time upload link after checking the role. Storage policies check it again. */
export async function createStaffUpload(folder: string, type: string, size: number): Promise<{ path?: string; url?: string; error?: string }> {
  try {
    const kind = kinds[type], area = folders[folder];
    if (!kind || !area) return { error: "Use a PDF, Word, Excel, JPG, PNG or WebP file." };
    await authorise(area);
    if (!(size > 0) || size > kind.max * 1024 * 1024) return { error: `The file must be smaller than ${kind.max} MB.` };
    const path = `${folder}/${randomUUID()}.${kind.ext}`;
    const { data, error } = await (await staffDb()).storage.from(kind.bucket).createSignedUploadUrl(path);
    if (error || !data) return { error: "The upload could not be started. Try again." };
    return { path, url: data.signedUrl };
  } catch (e) {
    if (e instanceof NotAllowed) return { error: e.message };
    throw e;
  }
}

/** Checks what was really uploaded. Files that are not what they claim to be are deleted. */
export async function verifyStaffUpload(path: string): Promise<{ mime?: string; size?: number; error?: string }> {
  const match = /^([a-z]+)\/[0-9a-f-]{36}\.([a-z]+)$/.exec(path);
  const entry = Object.entries(kinds).find(([, k]) => k.ext === match?.[2]);
  if (!match || !entry || !folders[match[1]]) return { error: "The file name is not valid." };
  await authorise(folders[match[1]]);
  const [claimed, kind] = entry;
  const storage = serviceDb().storage.from(kind.bucket);
  const { data: link } = await storage.createSignedUrl(path, 60);
  const response = link ? await fetch(link.signedUrl, { headers: { range: "bytes=0-31" }, cache: "no-store" }) : null;
  if (!response?.ok) return { error: "The file did not arrive. Upload it again." };
  const bytes = new Uint8Array(await response.arrayBuffer()).slice(0, 32);
  if (sniffType(bytes, claimed) !== claimed) {
    await storage.remove([path]);
    return { error: "The contents of this file do not match its type. Save it again in the right format and upload it." };
  }
  const total = Number(response.headers.get("content-range")?.split("/")[1] ?? response.headers.get("content-length"));
  return { mime: claimed, size: Number.isFinite(total) ? total : undefined };
}
