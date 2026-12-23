import Link from "@/i18n/link";
import { redirect } from "next/navigation";
import { DocumentList, documentSelect } from "@/components/site/document-list";
import { Filters, ResultCount } from "@/components/site/filters";
import { EmptyState, PageHeader, Pagination } from "@/components/ui";
import type { Enums } from "@/lib/database.types";
import { likePattern, must, PAGE_SIZE, pageRange, readPage, readText } from "@/lib/content";
import { documentCategories, isTenderArchive, tenderArchive } from "@/lib/labels";
import { publicDb } from "@/lib/supabase/public";
import { getI18n, pageMetadata } from "@/i18n/server";

export const generateMetadata = pageMetadata("Municipal documents", "Budgets, annual reports, IDP, policies, by-laws and council documents.");

export default async function DocumentsPage({ searchParams }: PageProps<"/[locale]/documents">) {
  const { t, rows, path } = await getI18n();
  const sp = await searchParams;
  const q = readText(sp.q), year = readText(sp.year).match(/^\d{4}/)?.[0] ?? "", page = readPage(sp.page);
  const raw = readText(sp.category);
  const category = raw in documentCategories ? (raw as Enums<"document_category">) : "";
  if (isTenderArchive(category)) redirect(path(`/tenders/archive?${new URLSearchParams({ category, ...(q ? { q } : {}) })}`));
  let query = publicDb.from("documents").select(documentSelect, { count: "exact" });
  if (q) query = query.or(`title.ilike.${likePattern(q)},description.ilike.${likePattern(q)},source_title.ilike.${likePattern(q)}`);
  query = category ? query.eq("category", category) : query.not("category", "in", `(${tenderArchive.join(",")})`);
  if (year) query = query.or(`financial_year.like.${year}/*,and(financial_year.is.null,published_on.gte.${year}-01-01,published_on.lte.${year}-12-31)`);
  const [result, all] = await Promise.all([
    query.order("published_on", { ascending: false, nullsFirst: false }).order("financial_year", { ascending: false, nullsFirst: false }).order("title").order("id").range(...pageRange(page)),
    publicDb.rpc("document_counts"),
  ]);
  const items = rows("documents", must(result)), total = result.count ?? 0, counts = must(all).filter((r) => !isTenderArchive(r.category));
  const years = [...new Set(counts.map((r) => r.year).filter((y) => y !== null))].sort((a, b) => b - a);
  const count = (c: string) => counts.filter((r) => !c || r.category === c).reduce((n, r) => n + r.total, 0);
  const categories = Object.entries(documentCategories).filter(([key]) => !isTenderArchive(key) && count(key)).map(([key, label]): [string, string] => [key, t(label)]);
  return (
    <>
      <PageHeader title={category ? t(documentCategories[category]) : t("Municipal documents")} crumbs={category ? [{ label: t("Documents"), href: "/documents" }, { label: t(documentCategories[category]) }] : [{ label: t("Documents") }]} intro={t("Plans, budgets, reports, policies, by-laws and minutes published by the municipality. Every download opens the official file.")} />
      <div className="wrap mt-6 grid gap-x-14 gap-y-10 lg:grid-cols-[16rem_minmax(0,1fr)]">
        <nav aria-label={t("Document categories")} className="max-lg:hidden">
          <ul className="border-t border-line">
            <li><Link href="/documents" aria-current={category ? undefined : "page"} className="flex justify-between border-b border-line border-l-4 border-l-transparent py-2.5 pl-3 pr-2 hover:bg-mist aria-[current]:border-l-gold-500 aria-[current]:font-semibold"><span>{t("All documents")}</span><span className="tabular text-muted">{count("")}</span></Link></li>
            {categories.map(([key, label]) => (
              <li key={key}><Link href={`/documents?category=${key}`} aria-current={category === key ? "page" : undefined} className="flex justify-between border-b border-line border-l-4 border-l-transparent py-2.5 pl-3 pr-2 hover:bg-mist aria-[current]:border-l-gold-500 aria-[current]:font-semibold"><span>{label}</span><span className="tabular text-muted">{count(key)}</span></Link></li>
            ))}
          </ul>
          <p className="mt-5 pl-3"><Link href="/tenders/archive" className="text-link">{t("Tender archive")}</Link></p>
        </nav>
        <div>
          <Filters path="/documents" query={q} placeholder={t("Words in the title")} filters={[
            { name: "category", label: t("Category"), any: t("All categories"), value: category, options: categories },
            { name: "year", label: t("Year"), any: t("Any year"), value: year, options: years.map((y) => [String(y), String(y)]) },
          ]} />
          <ResultCount total={total} none={t("No documents found")} one={t("1 document")} many={t("{count} documents", { count: total })} />
          <div className="mt-3">{items.length ? <DocumentList documents={items} /> : <EmptyState title={t("No documents match these filters")}>{t("Try fewer words, or clear the filters.")}</EmptyState>}</div>
          <Pagination page={page} total={total} size={PAGE_SIZE} path="/documents" params={{ q, category, year }} />
        </div>
      </div>
    </>
  );
}
