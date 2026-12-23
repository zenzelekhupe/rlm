import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminHeader, cell, DataTable, Notice, PublishBadge, smallPrimary } from "@/components/admin/bits";
import { StatusActions } from "@/components/admin/status-actions";
import { Filters, ResultCount } from "@/components/site/filters";
import { Badge, DemoBadge, EmptyState, Pagination } from "@/components/ui";
import { requireStaff } from "@/lib/admin/auth";
import { findResource } from "@/lib/admin/resources";
import { likePattern, must, pageRange, readPage, readText } from "@/lib/content";
import { formatDateTime, formatShortDate } from "@/lib/format";
import { staffDb } from "@/lib/supabase/server";

type Props = { params: Promise<{ resource: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };
const SIZE = 20;
/** A published story with a future date stays hidden until that moment. */
const isScheduled = (row: Record<string, unknown>) => typeof row.published_at === "string" && new Date(row.published_at) > new Date();

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: findResource((await params).resource)?.title };
}

export default async function ResourceList({ params, searchParams }: Props) {
  const [{ resource: key }, search] = await Promise.all([params, searchParams]);
  const r = findResource(key);
  if (!r) notFound();
  const staff = await requireStaff(r.module);
  const q = readText(search.q), chosen = readText(search.filter), page = readPage(search.page);
  const [from, to] = pageRange(page, SIZE);

  let query = (await staffDb()).from(r.table as "news").select("*", { count: "exact" }).order(r.order.column as "id", { ascending: r.order.ascending, nullsFirst: false }).order("id").range(from, to);
  if (q) query = query.or(r.search.map((c) => `${c}.ilike.${likePattern(q)}`).join(","));
  if (chosen && r.filter?.options.some(([v]) => v === chosen)) query = query.eq(r.filter.field as "id", chosen);
  const result = await query;
  const rows = (result.error?.code === "PGRST103" ? [] : must(result)) as unknown as Record<string, unknown>[];
  const total = result.count ?? 0;
  const canWrite = staff.can(r.module, true), limited = r.ownDepartmentOnly && staff.role === "department_manager";
  const hasStatus = r.fields.some((f) => f.name === "status");

  const show = (row: Record<string, unknown>, c: (typeof r.columns)[number]) => {
    const v = row[c.field];
    if (v === null || v === undefined || v === "") return <span className="text-muted">Not set</span>;
    if (c.kind === "date") return <span className="whitespace-nowrap">{formatShortDate(String(v))}</span>;
    if (c.kind === "datetime") return <span className="whitespace-nowrap">{formatDateTime(String(v))}</span>;
    if (c.kind === "status") return v === "published" && isScheduled(row) ? <Badge tone="gold">Scheduled</Badge> : <PublishBadge status={String(v)} />;
    if (c.kind === "label") return c.labels?.[String(v)] ?? String(v);
    return String(v);
  };

  return (
    <>
      <AdminHeader title={r.title} intro={r.description}>{canWrite && !limited && !r.fixed ? <Link href={`/admin/content/${key}/new`} className={smallPrimary}>Add {r.singular}</Link> : null}</AdminHeader>
      {search.deleted ? <Notice>The {r.singular} has been deleted.</Notice> : null}
      <div className="border border-line bg-white [&>form]:bg-white">
        <Filters path={`/admin/content/${key}`} query={q} placeholder={`Search ${r.title.toLowerCase()}`} filters={r.filter ? [{ name: "filter", label: r.filter.label, options: r.filter.options, value: chosen, any: "All" }] : []} />
        {rows.length ? (
          <DataTable caption={r.title} head={[...r.columns.map((c) => c.label), ...(canWrite && hasStatus ? ["Action"] : [])]}>
            {rows.map((row) => (
              <tr key={String(row.id)} className="hover:bg-mist">
                {r.columns.map((c, i) => <td key={c.field} className={cell}>{i === 0 ? <span className="flex min-w-56 max-w-xl flex-wrap items-center gap-2"><Link href={`/admin/content/${key}/${row.id}`} className="font-semibold underline decoration-line decoration-2 underline-offset-4 hover:decoration-gold-500">{show(row, c)}</Link>{row.is_demo ? <DemoBadge /> : null}{row.needs_confirmation ? <Badge tone="gold">To confirm</Badge> : null}{row.is_active === false ? <Badge>Hidden</Badge> : null}</span> : show(row, c)}</td>)}
                {canWrite && hasStatus ? <td className={cell}><StatusActions resource={key} id={String(row.id)} status={String(row.status)} name={String(row[r.titleField])} /></td> : null}
              </tr>
            ))}
          </DataTable>
        ) : <div className="p-5"><EmptyState title={q || chosen ? "Nothing matches your search" : `No ${r.title.toLowerCase()} yet`}>{q || chosen ? "Try other words or clear the filters." : null}</EmptyState></div>}
      </div>
      <ResultCount total={total} none={`No ${r.title.toLowerCase()} found`} one={`1 ${r.singular}`} many={`${total} ${r.title.toLowerCase()}`} />
      <Pagination page={page} total={total} size={SIZE} path={`/admin/content/${key}`} params={{ q, filter: chosen }} />
    </>
  );
}
