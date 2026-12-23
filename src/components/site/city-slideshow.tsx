"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { cx } from "@/components/ui";
import { nextPhoto, type CityPhoto } from "@/lib/photo-order";

const SECONDS = 6;

/**
 * `shown` is everything that was on screen, followed by the picture that comes next. That one is already in the page,
 * invisible, so that it is loaded when its turn comes.
 */
type State = { shown: string[]; at: number };

/** Pictures of the city that change by themselves, in a different order every time. */
export function CitySlideshow({ photos, start }: { photos: CityPhoto[]; start: string[] }) {
  const { t } = useI18n();
  const [{ shown, at }, setState] = useState<State>({ shown: start, at: 0 });
  const [loaded, setLoaded] = useState<string[]>([]);
  const [broken, setBroken] = useState<string[]>([]);
  const [playing, setPlaying] = useState(false);
  const [held, setHeld] = useState(false);

  const current = photos.find((p) => p.id === shown[at]), many = shown.length > 1;
  const ready = loaded.includes(shown[at + 1]), running = playing && !held && many && ready;

  const forward = () => {
    if (at + 1 >= shown.length) return;
    // The next picture but one is chosen now, unless the visitor went back and it is known already.
    const following = at + 2 < shown.length ? undefined : nextPhoto(photos.filter((p) => !broken.includes(p.id) || p.id === shown[at + 1]), shown);
    setState({ shown: following ? [...shown, following.id] : shown, at: at + 1 });
  };
  const step = (by: 1 | -1) => { setPlaying(false); if (by === 1) forward(); else if (at > 0) setState({ shown, at: at - 1 }); };
  /** A picture that cannot be loaded, for example because it was removed from Facebook, makes room for another one. */
  const replace = (id: string) => {
    if (broken.includes(id)) return;
    const lost = [...broken, id], left = photos.filter((p) => !lost.includes(p.id));
    setBroken(lost);
    setState((s) => {
      const kept = s.shown.filter((x) => x !== id), position = Math.max(0, s.at - s.shown.slice(0, s.at).filter((x) => x === id).length);
      while (kept.length < position + 2) {
        const extra = nextPhoto(left, kept);
        if (!extra || extra.id === kept.at(-1)) break;
        kept.push(extra.id);
      }
      return { shown: kept, at: Math.min(position, Math.max(0, kept.length - 1)) };
    });
  };

  // The pictures move only for visitors who have not asked for reduced motion.
  useEffect(() => {
    const id = setTimeout(() => setPlaying(!matchMedia("(prefers-reduced-motion: reduce)").matches), 800);
    return () => clearTimeout(id);
  }, []);
  useEffect(() => {
    if (!running) return;
    const id = setTimeout(forward, SECONDS * 1000);
    return () => clearTimeout(id);
  });

  if (!current) return null;
  const control = "grid size-12 place-items-center border-l border-white/20 transition-colors hover:bg-white hover:text-navy-950 focus-visible:-outline-offset-4 disabled:cursor-default disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-white";
  return (
    <section
      aria-roledescription={t("carousel")} aria-label={t("Pictures of Rustenburg")} data-city-slideshow className="relative"
      onPointerEnter={(e) => { if (e.pointerType === "mouse") setHeld(true); }} onPointerLeave={() => setHeld(false)}
      onFocus={(e) => { if (e.target.matches(":focus-visible")) setHeld(true); }} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setHeld(false); }}
    >
      <div className="relative isolate aspect-4/3 overflow-hidden lg:aspect-6/5 bg-navy-900">
        {[at - 1, at, at + 1].map((n) => {
          const p = photos.find((x) => x.id === shown[n]);
          return p ? (
            <div key={n} aria-hidden={n !== at} data-photo={p.id} data-current={n === at || undefined} className={cx("city-photo", n === at && "is-on", !p.whole && "city-photo-moves")}>
              {p.whole ? <Image src={p.src} alt="" fill sizes="96px" className="scale-125 object-cover opacity-60 blur-2xl" /> : null}
              <Image src={p.src} alt={n === at ? p.alt : ""} fill sizes="(min-width: 1024px) 48vw, 100vw" className={p.whole ? "object-contain pb-10" : "object-cover"}
                onLoad={() => setLoaded((l) => (l.includes(p.id) ? l : [...l, p.id]))} onError={() => replace(p.id)} />
            </div>
          ) : null;
        })}
      </div>
      <div className="relative z-10 -mt-10 ml-6 flex flex-wrap items-stretch justify-end border-t-4 border-gold-500 bg-navy-900 text-white sm:ml-20 sm:flex-nowrap">
        <div aria-live={running ? "off" : "polite"} className="flex min-h-[6.5rem] min-w-0 basis-full flex-col justify-center px-5 py-4 sm:basis-auto sm:flex-1 sm:px-6">
          <p className="line-clamp-2 text-lg font-semibold leading-snug">{current.title}</p>
          <p className="mt-1 truncate text-sm text-navy-100">
            {current.facebook ? <a href={current.facebook.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 underline decoration-gold-400 underline-offset-4 hover:text-gold-400">{t("On Facebook, {date}", { date: current.facebook.date })}<ArrowUpRight aria-hidden className="size-4" /><span className="sr-only">{t("(opens in a new tab)")}</span></a>
              : current.credit ? t("Photo: {credit}", { credit: current.credit }) : null}
          </p>
        </div>
        {many ? (
          <div className="flex shrink-0 items-stretch max-sm:border-t max-sm:border-white/20 max-sm:basis-full max-sm:justify-end">
            <button type="button" aria-label={playing ? t("Pause the slideshow") : t("Play the slideshow")} onClick={() => setPlaying(!playing)} className={cx(control, "sm:h-full")}>{playing ? <Pause aria-hidden className="size-4" /> : <Play aria-hidden className="size-4" />}</button>
            <button type="button" aria-label={t("Previous picture")} disabled={at === 0} onClick={() => step(-1)} className={cx(control, "sm:h-full")}><ChevronLeft aria-hidden className="size-6" /></button>
            <button type="button" aria-label={t("Next picture")} onClick={() => step(1)} className={cx(control, "sm:h-full")}><ChevronRight aria-hidden className="size-6" /></button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
