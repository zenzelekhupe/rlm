import type { Metadata } from "next";
import Link from "next/link";
import { DocumentList, documentSelect } from "@/components/site/document-list";
import { Filters, ResultCount } from "@/components/site/filters";
import { EmptyState, PageHeader, Pagination } from "@/components/ui";
import type { Enums } from "@/lib/database.types";
import { likePattern, must, PAGE_SIZE, pageRange, readPage, readText } from "@/lib/content";
import { documentCategories } from "@/lib/labels";
import { publicDb } from "@/lib/supabase/public";

export const metadata: Metadata = { title: "Municipal documents", description: "Budgets, annual reports, IDP, policies, by-laws and council documents." };

export default async function DocumentsPage({ searchParams }: PageProps<"/documents">) {
  const sp = await searchParams;
  const q = readText(sp.q), year = readText(sp.year), page = readPage(sp.page);
  const raw = readText(sp.category);
  const category = raw in documentCategories ? (raw as Enums<"document_category">) : "";
  let query = publicDb.from("documents").select(documentSelect, { count: "exact" });
  if (q) query = query.or(`title.ilike.${likePattern(q)},description.ilike.${likePattern(q)}`);
  if (category) query = query.eq("category", category);
  if (/^\d{4}\/\d{2}$/.test(year)) query = query.eq("financial_year", year);
  const [result, all] = await Promise.all([
    query.order("published_on", { ascending: false, nullsFirst: false }).order("financial_year", { ascending: false, nullsFirst: false }).order("title").range(...pageRange(page)),
    publicDb.from("documents").select("category, financial_year"),
  ]);
  const items = must(result), total = result.count ?? 0, rows = must(all);
  const years = [...new Set(rows.map((r) => r.financial_year).filter((y) => y !== null))].sort().reverse();
  const count = (c: string) => rows.filter((r) => r.category === c).length;
  return (
    <>
      <PageHeader title={category ? documentCategories[category] : "Municipal documents"} crumbs={category ? [{ label: "Documents", href: "/documents" }, { label: documentCategories[category] }] : [{ label: "Documents" }]} intro="Plans, budgets, reports, policies and by-laws published by the municipality." />
      <div className="wrap mt-6 grid gap-x-14 gap-y-10 lg:grid-cols-[16rem_minmax(0,1fr)]">
        <nav aria-label="Document categories" className="max-lg:hidden">
          <ul className="border-t border-line">
            <li><Link href="/documents" aria-current={category ? undefined : "page"} className="flex justify-between border-b border-line border-l-4 border-l-transparent py-2.5 pl-3 pr-2 hover:bg-mist aria-[current]:border-l-gold-500 aria-[current]:font-semibold"><span>All documents</span><span className="tabular text-muted">{rows.length}</span></Link></li>
            {Object.entries(documentCategories).map(([key, label]) => (
              <li key={key}><Link href={`/documents?category=${key}`} aria-current={category === key ? "page" : undefined} className="flex justify-between border-b border-line border-l-4 border-l-transparent py-2.5 pl-3 pr-2 hover:bg-mist aria-[current]:border-l-gold-500 aria-[current]:font-semibold"><span>{label}</span><span className="tabular text-muted">{count(key)}</span></Link></li>
            ))}
          </ul>
        </nav>
        <div>
          <Filters path="/documents" query={q} placeholder="Words in the title" filters={[
            { name: "category", label: "Category", any: "All categories", value: category, options: Object.entries(documentCategories) },
            { name: "year", label: "Financial year", any: "Any year", value: year, options: years.map((y) => [y, y]) },
          ]} />
          <ResultCount total={total} noun="document" plural="documents" />
          <div className="mt-3">{items.length ? <DocumentList documents={items} /> : <EmptyState title="No documents match these filters">Try fewer words, or clear the filters.</EmptyState>}</div>
          <Pagination page={page} total={total} size={PAGE_SIZE} path="/documents" params={{ q, category, year }} />
        </div>
      </div>
    </>
  );
}
