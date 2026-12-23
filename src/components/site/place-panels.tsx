"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { ArrowRight, Flag, Landmark, MapPin, Mountain, PawPrint, ShoppingBag, Smile, TentTree, type LucideIcon } from "lucide-react";
import { Arcs } from "@/components/site/news/bits";
import Link, { useI18n } from "@/i18n/client";

export type Place = { slug: string; name: string; type: string; summary: string; location: string | null; image: string | null; alt: string; outside: boolean; directions: string };

/** Keyed by the English type, because the name of the type is translated. */
const icons: Record<string, LucideIcon> = { Nature: Mountain, Wildlife: PawPrint, Holiday: TentTree, Family: Smile, Entertainment: Smile, Sport: Flag, Shopping: ShoppingBag, Heritage: Landmark, Culture: Landmark };

/**
 * A row of tall photo panels. One is open; the others are narrow, with the name written upwards.
 * Pointing at a panel, tapping it or moving to it with the keyboard opens it. On a phone the panels are stacked.
 */
export function PlacePanels({ places, label, priority }: { places: Place[]; label: string; priority?: boolean }) {
  const { t } = useI18n();
  const [open, setOpen] = useState(0);
  const id = useId(), list = useRef<HTMLUListElement>(null), hover = useRef<ReturnType<typeof setTimeout>>(undefined), settle = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => { clearTimeout(hover.current); clearTimeout(settle.current); }, []);

  const show = (i: number) => {
    if (i === open) return;
    setOpen(i);
    clearTimeout(settle.current);
    // In the stacked layout one panel closes and another grows, which can leave the chosen one partly off the screen.
    if (matchMedia("(min-width: 64rem)").matches) return;
    settle.current = setTimeout(() => {
      const panel = list.current?.children[i], box = panel?.getBoundingClientRect();
      if (box && (box.top < 80 || box.bottom > innerHeight)) panel?.scrollIntoView({ block: "start" });
    }, 520);
  };

  return (
    <ul ref={list} aria-label={label} className="place-panels" data-many={places.length > 5 || undefined}>
      {places.map((p, i) => {
        const active = i === open, Icon = icons[p.type] ?? MapPin;
        return (
          <li key={p.slug} data-open={active} className="place-panel"
            onPointerEnter={(e) => { if (e.pointerType === "mouse") hover.current = setTimeout(() => show(i), 90); }} onPointerLeave={() => clearTimeout(hover.current)}>
            {p.image ? <Image src={p.image} alt={p.alt} fill priority={priority && i === 0} sizes="(min-width: 1024px) 50vw, 100vw" className="place-photo" />
              : <><Arcs className="text-gold-400 opacity-40" /><Icon aria-hidden strokeWidth={1} className="place-icon" /></>}
            <div aria-hidden className="place-shade" />
            <h3 className="place-tab"><button type="button" aria-expanded={active} aria-disabled={active} aria-controls={`${id}-${i}`} onClick={() => show(i)} onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) show(i); }}><span>{p.name}</span></button></h3>
            <div id={`${id}-${i}`} inert={!active} className="place-body">
              <div className="place-body-inner">
                <p className="text-sm font-semibold text-gold-400">{p.location}</p>
                <p aria-hidden className="mt-2 text-3xl font-semibold leading-[1.1] tracking-tight md:text-4xl">{p.name}</p>
                <p className="mt-3 max-w-lg text-[1.0625rem] leading-relaxed text-navy-100">{p.summary}</p>
                {p.outside ? <p className="mt-2 text-sm text-navy-200">{t("Outside the municipal area")}</p> : null}
                <p className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
                  <Link href={`/tourism/${p.slug}`} aria-label={`${t("About this place")}: ${p.name}`} className="place-link">{t("About this place")}<ArrowRight aria-hidden className="size-4" /></Link>
                  <a href={p.directions} target="_blank" rel="noreferrer" aria-label={t("Directions to {name} (opens in a new tab)", { name: p.name })} className="place-link place-link-quiet">{t("Directions")}</a>
                </p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
