import "server-only";
import type { AdminField } from "@/lib/admin/resources";
import { toLocalInput } from "@/lib/format";

/** Turns a database row, or nothing for a new record, into the strings a form shows. */
export function formValues(fields: AdminField[], row?: Record<string, unknown>): Record<string, string> {
  return Object.fromEntries(fields.map((f) => {
    if (!row) {
      if (f.initial !== undefined) return [f.name, String(f.initial)];
      if (f.required && f.name.startsWith("published")) return [f.name, toLocalInput(new Date()).slice(0, f.type === "date" ? 10 : 16)];
      if (f.name === "starts_at" && f.group) return [f.name, toLocalInput(new Date())];
      return [f.name, ""];
    }
    const v = row[f.name];
    if (v === null || v === undefined) return [f.name, ""];
    if (f.type === "datetime") return [f.name, toLocalInput(String(v))];
    if (f.type === "lines") return [f.name, (v as string[]).join("\n")];
    if (f.type === "units") return [f.name, (v as { name: string; phone: string; note?: string }[]).map((u) => [u.name, u.phone, u.note].filter(Boolean).join(" | ")).join("\n")];
    if (f.type === "links") return [f.name, (v as { label: string; href: string }[]).map((l) => `${l.label} | ${l.href}`).join("\n")];
    return [f.name, String(v)];
  }));
}
