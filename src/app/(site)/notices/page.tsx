import type { Metadata } from "next";
import { Filters, ResultCount } from "@/components/site/filters";
import { NoticeItem } from "@/components/site/rows";
import { EmptyState, PageHeader, Pagination } from "@/components/ui";
import { likePattern, must, PAGE_SIZE, pageRange, readPage, readText } from "@/lib/content";
import { publicDb } from "@/lib/supabase/public";

export const metadata: Metadata = { title: "Public notices", description: "Official public notices from Rustenburg Local Municipality." };

export default async function NoticesPage({ searchParams }: PageProps<"/notices">) {
  const sp = await searchParams;
  const q = readText(sp.q), category = readText(sp.category), page = readPage(sp.page);
  let query = publicDb.from("notices").select("slug, title, category, published_on, is_demo, notice_number", { count: "exact" });
  if (q) query = query.or(`title.ilike.${likePattern(q)},summary.ilike.${likePattern(q)},body.ilike.${likePattern(q)},notice_number.ilike.${likePattern(q)}`);
  if (category) query = query.eq("category", category);
  const [result, all] = await Promise.all([query.order("published_on", { ascending: false }).range(...pageRange(page)), publicDb.from("notices").select("category")]);
  const items = must(result), total = result.count ?? 0;
  const categories = [...new Set(must(all).map((n) => n.category))].sort();
  return (
    <>
      <PageHeader title="Public notices" crumbs={[{ label: "Public notices" }]} intro="Council meetings, public participation, by-laws and service notices." />
      <div className="wrap mt-6">
        <Filters path="/notices" query={q} placeholder="Words or notice number" filters={[{ name: "category", label: "Type of notice", any: "All notices", value: category, options: categories.map((c) => [c, c]) }]} />
        <ResultCount total={total} noun="notice" plural="notices" />
        {items.length ? <ul className="mt-2 divide-y divide-line border-y border-line">{items.map((n) => <NoticeItem key={n.slug} notice={n} />)}</ul> : <div className="mt-4"><EmptyState title="Nothing matches your search">Try fewer words, or clear the filters.</EmptyState></div>}
        <Pagination page={page} total={total} size={PAGE_SIZE} path="/notices" params={{ q, category }} />
      </div>
    </>
  );
}
