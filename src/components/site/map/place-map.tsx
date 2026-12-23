"use client";

import { BookOpen, Building2, Car, HeartPulse, Landmark, LocateFixed, MapPin, Navigation, Pause, Phone, Play, Recycle, Shield, Trees, Trophy, UsersRound, type LucideIcon } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { cx } from "@/components/ui";
import { directionsTo, placeGroups, towns, type PlaceGroup } from "@/content/places";
import { useI18n } from "@/i18n/client";
import { msg } from "@/i18n/translate";
import { telHref } from "@/lib/format";
import { cluster, dots, fit, isInside, kilometres, placeLabels, project, roads, type Point, type Size, type View } from "./geometry";

export type MapPlace = Point & { id: string; name: string; label?: string; group: PlaceGroup; approximate?: boolean; detail?: string; address?: string; phone?: string; hours?: string };

const icons: Record<PlaceGroup, LucideIcon> = { emergency: Shield, health: HeartPulse, licensing: Car, office: Building2, government: Landmark, library: BookOpen, hall: UsersRound, sport: Trophy, park: Trees, waste: Recycle };
const views = {
  all: { label: msg("Whole municipality"), lat: -25.702, lon: 27.324, span: 0.9 },
  city: { label: msg("In and around the city"), lat: -25.625, lon: 27.245, span: 0.235 },
  centre: { label: msg("City centre"), lat: -25.6715, lon: 27.2425, span: 0.05 },
} satisfies Record<string, View & { label: string }>;
type ViewName = keyof typeof views;

const GAP = 13;
/** Two pins closer than this many pixels become one, so that each keeps a target that a finger can hit. */
const APART = 30;
const sameSpot = (a: Point, b: Point) => Math.hypot(a.lat - b.lat, a.lon - b.lon) < 0.0004;

