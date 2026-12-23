import Image from "next/image";
import Link from "@/i18n/link";
import type { ReactNode } from "react";
import { cx, RichText } from "@/components/ui";
import { linksOf, mediaUrl, type PageLink, type Statistic, type Unit } from "@/lib/content";
import type { Tables } from "@/lib/database.types";
import { telHref } from "@/lib/format";
import { getI18n } from "@/i18n/server";

/** Opens other websites in a new tab and says so to screen readers. */
export async function SmartLink({ href, className = "text-link", children }: { href: string; className?: string; children: ReactNode }) {
  const { t } = await getI18n();
  if (/^https?:\/\//.test(href)) return <a href={href} target="_blank" rel="noreferrer" className={className}>{children}<span className="sr-only">{" "}{t("(opens in a new tab)")}</span></a>;
  return <Link href={href} className={className}>{children}</Link>;
}

export function LinkList({ links, className }: { links: PageLink[]; className?: string }) {
  if (!links.length) return null;
  return <ul className={cx("space-y-2.5", className)}>{links.map((l) => <li key={l.href}><SmartLink href={l.href}>{l.label}</SmartLink></li>)}</ul>;
}

export async function ConfirmNote({ children }: { children?: ReactNode }) {
  const { t } = await getI18n();
  return <p className="mt-2 max-w-xl border-l-2 border-gold-500 pl-3 text-sm text-muted"><strong className="font-semibold text-gold-700">{t("To be confirmed.")}</strong> {children}</p>;
}

/** Tells visitors who chose another language why they are about to read English. */
export async function EnglishNote({ text, official }: { text: string | null | undefined; official?: boolean }) {
  const { t, inEnglish } = await getI18n();
  if (!inEnglish(text)) return null;
  return (
    <p className="mb-8 max-w-[44rem] border-l-4 border-gold-500 bg-mist px-5 py-4">
      {official ? t("This is an official text, so it is shown in English, as the municipality published it. If you need help to understand it, phone 014 590 3111.") : t("This text is available in English only.")}
    </p>
  );
}

/** Name and phone pairs, with an optional note under the name. */
export function PhoneList({ items, className }: { items: Unit[]; className?: string }) {
  return (
    <ul className={cx("border-t border-line", className)}>
      {items.map((u) => (
        <li key={u.name + u.phone} className="flex items-baseline justify-between gap-6 border-b border-line py-3.5">
          <span>{u.name}{u.note ? <span className="block text-sm text-muted">{u.note}</span> : null}</span>
          <a href={telHref(u.phone)} className="tabular text-link whitespace-nowrap">{u.phone}</a>
        </li>
      ))}
    </ul>
  );
}

/** One managed text block: heading, text, links and an optional photograph. */
export async function ContentSection({ section: s, level = 2, className }: { section: Tables<"content_sections">; level?: 2 | 3; className?: string }) {
  const { t } = await getI18n();
  const H = level === 2 ? "h2" : "h3";
  return (
    <section className={className}>
      <H className={level === 2 ? "text-2xl font-semibold leading-tight md:text-3xl" : "text-xl font-semibold leading-snug"}>{s.title}</H>
      {s.image_path ? <Image src={mediaUrl(s.image_path)!} alt={s.image_alt ?? ""} width={1000} height={560} sizes="(min-width: 1024px) 50vw, 100vw" className="mt-6 aspect-16/9 w-full object-cover" /> : null}
      <RichText text={s.body} className="mt-4 max-w-[44rem] text-lg leading-relaxed" />
      <LinkList links={linksOf(s)} className="mt-5" />
      {s.needs_confirmation && !s.source ? <ConfirmNote>{t("Phone the municipality before you rely on this.")}</ConfirmNote> : null}
    </section>
  );
}

/** Text blocks in two columns that fill up one after the other, so that short blocks leave no gaps. */
export function SectionColumns({ sections, className }: { sections: Tables<"content_sections">[]; className?: string }) {
  if (!sections.length) return null;
  return <div className={cx("gap-x-16 lg:columns-2", className)}>{sections.map((s) => <ContentSection key={s.id} section={s} className="mb-14 break-inside-avoid" />)}</div>;
}

const sources = (rows: Statistic[]) => [...new Set(rows.map((r) => r.source?.replace(/\.$/, "")).filter(Boolean))].join("; ");
export async function SourceLine({ rows, className }: { rows: Statistic[]; className?: string }) {
  const { t } = await getI18n();
  const text = sources(rows);
  return text ? <p className={cx("mt-3 text-sm text-muted", className)}>{t("Source: {source}.", { source: text })}</p> : null;
}

/** Large figures in a ruled row. */
export function FigureRow({ rows, className }: { rows: Statistic[]; className?: string }) {
  if (!rows.length) return null;
  return (
    <dl className={cx("grid grid-cols-2 border-y-2 border-navy-900 lg:grid-cols-4", className)}>
      {rows.map((r) => (
        <div key={r.id} className="flex flex-col-reverse justify-end border-line px-5 py-7 even:border-l lg:not-first:border-l max-lg:nth-[n+3]:border-t">
          <dt className="mt-1 text-muted">{r.label}</dt><dd className="tabular text-2xl font-semibold leading-tight sm:text-4xl">{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** A table whose rows carry a bar, so that the numbers stay readable without the drawing. */
export async function BarTable({ caption, rows, labelHeading, valueHeading }: { caption: string; rows: Statistic[]; labelHeading: string; valueHeading: string }) {
  const { t } = await getI18n();
  const max = Math.max(...rows.map((r) => r.amount ?? 0), 1);
  return (
    <table className="w-full border-t border-line text-left">
      <caption className="pb-4 text-left text-xl font-semibold">{caption}</caption>
      <thead className="sr-only"><tr><th scope="col">{labelHeading}</th><th scope="col">{valueHeading}</th></tr></thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.id} className="border-b border-line align-top">
            <th scope="row" className="w-2/5 py-2.5 pr-4 font-normal">{r.label}{r.note ? <span className="block text-sm text-muted">{r.note}</span> : null}{r.needs_confirmation ? <span className="block text-sm font-semibold text-gold-700">{t("To be confirmed")}</span> : null}</th>
            <td className="py-2.5"><span className="flex items-center gap-3"><span className="tabular w-24 shrink-0 text-right font-semibold">{r.value}</span><span className="h-3 flex-1"><span aria-hidden className="block h-full rounded-r-[2px] bg-navy-800" style={{ width: `${Math.max(1.5, ((r.amount ?? 0) / max) * 100)}%` }} /></span></span></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
