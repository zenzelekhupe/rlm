import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminHeader, ComplaintBadge, Notice, Panel, PriorityBadge } from "@/components/admin/bits";
import { ComplaintForm, DeleteComplaint, NoteForm } from "@/components/admin/complaint-forms";
import { Facts } from "@/components/ui";
import { requireStaff } from "@/lib/admin/auth";
import { must } from "@/lib/content";
import { formatDateTime, telHref } from "@/lib/format";
import { categoryDepartment, complaintCategories, complaintStatuses } from "@/lib/labels";
import { serviceDb } from "@/lib/supabase/admin";
import { staffDb } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Complaint" };

export default async function ComplaintPage({ params }: { params: Promise<{ id: string }> }) {
  const [{ id }, staff] = await Promise.all([params, requireStaff("complaints")]);
  if (!/^[0-9a-f-]{36}$/.test(id)) notFound();
  const db = await staffDb();
  // Row Level Security decides whether this person may open the complaint.
  const { data: c } = await db.from("complaints").select("*").eq("id", id).maybeSingle();
  if (!c) notFound();
  const [events, notes, photos, departments, permissions, profiles] = await Promise.all([
    db.from("complaint_events").select("*").eq("complaint_id", id).order("created_at", { ascending: false }),
    db.from("complaint_notes").select("*").eq("complaint_id", id).order("created_at", { ascending: false }),
    db.from("complaint_photos").select("id, file_path").eq("complaint_id", id),
    db.from("departments").select("id, name, code").order("sort_order"),
    db.from("role_permissions").select("role").eq("module", "complaints").eq("can_write", true),
    db.from("profiles").select("id, full_name, role, department_id, is_active").order("full_name"),
  ]);
  const name = new Map(must(profiles).map((p) => [p.id, p.full_name]));
  const handlers = new Set(must(permissions).map((p) => p.role));
  const people = must(profiles).filter((p) => p.is_active && handlers.has(p.role)).map((p) => ({ id: p.id, name: p.full_name, department: p.role === "department_manager" ? p.department_id : null }));
  const paths = must(photos).map((p) => p.file_path);
  const links = paths.length ? (await serviceDb().storage.from("complaint-photos").createSignedUrls(paths, 600)).data ?? [] : [];
  const suggestion = must(departments).find((d) => d.code === categoryDepartment[c.category])?.name;
  const canWrite = staff.can("complaints", true);

  return (
    <>
      <AdminHeader back={{ href: "/admin/complaints", label: "Complaints" }} title={<span className="tabular">{c.reference}</span>} intro={`${complaintCategories[c.category]}, received ${formatDateTime(c.created_at)}`}><PriorityBadge priority={c.priority} /><ComplaintBadge status={c.status} /></AdminHeader>
      {c.is_demo ? <Notice tone="gold">This is a demonstration complaint. No resident sent it.</Notice> : null}
      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_24rem]">
        <div className="grid gap-6">
          <Panel title="What was reported">
            <p className="whitespace-pre-line break-words text-lg leading-relaxed">{c.description}</p>
            <div className="mt-6"><Facts items={[
              ["Location", c.location], ["Ward", c.ward_number ? `Ward ${c.ward_number}` : null],
              ["Map position", c.latitude != null && c.longitude != null ? <a key="map" className="text-link" target="_blank" rel="noreferrer" href={`https://www.openstreetmap.org/?mlat=${c.latitude}&mlon=${c.longitude}#map=17/${c.latitude}/${c.longitude}`}>Open on OpenStreetMap</a> : null],
              ["Name", c.contact_name], ["Phone", <a key="tel" href={telHref(c.contact_phone)} className="text-link tabular">{c.contact_phone}</a>], ["Email", c.contact_email ? <a key="mail" href={`mailto:${c.contact_email}`} className="text-link break-all">{c.contact_email}</a> : null],
              ["Resolution", c.resolution_details],
            ]} /></div>
            {links.length ? <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">{links.map((l, i) => l.signedUrl ? <li key={l.path}><a href={l.signedUrl} target="_blank" rel="noreferrer">{/* Private photo behind a short-lived link. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={l.signedUrl} alt={`Photo ${i + 1} from the resident`} className="aspect-4/3 w-full object-cover" /></a></li> : null)}</ul> : null}
          </Panel>
          <Panel title="Internal notes">
            {canWrite ? <NoteForm id={id} /> : null}
            {must(notes).length ? <ul className="mt-6 divide-y divide-line border-t border-line">{must(notes).map((n) => <li key={n.id} className="py-4"><p className="whitespace-pre-line break-words">{n.body}</p><p className="mt-1 text-sm text-muted">{name.get(n.created_by ?? "") ?? "Former staff member"}, {formatDateTime(n.created_at)}</p></li>)}</ul> : <p className="mt-4 text-muted">No notes yet.</p>}
          </Panel>
          <Panel title="History">
            <ol className="space-y-5 border-l-2 border-line pl-5">{must(events).map((e) => <li key={e.id} className="relative"><span aria-hidden className="absolute -left-[1.6rem] top-2 size-2 bg-gold-500" /><p className="font-semibold">{complaintStatuses[e.status]}</p>{e.internal_summary ? <p>{e.internal_summary}</p> : null}{e.public_message ? <p>Message to the resident: “{e.public_message}”</p> : null}<p className="text-sm text-muted">{e.created_by ? name.get(e.created_by) ?? "Former staff member" : "Website"}, {formatDateTime(e.created_at)}</p></li>)}</ol>
          </Panel>
        </div>
        <div className="grid gap-6">
          {canWrite ? <Panel title="Update complaint"><ComplaintForm key={c.updated_at} id={id} lockDepartment={staff.role === "department_manager"} current={{ status: c.status, priority: c.priority, department_id: c.department_id ?? "", assigned_to: c.assigned_to ?? "", resolution_details: c.resolution_details ?? "" }} departments={must(departments).map((d) => [d.id, d.name])} people={people} suggestion={suggestion} /></Panel> : null}
          {staff.role === "super_admin" ? <Panel title="Remove"><p className="mb-4 text-sm text-muted">For spam and approved requests to delete personal information.</p><DeleteComplaint id={id} reference={c.reference} /></Panel> : null}
        </div>
      </div>
    </>
  );
}
