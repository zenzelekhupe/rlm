import type { Metadata } from "next";
import { AdminHeader } from "@/components/admin/bits";
import { TranslationForm, type TranslationItem } from "@/components/admin/translation-form";
import { Filters, ResultCount } from "@/components/site/filters";
import { EmptyState, Pagination } from "@/components/ui";
import { catalogue, type Entry } from "@/i18n/catalogue";
import { languages, type TranslatedLocale } from "@/i18n/config";
import { requireStaff } from "@/lib/admin/auth";
import { resources } from "@/lib/admin/resources";
import { getStoredTexts } from "@/lib/admin/stored-texts";
import { readPage, readText } from "@/lib/content";
import { publicDb } from "@/lib/supabase/public";
import { staffDb } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Translations" };

const SIZE = 20, PAGE = 1000;
const groups = { official: "Tenders, vacancies and notices", content: "Other stored content", fixed: "Menus, buttons, forms and page text" };
const states = { missing: "Shown in English", machine: "Not checked yet", approved: "Approved" };
const isKey = <T extends object>(set: T, key: string): key is Extract<keyof T, string> => key in set;

async function getApproved(locale: TranslatedLocale) {
  const db = await staffDb(), found = new Map<string, { id: string; text: string }>();
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await db.from("translations").select("id, source, text").eq("locale", locale).order("id").range(from, from + PAGE - 1);
    if (error) throw new Error(error.message);
    for (const row of data) found.set(row.source, row);
    if (data.length < PAGE) return found;
  }
}

export default async function TranslationsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const staff = await requireStaff("translations"), sp = await searchParams;
  const translated = languages.filter((l) => l.code !== "en");
  const language = translated.find((l) => l.code === readText(sp.language)) ?? translated[0], locale = language.code as TranslatedLocale;
  const group = readText(sp.group), state = readText(sp.state), q = readText(sp.q), page = readPage(sp.page);
  const [approved, stored] = await Promise.all([getApproved(locale), getStoredTexts(publicDb)]);

  const known = new Map<string, Entry>([...catalogue.content, ...catalogue.pages, ...catalogue.interface].map((e) => [e.en, e]));
  const make = (source: string, where: string, kind: keyof typeof groups): TranslationItem & { kind: keyof typeof groups } => {
    const entry = known.get(source), person = approved.get(source), legal = kind === "official" && !entry?.general;
    const machine = legal ? undefined : entry?.[locale];
    return { source, where, kind, legal, text: person?.text ?? machine ?? "", approvedId: person?.id, state: person ? "approved" : machine !== undefined ? "machine" : "missing" };
  };
  const tableNames = new Map(resources.map((r) => [r.table as string, r.title.toLowerCase()]));
  const fixed = [...catalogue.interface, ...catalogue.pages], isFixed = new Set(fixed.map((e) => e.en));
  const all = [
    ...stored.filter((x) => x.legal || !isFixed.has(x.source)).map((x) => make(x.source, tableNames.get(x.table) ?? "stored content", x.legal ? "official" : "content")),
    ...fixed.map((e) => make(e.en, "website text", "fixed")),
  ];
  const words = q.toLowerCase();
  const found = all.filter((x) => (!group || x.kind === group) && (!state || x.state === state) && (!words || `${x.source}\n${x.text}`.toLowerCase().includes(words)));
  const total = found.length, items = found.slice((page - 1) * SIZE, page * SIZE), count = (s: string) => all.filter((x) => x.state === s).length;
  const options = (set: object) => Object.entries(set) as [string, string][];
  return (
    <>
      <AdminHeader title="Translations" intro="Correct a translation, or approve one after a fluent speaker has checked it. An approved translation is on the website at once." />
      <p className="mb-6 max-w-4xl border-l-4 border-gold-500 bg-white px-5 py-3">{language.name}: {count("approved")} approved, {count("machine")} not checked yet, {count("missing")} shown in English. Tenders, vacancies and official notices stay in English until you approve a translation here. When someone changes the English text, its old translation is no longer used.</p>
      <div className="border border-line bg-white [&>form]:bg-white">
        <Filters path="/admin/translations" query={q} placeholder="Words in English or in the translation" filters={[
          { name: "language", label: "Language", any: "Setswana", value: locale === "tn" ? "" : locale, options: translated.slice(1).map((l) => [l.code, l.name]) },
          { name: "group", label: "Kind of text", any: "All", value: isKey(groups, group) ? group : "", options: options(groups) },
          { name: "state", label: "State", any: "All", value: isKey(states, state) ? state : "", options: options(states) },
        ]} />
        {items.length ? <ul className="divide-y divide-line border-t border-line">{items.map((x) => <li key={`${locale} ${x.kind} ${x.source} ${x.approvedId ?? ""}`}><TranslationForm item={x} locale={locale} lang={language.htmlLang} language={language.name} canWrite={staff.can("translations", true)} /></li>)}</ul>
          : <div className="p-5"><EmptyState title="Nothing matches your search">Try other words or clear the filters.</EmptyState></div>}
      </div>
      <ResultCount total={total} none="No texts found" one="1 text" many={`${total} texts`} />
      <Pagination page={page} total={total} size={SIZE} path="/admin/translations" params={{ q, language: locale === "tn" ? "" : locale, group, state }} />
    </>
  );
}
