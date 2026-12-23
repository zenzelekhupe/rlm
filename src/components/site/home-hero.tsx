"use client";

import Image from "next/image";
import Link from "@/i18n/link";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Arc, LinkButton } from "@/components/ui";
import { useI18n } from "@/i18n/client";

export type Announcement = { label: string; title: string; href: string; date: string };

const photos = [
  { src: "/images/magaliesberg-mist.jpg", position: "object-[50%_62%]" },
  { src: "/images/municipal/road-roller.jpg", position: "object-[62%_60%]" },
  { src: "/images/municipal-offices.jpg", position: "object-[50%_40%]" },
  { src: "/images/plein-street.jpg", position: "object-[50%_45%]" },
  { src: "/images/municipal/meeting-room.jpg", position: "object-[50%_45%]" },
];

export function HomeHero({ title, intro, announcements }: { title: string; intro: string; announcements: Announcement[] }) {
  const { t } = useI18n();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const count = announcements.length;
  const step = (by: number) => { setPlaying(false); setIndex((i) => i + by); };
  const wrapIndex = (n: number) => ((index % n) + n) % n;

  // Rotation starts only for visitors who have not asked for reduced motion.
  useEffect(() => {
    const id = setTimeout(() => setPlaying(!matchMedia("(prefers-reduced-motion: reduce)").matches), 1000);
    return () => clearTimeout(id);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setIndex((i) => i + 1), 8000);
    return () => clearInterval(id);
  }, [playing]);

  const current = count ? announcements[wrapIndex(count)] : null;
  const photo = wrapIndex(photos.length);
  return (
    <section aria-label={t("Welcome")} className="relative isolate overflow-hidden bg-navy-950 text-white">
      {photos.map((p, i) => (
        <Image key={p.src} src={p.src} alt="" fill priority={i === 0} loading={i === 0 ? undefined : "lazy"} sizes="100vw" quality={75}
          className={`-z-10 object-cover transition-opacity duration-1000 ${p.position} ${i === photo ? "opacity-100" : "opacity-0"}`} />
      ))}
      <div aria-hidden className="absolute inset-0 -z-10 bg-navy-950/20" />
      <div aria-hidden className="absolute inset-y-0 left-0 -z-10 w-full bg-linear-to-r from-navy-950/85 to-transparent md:w-4/5" />
      <div className="wrap relative flex min-h-[36rem] flex-col justify-end pb-44 pt-20 md:min-h-[43rem] md:pb-52">
        <h1 className="max-w-3xl text-[2.6rem] font-semibold leading-[1.04] sm:text-6xl lg:text-7xl">{title}</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-white md:text-xl">{intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <LinkButton href="/about" variant="gold">{t("Explore municipality")}</LinkButton>
          <LinkButton href="/services" variant="outlineLight">{t("Municipal services")}</LinkButton>
        </div>
        {current ? (
          <div role="group" aria-label={t("Announcements")} className="mt-12 flex max-w-2xl items-stretch border-l-4 border-gold-400 bg-navy-950/85 lg:absolute lg:bottom-52 lg:right-[clamp(1.25rem,4vw,3rem)] lg:mt-0 lg:w-[29rem]">
            <div aria-live={playing ? "off" : "polite"} className="min-w-0 flex-1 px-5 py-4">
              <p className="text-sm text-navy-100">{current.label}, {current.date}</p>
              <Link href={current.href} className="mt-0.5 line-clamp-3 font-semibold leading-snug underline-offset-4 hover:underline">{current.title}</Link>
            </div>
            <div className="flex shrink-0 flex-col justify-center border-l border-white/20 sm:flex-row sm:items-center">
              <button type="button" aria-label={t("Previous announcement")} onClick={() => step(-1)} className="grid size-11 place-items-center hover:text-gold-400"><ChevronLeft aria-hidden className="size-5" /></button>
              <button type="button" aria-label={playing ? t("Pause announcements") : t("Play announcements")} onClick={() => setPlaying(!playing)} className="grid size-11 place-items-center hover:text-gold-400">{playing ? <Pause aria-hidden className="size-4" /> : <Play aria-hidden className="size-4" />}</button>
              <button type="button" aria-label={t("Next announcement")} onClick={() => step(1)} className="grid size-11 place-items-center hover:text-gold-400"><ChevronRight aria-hidden className="size-5" /></button>
            </div>
          </div>
        ) : null}
      </div>
      <Arc />
    </section>
  );
}
