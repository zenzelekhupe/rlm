import type { Metadata } from "next";
import Link from "next/link";
import { AdminHeader, BarList, cell, ComplaintBadge, DataTable, Notice, Panel, PriorityBadge } from "@/components/admin/bits";
import { describeAudit } from "@/lib/admin/audit";
import { requireStaff } from "@/lib/admin/auth";
import { complaintReport } from "@/lib/admin/reports";
import { must } from "@/lib/content";
import { closingLabel, formatDateTime, formatShortDate } from "@/lib/format";
import { complaintCategories, complaintStatuses } from "@/lib/labels";
import { staffDb } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Dashboard" };

const count = (n: number | null | undefined) => (n ?? 0).toLocaleString("en-ZA").replace(/,/g, " ");

export default async function Dashboard({ searchParams }: { searchParams: Promise<{ denied?: string; password?: string }> }) {
  const [staff, { denied, password }] = await Promise.all([requireStaff(), searchParams]);
  const db = await staffDb();
  const now = new Date().toISOString();
  const head = { count: "exact", head: true } as const;
  const show = staff.can.bind(staff);

  const [report, queue, alerts, tenders, vacancies, drafts, documents, messages, activity, closing] = await Promise.all([
    show("complaints") && show("reports") ? complaintReport() : null,
    show("complaints") ? db.from("complaints").select("id, reference, category, status, priority, location, created_at, is_demo").not("status", "in", "(resolved,closed)").order("priority", { ascending: false }).order("created_at").limit(7) : null,
    show("alerts") ? db.from("service_alerts").select("id", head).eq("status", "published").lte("starts_at", now).or(`ends_at.is.null,ends_at.gt.${now}`) : null,
    show("tenders") ? db.from("tenders").select("id", head).eq("status", "published").eq("tender_status", "open").gt("closing_at", now) : null,
    show("vacancies") ? db.from("vacancies").select("id", head).eq("status", "published").gt("closing_at", now) : null,
    show("news") ? db.from("news").select("id", head).eq("status", "draft") : null,
    show("documents") ? db.from("documents").select("id", head).eq("status", "published") : null,
    show("messages") ? db.from("contact_messages").select("id", head).eq("is_handled", false) : null,
    show("audit") ? db.from("audit_logs").select("*").order("created_at", { ascending: false }).limit(8) : null,
    show("tenders") ? db.from("tenders").select("id, title, reference, closing_at").eq("status", "published").eq("tender_status", "open").gt("closing_at", now).order("closing_at").limit(4) : null,
  ]);
  const stats: { label: string; value: string; note?: string; href: string }[] = [
    ...(report ? [
      { label: "Open complaints", value: count(report.open), note: `${count(report.unassigned)} not yet given to a person`, href: "/admin/complaints?view=open" },
      { label: "High priority complaints", value: count(report.urgent), note: "High or urgent, still open", href: "/admin/complaints?view=priority" },
      { label: "Resolved complaints", value: count(report.resolved), note: report.median_days == null ? undefined : `Half within ${report.median_days} days`, href: "/admin/reports" },
    ] : []),
    ...(messages ? [{ label: "Messages waiting", value: count(messages.count), href: "/admin/messages" }] : []),
    ...(alerts ? [{ label: "Live service alerts", value: count(alerts.count), href: "/admin/content/alerts" }] : []),
    ...(tenders ? [{ label: "Open tenders", value: count(tenders.count), href: "/admin/content/tenders" }] : []),
    ...(vacancies ? [{ label: "Open vacancies", value: count(vacancies.count), href: "/admin/content/vacancies" }] : []),
    ...(documents ? [{ label: "Published documents", value: count(documents.count), href: "/admin/content/documents" }] : []),
    ...(drafts && !report ? [{ label: "News drafts", value: count(drafts.count), href: "/admin/content/news?filter=draft" }] : []),
  ];
  const quick = [["news", "Write a news story"], ["notices", "Publish a notice"], ["alerts", "Post a service alert"], ["tenders", "Advertise a tender"], ["vacancies", "Advertise a vacancy"], ["documents", "Add a document"]].filter(([k]) => show(k as "news", true));

  return (
    <>
      <AdminHeader title={`Welcome, ${staff.full_name}`} intro="What needs attention today." />
      {denied ? <Notice tone="danger">Your role does not have access to that page.</Notice> : null}
      {password ? <Notice>Your password has been changed.</Notice> : null}

      <ul className="grid gap-px border border-line bg-line grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <li key={s.label} className="bg-white"><Link href={s.href} className="block h-full px-5 py-4 transition-colors hover:bg-navy-100"><span className="block text-[0.9375rem] text-muted">{s.label}</span><strong className="mt-0.5 block text-3xl font-semibold leading-tight">{s.value}</strong>{s.note ? <span className="text-sm text-muted">{s.note}</span> : null}</Link></li>
        ))}
        {stats.length % 4 ? <li aria-hidden className="hidden bg-white xl:block" style={{ gridColumn: `span ${4 - (stats.length % 4)}` }} /> : null}
      </ul>

      <div className="mt-6 grid items-start gap-6 xl:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)]">
        <div className="grid gap-6">
          {queue ? (
            <Panel title="Complaints to attend to" flush action={<Link href="/admin/complaints" className="text-link text-sm">All complaints</Link>}>
              {must(queue).length ? <DataTable compact caption="Complaints to attend to" head={["Reference", "Problem", "Priority", "Status", "Received"]}>
                {must(queue).map((c) => <tr key={c.id} className="hover:bg-mist"><td className={cell}><Link href={`/admin/complaints/${c.id}`} className="tabular whitespace-nowrap font-semibold underline underline-offset-4">{c.reference}</Link></td><td className={cell}>{complaintCategories[c.category]}<span className="block text-sm text-muted">{c.location}</span></td><td className={cell}><PriorityBadge priority={c.priority} /></td><td className={cell}><ComplaintBadge status={c.status} /></td><td className={`${cell} whitespace-nowrap`}>{formatShortDate(c.created_at)}</td></tr>)}
              </DataTable> : <p className="p-5 text-muted">There are no open complaints.</p>}
            </Panel>
          ) : null}
          {activity ? (
            <Panel title="Recent activity" flush action={<Link href="/admin/audit" className="text-link text-sm">Audit log</Link>}>
              <ul className="divide-y divide-line">{must(activity).map((a) => <li key={a.id} className="flex flex-wrap justify-between gap-x-6 px-5 py-3"><span className="min-w-0">{describeAudit(a)}</span><time className="text-sm text-muted">{formatDateTime(a.created_at)}</time></li>)}</ul>
            </Panel>
          ) : null}
        </div>
        <div className="grid gap-6">
          {quick.length ? <Panel title="Quick actions"><ul className="space-y-2.5">{quick.map(([k, l]) => <li key={k}><Link href={`/admin/content/${k}/new`} className="text-link">{l}</Link></li>)}</ul></Panel> : null}
          {report ? <Panel title="Complaints by status"><BarList empty="No complaints yet." rows={Object.entries(complaintStatuses).map(([k, label]) => ({ label, value: report.by_status[k] ?? 0, href: `/admin/complaints?status=${k}` }))} /></Panel> : null}
          {closing ? <Panel title="Tenders closing next">{must(closing).length ? <ul className="divide-y divide-line">{must(closing).map((t) => <li key={t.id} className="py-2.5 first:pt-0 last:pb-0"><Link href={`/admin/content/tenders/${t.id}`} className="font-semibold underline-offset-4 hover:underline">{t.title}</Link><span className="block text-sm text-muted">{t.reference}, {closingLabel(t.closing_at).toLowerCase()}</span></li>)}</ul> : <p className="text-muted">No tenders are open.</p>}</Panel> : null}
        </div>
      </div>
    </>
  );
}
