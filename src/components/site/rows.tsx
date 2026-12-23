import Link from "@/i18n/link";
import { Clock, TriangleAlert } from "lucide-react";
import type { Tables } from "@/lib/database.types";
import { closingLabel, daysUntil } from "@/lib/format";
import { alertServices, alertSeverities, effectiveTenderStatus, tenderStatuses } from "@/lib/labels";
import { Badge, DemoBadge, type Tone } from "@/components/ui";
import { getI18n } from "@/i18n/server";

export async function DateBlock({ value }: { value: string }) {
  const { formatShortDate } = await getI18n();
  const [day, month, year] = formatShortDate(value).split(" ");
  return (
    <time dateTime={value} className="tabular flex w-16 shrink-0 flex-col border-l-[3px] border-gold-500 pl-3 leading-tight">
      <span className="text-2xl font-semibold">{day}</span><span className="text-sm text-muted">{month} {year}</span>
    </time>
  );
}

type NoticeRow = Pick<Tables<"notices">, "slug" | "title" | "category" | "published_on" | "is_demo" | "notice_number">;
export async function NoticeItem({ notice: n }: { notice: NoticeRow }) {
  const { t, langOf } = await getI18n();
  return (
    <li className="group relative flex gap-5 py-5">
      <DateBlock value={n.published_on} />
      <div>
        <h3 className="text-lg font-semibold leading-snug"><Link href={`/notices/${n.slug}`} className="decoration-gold-500 decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline" lang={langOf(n.title)}>{n.title}</Link></h3>
        <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted">{t(n.category)}{n.notice_number ? `, ${t("notice {number}", { number: n.notice_number })}` : ""}{n.is_demo ? <DemoBadge /> : null}</p>
      </div>
    </li>
  );
}

const tenderTones: Record<string, Tone> = { open: "success", closed: "neutral", under_evaluation: "gold", awarded: "navy", cancelled: "danger" };
export async function TenderStatus({ tender }: { tender: Pick<Tables<"tenders">, "tender_status" | "closing_at"> }) {
  const { t } = await getI18n();
  const s = effectiveTenderStatus(tender);
  return <Badge tone={tenderTones[s]}>{t(tenderStatuses[s])}</Badge>;
}

export async function Countdown({ closing }: { closing: string }) {
  const { t } = await getI18n();
  const label = closingLabel(closing);
  const soon = label !== "Closed" && daysUntil(closing) <= 7;
  return <span className={`inline-flex items-center gap-1.5 text-sm font-semibold ${label === "Closed" ? "text-muted" : soon ? "text-danger" : "text-success"}`}><Clock aria-hidden className="size-4" />{t(label, { days: daysUntil(closing) })}</span>;
}

type TenderListItem = Pick<Tables<"tenders">, "id" | "reference" | "title" | "closing_at" | "tender_status" | "is_demo"> & { departments: { name: string } | null };
export async function TenderItem({ tender }: { tender: TenderListItem }) {
  const { t, formatDateTime, langOf } = await getI18n();
  return (
    <li className="group relative grid gap-x-8 gap-y-3 py-6 md:grid-cols-[1fr_15rem]">
      <div>
        <p className="flex flex-wrap items-center gap-2 text-sm text-muted"><span className="tabular font-semibold text-ink">{tender.reference}</span>{tender.departments?.name}{tender.is_demo ? <DemoBadge /> : null}</p>
        <h3 className="mt-1 text-lg font-semibold leading-snug"><Link href={`/tenders/${tender.id}`} className="decoration-gold-500 decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline" lang={langOf(tender.title)}>{tender.title}</Link></h3>
      </div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 md:flex-col md:items-start">
        <div className="flex items-center gap-3"><TenderStatus tender={tender} />{effectiveTenderStatus(tender) === "open" ? <Countdown closing={tender.closing_at} /> : null}</div>
        <p className="tabular text-sm text-muted">{t("Closing {date}", { date: formatDateTime(tender.closing_at) })}</p>
      </div>
    </li>
  );
}

export async function AlertItem({ alert: a }: { alert: Tables<"service_alerts"> }) {
  const { t, formatDateTime } = await getI18n();
  const urgent = a.severity === "emergency" || a.severity === "disruption";
  return (
    <li className={`border-l-4 bg-white px-5 py-4 ${urgent ? "border-danger" : "border-gold-500"}`}>
      <div className="flex flex-wrap items-center gap-2">
        <TriangleAlert aria-hidden className={`size-4 ${urgent ? "text-danger" : "text-gold-700"}`} />
        <span className="text-sm font-semibold">{t(alertServices[a.service])}: {t(alertSeverities[a.severity]).toLowerCase()}</span>
        {a.is_demo ? <DemoBadge /> : null}
      </div>
      <h3 className="mt-1.5 text-lg font-semibold leading-snug">{a.title}</h3>
      <p className="mt-1 text-muted">{a.message}</p>
      <p className="mt-2 text-sm text-muted">{a.affected_areas ? `${a.affected_areas}. ` : ""}{a.ends_at ? t("From {start} until {end}.", { start: formatDateTime(a.starts_at), end: formatDateTime(a.ends_at) }) : t("From {start}.", { start: formatDateTime(a.starts_at) })}</p>
    </li>
  );
}
