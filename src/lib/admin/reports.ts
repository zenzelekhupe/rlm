import "server-only";
import { toLocalInput } from "@/lib/format";
import { staffDb } from "@/lib/supabase/server";

export type ComplaintReport = {
  total: number; open: number; resolved: number; unassigned: number; urgent: number; median_days: number | null;
  by_status: Record<string, number>; by_category: Record<string, number>;
  by_department: { name: string; total: number; open: number }[]; by_ward: { ward: number; total: number }[]; by_month: { month: string; total: number }[];
};

export const today = () => toLocalInput(new Date()).slice(0, 10);
export const daysAgo = (days: number) => toLocalInput(new Date(Date.now() - days * 86_400_000)).slice(0, 10);

/** Dates are whole days in South African time. Row Level Security limits which complaints are counted. */
export async function complaintReport(from = "2020-01-01", to = today()): Promise<ComplaintReport> {
  const { data, error } = await (await staffDb()).rpc("complaint_report", { p_from: from, p_to: to });
  if (error) throw new Error(error.message);
  return data as unknown as ComplaintReport;
}
