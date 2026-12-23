import type { Metadata } from "next";
import { AdminHeader } from "@/components/admin/bits";
import { Filters, ResultCount } from "@/components/site/filters";
import { EmptyState, Pagination } from "@/components/ui";
import { actions, describeAudit, entities } from "@/lib/admin/audit";
import { requireStaff } from "@/lib/admin/auth";
import { likePattern, must, pageRange, readPage, readText } from "@/lib/content";
import { formatDateTime } from "@/lib/format";
import { roles } from "@/lib/labels";
import { staffDb } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Audit log" };
const SIZE = 40;
const show = (v: unknown) => (v === null || v === "" ? "empty" : typeof v === "object" ? "a list" : String(v).slice(0, 120));

export default async function AuditPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const [, search] = await Promise.all([requireStaff("audit"), searchParams]);
  const q = readText(search.q), entity = readText(search.entity), action = readText(search.action), page = readPage(search.page), [from, to] = pageRange(page, SIZE);
  let query = (await staffDb()).from("audit_logs").select("*", { count: "exact" }).order("created_at", { ascending: false }).order("id", { ascending: false }).range(from, to);
  if (q) query = query.or(`actor_name.ilike.${likePattern(q)},summary.ilike.${likePattern(q)}`);
  if (entity) query = query.eq("entity", entity);
  if (action) query = query.eq("action", action);
  const result = await query, rows = result.error?.code === "PGRST103" ? [] : must(result);
  const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
  return (
    <>
      <AdminHeader title="Audit log" intro="Every sign-in and change. Entries cannot be edited or removed, and personal details of residents are not copied here." />
      <div className="border border-line bg-white [&>form]:bg-white">
        <Filters path="/admin/audit" query={q} placeholder="Person, title or reference" filters={[
          { name: "entity", label: "Record", value: entity, any: "Any record", options: Object.entries(entities).map(([k, v]) => [k, cap(v)]) }, { name: "action", label: "Action", value: action, any: "Any action", options: Object.entries(actions) },
        ]} />
        {rows.length ? <ul className="divide-y divide-line border-t border-line">{rows.map((a) => {
          const changes = Object.entries((a.changes ?? {}) as Record<string, unknown>);
          return (
            <li key={a.id} className="px-5 py-3.5">
              <div className="flex flex-wrap justify-between gap-x-6"><p className="min-w-0 break-words font-semibold">{describeAudit(a)}</p><time className="text-sm text-muted">{formatDateTime(a.created_at)}</time></div>
              {a.actor_role ? <p className="text-sm text-muted">{roles[a.actor_role as "super_admin"] ?? a.actor_role}</p> : null}
              {changes.length ? <details className="mt-1 text-sm"><summary className="w-fit font-semibold text-navy-800 underline underline-offset-4">What changed</summary><ul className="mt-2 space-y-1">{changes.map(([k, v]) => <li key={k} className="break-words"><strong className="font-semibold">{cap(k.replace(/_/g, " "))}</strong>: {v && typeof v === "object" && "to" in v ? `${show((v as { from?: unknown }).from)} changed to ${show((v as { to: unknown }).to)}` : "changed"}</li>)}</ul></details> : null}
            </li>
          );
        })}</ul> : <div className="p-5"><EmptyState title="Nothing matches your search" /></div>}
      </div>
      <ResultCount total={result.count ?? 0} none="No entries found" one="1 entry" many={`${result.count} entries`} />
      <Pagination page={page} total={result.count ?? 0} size={SIZE} path="/admin/audit" params={{ q, entity, action }} />
    </>
  );
}
