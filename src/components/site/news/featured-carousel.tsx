"use client";

import Image from "next/image";
import Link from "@/i18n/link";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Arcs, FilePhotoLabel, ItemMeta } from "@/components/site/news/bits";
import { T, useI18n } from "@/i18n/client";
import { buttonClass, cx } from "@/components/ui";
import type { NewsItem } from "@/lib/news-types";

const SECONDS = 6;

/** The large slideshow. It turns every six seconds, stops while someone points at it or uses it, and never starts for visitors who asked for less motion. */
export function FeaturedCarousel({ items, level = 3, priority }: { items: NewsItem[]; level?: 2 | 3; priority?: boolean }) {
  const { t } = useI18n();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [held, setHeld] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const many = items.length > 1, running = playing && !held && many;
  const go = (to: number) => { setPlaying(false); setIndex((to + items.length) % items.length); };

  useEffect(() => {
    const id = setTimeout(() => setPlaying(!matchMedia("(prefers-reduced-motion: reduce)").matches), 800);
    return () => clearTimeout(id);
  }, []);
  useEffect(() => {
    if (!running) return;
    const id = setTimeout(() => setIndex((i) => (i + 1) % items.length), SECONDS * 1000);
    return () => clearTimeout(id);
  }, [running, index, items.length]);

  if (!items.length) return null;
  const control = "grid size-12 shrink-0 place-items-center transition-colors hover:bg-white hover:text-navy-950 focus-visible:-outline-offset-4";
  return (
    <section
      aria-roledescription={t("carousel")} aria-label={t("Featured stories")} data-carousel className="flex h-full flex-col bg-navy-900 text-white shadow-[0_24px_48px_-28px_rgb(7_21_48/0.55)]"
      onPointerEnter={(e) => { if (e.pointerType === "mouse") setHeld(true); }} onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setHeld(false); }}
      onTouchStart={(e) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
      onTouchEnd={(e) => {
        if (!touch.current || !many) return;
        const x = e.changedTouches[0].clientX - touch.current.x, y = e.changedTouches[0].clientY - touch.current.y;
        if (Math.abs(x) > 50 && Math.abs(x) > Math.abs(y) * 1.5) go(index + (x < 0 ? 1 : -1));
      }}
    >
      {/* All slides share one grid cell, so the tallest one sets the height and nothing jumps. */}
      <div aria-live={running ? "off" : "polite"} className="grid flex-1">
        {items.map((item, i) => (
          <div key={item.id} role="group" aria-roledescription={t("slide")} aria-label={t("{n} of {total}", { n: i + 1, total: items.length })} data-slide inert={i !== index}
            className={cx("col-start-1 row-start-1 min-w-0 transition-[opacity,visibility] duration-700", i === index ? "opacity-100" : "invisible opacity-0")}>
            <Slide item={item} level={level} eager={i === 0 && priority} />
          </div>
        ))}
      </div>
      {many ? (
        <div className="flex items-stretch border-t border-white/20">
          <div className="flex min-w-0 flex-1 items-center gap-1 px-3 sm:gap-2 sm:px-5">
            {items.map((item, i) => (
              <button key={item.id} type="button" aria-label={t("Show story {n}: {title}", { n: i + 1, title: item.title })} aria-current={i === index} onClick={() => go(i)} className="group/dot flex h-12 min-w-6 max-w-16 flex-1 items-center focus-visible:-outline-offset-4">
                <span className="relative block h-1 w-full overflow-hidden bg-white/35 group-hover/dot:bg-white/70">
                  {i === index ? <span key={String(running)} className={cx("absolute inset-0 origin-left bg-gold-400", running && "news-progress")} style={running ? { animationDuration: `${SECONDS}s` } : undefined} /> : null}
                </span>
              </button>
            ))}
          </div>
          <button type="button" aria-label={playing ? t("Pause the slideshow") : t("Play the slideshow")} onClick={() => setPlaying(!playing)} className={cx(control, "border-l border-white/20")}>{playing ? <Pause aria-hidden className="size-4" /> : <Play aria-hidden className="size-4" />}</button>
          <button type="button" aria-label={t("Previous story")} onClick={() => go(index - 1)} className={cx(control, "border-l border-white/20")}><ChevronLeft aria-hidden className="size-6" /></button>
          <button type="button" aria-label={t("Next story")} onClick={() => go(index + 1)} className={cx(control, "border-l border-white/20")}><ChevronRight aria-hidden className="size-6" /></button>
        </div>
      ) : null}
    </section>
  );
}

function Slide({ item, level, eager }: { item: NewsItem; level: 2 | 3; eager?: boolean }) {
  const { t } = useI18n();
  const H = `h${level}` as "h2" | "h3", p = item.photo;
  const text = (
    <>
      <ItemMeta item={item} light />
      <H className="mt-3 text-[1.7rem] font-semibold leading-[1.12] tracking-tight sm:text-4xl xl:text-[2.75rem]"><Link href={item.href} className="decoration-gold-400 decoration-2 underline-offset-[0.18em] after:absolute after:inset-0 hover:underline" lang={item.lang}>{item.title}</Link></H>
      <p lang={item.lang} className="mt-4 line-clamp-4 max-w-xl font-serif text-lg leading-relaxed text-navy-100">{item.summary}</p>
      <Link href={item.href} aria-label={t("Read more: {title}", { title: item.title })} className={buttonClass("gold", "relative mt-6 w-fit")}><T text="Read More" /></Link>
    </>
  );
  const image = (className: string, sizes: string) => <Image src={p!.src} alt={p!.archive ? "" : p!.alt} fill priority={eager} sizes={sizes} className={cx("object-cover", className)} />;

  // A portrait stands beside the headline.
  if (p?.portrait) return (
    <article className="relative isolate grid h-full sm:grid-cols-[1.15fr_1fr]">
      <Arcs className="text-gold-400 opacity-10" />
      <div className="relative aspect-square sm:order-2 sm:aspect-auto sm:min-h-[36rem]">{image("object-top", "(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 100vw")}</div>
      <div className="flex flex-col justify-end p-6 sm:p-9">{text}</div>
    </article>
  );
  // Without a photo the headline is the cover.
  if (!p) return (
    <article className="relative isolate flex h-full min-h-[24rem] flex-col justify-end p-6 sm:min-h-[36rem] sm:p-10"><Arcs className="text-gold-400 opacity-15" />{text}</article>
  );
  // A wide photo fills the slide on larger screens and sits above the text on a phone.
  return (
    <article className="relative isolate flex h-full flex-col sm:min-h-[36rem] sm:justify-end">
      <div className="relative aspect-4/3 grow sm:absolute sm:inset-0 sm:-z-10 sm:aspect-auto">
        {image("", "(min-width: 1024px) 60vw, 100vw")}
        <div aria-hidden className="absolute inset-0 hidden bg-linear-to-t from-navy-950 from-15% via-navy-950/80 via-45% to-transparent to-85% sm:block" />
        {p.archive ? <FilePhotoLabel className="absolute right-0 top-0" /> : null}
      </div>
      <div className="flex flex-col p-6 sm:p-9 sm:pt-52">{text}</div>
    </article>
  );
}
