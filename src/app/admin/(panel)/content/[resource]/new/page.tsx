import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminHeader } from "@/components/admin/bits";
import { RecordForm } from "@/components/admin/record-form";
import { requireStaff } from "@/lib/admin/auth";
import { formValues } from "@/lib/admin/form-values";
import { findResource } from "@/lib/admin/resources";
import { must } from "@/lib/content";
import { SUPABASE_URL } from "@/lib/env";
import { staffDb } from "@/lib/supabase/server";

type Props = { params: Promise<{ resource: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: `Add ${findResource((await params).resource)?.singular ?? "record"}` };
}

export default async function NewRecord({ params }: Props) {
  const { resource: key } = await params;
  const r = findResource(key);
  if (!r || r.fixed) notFound();
  await requireStaff(r.module, true);
  const departments = must(await (await staffDb()).from("departments").select("id, name").order("sort_order")).map((d) => [d.id, d.name] as [string, string]);
  return (
    <>
      <AdminHeader back={{ href: `/admin/content/${key}`, label: r.title }} title={`Add ${r.singular}`} intro={r.files === "versions" ? "Save the details first. You can add the file on the next page." : r.files === "attachments" ? "Save the details first. You can attach files on the next page." : undefined} />
      <RecordForm resource={key} singular={r.singular} id={null} fields={r.fields} values={formValues(r.fields)} departments={departments} folder={r.folder} mediaBase={`${SUPABASE_URL}/storage/v1/object/public/media`} canDelete={false} />
    </>
  );
}
