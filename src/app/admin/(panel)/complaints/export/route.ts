import { NextResponse, type NextRequest } from "next/server";
import { getStaff } from "@/lib/admin/auth";
import { complaintQuery } from "@/lib/admin/complaints";
import { toCsv } from "@/lib/admin/csv";
import { today } from "@/lib/admin/reports";
import { formatDateTime } from "@/lib/format";
import { complaintCategories, complaintPriorities, complaintStatuses } from "@/lib/labels";
import { serviceDb } from "@/lib/supabase/admin";
import { staffDb } from "@/lib/supabase/server";

/** Leaves out names, phone numbers and email addresses, because the file leaves the system (POPIA). */
export async function GET(request: NextRequest) {
  const staff = await getStaff();
  if (!staff?.can("complaints") || staff.must_change_password) return new NextResponse("Not found", { status: 404 });
  const db = await staffDb(), filters = Object.fromEntries(request.nextUrl.searchParams), rows: unknown[][] = [];
  for (let from = 0; from < 20_000; from += 1000) {
    const { data, error } = await complaintQuery(db, filters, staff.id).range(from, from + 999);
    if (error) { if (error.code === "PGRST103") break; return new NextResponse("The export could not be created. Try again.", { status: 500 }); }
    rows.push(...data.map((c) => [c.reference, complaintCategories[c.category], c.ward_number, c.location, complaintStatuses[c.status], complaintPriorities[c.priority], c.department?.name, c.assignee?.full_name, formatDateTime(c.created_at), formatDateTime(c.resolved_at), c.resolution_details, c.is_demo ? "Yes" : "No"]));
    if (data.length < 1000) break;
  }
  await serviceDb().rpc("log_event", { p_actor: staff.id, p_action: "export", p_entity: "complaint_export", p_entity_id: "", p_summary: `Exported ${rows.length} complaints` });
  return new NextResponse(toCsv([["Reference", "Category", "Ward", "Location", "Status", "Priority", "Department", "Responsible", "Received", "Resolved", "Resolution", "Demonstration"], ...rows]), {
    headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": `attachment; filename="complaints-${today()}.csv"`, "cache-control": "private, no-store" },
  });
}
