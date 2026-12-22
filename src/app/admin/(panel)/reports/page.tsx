import type { Metadata } from "next";
import { AdminHeader, BarList, cell, ColumnChart, DataTable, Panel, smallButton, smallPrimary } from "@/components/admin/bits";
import { requireStaff } from "@/lib/admin/auth";
import { complaintReport, daysAgo, today } from "@/lib/admin/reports";
import { formatDate } from "@/lib/format";
import { complaintCategories, complaintStatuses } from "@/lib/labels";

export const metadata: Metadata = { title: "Reports" };
const isDate = (v?: string) => /^20\d\d-\d\d-\d\d$/.test(v ?? "") && !Number.isNaN(Date.parse(v!));
const month = new Intl.DateTimeFormat("en-ZA", { month: "short", year: "2-digit", timeZone: "UTC" });

export default async function Reports({ searchParams }: { searchParams: Promise<{ from?: string; to?: string }> }) {
  const [staff, search] = await Promise.all([requireStaff("reports"), searchParams]);
  let from = isDate(search.from) ? search.from! : daysAgo(180), to = isDate(search.to) ? search.to! : today();
  if (from > to) [from, to] = [to, from];
  const r = await complaintReport(from, to);
  const facts: [string, string | number][] = [["Received", r.total], ["Open", r.open], ["Resolved or closed", r.resolved], ["Typical time to resolve", r.median_days == null ? "No data" : `${r.median_days} days`]];
  return (
    <>
      <AdminHeader title="Complaint report" intro={`${formatDate(from)} to ${formatDate(to)}${staff.role === "department_manager" ? ", your department only" : ""}`}><a href={`/admin/reports/export?from=${from}&to=${to}`} className={smallButton}>Download as CSV</a></AdminHeader>
      <form className="mb-6 flex flex-wrap items-end gap-4 border border-line bg-white p-5">
        <div><label htmlFor="from" className="mb-1 block text-sm font-semibold">From</label><input id="from" name="from" type="date" defaultValue={from} className="field" /></div>
        <div><label htmlFor="to" className="mb-1 block text-sm font-semibold">To</label><input id="to" name="to" type="date" defaultValue={to} className="field" /></div>
        <button className={smallPrimary + " min-h-[2.875rem]!"}>Show report</button>
      </form>
      <dl className="grid gap-px border border-line bg-line grid-cols-2 xl:grid-cols-4">{facts.map(([k, v]) => <div key={k} className="bg-white px-5 py-4"><dt className="text-muted">{k}</dt><dd className="mt-0.5 text-3xl font-semibold leading-tight">{v}</dd></div>)}</dl>
      <p className="mt-2 text-sm text-muted">Half of the resolved complaints were resolved within the typical time. Demonstration complaints are included.</p>
      <div className="mt-6 grid items-start gap-6 xl:grid-cols-2">
        <Panel title="Received each month" className="xl:col-span-2"><ColumnChart label="Complaints received each month" rows={r.by_month.map((m) => ({ label: month.format(new Date(`${m.month}-01T00:00:00Z`)), value: m.total }))} /></Panel>
        <Panel title="By category"><BarList empty="No complaints in this period." rows={Object.entries(complaintCategories).map(([k, label]) => ({ label, value: r.by_category[k] ?? 0 })).sort((a, b) => b.value - a.value)} /></Panel>
        <Panel title="By status"><BarList empty="No complaints in this period." rows={Object.entries(complaintStatuses).map(([k, label]) => ({ label, value: r.by_status[k] ?? 0 }))} /></Panel>
        <Panel title="By department" flush><DataTable compact caption="Complaints by department" head={["Department", "Received", "Still open"]}>{r.by_department.map((d) => <tr key={d.name}><td className={cell}>{d.name}</td><td className={`${cell} tabular`}>{d.total}</td><td className={`${cell} tabular`}>{d.open}</td></tr>)}</DataTable></Panel>
        <Panel title="Wards with the most complaints"><BarList empty="No wards were given." rows={r.by_ward.map((w) => ({ label: `Ward ${w.ward}`, value: w.total }))} /></Panel>
      </div>
    </>
  );
}
