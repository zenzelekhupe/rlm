import Link from "@/i18n/link";
import { Filters, ResultCount } from "@/components/site/filters";
import { TenderItem } from "@/components/site/rows";
import { EmptyState, PageHeader, Pagination } from "@/components/ui";
import { likePattern, must, PAGE_SIZE, pageRange, readPage, readText } from "@/lib/content";
import { getDepartments } from "@/i18n/content";
import { tenderStatuses } from "@/lib/labels";
import { publicDb } from "@/lib/supabase/public";
import { msg } from "@/i18n/translate";
import { getI18n, pageMetadata } from "@/i18n/server";

export const generateMetadata = pageMetadata("Tenders and procurement", "Open and closed tenders of Rustenburg Local Municipality, with documents and closing dates.");
const categories: string[] = [msg("Services"), msg("Goods"), msg("Construction"), msg("Consulting"), msg("Quotation")];

export default async function TendersPage({ searchParams }: PageProps<"/[locale]/tenders">) {
  const { t, rows } = await getI18n();
  const sp = await searchParams;
  const q = readText(sp.q), status = readText(sp.status), department = readText(sp.department), category = readText(sp.category), page = readPage(sp.page);
  const departments = await getDepartments();
  const now = new Date().toISOString();
  let query = publicDb.from("tenders").select("id, reference, title, closing_at, tender_status, is_demo, departments(name)", { count: "exact" });
  if (q) query = query.or(`title.ilike.${likePattern(q)},description.ilike.${likePattern(q)},reference.ilike.${likePattern(q)}`);
  if (status === "open") query = query.eq("tender_status", "open").gt("closing_at", now);
  else if (status === "closed") query = query.or(`tender_status.eq.closed,and(tender_status.eq.open,closing_at.lte."${now}")`);
  else if (status === "under_evaluation" || status === "awarded" || status === "cancelled") query = query.eq("tender_status", status);
  const dept = departments.find((d) => d.slug === department);
  if (dept) query = query.eq("department_id", dept.id);
  if (categories.includes(category)) query = query.eq("category", category);
  const result = await query.order("closing_at", { ascending: false }).range(...pageRange(page));
  const items = rows("tenders", must(result)), total = result.count ?? 0;
  return (
    <>
      <PageHeader title={t("Tenders and procurement")} crumbs={[{ label: t("Tenders") }]} intro={t("Current and past bids, with their documents. Bids are submitted by hand at Missionary Mpheni House, never through this website.")} />
      <div className="wrap mt-6">
        <Filters path="/tenders" query={q} placeholder={t("Bid number or description")} filters={[
          { name: "status", label: t("Status"), any: t("Any status"), value: status, options: Object.entries(tenderStatuses).map(([k, label]) => [k, t(label)]) },
          { name: "department", label: t("Department"), any: t("All departments"), value: department, options: departments.map((d) => [d.slug, d.name]) },
          { name: "category", label: t("Category"), any: t("All categories"), value: category, options: categories.map((c) => [c, t(c)]) },
        ]} />
        <ResultCount total={total} none={t("No tenders found")} one={t("1 tender")} many={t("{count} tenders", { count: total })} />
        {items.length ? <ul className="mt-2 divide-y divide-line border-y-2 border-navy-900">{items.map((x) => <TenderItem key={x.id} tender={x} />)}</ul> : <div className="mt-4"><EmptyState title={t("No tenders match these filters")}>{t("Clear the filters to see every published tender.")}</EmptyState></div>}
        <Pagination page={page} total={total} size={PAGE_SIZE} path="/tenders" params={{ q, status, department, category }} />
        <section className="mt-16 grid gap-x-16 gap-y-8 border-t-4 border-gold-500 bg-mist p-7 sm:p-10 lg:grid-cols-2">
          <div><h2 className="text-2xl font-semibold">{t("Submitting a bid")}</h2><ul className="mt-4 list-[square] space-y-2 pl-5"><li>{t("Place a hard copy and a USB copy in the bid box in the foyer of Missionary Mpheni House before the closing time.")}</li><li>{t("Attend the briefing session if the tender says that it is compulsory.")}</li><li>{t("Late bids are not accepted. Check the tender document for the full conditions.")}</li></ul></div>
          <div><h2 className="text-2xl font-semibold">{t("Supply Chain Management")}</h2><p className="mt-4">{t("Phone 014 590 3541 with questions about the bid process. For technical questions, use the contact person named in the tender.")}</p><p className="mt-3"><Link className="text-link" href="/tenders/archive">{t("Tender archive: adverts, quotations and opening registers")}</Link></p><p className="mt-2"><Link className="text-link" href="/tenders/archive?category=bid_award">{t("Awarded bids and deviations")}</Link></p><p className="mt-2"><Link className="text-link" href="/documents/supply-chain-management-policy">{t("Supply Chain Management Policy")}</Link></p></div>
        </section>
      </div>
    </>
  );
}
