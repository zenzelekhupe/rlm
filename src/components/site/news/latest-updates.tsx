"use client";

import Link from "@/i18n/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { ItemMeta, Thumb } from "@/components/site/news/bits";
import { useI18n } from "@/i18n/client";
import { cx } from "@/components/ui";
import type { NewsItem } from "@/lib/news-types";

/** The column beside the slideshow: it scrolls inside its own frame on wide screens and is a plain stack on a phone. */
export function LatestUpdates({ items, level = 3, footer }: { items: NewsItem[]; level?: 2 | 3; footer?: { href: string; label: string } }) {
  const { t } = useI18n();
  const list = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ top: true, bottom: false });
  const H = `h${level}` as "h2" | "h3", Title = `h${level + 1}` as "h3" | "h4";
  const measure = () => {
    const el = list.current;
    if (el) setEdge({ top: el.scrollTop < 8, bottom: el.scrollTop + el.clientHeight > el.scrollHeight - 8 });
  };
  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const watch = new ResizeObserver(measure);
    watch.observe(el);
    return () => watch.disconnect();
  }, []);
  const move = (by: 1 | -1) => list.current?.scrollBy({ top: by * list.current.clientHeight * 0.8, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  const arrow = "grid size-11 place-items-center border border-line text-navy-900 transition-colors enabled:hover:border-navy-900 enabled:hover:bg-navy-900 enabled:hover:text-white disabled:text-muted disabled:opacity-50";
  const hasPhotos = items.some((i) => i.photo?.archive);

  return (
    <div className="flex h-full flex-col">
      <div className="flex min-h-11 items-center justify-between gap-4 border-b-2 border-navy-900 pb-3">
        <H className="text-xl font-semibold leading-tight sm:text-2xl">{t("Latest updates")}</H>
        <div className="hidden gap-2 lg:flex">
          <button type="button" aria-label={t("Earlier in the list")} disabled={edge.top} onClick={() => move(-1)} className={arrow}><ChevronUp aria-hidden className="size-5" /></button>
          <button type="button" aria-label={t("Further down the list")} disabled={edge.bottom} onClick={() => move(1)} className={arrow}><ChevronDown aria-hidden className="size-5" /></button>
        </div>
      </div>
      <div className="relative flex-1 lg:min-h-[30rem]">
        {items.length ? (
          <ul ref={list} onScroll={measure} className="news-scroll divide-y divide-line lg:absolute lg:inset-0 lg:snap-y lg:overflow-y-auto lg:pr-3">
            {items.map((item, i) => (
              <li key={item.id} className={cx("snap-start", i > 5 && "max-lg:hidden")}>{i === 0 && item.photo ? <LeadUpdate item={item} Title={Title} /> : <Update item={item} Title={Title} />}</li>
            ))}
          </ul>
        ) : <p className="py-8 text-lg text-muted">{t("There is nothing more in this category at the moment.")}</p>}
        <div aria-hidden className={cx("pointer-events-none absolute inset-x-0 bottom-0 hidden h-16 bg-linear-to-t from-white to-transparent transition-opacity lg:block", (edge.bottom || !items.length) && "opacity-0")} />
      </div>
      {footer || hasPhotos ? (
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t border-line pt-4">
          {footer ? <Link href={footer.href} className="text-link">{footer.label}</Link> : null}
          {hasPhotos ? <p className="text-sm text-muted">{t("Some of the small pictures are file photos.")}</p> : null}
        </div>
      ) : null}
    </div>
  );
}

const link = "decoration-gold-500 decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline";

function LeadUpdate({ item, Title }: { item: NewsItem; Title: "h3" | "h4" }) {
  return (
    <article className="group relative py-5">
      <Thumb item={item} sizes="(min-width: 1024px) 34vw, 100vw" className="aspect-[21/9] w-full" />
      <div className="mt-4"><ItemMeta item={item} /></div>
      <Title className="mt-1.5 text-xl font-semibold leading-snug"><Link href={item.href} className={link} lang={item.lang}>{item.title}</Link></Title>
      <p lang={item.lang} className="mt-1.5 line-clamp-2 text-muted">{item.summary}</p>
    </article>
  );
}

function Update({ item, Title }: { item: NewsItem; Title: "h3" | "h4" }) {
  return (
    <article className="group relative -mx-2 grid grid-cols-[6.5rem_1fr] gap-4 px-2 py-5 transition-colors hover:bg-mist sm:grid-cols-[8.5rem_1fr]">
      <Thumb item={item} sizes="136px" className="aspect-4/3 w-full self-start" />
      <div className="min-w-0">
        <ItemMeta item={item} />
        <Title className="mt-1 text-[1.0625rem] font-semibold leading-snug"><Link href={item.href} className={link} lang={item.lang}>{item.title}</Link></Title>
        <p lang={item.lang} className="mt-1 line-clamp-2 text-[0.9375rem] leading-normal text-muted">{item.summary}</p>
      </div>
    </article>
  );
}
