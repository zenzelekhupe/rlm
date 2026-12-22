import { NextResponse, type NextRequest } from "next/server";
import { getStaff } from "@/lib/admin/auth";
import { toCsv } from "@/lib/admin/csv";
import { complaintReport } from "@/lib/admin/reports";
import { complaintCategories, complaintStatuses } from "@/lib/labels";

export async function GET(request: NextRequest) {
  const staff = await getStaff();
  if (!staff?.can("reports") || staff.must_change_password) return new NextResponse("Not found", { status: 404 });
  const from = request.nextUrl.searchParams.get("from") ?? "", to = request.nextUrl.searchParams.get("to") ?? "";
  if (![from, to].every((d) => /^20\d\d-\d\d-\d\d$/.test(d) && !Number.isNaN(Date.parse(d)))) return new NextResponse("Choose valid dates.", { status: 400 });
  const r = await complaintReport(from, to);
  const rows: unknown[][] = [["Group", "Item", "Complaints", "Still open"], ["Total", `${from} to ${to}`, r.total, r.open],
    ...Object.entries(complaintStatuses).map(([k, l]) => ["Status", l, r.by_status[k] ?? 0, ""]),
    ...Object.entries(complaintCategories).map(([k, l]) => ["Category", l, r.by_category[k] ?? 0, ""]),
    ...r.by_department.map((d) => ["Department", d.name, d.total, d.open]), ...r.by_ward.map((w) => ["Ward", w.ward, w.total, ""]), ...r.by_month.map((m) => ["Month", m.month, m.total, ""])];
  return new NextResponse(toCsv(rows), { headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": `attachment; filename="complaint-report-${from}-${to}.csv"`, "cache-control": "private, no-store" } });
}
