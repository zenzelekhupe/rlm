import "server-only";
import { likePattern } from "@/lib/content";
import { complaintCategories, complaintStatuses } from "@/lib/labels";
import type { Enums } from "@/lib/database.types";
import type { staffDb } from "@/lib/supabase/server";

export type ComplaintFilters = { q?: string; view?: string; status?: string; category?: string; department?: string };
export const views: Record<string, string> = { open: "Open", mine: "Assigned to me", priority: "High priority", unassigned: "Not assigned", all: "All complaints" };

/** The list page and the CSV export use the same query, so they always show the same complaints. */
export function complaintQuery(db: Awaited<ReturnType<typeof staffDb>>, filters: ComplaintFilters, staffId: string) {
  let query = db.from("complaints").select("*, department:departments(name), assignee:profiles(full_name)", { count: "exact" }).order("created_at", { ascending: false }).order("id");
  const view = filters.view ?? "";
  if (["open", "priority", "unassigned"].includes(view)) query = query.not("status", "in", "(resolved,closed)");
  if (view === "mine") query = query.eq("assigned_to", staffId);
  if (view === "priority") query = query.in("priority", ["high", "urgent"]);
  if (view === "unassigned") query = query.is("assigned_to", null);
  if (filters.status && filters.status in complaintStatuses) query = query.eq("status", filters.status as Enums<"complaint_status">);
  if (filters.category && filters.category in complaintCategories) query = query.eq("category", filters.category as Enums<"complaint_category">);
  if (/^[0-9a-f-]{36}$/.test(filters.department ?? "")) query = query.eq("department_id", filters.department!);
  const pattern = filters.q ? likePattern(filters.q) : "";
  if (pattern) query = query.or(`reference.ilike.${pattern},location.ilike.${pattern},contact_name.ilike.${pattern},contact_phone.ilike.${pattern}`);
  return query;
}
