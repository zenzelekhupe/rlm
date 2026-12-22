const zone = "Africa/Johannesburg";
const dayFormat = new Intl.DateTimeFormat("en-ZA", { day: "numeric", month: "long", year: "numeric", timeZone: zone });
const shortFormat = new Intl.DateTimeFormat("en-ZA", { day: "numeric", month: "short", year: "numeric", timeZone: zone });
const timeFormat = new Intl.DateTimeFormat("en-ZA", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: zone });
const partsFormat = new Intl.DateTimeFormat("en-CA", {
  year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: zone,
});

type DateInput = string | Date | null | undefined;

export const formatDate = (value: DateInput) => (value ? dayFormat.format(new Date(value)) : "");
export const formatShortDate = (value: DateInput) => (value ? shortFormat.format(new Date(value)) : "");
export const formatTime = (value: DateInput) => (value ? timeFormat.format(new Date(value)).replace(":", "h") : "");
export const formatDateTime = (value: DateInput) => (value ? `${formatDate(value)}, ${formatTime(value)}` : "");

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

export function closingLabel(value: string, now = new Date()) {
  if (new Date(value) <= now) return "Closed";
  const days = daysUntil(value, now);
  if (days === 0) return "Closes today";
  if (days === 1) return "Closes tomorrow";
  return `${days} days left`;
}

export function formatRand(value: number | null) {
  if (value == null) return null;
  if (value >= 1_000_000) return `R${(value / 1_000_000).toFixed(1).replace(/\.0$/, "")} million`;
  return `R${Math.round(value).toLocaleString("en-ZA")}`;
}

export function formatBytes(bytes: number | null) {
  if (!bytes) return null;
  return bytes >= 1_048_576 ? `${(bytes / 1_048_576).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export const slugify = (text: string) =>
  text.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80).replace(/-+$/, "");

export const telHref = (phone: string) => `tel:${phone.replace(/\s/g, "").replace(/^0/, "+27")}`;
