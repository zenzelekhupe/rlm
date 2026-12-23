import { Filters, ResultCount } from "@/components/site/filters";
import { NoticeItem } from "@/components/site/rows";
import { EmptyState, PageHeader, Pagination } from "@/components/ui";
import { likePattern, must, titlesIn, PAGE_SIZE, pageRange, readPage, readText } from "@/lib/content";
import { publicDb } from "@/lib/supabase/public";
import { getI18n, pageMetadata } from "@/i18n/server";

export const generateMetadata = pageMetadata("Public notices", "Official public notices from Rustenburg Local Municipality.");

export default async function NoticesPage({ searchParams }: PageProps<"/[locale]/notices">) {
  const { t, rows, englishFor } = await getI18n();
  const sp = await searchParams;
  const q = readText(sp.q), category = readText(sp.category), page = readPage(sp.page);
  let query = publicDb.from("notices").select("slug, title, category, published_on, is_demo, notice_number", { count: "exact" });
  if (q) query = query.or(`title.ilike.${likePattern(q)},summary.ilike.${likePattern(q)},body.ilike.${likePattern(q)},notice_number.ilike.${likePattern(q)}${titlesIn(englishFor(q))}`);
  if (category) query = query.eq("category", category);
  const [result, all] = await Promise.all([query.order("published_on", { ascending: false }).range(...pageRange(page)), publicDb.from("notices").select("category")]);
  const items = rows("notices", must(result)), total = result.count ?? 0;
  const categories = [...new Set(must(all).map((n) => n.category))].sort();
  return (
    <>
      <PageHeader title={t("Public notices")} crumbs={[{ label: t("Public notices") }]} intro={t("Council meetings, public participation, by-laws and service notices.")} />
      <div className="wrap mt-6">
        <Filters path="/notices" query={q} placeholder={t("Words or notice number")} filters={[{ name: "category", label: t("Type of notice"), any: t("All notices"), value: category, options: categories.map((c) => [c, t(c)]) }]} />
        <ResultCount total={total} none={t("No notices found")} one={t("1 notice")} many={t("{count} notices", { count: total })} />
        {items.length ? <ul className="mt-2 divide-y divide-line border-y border-line">{items.map((n) => <NoticeItem key={n.slug} notice={n} />)}</ul> : <div className="mt-4"><EmptyState title={t("Nothing matches your search")}>{t("Try fewer words, or clear the filters.")}</EmptyState></div>}
        <Pagination page={page} total={total} size={PAGE_SIZE} path="/notices" params={{ q, category }} />
      </div>
    </>
  );
}
