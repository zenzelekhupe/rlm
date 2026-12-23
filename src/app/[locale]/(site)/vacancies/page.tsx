import Link from "@/i18n/link";
import { Filters, ResultCount } from "@/components/site/filters";
import { Countdown } from "@/components/site/rows";
import { Badge, DemoBadge, EmptyState, PageHeader, Pagination } from "@/components/ui";
import { likePattern, must, PAGE_SIZE, pageRange, readPage, readText } from "@/lib/content";
import { getDepartments } from "@/i18n/content";
import { publicDb } from "@/lib/supabase/public";
import { getI18n, pageMetadata } from "@/i18n/server";

export const generateMetadata = pageMetadata("Vacancies and careers", "Open positions at Rustenburg Local Municipality and how to apply.");

export default async function VacanciesPage({ searchParams }: PageProps<"/[locale]/vacancies">) {
  const { t, rows, formatDate, langOf } = await getI18n();
  const sp = await searchParams;
  const q = readText(sp.q), status = readText(sp.status), department = readText(sp.department), page = readPage(sp.page);
  const departments = await getDepartments();
  const now = new Date().toISOString();
  let query = publicDb.from("vacancies").select("id, slug, title, reference, positions, employment_type, location, closing_at, is_demo, departments(name)", { count: "exact" });
  if (q) query = query.or(`title.ilike.${likePattern(q)},description.ilike.${likePattern(q)},reference.ilike.${likePattern(q)}`);
  if (status === "open") query = query.gt("closing_at", now);
  if (status === "closed") query = query.lte("closing_at", now);
  const dept = departments.find((d) => d.slug === department);
  if (dept) query = query.eq("department_id", dept.id);
  const result = await query.order("closing_at", { ascending: false }).order("title").range(...pageRange(page));
  const items = rows("vacancies", must(result)), total = result.count ?? 0;
  return (
    <>
      <PageHeader title={t("Vacancies and careers")} crumbs={[{ label: t("Vacancies") }]} intro={t("Positions advertised by the municipality. Applying is free, and nobody may ask you for money in return for a job.")} />
      <div className="wrap mt-6">
        <Filters path="/vacancies" query={q} placeholder={t("Job title or reference")} filters={[
          { name: "status", label: t("Status"), any: t("Open and closed"), value: status, options: [["open", t("Open")], ["closed", t("Closed")]] },
          { name: "department", label: t("Department"), any: t("All departments"), value: department, options: departments.map((d) => [d.slug, d.name]) },
        ]} />
        <ResultCount total={total} none={t("No vacancies found")} one={t("1 vacancy")} many={t("{count} vacancies", { count: total })} />
        {items.length ? (
          <ul className="mt-2 divide-y divide-line border-y-2 border-navy-900">
            {items.map((v) => {
              const open = v.closing_at > now;
              return (
                <li key={v.id} className="group relative grid gap-x-8 gap-y-3 py-6 md:grid-cols-[1fr_15rem]">
                  <div>
                    <h2 className="text-xl font-semibold leading-snug"><Link href={`/vacancies/${v.slug}`} className="decoration-gold-500 decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline" lang={langOf(v.title)}>{v.title}</Link></h2>
                    <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-muted"><span>{t("Reference {reference}", { reference: v.reference })}</span><span>{v.departments?.name}</span><span>{v.positions === 1 ? t("1 position") : t("{count} positions", { count: v.positions })}</span>{v.is_demo ? <DemoBadge /> : null}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 md:flex-col md:items-start">
                    <div className="flex items-center gap-3"><Badge tone={open ? "success" : "neutral"}>{open ? t("Open") : t("Closed")}</Badge>{open ? <Countdown closing={v.closing_at} /> : null}</div>
                    <p className="text-sm text-muted">{open ? t("Closes {date}", { date: formatDate(v.closing_at) }) : t("Closed {date}", { date: formatDate(v.closing_at) })}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        ) : <div className="mt-4"><EmptyState title={status === "open" ? t("There are no open vacancies at the moment") : t("No vacancies match these filters")}>{t("Clear the filters to see past advertisements.")}</EmptyState></div>}
        <Pagination page={page} total={total} size={PAGE_SIZE} path="/vacancies" params={{ q, status, department }} />
      </div>
    </>
  );
}
