import "server-only";
import content from "./messages/content.json";
import browser from "./messages/interface.json";
import pages from "./messages/pages.json";
import { languages, type Locale, type TranslatedLocale } from "./config";
import type { Messages } from "./translate";

/** general: may also be used in tenders, vacancies and notices, because it is not legal text (for example "3 years"). */
export type Entry = { en: string; general?: boolean } & Record<TranslatedLocale, string>;
/** interface: also sent to the browser. pages: fixed page text. content: text stored in the database. */
export const catalogue = { interface: browser as Entry[], pages: pages as Entry[], content: content as Entry[] };

const pick = (entries: Entry[], locale: Locale): Messages => (locale === "en" ? {} : Object.fromEntries(entries.map((e) => [e.en, e[locale]])));
const table = (entries: Entry[]) => Object.fromEntries(languages.map((l) => [l.code, pick(entries, l.code)])) as Record<Locale, Messages>;

/** What tenders, vacancies and notices may take from the catalogue. Everything else in them needs an approved translation. */
export const generalMessages = table([...catalogue.content, ...catalogue.pages, ...catalogue.interface].filter((e) => e.general));
export const browserMessages = table(catalogue.interface);
export const allMessages = table([...catalogue.content, ...catalogue.pages, ...catalogue.interface]);
