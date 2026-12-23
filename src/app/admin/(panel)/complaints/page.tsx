import type { Metadata } from "next";
import Link from "next/link";
import { AdminHeader, cell, ComplaintBadge, DataTable, Notice, PriorityBadge, smallButton } from "@/components/admin/bits";
import { Filters, ResultCount } from "@/components/site/filters";
import { cx, DemoBadge, EmptyState, Pagination } from "@/components/ui";
import { requireStaff } from "@/lib/admin/auth";
import { complaintQuery, views } from "@/lib/admin/complaints";
import { must, pageRange, readPage, readText } from "@/lib/content";
import { formatShortDate } from "@/lib/format";
import { complaintCategories, complaintStatuses } from "@/lib/labels";
import { staffDb } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Complaints" };
const SIZE = 25;

export default async function Complaints({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const [staff, search] = await Promise.all([requireStaff("complaints"), searchParams]);
  const f = { q: readText(search.q), view: readText(search.view), status: readText(search.status), category: readText(search.category), department: readText(search.department) };
  // The plain address opens on open complaints; choosing a status searches them all.
  if (!(f.view in views)) f.view = f.status ? "all" : "open";
  const page = readPage(search.page), [from, to] = pageRange(page, SIZE);
  const db = await staffDb();
  const query = await complaintQuery(db, f, staff.id).range(from, to);
  const rows = query.error?.code === "PGRST103" ? [] : must(query);
  const total = query.count ?? 0;
  const departments = staff.role === "department_manager" ? [] : must(await db.from("departments").select("id, name").order("sort_order"));
  const params = new URLSearchParams(Object.entries(f).filter(([, v]) => v));

  return (
    <>
      <AdminHeader title="Complaints" intro={staff.role === "department_manager" ? "Complaints allocated to your department." : "Every report from residents, from first receipt to closure."}>
        {total ? <a href={`/admin/complaints/export?${params}`} className={smallButton}>Download as CSV</a> : null}
      </AdminHeader>
      {search.deleted ? <Notice>The complaint has been deleted.</Notice> : null}
      <div className="border border-line bg-white [&>form]:bg-white">
        <nav aria-label="Complaint lists" className="flex overflow-x-auto border-b border-line px-2">
          {Object.entries(views).map(([k, label]) => <Link key={k} href={`/admin/complaints?view=${k}`} aria-current={f.view === k ? "page" : undefined} className={cx("whitespace-nowrap border-b-[3px] px-3.5 py-3 text-[0.9375rem]", f.view === k ? "border-gold-500 font-semibold" : "border-transparent text-muted hover:text-ink")}>{label}</Link>)}
        </nav>
        <Filters path="/admin/complaints" query={f.q} keep={{ view: f.view }} placeholder="Reference, place, name or phone" filters={[
          { name: "status", label: "Status", value: f.status, any: "Any status", options: Object.entries(complaintStatuses) },
          { name: "category", label: "Category", value: f.category, any: "Any category", options: Object.entries(complaintCategories) },
          ...(departments.length ? [{ name: "department", label: "Department", value: f.department, any: "Any department", options: departments.map((d) => [d.id, d.name] as [string, string]) }] : []),
        ]} />
        {rows.length ? (
          <DataTable caption="Complaints" head={["Reference", "Problem", "Department", "Responsible", "Priority", "Status", "Received"]}>
            {rows.map((c) => (
              <tr key={c.id} className="hover:bg-mist">
                <td className={cell}><Link href={`/admin/complaints/${c.id}`} className="tabular whitespace-nowrap font-semibold underline decoration-line decoration-2 underline-offset-4 hover:decoration-gold-500">{c.reference}</Link>{c.is_demo ? <span className="mt-1 block"><DemoBadge /></span> : null}</td>
                <td className={cell}>{complaintCategories[c.category]}<span className="block text-sm text-muted">{c.location}{c.ward_number ? `, ward ${c.ward_number}` : ""}</span></td>
                <td className={cell}>{c.department?.name ?? <span className="text-muted">Not set</span>}</td>
                <td className={cell}>{c.assignee?.full_name ?? <span className="text-muted">Nobody yet</span>}</td>
                <td className={cell}><PriorityBadge priority={c.priority} /></td><td className={cell}><ComplaintBadge status={c.status} /></td>
                <td className={`${cell} whitespace-nowrap`}>{formatShortDate(c.created_at)}</td>
              </tr>
            ))}
          </DataTable>
        ) : <div className="p-5"><EmptyState title="No complaints here">Choose another list or clear the filters.</EmptyState></div>}
      </div>
      <ResultCount total={total} none="No complaints found" one="1 complaint" many={`${total} complaints`} />
      <Pagination page={page} total={total} size={SIZE} path="/admin/complaints" params={f} />
    </>
  );
}
