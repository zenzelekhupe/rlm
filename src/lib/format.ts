import type { Locale } from "@/i18n/config";
import { msg } from "@/i18n/translate";

const zone = "Africa/Johannesburg";
const dayFormat = new Intl.DateTimeFormat("en-ZA", { day: "numeric", month: "long", year: "numeric", timeZone: zone });
const shortFormat = new Intl.DateTimeFormat("en-ZA", { day: "numeric", month: "short", year: "numeric", timeZone: zone });
const timeFormat = new Intl.DateTimeFormat("en-ZA", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: zone });
const partsFormat = new Intl.DateTimeFormat("en-CA", {
  year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: zone,
});

type DateInput = string | Date | null | undefined;

/** Month names are listed here because browsers do not all know Setswana and isiXhosa. */
const months: Record<Exclude<Locale, "en">, { long: string[]; short: string[] }> = {
  tn: {
    long: ["Ferikgong", "Tlhakole", "Mopitlwe", "Moranang", "Motsheganong", "Seetebosigo", "Phukwi", "Phatwe", "Lwetse", "Diphalane", "Ngwanatsele", "Sedimonthole"],
    short: ["Fer", "Tlh", "Mop", "Mor", "Mot", "See", "Phu", "Pha", "Lwe", "Dip", "Ngw", "Sed"],
  },
  af: {
    long: ["Januarie", "Februarie", "Maart", "April", "Mei", "Junie", "Julie", "Augustus", "September", "Oktober", "November", "Desember"],
    short: ["Jan", "Feb", "Mrt", "Apr", "Mei", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Des"],
  },
  xh: {
    long: ["Janyuwari", "Februwari", "Matshi", "Epreli", "Meyi", "Juni", "Julayi", "Agasti", "Septemba", "Okthobha", "Novemba", "Disemba"],
    short: ["Jan", "Feb", "Mat", "Epr", "Mey", "Jun", "Jul", "Aga", "Sep", "Okt", "Nov", "Dis"],
  },
};
const million: Record<Locale, string> = { en: "million", tn: "milione", af: "miljoen", xh: "yezigidi" };

function localDay(value: string | Date, locale: Locale, size: "long" | "short") {
  if (locale === "en") return (size === "long" ? dayFormat : shortFormat).format(new Date(value));
  const p = Object.fromEntries(partsFormat.formatToParts(new Date(value)).map((x) => [x.type, x.value]));
  return `${Number(p.day)} ${months[locale][size][Number(p.month) - 1]} ${p.year}`;
}

export const formatDate = (value: DateInput, locale: Locale = "en") => (value ? localDay(value, locale, "long") : "");
export const formatShortDate = (value: DateInput, locale: Locale = "en") => (value ? localDay(value, locale, "short") : "");
export const formatTime = (value: DateInput) => (value ? timeFormat.format(new Date(value)).replace(":", "h") : "");
export const formatDateTime = (value: DateInput, locale: Locale = "en") => (value ? `${formatDate(value, locale)}, ${formatTime(value)}` : "");

/** `2026-12-22T14:30` in South African time, for <input type="datetime-local">. */
export function toLocalInput(value: DateInput) {
  if (!value) return "";
  const p = Object.fromEntries(partsFormat.formatToParts(new Date(value)).map((x) => [x.type, x.value]));
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
}
/** South Africa has no daylight saving time, so the offset is fixed. */
export const fromLocalInput = (value: string) => new Date(`${value}:00+02:00`).toISOString();

export function daysUntil(value: string, now = new Date()) {
  const day = (d: Date) => Math.floor((d.getTime() + 2 * 3_600_000) / 86_400_000);
  return day(new Date(value)) - day(now);
}

/** The text still has {days} in it, so that it can be translated. */
export function closingLabel(value: string, now = new Date()) {
  if (new Date(value) <= now) return msg("Closed");
  const days = daysUntil(value, now);
  if (days === 0) return msg("Closes today");
  if (days === 1) return msg("Closes tomorrow");
  return msg("{days} days left");
}

export function formatRand(value: number | null, locale: Locale = "en") {
  if (value == null) return null;
  if (value >= 1_000_000) {
    const amount = (value / 1_000_000).toFixed(1).replace(/\.0$/, "");
    return `R${locale === "af" ? amount.replace(".", ",") : amount} ${million[locale]}`;
  }
  return `R${Math.round(value).toLocaleString("en-ZA")}`;
}

/** The date and money formats of one language. Pages get them from getI18n() or useI18n(). */
export const formatters = (locale: Locale) => ({
  formatDate: (value: DateInput) => formatDate(value, locale),
  formatShortDate: (value: DateInput) => formatShortDate(value, locale),
  formatDateTime: (value: DateInput) => formatDateTime(value, locale),
  formatRand: (value: number | null) => formatRand(value, locale),
});

export function formatBytes(bytes: number | null) {
  if (!bytes) return null;
  return bytes >= 1_048_576 ? `${(bytes / 1_048_576).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export const slugify = (text: string) =>
  text.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80).replace(/-+$/, "");

export const telHref = (phone: string) => `tel:${phone.replace(/\s/g, "").replace(/^0/, "+27")}`;
