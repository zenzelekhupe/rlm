import Image from "next/image";
import Link from "@/i18n/link";
import { Filters, ResultCount } from "@/components/site/filters";
import { DemoBadge, EmptyState, PageHeader, Pagination } from "@/components/ui";
import { likePattern, mediaUrl, must, PAGE_SIZE, pageRange, readPage, readText, titlesIn } from "@/lib/content";
import { publicDb } from "@/lib/supabase/public";
import { getI18n, pageMetadata } from "@/i18n/server";

export const generateMetadata = pageMetadata("News and announcements", "News from Rustenburg Local Municipality.");

export default async function NewsPage({ searchParams }: PageProps<"/[locale]/news">) {
  const { t, formatDate, rows, englishFor } = await getI18n();
  const sp = await searchParams;
  const q = readText(sp.q), category = readText(sp.category), page = readPage(sp.page);
  let query = publicDb.from("news").select("slug, title, summary, category, published_at, image_path, image_alt, is_demo", { count: "exact" });
  if (q) query = query.or(`title.ilike.${likePattern(q)},summary.ilike.${likePattern(q)},body.ilike.${likePattern(q)}${titlesIn(englishFor(q))}`);
  if (category) query = query.eq("category", category);
  const [result, all] = await Promise.all([
    query.order("published_at", { ascending: false }).range(...pageRange(page)),
    publicDb.from("news").select("category"),
  ]);
  const items = rows("news", must(result)), total = result.count ?? 0;
  const categories = [...new Set(must(all).map((n) => n.category))].sort();
  return (
    <>
      <PageHeader title={t("News and announcements")} crumbs={[{ label: t("News") }]} intro={t("Council decisions, service updates and municipal events.")} />
      <div className="wrap mt-6">
        <Filters path="/news" query={q} placeholder={t("Words in the title or story")} filters={[{ name: "category", label: t("Topic"), any: t("All topics"), value: category, options: categories.map((c) => [c, t(c)]) }]} />
        <ResultCount total={total} none={t("No stories found")} one={t("1 story")} many={t("{count} stories", { count: total })} />
        {items.length ? (
          <div className="mt-2 divide-y divide-line border-y border-line">
            {items.map((n) => (
              <article key={n.slug} className="group relative grid gap-x-10 gap-y-4 py-8 md:grid-cols-[1fr_18rem]">
                <div>
                  <p className="flex flex-wrap items-center gap-2 text-sm text-muted">{t(n.category)}, {formatDate(n.published_at)}{n.is_demo ? <DemoBadge /> : null}</p>
                  <h2 className="mt-1.5 text-2xl font-semibold leading-snug"><Link href={`/news/${n.slug}`} className="decoration-gold-500 decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline">{n.title}</Link></h2>
                  <p className="mt-2 max-w-2xl text-muted">{n.summary}</p>
                </div>
                {n.image_path ? <Image src={mediaUrl(n.image_path)!} alt={n.image_alt ?? ""} width={430} height={270} sizes="(min-width: 768px) 18rem, 100vw" className="aspect-16/10 w-full object-cover" /> : null}
              </article>
            ))}
          </div>
        ) : <div className="mt-4"><EmptyState title={t("Nothing matches your search")}>{t("Try fewer words, or clear the filters.")}</EmptyState></div>}
        <Pagination page={page} total={total} size={PAGE_SIZE} path="/news" params={{ q, category }} />
      </div>
    </>
  );
}
