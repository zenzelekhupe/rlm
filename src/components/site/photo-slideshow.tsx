"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { cx } from "@/components/ui";
import type { MunicipalPhoto } from "@/content/municipal-photos";
import { useI18n } from "@/i18n/client";

const SECONDS = 6;

/** Photos with captions that follow each other. It waits while someone points at it or uses it, and never starts for visitors who asked for less motion. The caller translates the texts. */
export function PhotoSlideshow({ label, photos, sizes, className }: { label: string; photos: MunicipalPhoto[]; sizes: string; className?: string }) {
  const { t } = useI18n();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [held, setHeld] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const running = playing && !held;
  const go = (to: number) => { setPlaying(false); setIndex((to + photos.length) % photos.length); };

  useEffect(() => {
    const id = setTimeout(() => setPlaying(!matchMedia("(prefers-reduced-motion: reduce)").matches), 800);
    return () => clearTimeout(id);
  }, []);
  useEffect(() => {
    if (!running) return;
    const id = setTimeout(() => setIndex((i) => (i + 1) % photos.length), SECONDS * 1000);
    return () => clearTimeout(id);
  }, [running, index, photos.length]);

  const control = "grid size-12 shrink-0 place-items-center border-l border-white/20 transition-colors hover:bg-white hover:text-navy-950 focus-visible:-outline-offset-4";
  return (
    <section
      aria-roledescription={t("carousel")} aria-label={label} data-photos className={cx("bg-navy-900 text-white", className)}
      onPointerEnter={(e) => { if (e.pointerType === "mouse") setHeld(true); }} onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setHeld(false); }}
      onTouchStart={(e) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
      onTouchEnd={(e) => {
        if (!touch.current) return;
        const x = e.changedTouches[0].clientX - touch.current.x, y = e.changedTouches[0].clientY - touch.current.y;
        if (Math.abs(x) > 50 && Math.abs(x) > Math.abs(y) * 1.5) go(index + (x < 0 ? 1 : -1));
      }}
    >
      <div aria-live={running ? "off" : "polite"} className="grid">
        {photos.map((p, i) => (
          <figure key={p.src} role="group" aria-roledescription={t("slide")} aria-label={t("{n} of {total}", { n: i + 1, total: photos.length })} data-slide inert={i !== index}
            className={cx("col-start-1 row-start-1 flex min-w-0 flex-col transition-[opacity,visibility] duration-700", i === index ? "opacity-100" : "invisible opacity-0")}>
            <div className="relative aspect-3/2 overflow-hidden"><Image src={p.src} alt={p.alt} fill sizes={sizes} className="object-cover" style={{ objectPosition: p.focus }} /></div>
            <figcaption className="px-5 pb-3 pt-4 text-lg font-semibold leading-snug">{p.caption}</figcaption>
          </figure>
        ))}
      </div>
      <div className="flex items-center border-t border-white/20">
        <p aria-hidden className="tabular flex-1 px-5 text-sm text-navy-100">{index + 1} / {photos.length}</p>
        <button type="button" aria-label={playing ? t("Pause the slideshow") : t("Play the slideshow")} onClick={() => setPlaying(!playing)} className={control}>{playing ? <Pause aria-hidden className="size-4" /> : <Play aria-hidden className="size-4" />}</button>
        <button type="button" aria-label={t("Previous photo")} onClick={() => go(index - 1)} className={control}><ChevronLeft aria-hidden className="size-6" /></button>
        <button type="button" aria-label={t("Next photo")} onClick={() => go(index + 1)} className={control}><ChevronRight aria-hidden className="size-6" /></button>
      </div>
    </section>
  );
}
