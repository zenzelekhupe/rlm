import { describe, expect, it } from "vitest";
import { catalogue, type Entry } from "@/i18n/catalogue";
import { isNeutralPath, languages, localePath, splitLocale } from "@/i18n/config";
import { createTranslator, marksOf } from "@/i18n/translate";
import { formatters } from "@/lib/format";
import { websiteTexts } from "../../scripts/i18n-texts";

const all = Object.values(catalogue).flat();
const translated = languages.filter((l) => l.code !== "en").map((l) => l.code as Exclude<keyof Entry, "en" | "general">);
const interfaceTexts = new Set(catalogue.interface.map((e) => e.en)), fixedTexts = new Set([...catalogue.interface, ...catalogue.pages].map((e) => e.en));

describe("the translation catalogue (npm run i18n:check)", () => {
  it("has every fixed text of the website", () => {
    const missing = [...websiteTexts()].filter(([text, { browser }]) => !(browser ? interfaceTexts : fixedTexts).has(text)).map(([text, { file, browser }]) => `${file}: "${text}" is not in ${browser ? "interface" : "pages"}.json`);
    expect(missing).toEqual([]);
  });
  it("has every text in every language", () => {
    expect(all.flatMap((e) => translated.filter((l) => !e[l]?.trim()).map((l) => `${l}: ${e.en}`))).toEqual([]);
  });
  it("keeps the values and links of the English text", () => {
    expect(all.flatMap((e) => translated.filter((l) => marksOf(e[l]) !== marksOf(e.en)).map((l) => `${l}: ${e.en}`))).toEqual([]);
  });
  it("keeps phone numbers, amounts and years", () => {
    const numbers = (text: string) => (text.match(/\d{3,}/g) ?? []).sort().join(" ");
    expect(all.flatMap((e) => translated.filter((l) => numbers(e[l]) !== numbers(e.en)).map((l) => `${l}: ${e.en}`))).toEqual([]);
  });
  it("lists every text once", () => {
    const seen = new Set<string>();
    expect(all.filter((e) => seen.size === seen.add(e.en).size).map((e) => e.en)).toEqual([]);
  });
  it("lets official text use only entries that were marked as general", () => {
    // A new general entry may appear in tenders, vacancies and notices without approval, so the list is kept short on purpose.
    const general = all.filter((e) => e.general).map((e) => e.en);
    expect(general.length).toBeLessThan(45);
    expect(general.filter((en) => /\b(bid|tender|by-law|Act|council|comment|IDP|section \d)/i.test(en))).toEqual([]);
  });
});

describe("language addresses", () => {
  it("adds and removes the language", () => {
    expect(localePath("tn", "/")).toBe("/tn");
    expect(localePath("af", "/tenders?page=2")).toBe("/af/tenders?page=2");
    expect(localePath("xh", "/en/news")).toBe("/en/news");
    for (const same of ["/admin/login", "/files/notice/1", "/images/logo.png", "https://example.org", "#main", "tel:+27145903111"]) expect(localePath("tn", same)).toBe(same);
    expect(splitLocale("/xh/about/council")).toEqual({ locale: "xh", path: "/about/council" });
    expect(splitLocale("/af")).toEqual({ locale: "af", path: "/" });
    expect(splitLocale("/tenders").locale).toBeNull();
    expect(isNeutralPath("/administration")).toBe(false);
  });
});

describe("the translator", () => {
  const { t, content } = createTranslator({ Hello: "Dumela", "{count} items": "Dintlha di le {count}", "Second line": "Mola wa bobedi" });
  it("fills in values and falls back to English", () => {
    expect(t("{count} items", { count: 3 })).toBe("Dintlha di le 3");
    expect(t("Not translated")).toBe("Not translated");
  });
  it("translates a story as a whole or not at all", () => {
    expect(content("## Hello\n\n- Second line")).toBe("## Dumela\n\n- Mola wa bobedi");
    expect(content("Hello\nNot translated")).toBe("Hello\nNot translated");
  });
  it("writes dates in each language", () => {
    const day = "2026-12-23T08:00:00Z";
    expect(languages.map((l) => formatters(l.code).formatDate(day))).toEqual(["23 December 2026", "23 Sedimonthole 2026", "23 Desember 2026", "23 Disemba 2026"]);
  });
});
