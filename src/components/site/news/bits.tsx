import Image from "next/image";
import { Briefcase, CalendarDays, Gavel, HardHat, Megaphone, Newspaper } from "lucide-react";
import { cx, DemoBadge } from "@/components/ui";
import { T } from "@/i18n/client";
import { newsCategoryLabel } from "@/lib/labels";
import type { NewsItem, NewsKind } from "@/lib/news-types";

const icons = { news: Newspaper, notice: Megaphone, project: HardHat, event: CalendarDays, vacancy: Briefcase, tender: Gavel };
const tones: Record<NewsKind, string> = {
  news: "bg-navy-900 text-gold-400", notice: "bg-navy-900 text-gold-400", project: "bg-navy-100 text-navy-800",
  event: "bg-gold-100 text-gold-700", vacancy: "bg-gold-400 text-navy-950", tender: "bg-navy-800 text-white",
};

export function KindIcon({ kind, className }: { kind: NewsKind; className?: string }) {
  const Icon = icons[kind];
  return <Icon aria-hidden strokeWidth={1.4} className={className} />;
}

/** The photo of an item, or a plain tile with a symbol when there is none. The parent sets the size. */
export function Thumb({ item, sizes, className, zoom = true }: { item: NewsItem; sizes: string; className?: string; zoom?: boolean }) {
  const p = item.photo;
  return (
    <div className={cx("relative isolate overflow-hidden", p ? "bg-navy-100" : tones[item.kind], className)}>
      {p ? <Image src={p.src} alt={p.archive ? "" : p.alt} fill sizes={sizes} className={cx("object-cover", p.portrait && "object-top", zoom && "transition-transform duration-500 group-hover:scale-[1.04]")} />
        : <><Arcs /><KindIcon kind={item.kind} className="absolute left-1/2 top-1/2 size-9 -translate-x-1/2 -translate-y-1/2" /></>}
    </div>
  );
}

/** Curves from the municipal logo, for covers and tiles without a photo. */
export function Arcs({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" className={cx("absolute inset-0 -z-10 size-full", className ?? "opacity-30")} fill="none" stroke="currentColor">
      <path d="M-20 290C90 190 280 160 420 230" strokeWidth="3" /><path d="M-20 240C100 120 290 100 420 180" strokeWidth="2" /><path d="M-20 180C110 50 300 40 420 130" strokeWidth="1" />
    </svg>
  );
}

export function ItemMeta({ item, light, hideCategory }: { item: NewsItem; light?: boolean; hideCategory?: boolean }) {
  return (
    <p className={cx("flex flex-wrap items-center gap-x-3 gap-y-1 text-sm", light ? "text-navy-100" : "text-muted")}>
      {hideCategory ? null : <span className={cx("font-semibold", light ? "text-gold-400" : "text-gold-700")}><T text={newsCategoryLabel(item.category)} /></span>}
      {item.dateLabel ? (item.date ? <time dateTime={item.date.slice(0, 10)}>{item.dateLabel}</time> : <span>{item.dateLabel}</span>) : null}
      {item.status ? <span className={cx("font-semibold", light ? "text-white" : item.status.open ? "text-success" : "text-ink")}>{item.status.label}</span> : null}
      {item.demo ? <DemoBadge /> : null}
    </p>
  );
}

export const FilePhotoLabel = ({ className }: { className?: string }) => <span className={cx("bg-navy-950/75 px-2 py-0.5 text-xs text-white", className)}><T text="File photo" /></span>;
