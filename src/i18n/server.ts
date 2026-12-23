import "server-only";
import type { Metadata } from "next";
import { locale as rootLocale } from "next/root-params";
import { cache } from "react";
import { formatters } from "@/lib/format";
import { publicDb } from "@/lib/supabase/public";
import { allMessages, browserMessages, generalMessages } from "./catalogue";
import { legalTables, translatedColumns, type TranslatedTable } from "./columns";
import { defaultLocale, isLocale, localePath, type Locale } from "./config";
import { createTranslator, msg, type Messages } from "./translate";

/** The language in the address of the current page. */
export const getLocale = cache(async (): Promise<Locale> => {
  const value = await rootLocale();
  return isLocale(value) ? value : defaultLocale;
});

const PAGE = 1000;
/** Translations that a person approved under Admin > Translations. They replace the ones in the catalogue. */
export const getApproved = cache(async (locale: Locale): Promise<Messages> => {
  if (locale === "en") return {};
  const found: Messages = {};
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await publicDb.from("translations").select("source, text").eq("locale", locale).order("id").range(from, from + PAGE - 1);
    // The website stays readable with the catalogue alone, so this is logged and not shown to visitors.
    if (error) { console.error("translations could not be read", error.message); return found; }
    for (const row of data) found[row.source] = row.text;
    if (data.length < PAGE) return found;
  }
});

/** The interface texts that components in the browser need. */
export async function getBrowserMessages(locale: Locale): Promise<Messages> {
  const base = browserMessages[locale], approved = await getApproved(locale);
  return Object.fromEntries(Object.entries(base).map(([en, text]) => [en, approved[en] ?? text]));
}

export const getI18n = cache(async () => {
  const locale = await getLocale();
  const approved = await getApproved(locale);
  const messages = Object.keys(approved).length ? { ...allMessages[locale], ...approved } : allMessages[locale];
  const translator = createTranslator(messages);
  const format = formatters(locale);
  /** Hundreds of archived tenders have this sentence with another date, so the date is not part of the catalogue. */
  const closing = (text: string) => {
    const date = /^Closing date shown on the official website: (\d{1,2} [A-Z][a-z]+ \d{4})\.$/.exec(text)?.[1];
    return date ? translator.t(msg("Closing date shown on the official website: {date}."), { date: format.formatDate(new Date(`${date} 12:00 UTC`).toISOString()) }) : undefined;
  };
  const content = <T extends string | null | undefined>(text: T): T => (locale !== "en" && text && messages[text] === undefined ? closing(text) as T : undefined) ?? translator.content(text);
  /** True when a visitor who chose another language is about to read English. */
  const inEnglish = (text: string | null | undefined) => {
    if (locale === "en" || !text || !/\p{L}{2}/u.test(text)) return false;
    // Legal text can be shown in English although the same words are translated elsewhere.
    return messages[text] === undefined ? content(text) === text : messages[text] !== text;
  };

  type Row = Record<string, unknown>;
  type Translate = (text: string) => string;
  const official: Translate = createTranslator({ ...generalMessages[locale], ...approved }).content;
  const deep = (value: unknown, translate: Translate): unknown => {
    if (typeof value === "string") return translate(value);
    if (Array.isArray(value)) return value.map((v) => deep(v, translate));
    if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, k === "name" || k === "note" || k === "label" ? deep(v, translate) : v]));
    return value;
  };
  /** Translates the text columns of database rows. Code that compares names has to do so before this. */
  function rows<T extends Row>(table: TranslatedTable, list: T[]): T[] {
    if (locale === "en") return list;
    const columns = translatedColumns[table];
    const translate = legalTables.includes(table) ? official : content;
    return list.map((row) => ({ ...row, ...Object.fromEntries(columns.filter((c) => c in row).map((c) => [c, deep(row[c], c === "departments" ? content : translate)])) }));
  }
  const row = <T extends Row>(table: TranslatedTable, value: T | null | undefined): T | undefined => (value ? rows(table, [value])[0] : undefined);
  /** English texts whose translation contains the words, so that visitors can search stored text in their own language. */
  const englishFor = (words: string) => (locale === "en" || !words ? [] : Object.entries(messages)
    .filter(([en, text]) => en.length < 160 && text.toLowerCase().includes(words.toLowerCase())).slice(0, 25).map(([en]) => en));

  return {
    locale, ...translator, content, ...format, rows, row, inEnglish, englishFor,
    /** For the lang attribute, so that screen readers pronounce English text correctly. */
    langOf: (text: string | null | undefined) => (inEnglish(text) ? "en-ZA" : undefined),
    path: (href: string) => localePath(locale, href),
  };
});

/** Page title and description in the language of the visitor. */
export const pageMetadata = (title: string, description?: string, extra?: Metadata) => async (): Promise<Metadata> => {
  const { t } = await getI18n();
  return { title: t(title), description: description && t(description), ...extra };
};
