import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminHeader, Notice, PublishBadge, smallButton } from "@/components/admin/bits";
import { Attachments, Versions } from "@/components/admin/file-managers";
import { RecordForm } from "@/components/admin/record-form";
import { Facts } from "@/components/ui";
import { requireStaff } from "@/lib/admin/auth";
import { formValues } from "@/lib/admin/form-values";
import { findResource } from "@/lib/admin/resources";
import { must } from "@/lib/content";
import { SUPABASE_URL } from "@/lib/env";
import { formatBytes, formatDateTime } from "@/lib/format";
import { staffDb } from "@/lib/supabase/server";

type Props = { params: Promise<{ resource: string; id: string }>; searchParams: Promise<{ created?: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: `Edit ${findResource((await params).resource)?.singular ?? "record"}` };
}

export default async function EditRecord({ params, searchParams }: Props) {
  const [{ resource: key, id }, { created }] = await Promise.all([params, searchParams]);
  const r = findResource(key);
  if (!r || !/^[0-9a-f-]{36}$/.test(id)) notFound();
  const staff = await requireStaff(r.module);
  const db = await staffDb();
  const [record, departments, attachments, versions] = await Promise.all([
    db.from(r.table as "news").select("*").eq("id", id).maybeSingle(),
    db.from("departments").select("id, name").order("sort_order"),
    r.files === "attachments" ? db.from("attachments").select("*").eq(key === "tenders" ? "tender_id" : "vacancy_id", id).order("created_at") : null,
    r.files === "versions" ? db.from("document_versions").select("*").eq("document_id", id).order("version", { ascending: false }) : null,
  ]);
  if (!record.data) notFound();
  const row = record.data as unknown as Record<string, unknown>;
  const values = formValues(r.fields, row);
  const limited = r.ownDepartmentOnly && staff.role === "department_manager";
  const canWrite = staff.can(r.module, true) && (!limited || row.id === staff.department_id);
  const live = row.status === "published" || (row.status === undefined && row.is_active !== false);
  const departmentList = must(departments).map((d) => [d.id, d.name] as [string, string]);

  return (
    <>
      <AdminHeader back={{ href: `/admin/content/${key}`, label: r.title }} title={r.fixed ? `${r.title.replace(/s$/, "")} ${row[r.titleField]}` : String(row[r.titleField])}>
        {row.status ? <PublishBadge status={String(row.status)} /> : null}
        {live && r.publicPath ? <a href={r.publicPath(row)} target="_blank" className={smallButton}>View on website</a> : null}
      </AdminHeader>
      {created ? <Notice>The {r.singular} has been created.{r.files ? " You can add files below." : ""}</Notice> : null}
      {key === "documents" && row.status === "published" && !versions?.data?.length ? <Notice tone="gold">This document is published but has no file yet.</Notice> : null}
      {canWrite ? (
        <RecordForm key={String(row.updated_at ?? id)} resource={key} singular={r.singular} id={id} fields={r.fields} values={values} departments={departmentList} folder={r.folder} mediaBase={`${SUPABASE_URL}/storage/v1/object/public/media`} canDelete={!limited && !r.fixed} />
      ) : (
        <div className="border border-line bg-white p-6"><p className="mb-4 text-muted">Your role can read this {r.singular} but cannot change it.</p><Facts items={r.fields.map((f) => [f.label, <span key={f.name} className="whitespace-pre-line break-words">{f.type === "department" ? departmentList.find(([d]) => d === values[f.name])?.[1] : f.type === "checkbox" ? (values[f.name] === "true" ? "Yes" : "No") : f.options?.find(([v]) => v === values[f.name])?.[1] ?? values[f.name]}</span>])} /></div>
      )}
      {canWrite && attachments ? <Attachments resource={key} id={id} folder={r.folder!} items={must(attachments).map((a) => ({ id: a.id, title: a.title, detail: [a.external_url ? "Link to the municipal website" : null, formatBytes(a.size_bytes)].filter(Boolean).join(", ") }))} /> : null}
      {canWrite && versions ? <Versions id={id} items={must(versions).map((v) => ({ id: v.id, number: v.version, current: v.is_current, note: v.change_note, detail: [formatDateTime(v.created_at), formatBytes(v.size_bytes), v.external_url ? "on the municipal website" : null].filter(Boolean).join(", "), href: v.external_url ?? `/admin/content/documents/${id}/file?version=${v.id}` }))} /> : null}
    </>
  );
}
