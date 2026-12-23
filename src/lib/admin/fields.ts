import { fromLocalInput } from "@/lib/format";
import type { AdminField } from "@/lib/admin/resources";

export type Values = Record<string, string | number | boolean | null | string[] | { name: string; phone: string; note?: string }[] | { label: string; href: string }[]>;

const isDate = (v: string) => /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v));
const isDateTime = (v: string) => /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(v) && !Number.isNaN(Date.parse(v));
const isHttps = (v: string) => { try { return new URL(v).protocol === "https:"; } catch { return false; } };
/** Links on the site itself start with one slash; everything else must be a full https address. */
const isLink = (v: string) => /^\/(?!\/)\S*$/.test(v) || isHttps(v);
const lines = (v: string) => v.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);

/** Turns a submitted form into a database row and reports every problem by field. */
export function parseFields(fields: AdminField[], form: FormData): { values: Values; errors: Record<string, string> } {
  const values: Values = {}, errors: Record<string, string> = {};
  for (const f of fields) {
    const raw = String(form.get(f.name) ?? "").trim();
    if (f.type === "checkbox") { values[f.name] = form.get(f.name) === "on"; continue; }
    if (!raw) {
      if (f.required) errors[f.name] = `Enter ${f.label.toLowerCase()}.`;
      // Text columns that cannot be null keep an empty string.
      values[f.name] = f.type === "lines" || f.type === "units" || f.type === "links" ? [] : f.type === "textarea" && f.name !== "biography" ? "" : null;
      continue;
    }
    if (f.max && raw.length > f.max) errors[f.name] = `${f.label}: use at most ${f.max} characters.`;
    switch (f.type) {
      case "number": {
        const n = Number(raw.replace(/\s/g, ""));
        if (!Number.isFinite(n) || n < 0) errors[f.name] = `${f.label}: enter a number.`;
        values[f.name] = n;
        break;
      }
      case "date":
        if (!isDate(raw)) errors[f.name] = `${f.label}: enter a valid date.`;
        values[f.name] = raw;
        break;
      case "datetime":
        if (isDateTime(raw)) values[f.name] = fromLocalInput(raw);
        else errors[f.name] = `${f.label}: enter a valid date and time.`;
        break;
      case "select":
        if (!f.options?.some(([v]) => v === raw)) errors[f.name] = `${f.label}: choose an option from the list.`;
        values[f.name] = raw;
        break;
      case "url":
        if (!isHttps(raw)) errors[f.name] = `${f.label}: enter a full address that starts with https://`;
        values[f.name] = raw;
        break;
      case "email":
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw)) errors[f.name] = `${f.label}: enter a valid email address.`;
        values[f.name] = raw;
        break;
      case "lines":
        values[f.name] = lines(raw);
        break;
      case "units": {
        const units = lines(raw).map((l) => { const [name, phone = "", note = ""] = l.split("|").map((x) => x.trim()); return note ? { name, phone, note } : { name, phone }; });
        if (units.some((u) => !u.name || !/^[\d\s+()-]{3,20}$/.test(u.phone))) errors[f.name] = `${f.label}: write each line as name | phone number.`;
        values[f.name] = units;
        break;
      }
      case "links": {
        const links = lines(raw).map((l) => { const [label, href = ""] = l.split("|").map((x) => x.trim()); return { label, href }; });
        if (links.some((x) => !x.label || !isLink(x.href))) errors[f.name] = `${f.label}: write each line as text | address. The address starts with https:// or /.`;
        values[f.name] = links;
        break;
      }
      default:
        values[f.name] = raw;
    }
  }
  return { values, errors };
}

/** Database messages that staff can act on; anything else stays generic. */
export function friendlyError(error: { code?: string; message: string }): string {
  if (error.code === "23505") return "Another record already uses this title or reference number.";
  if (error.code === "42501") return "You do not have permission to do this.";
  if (error.code === "23503") return "This record is still used by other information and cannot be deleted.";
  if (error.code === "P0001") return error.message.endsWith(".") ? error.message : `${error.message}.`;
  if (error.code === "23514") {
    const known: Record<string, string> = {
      tender_closes_after_publication: "The closing date must be on or after the publication date.",
      alert_ends_after_start: "The end must be after the start.", notice_expiry_after_publication: "The notice cannot expire before it is published.",
      published_news_has_date: "Add a publication date.", ward_seat_has_ward: "Enter the ward number for a ward councillor.",
      documents_financial_year_check: "Write the financial year as 2026/27.", contact_has_a_channel: "Enter a phone number or an email address.", resolution_required: "Describe how the complaint was resolved.",
      department_manager_needs_department: "Choose a department for a Department Manager.",
    };
    const match = Object.keys(known).find((k) => error.message.includes(k));
    return match ? known[match] : "One of the values is not allowed. Check the form and try again.";
  }
  return "The change could not be saved. Try again.";
}
