import Link from "@/i18n/link";
import { DocumentList, documentSelect } from "@/components/site/document-list";
import { Filters, ResultCount } from "@/components/site/filters";
import { EmptyState, PageHeader, Pagination } from "@/components/ui";
import { likePattern, must, PAGE_SIZE, pageRange, readPage, readText } from "@/lib/content";
import type { Enums } from "@/lib/database.types";
import { documentCategories, isTenderArchive, tenderArchive } from "@/lib/labels";
import { publicDb } from "@/lib/supabase/public";
import { getI18n, pageMetadata } from "@/i18n/server";

export const generateMetadata = pageMetadata("Tender archive", "Past tender adverts, quotations, opening registers and awarded bids of the municipality.");

export default async function TenderArchivePage({ searchParams }: PageProps<"/[locale]/tenders/archive">) {
  const { t, rich, rows } = await getI18n();
  const sp = await searchParams;
  const q = readText(sp.q), raw = readText(sp.category), year = /^\d{4}$/.test(readText(sp.year)) ? readText(sp.year) : "", page = readPage(sp.page);
  const category = isTenderArchive(raw) ? (raw as Enums<"document_category">) : "";
  let query = publicDb.from("documents").select(documentSelect, { count: "exact" }).in("category", category ? [category] : [...tenderArchive]);
  if (q) query = query.or(`title.ilike.${likePattern(q)},description.ilike.${likePattern(q)},source_title.ilike.${likePattern(q)}`);
  if (year) query = query.or(`financial_year.like.${year}/*,and(financial_year.is.null,published_on.gte.${year}-01-01,published_on.lte.${year}-12-31)`);
  const [result, countsR] = await Promise.all([
    query.order("published_on", { ascending: false, nullsFirst: false }).order("financial_year", { ascending: false, nullsFirst: false }).order("title").order("id").range(...pageRange(page)),
    publicDb.rpc("document_counts"),
  ]);
  const items = rows("documents", must(result)), total = result.count ?? 0, counts = must(countsR).filter((c) => isTenderArchive(c.category));
  const years = [...new Set(counts.map((c) => c.year).filter((y) => y !== null))].sort((a, b) => b - a);
  const of = (c: string) => counts.filter((r) => r.category === c).reduce((n, r) => n + r.total, 0);
  return (
    <>
      <PageHeader title={t("Tender archive")} crumbs={[{ label: t("Tenders"), href: "/tenders" }, { label: t("Archive") }]} intro={t("Adverts, quotations, opening registers and awards from earlier bids, as published by the municipality. These bids have closed unless a document says otherwise.")} />
      <div className="wrap mt-6">
        <ul className="mb-8 grid border-y-2 border-navy-900 sm:grid-cols-2 lg:grid-cols-4">{tenderArchive.map((c) => <li key={c} className="border-line max-lg:border-b sm:px-5 lg:not-first:border-l"><Link href={`/tenders/archive?category=${c}`} aria-current={category === c ? "page" : undefined} className="group block py-5 aria-[current]:text-gold-700"><span className="tabular block text-3xl font-semibold">{of(c)}</span><span className="decoration-gold-500 decoration-2 underline-offset-4 group-hover:underline group-aria-[current]:font-semibold">{t(documentCategories[c])}</span></Link></li>)}</ul>
        <Filters path="/tenders/archive" query={q} placeholder={t("Bid number or description")} filters={[
          { name: "category", label: t("Type"), any: t("All types"), value: category, options: tenderArchive.map((c) => [c, t(documentCategories[c])]) },
          { name: "year", label: t("Year"), any: t("Any year"), value: year, options: years.map((y) => [String(y), String(y)]) },
        ]} />
        <ResultCount total={total} none={t("No documents found")} one={t("1 document")} many={t("{count} documents", { count: total })} />
        <div className="mt-3">{items.length ? <DocumentList documents={items} /> : <EmptyState title={t("No tender documents match these filters")}>{t("Try fewer words, or clear the filters.")}</EmptyState>}</div>
        <Pagination page={page} total={total} size={PAGE_SIZE} path="/tenders/archive" params={{ q, category, year }} />
        <p className="mt-12 text-muted">{rich("Looking for work to bid on? See the <a>current tenders</a>.", { a: (x) => <Link href="/tenders" className="text-link">{x}</Link> })}</p>
      </div>
    </>
  );
}
