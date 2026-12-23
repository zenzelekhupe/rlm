"use client";

import Link from "@/i18n/link";
import { useState } from "react";
import { FeaturedCarousel } from "@/components/site/news/featured-carousel";
import { LatestUpdates } from "@/components/site/news/latest-updates";
import { chipClass, chipRow } from "@/components/site/news/category-nav";
import { useI18n } from "@/i18n/client";
import { msg } from "@/i18n/translate";
import { newsCategories, newsCategoryLabel, type NewsCategory } from "@/lib/labels";
import type { NewsItem } from "@/lib/news-types";

export type MagazineGroup = { slides: NewsItem[]; updates: NewsItem[] };

/** The Latest News section of the homepage. The filters change both columns in place. */
export function NewsMagazine({ groups }: { groups: Partial<Record<NewsCategory | "all", MagazineGroup>> }) {
  const { t } = useI18n();
  const [chosen, setChosen] = useState<NewsCategory | "all">("all");
  const group = groups[chosen] ?? { slides: [], updates: [] };
  const empty = !group.slides.length;
  return (
    <section aria-labelledby="latest-news" className="wrap mt-20 md:mt-28">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3 border-t-4 border-navy-900 pt-5">
        <h2 id="latest-news" className="text-4xl font-semibold leading-none sm:text-5xl md:text-6xl">{t("Latest News")}</h2>
        <Link href="/news" className="text-link text-lg">{t("View All News")}</Link>
      </div>
      <div role="group" aria-label={t("Filter the news by category")} className={`mt-5 ${chipRow}`}>
        {[{ key: "all" as const, label: msg("All News") }, ...newsCategories].map((c) => (
          <button key={c.key} type="button" aria-pressed={chosen === c.key} onClick={() => setChosen(c.key)} className={chipClass(chosen === c.key)}>{t(c.label)}</button>
        ))}
      </div>
      <p role="status" className="sr-only">{chosen === "all" ? "" : t(newsCategoryLabel(chosen))}</p>
      {empty ? <p className="mt-8 border-l-4 border-gold-500 bg-mist px-6 py-8 text-lg">{t("Nothing has been published in this category yet.")}</p> : (
        <div key={chosen} className="mt-6 grid gap-x-10 gap-y-12 lg:grid-cols-[1.6fr_1fr] xl:gap-x-14">
          <div className="min-w-0"><FeaturedCarousel items={group.slides} /></div>
          <div className="min-w-0"><LatestUpdates items={group.updates} footer={chosen === "all" ? { href: "/news", label: t("View All News") } : { href: `/news?topic=${chosen}`, label: t("All in {category}", { category: t(newsCategoryLabel(chosen)) }) }} /></div>
        </div>
      )}
    </section>
  );
}
