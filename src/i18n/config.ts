/**
 * The languages of the public website. To add one:
 * 1. add it here,
 * 2. add its column to every entry in src/i18n/messages (npm run i18n:check lists what is missing),
 * 3. add its month names and number format to src/lib/format.ts,
 * 4. add its code to the check constraint of the translations table.
 */
export const languages = [
  { code: "en", name: "English", htmlLang: "en-ZA", openGraph: "en_ZA" },
  { code: "tn", name: "Setswana", htmlLang: "tn-ZA", openGraph: "tn_ZA" },
  { code: "af", name: "Afrikaans", htmlLang: "af-ZA", openGraph: "af_ZA" },
  { code: "xh", name: "isiXhosa", htmlLang: "xh-ZA", openGraph: "xh_ZA" },
] as const;

export type Locale = (typeof languages)[number]["code"];
export type TranslatedLocale = Exclude<Locale, "en">;
export const defaultLocale: Locale = "en";
export const LOCALE_COOKIE = "rlm-language";

export const isLocale = (value: string | undefined | null): value is Locale => languages.some((l) => l.code === value);
export const languageOf = (locale: Locale) => languages.find((l) => l.code === locale)!;

/** Addresses that have no language: staff pages, files and images. */
const neutral = /^\/(admin|files|images|_next)(\/|$)/;
export const isNeutralPath = (path: string) => neutral.test(path) || /^\/[^/]+\.(ico|png|txt|xml)$/.test(path);

/** "/tenders?page=2" becomes "/tn/tenders?page=2". Other websites, anchors, staff pages and files stay as they are. */
export function localePath(locale: Locale, href: string) {
  if (!href.startsWith("/") || href.startsWith("//") || isNeutralPath(href)) return href;
  if (isLocale(href.split(/[/?#]/)[1])) return href;
  return `/${locale}${href === "/" ? "" : href.replace(/^\/(?=[?#])/, "")}`;
}

/** Splits "/tn/tenders" into its language and "/tenders". */
export function splitLocale(path: string): { locale: Locale | null; path: string } {
  const first = path.split("/")[1];
  return isLocale(first) ? { locale: first, path: path.slice(first.length + 1) || "/" } : { locale: null, path };
}
