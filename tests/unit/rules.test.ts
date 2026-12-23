import { describe, expect, it, vi } from "vitest";
import { toCsv } from "@/lib/admin/csv";
import { friendlyError, parseFields } from "@/lib/admin/fields";
import { findResource, resources } from "@/lib/admin/resources";
import { closingLabel, daysUntil, formatBytes, formatDateTime, formatRand, fromLocalInput, slugify, telHref, toLocalInput } from "@/lib/format";
import { effectiveTenderStatus } from "@/lib/labels";
import { sniffType } from "@/lib/server-guard";
import { complaintSchema, contactSchema, phone, trackSchema } from "@/lib/validation";

vi.mock("next/headers", () => ({ headers: async () => new Headers() }));

const complaint = { category: "water", ward_number: "", location: "12 Kgabo Street", latitude: "", longitude: "", description: "A pipe has burst in the street.", contact_name: "Test Person", contact_phone: "082 123 4567", contact_email: "", consent: "yes", photos: [] };

describe("dates in South African time", () => {
  it("survives a round trip through the date and time field", () => {
    expect(fromLocalInput("2026-12-22T11:00")).toBe("2026-12-22T09:00:00.000Z");
    expect(toLocalInput("2026-12-22T22:30:00Z")).toBe("2026-12-23T00:30");
    expect(formatDateTime("2026-12-22T09:00:00Z")).toBe("22 December 2026, 11h00");
  });
  it("counts whole days, not hours", () => {
    const now = new Date("2026-12-22T21:30:00Z");
    expect(daysUntil("2026-12-22T22:30:00Z", now)).toBe(1);
    expect(closingLabel("2026-12-22T22:30:00Z", now)).toBe("Closes tomorrow");
    expect(closingLabel("2026-12-22T21:00:00Z", now)).toBe("Closed");
  });
  it("closes a tender at its closing time", () => {
    expect(effectiveTenderStatus({ tender_status: "open", closing_at: "2020-01-01T00:00:00Z" })).toBe("closed");
    expect(effectiveTenderStatus({ tender_status: "cancelled", closing_at: "2020-01-01T00:00:00Z" })).toBe("cancelled");
  });
});

describe("formatting", () => {
  it("formats money, sizes, links and phone numbers", () => {
    expect(formatRand(42_500_000)).toBe("R42.5 million");
    expect(formatRand(null)).toBeNull();
    expect(formatBytes(6_800_000)).toBe("6.5 MB");
    expect(slugify("Kgaswane: Café & Reserve!")).toBe("kgaswane-cafe-reserve");
    expect(telHref("014 590 3111")).toBe("tel:+27145903111");
  });
});

describe("resident forms", () => {
  it("accepts common ways of writing a phone number", () => {
    for (const v of ["082 123 4567", "+27 82 123 4567", "(082) 123-4567", "27821234567"]) expect(phone.parse(v)).toBe("0821234567");
    for (const v of ["12345", "082 123 456", "abc"]) expect(phone.safeParse(v).success).toBe(false);
  });
  it("accepts a valid complaint and requires consent", () => {
    expect(complaintSchema.parse(complaint)).toMatchObject({ ward_number: null, contact_phone: "0821234567" });
    expect(complaintSchema.safeParse({ ...complaint, consent: undefined }).success).toBe(false);
    expect(complaintSchema.safeParse({ ...complaint, category: "bribery" }).success).toBe(false);
    expect(complaintSchema.safeParse({ ...complaint, ward_number: "46" }).success).toBe(false);
  });
  it("rejects photo paths outside the upload folder", () => {
    expect(complaintSchema.safeParse({ ...complaint, photos: ["../documents/x.jpg"] }).success).toBe(false);
  });
  it("normalises tracking references", () => {
    expect(trackSchema.parse({ reference: " rlm-2026-abc2345 ", contact: "0821234567" }).reference).toBe("RLM-2026-ABC2345");
    expect(trackSchema.safeParse({ reference: "' or 1=1", contact: "0821234567" }).success).toBe(false);
  });
  it("requires a real email address on the contact form", () => {
    expect(contactSchema.safeParse({ full_name: "Test", email: "nope", phone: "", subject: "Hello", message: "A long enough message" }).success).toBe(false);
  });
});

describe("uploads", () => {
  const bytes = (...b: number[]) => new Uint8Array([...b, ...Array(16).fill(0)]);
  it("trusts the contents and not the claimed type", () => {
    expect(sniffType(bytes(0xff, 0xd8, 0xff), "application/pdf")).toBe("image/jpeg");
    expect(sniffType(new TextEncoder().encode("%PDF-1.7 rest"), "application/pdf")).toBe("application/pdf");
    expect(sniffType(new TextEncoder().encode("<script>alert(1)</script>"), "image/png")).toBeNull();
    expect(sniffType(bytes(0x50, 0x4b, 3, 4), "image/png")).toBeNull();
  });
});

describe("CSV export", () => {
  it("neutralises formulas and quotes separators", () => {
    expect(toCsv([["=HYPERLINK(1)", "a,b", 'say "hi"', -5, null]])).toBe(`\uFEFF'=HYPERLINK(1),"a,b","say ""hi""",-5,\r\n`);
  });
});

describe("admin editors", () => {
  const form = (o: Record<string, string>) => { const f = new FormData(); Object.entries(o).forEach(([k, v]) => f.set(k, v)); return f; };
  it("reports every missing required field", () => {
    const { errors } = parseFields(findResource("tenders")!.fields, form({}));
    expect(Object.keys(errors)).toEqual(expect.arrayContaining(["reference", "title", "closing_at", "published_on"]));
  });
  it("converts values and rejects unsafe ones", () => {
    const fields = findResource("departments")!.fields;
    const ok = parseFields(fields, form({ name: "Water", code: "W", sort_order: "2", functions: "One\n\n Two ", units: "Faults | 014 590 3222" }));
    expect(ok.errors).toEqual({});
    expect(ok.values).toMatchObject({ functions: ["One", "Two"], units: [{ name: "Faults", phone: "014 590 3222" }], sort_order: 2, is_active: false });
    expect(parseFields(fields, form({ name: "Water", code: "W", sort_order: "0", units: "Faults" })).errors.units).toBeTruthy();
    expect(parseFields(findResource("news")!.fields, form({ source_url: "javascript:alert(1)" })).errors.source_url).toBeTruthy();
    expect(parseFields(findResource("news")!.fields, form({ status: "hacked" })).errors.status).toBeTruthy();
  });
  it("only defines fields and columns that make sense together", () => {
    for (const r of resources) {
      expect(new Set(r.fields.map((f) => f.name)).size).toBe(r.fields.length);
      // A fixed list, such as the wards, may show a title that staff cannot change.
      expect(r.fixed || r.fields.some((f) => f.name === r.titleField)).toBe(true);
      if (r.fields.some((f) => f.type === "image" || f.type === "pdf")) expect(r.folder).toBeTruthy();
    }
  });
  it("explains database errors without leaking details", () => {
    expect(friendlyError({ code: "23505", message: "duplicate key" })).toMatch(/already uses/);
    expect(friendlyError({ code: "XX000", message: "secret internals" })).not.toMatch(/secret/);
  });
});