/** Shows places on a dotted map of the municipality. `tour` lights them up one after the other. */
export function PlaceMap({ title, places, tour = false, filters = false, children }: { title: string; places: MapPlace[]; tour?: boolean; filters?: boolean; children?: ReactNode }) {
  const { t, locale } = useI18n();
  const box = useRef<HTMLDivElement>(null), card = useRef<HTMLDivElement>(null);
  // Until the map is measured it is laid out for a small phone, so that no pins overlap on any screen.
  const [size, setSize] = useState<Size>({ width: 320, height: 384 });
  const [view, setView] = useState<View>(views.all);
  const [group, setGroup] = useState<PlaceGroup | "">("");
  const [active, setActive] = useState<string | null>(null);
  const [moving, setMoving] = useState(false);
  const [touring, setTouring] = useState(tour);
  const [seen, setSeen] = useState(false);
  const [me, setMe] = useState<Point | null>(null);
  const [message, setMessage] = useState("");

  const shown = useMemo(() => {
    const list = places.filter((p) => !group || p.group === group);
    return me ? [...list].sort((a, b) => kilometres(me, a) - kilometres(me, b)) : list;
  }, [places, group, me]);
  const groups = useMemo(() => (Object.keys(placeGroups) as PlaceGroup[]).map((g) => [g, places.filter((p) => p.group === g).length] as const).filter(([, n]) => n), [places]);
  const current = places.find((p) => p.id === active) ?? null;

  useEffect(() => {
    const element = box.current!;
    const resize = new ResizeObserver(([entry]) => setSize({ width: entry.contentRect.width, height: entry.contentRect.height }));
    // Nothing moves for visitors who asked for less motion, or while the map is off the screen.
    const watch = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold: 0.25 });
    resize.observe(element); watch.observe(element);
    const id = setTimeout(() => setMoving(!matchMedia("(prefers-reduced-motion: reduce)").matches), 0);
    return () => { resize.disconnect(); watch.disconnect(); clearTimeout(id); };
  }, []);
  useEffect(() => {
    if (!moving || !touring || !seen) return;
    const id = setInterval(() => setActive((now) => places[(places.findIndex((p) => p.id === now) + 1) % places.length]?.id ?? null), 3200);
    return () => clearInterval(id);
  }, [moving, touring, seen, places]);

  const drawn = useMemo(() => ({ ...dots(view, size, GAP), roads: roads(view, size) }), [view, size]);
  const pins = useMemo(() => cluster(shown, view, size, APART).filter((p) => p.x > 8 && p.y > 8 && p.x < size.width - 8 && p.y < size.height - 8), [shown, view, size]);
  const named = !filters || view.span < 0.12;
  const labels = useMemo(() => {
    const items = named
      ? pins.filter((p) => p.members.length === 1).map((p) => ({ id: p.members[0].id, text: (filters ? undefined : p.members[0].label) ?? p.members[0].name, x: p.x, y: p.y }))
      : towns.map(([text, lat, lon]) => ({ id: text, text, ...project({ lat, lon }, view, size) })).filter((p) => p.x > 0 && p.y > 0 && p.x < size.width && p.y < size.height);
    const spots = placeLabels(items, pins, size, 14);
    return items.flatMap(({ id, text }) => { const spot = spots.get(id); return spot ? [{ id, text, ...spot }] : []; });
  }, [named, filters, pins, view, size]);
  const here = me && project(me, view, size);

  function choose(place: MapPlace) {
    setTouring(false);
    setActive(place.id);
    // On a phone the details are below the map and above the list.
    requestAnimationFrame(() => card.current?.scrollIntoView({ block: "nearest" }));
    const at = project(place, view, size), visible = at.x > 20 && at.y > 20 && at.x < size.width - 20 && at.y < size.height - 20;
    const alone = !pins.some((p) => p.members.includes(place) && p.members.some((m) => !sameSpot(m, place)));
    if (visible && alone) return;
    // Close enough to part this place from its nearest neighbour.
    const nearest = Math.min(...shown.filter((p) => !sameSpot(p, place)).map((p) => Math.hypot(p.lat - place.lat, (p.lon - place.lon) * 0.9)));
    setView({ lat: place.lat, lon: place.lon, span: Math.min(0.235, Math.max(0.012, (nearest * size.height) / (APART * 1.5))) });
  }
  function open(members: MapPlace[]) {
    if (members.every((m) => sameSpot(m, members[0])) || view.span <= 0.0121) return choose(members[0]);
    setTouring(false);
    setView(fit(members, size));
  }
  function filter(next: PlaceGroup | "") {
    setGroup(next); setTouring(false);
    if (current && next && current.group !== next) setActive(null);
    setView(views.all);
  }
  function locate() {
    setTouring(false);
    if (!navigator.geolocation) return setMessage(t("Your browser can't share your location."));
    setMessage(t("Looking for your location…"));
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      const from = { lat: coords.latitude, lon: coords.longitude }, list = places.filter((p) => !group || p.group === group);
      const nearest = list.reduce((a, b) => (kilometres(from, b) < kilometres(from, a) ? b : a));
      setMe(from); setActive(nearest.id);
      setView(isInside(from) ? fit([from, nearest], size, 0.03) : views.all);
      setMessage(t("Nearest to you: {name}. Distances are in a straight line.", { name: nearest.name }));
    }, () => setMessage(t("We could not get your location. Allow it in your browser, or choose a place from the list.")), { timeout: 10_000, maximumAge: 300_000 });
  }

  const distance = (p: Point) => (me ? `${kilometres(me, p).toLocaleString(locale === "en" ? "en-ZA" : `${locale}-ZA`, { maximumFractionDigits: 1 })} km` : null);
  const names = (Object.keys(views) as ViewName[]).filter((v) => filters || v !== "centre");
  const beside = current ? places.filter((p) => p.id !== current.id && sameSpot(p, current)) : [];
  const Icon = current ? icons[current.group] : MapPin;

  return (
    <section aria-label={title} className="bg-navy-950 text-white">
      <div className="wrap grid gap-x-14 gap-y-8 py-16 md:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <div className="min-w-0 lg:col-start-1 lg:row-start-1">
          <h2 className="text-3xl font-semibold leading-tight md:text-[2.6rem]">{title}</h2>
          {children}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button type="button" onClick={locate} className="inline-flex min-h-12 items-center gap-2 rounded-xs bg-gold-400 px-5 py-2.5 font-semibold leading-tight text-navy-950 transition-colors hover:bg-white"><LocateFixed aria-hidden className="size-5" />{tour ? t("Find the library nearest to me") : t("Find the place nearest to me")}</button>
          </div>
          <p role="status" className={cx("text-navy-100", message && "mt-3")}>{message}</p>
          {filters ? (
            <div role="group" aria-label={t("Type of place")} className="place-map-list -mx-5 mt-6 flex gap-2 overflow-x-auto px-5 py-1 sm:mx-0 sm:flex-wrap sm:px-0">
              {[["", places.length] as const, ...groups].map(([g, n]) => { const GroupIcon = g ? icons[g] : MapPin; return <button key={g} type="button" aria-pressed={group === g} onClick={() => filter(g)} className={cx("inline-flex min-h-11 shrink-0 whitespace-nowrap items-center gap-2 rounded-xs border px-3 py-1.5 text-sm font-semibold transition-colors", group === g ? "border-gold-400 bg-gold-400 text-navy-950" : "border-white/30 text-white hover:border-white")}><GroupIcon aria-hidden className="size-4" />{g ? t(placeGroups[g]) : t("All places")}<span className="tabular font-normal">{n}</span></button>; })}
            </div>
          ) : null}
        </div>

        <div className="min-w-0 lg:sticky lg:top-28 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
          <div className="flex items-start justify-between gap-2">
            <div role="group" aria-label={t("Part of the map")} className="flex flex-wrap gap-1">
              {names.map((v) => { const on = view.lat === views[v].lat && view.span === views[v].span; return <button key={v} type="button" aria-pressed={on} onClick={() => { setTouring(false); setView(views[v]); }} className={cx("min-h-11 rounded-xs px-3.5 py-1.5 text-sm font-semibold transition-colors", on ? "bg-gold-400 text-navy-950" : "text-navy-100 hover:bg-white/10 hover:text-white")}>{t(views[v].label)}</button>; })}
            </div>
            <button type="button" onClick={() => { setMoving(!moving); if (!moving && tour) setTouring(true); }} aria-label={moving ? t("Stop the movement on the map") : t("Start the movement on the map")} className="grid size-11 shrink-0 place-items-center rounded-xs text-navy-100 hover:bg-white/10 hover:text-white">{moving ? <Pause aria-hidden className="size-4" /> : <Play aria-hidden className="size-4" />}</button>
          </div>
          <div ref={box} data-moving={moving && seen} className="place-map relative mt-3 aspect-5/6 w-full select-none overflow-hidden">
            <svg key={`${view.lat} ${view.lon} ${view.span}`} aria-hidden viewBox={`0 0 ${size.width} ${size.height}`} className="place-map-land absolute inset-0 size-full" fill="none" strokeLinecap="round">
              <path d={drawn.land} stroke="#1b3a68" strokeWidth={GAP * 0.66} strokeDasharray={`0 ${GAP}`} />
              <path d={drawn.town} stroke="#b98a2c" strokeWidth={GAP * 0.66} strokeDasharray={`0 ${GAP}`} />
              <path d={drawn.roads.other} stroke="#b9c6da" strokeOpacity={0.22} strokeWidth={1.25} strokeLinejoin="round" />
              <path d={drawn.roads.main} stroke="#b9c6da" strokeOpacity={0.5} strokeWidth={1.75} strokeLinejoin="round" />
            </svg>
            {labels.map((l) => <span key={l.id} aria-hidden style={{ left: `${(l.left / size.width) * 100}%`, top: `${(l.top / size.height) * 100}%` }} className={cx("place-map-label pointer-events-none absolute whitespace-nowrap px-0.5 text-[0.8125rem] font-semibold leading-[18px]", l.id === active ? "text-gold-400" : named ? "text-white" : "text-navy-100")}>{l.text}</span>)}
            {pins.map(({ x, y, members }, i) => {
              const first = members[0], on = members.some((m) => m.id === active), many = members.length > 1, Mark = icons[first.group];
              const urgent = !many && first.group === "emergency";
              return (
                <button key={first.id} type="button" aria-pressed={many ? undefined : on} onClick={() => open(members)}
                  aria-label={many ? t("{count} places: {names}", { count: members.length, names: members.slice(0, 3).map((m) => m.name).join(", ") + (members.length > 3 ? "…" : "") }) : first.approximate ? t("{name}, approximate position", { name: first.name }) : first.name}
                  title={many ? undefined : first.name} style={{ left: `${(x / size.width) * 100}%`, top: `${(y / size.height) * 100}%`, ["--delay" as string]: `${(i * 0.37) % 2.6}s` }}
                  className={cx("place-map-pin absolute grid size-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 text-xs font-bold leading-none", on && "is-on z-20",
                    on ? "border-white bg-gold-400 text-navy-950" : urgent ? "border-white bg-danger text-white" : many ? "border-gold-400 bg-navy-950 text-white" : first.approximate ? "border-dashed border-white bg-navy-950 text-white" : "border-navy-950 bg-white text-navy-900")}>
                  {many ? members.length : <Mark aria-hidden className="size-3.5" strokeWidth={2.5} />}
                </button>
              );
            })}
            {here && here.x > 0 && here.y > 0 && here.x < size.width && here.y < size.height ? <span style={{ left: here.x, top: here.y }} className="pointer-events-none absolute z-10 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-white bg-[#3f8cff]"><span className="sr-only">{t("You are here")}</span></span> : null}
          </div>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[0.8125rem] text-navy-200">
            <li className="flex items-center gap-2"><span aria-hidden className="size-2.5 rounded-full bg-[#b98a2c]" />{t("Towns and villages")}</li>
            <li className="flex items-center gap-2"><span aria-hidden className="size-4 rounded-full border-2 border-dashed border-white" />{t("Approximate position")}</li>
            <li className="flex items-center gap-2"><span aria-hidden className="grid size-4 place-items-center rounded-full border border-gold-400 text-[0.625rem] font-bold text-white">3</span>{t("Several places: choose to zoom in")}</li>
          </ul>
          <p className="mt-2 text-xs text-navy-200">{t("Map data:")}{" "}<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer" className="underline hover:text-white">© OpenStreetMap contributors<span className="sr-only">{" "}{t("(opens in a new tab)")}</span></a>, <a href="https://docs.overturemaps.org/attribution/" target="_blank" rel="noreferrer" className="underline hover:text-white">Overture Maps Foundation<span className="sr-only">{" "}{t("(opens in a new tab)")}</span></a></p>
        </div>

        <div className="min-w-0 lg:col-start-1 lg:row-start-2">
          <div ref={card} aria-live={touring ? "off" : "polite"} className="min-h-60 scroll-mb-6 scroll-mt-28 border-l-4 border-gold-400 bg-navy-900 p-5 sm:p-6">
            {current ? (
              <>
                <p className="flex items-center gap-2 text-sm text-navy-200"><Icon aria-hidden className="size-4 text-gold-400" />{current.detail ?? t(placeGroups[current.group])}{distance(current) ? <span className="tabular">· {distance(current)}</span> : null}</p>
                <h3 className="mt-1 text-2xl font-semibold leading-snug">{current.name}</h3>
                {current.address ? <p className="mt-1 text-navy-100">{current.address}</p> : null}
                {current.hours ? <p className="mt-1 text-sm text-navy-100">{current.hours}</p> : null}
                <div className="mt-4 flex flex-wrap gap-3">
                  <a href={directionsTo(current)} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-xs bg-gold-400 px-5 py-2 font-semibold leading-tight text-navy-950 transition-colors hover:bg-white"><Navigation aria-hidden className="size-4" />{t("Get directions")}<span className="sr-only">: {current.name} {t("(opens in a new tab)")}</span></a>
                  {current.phone ? <a href={telHref(current.phone)} className="tabular inline-flex min-h-11 items-center gap-2 rounded-xs border border-white/70 px-5 py-2 font-semibold leading-tight transition-colors hover:bg-white hover:text-navy-950"><Phone aria-hidden className="size-4" />{current.phone}</a> : null}
                </div>
                {current.approximate ? <p className="mt-3 text-sm text-gold-400">{t("This position is approximate. Phone or ask locally before you travel far.")}</p> : null}
                {beside.length ? <p className="mt-3 text-sm text-navy-100">{t("Also here:")}{" "}{beside.map((p, i) => <span key={p.id}>{i ? ", " : ""}<button type="button" onClick={() => choose(p)} className="font-semibold text-white underline underline-offset-4 hover:text-gold-400">{p.name}</button></span>)}</p> : null}
              </>
            ) : <><MapPin aria-hidden className="size-7 text-gold-400" /><p className="mt-3 text-lg font-semibold">{t("Choose a pin or a name")}</p><p className="mt-1 max-w-md text-navy-100">{t("You see the address, the telephone number and a button for directions from where you are.")}</p></>}
          </div>

          <ul className={cx("mt-4 grid gap-2 sm:grid-cols-2", filters && "place-map-list max-h-80 overflow-y-auto pr-1")}>
            {shown.map((p) => (
              <li key={p.id}><button type="button" aria-pressed={p.id === active} onClick={() => choose(p)} className={cx("flex size-full min-h-11 items-center gap-3 border px-3.5 py-2 text-left leading-snug transition-colors", p.id === active ? "border-gold-400 bg-white/10" : "border-white/20 hover:border-white/60")}>
                <span aria-hidden className={cx("size-2.5 shrink-0 rounded-full", p.id === active ? "bg-white" : p.group === "emergency" ? "bg-[#e5675c]" : "bg-gold-500")} /><span className="min-w-0 flex-1">{tour ? p.label ?? p.name : p.name}</span>{me ? <span className="tabular shrink-0 text-sm text-navy-200">{distance(p)}</span> : null}
              </button></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
