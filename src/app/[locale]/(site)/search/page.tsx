import Link from "@/i18n/link";
import { Form } from "@/i18n/client";
import type { TranslatedTable } from "@/i18n/columns";
import { ResultCount } from "@/components/site/filters";
import { Badge, buttonClass, EmptyState, PageHeader } from "@/components/ui";
import { navigation } from "@/content/navigation";
import { must, readText } from "@/lib/content";
import { getContacts, getDepartments, getServices } from "@/i18n/content";
import { publicDb } from "@/lib/supabase/public";
import { getI18n, pageMetadata } from "@/i18n/server";

export const generateMetadata = pageMetadata("Search");

type Result = { kind: string; title: string; summary: string | null; href: string; dated: string | null };
const pages = [...navigation, ...navigation.flatMap((n) => n.children ?? [])]
  .filter((n, i, all) => n.href !== "/" && !n.href.includes("?") && all.findIndex((x) => x.href === n.href) === i);
/** The database searches the English text. This finds the translated services, departments and other content. */
async function translatedResults(has: (text: string) => boolean): Promise<Result[]> {
  const { t, rows, locale } = await getI18n();
  if (locale === "en") return [];
  const read = async <T extends TranslatedTable>(table: T, select: string) => rows(table, must(await publicDb.from(table as "news").select(select)) as unknown as Record<string, string>[]);
  const [services, departments, contacts, attractions, news, notices] = await Promise.all([
    getServices(), getDepartments(), getContacts(), read("attractions", "slug, name, summary, description"), read("news", "slug, title, summary, body, published_at"), read("notices", "slug, title, summary, body, published_on"),
  ]);
  return [
    ...services.filter((s) => has(`${s.name} ${s.summary} ${s.intro} ${s.body}`)).map((s) => ({ kind: "Service", title: s.name, summary: s.summary, href: `/services/${s.slug}`, dated: null })),
    ...departments.filter((d) => has(`${d.name} ${d.summary} ${d.functions.join(" ")}`)).map((d) => ({ kind: "Department", title: d.name, summary: d.summary, href: `/departments/${d.slug}`, dated: null })),
    ...contacts.filter((c) => has(`${c.name} ${c.note ?? ""} ${t(c.topic)}`)).map((c) => ({ kind: "Contact", title: c.name, summary: [c.phone, c.email].filter(Boolean).join(", "), href: `/contact/directory?${new URLSearchParams({ topic: c.topic })}`, dated: null })),
    ...attractions.filter((a) => has(`${a.name} ${a.summary} ${a.description}`)).map((a) => ({ kind: "Attraction", title: a.name, summary: a.summary, href: `/tourism/${a.slug}`, dated: null })),
    ...news.filter((n) => has(`${n.title} ${n.summary} ${n.body}`)).map((n) => ({ kind: "News", title: n.title, summary: n.summary, href: `/news/${n.slug}`, dated: n.published_at })),
    ...notices.filter((n) => has(`${n.title} ${n.summary} ${n.body}`)).map((n) => ({ kind: "Notice", title: n.title, summary: n.summary, href: `/notices/${n.slug}`, dated: n.published_on })),
  ];
}

export default async function SearchPage({ searchParams }: PageProps<"/[locale]/search">) {
  const { t, content, formatDate } = await getI18n();
  const q = readText((await searchParams).q);
  let results: Result[] = [];
  if (q.length >= 2) {
    const words = q.toLowerCase().split(/\s+/);
    const has = (text: string) => words.every((w) => text.toLowerCase().includes(w));
    const [found, translated] = await Promise.all([publicDb.rpc("search_site", { p_query: q }), translatedResults(has)]);
    results = [
      ...pages.filter((p) => has(`${p.label} ${t(p.label)} ${"keywords" in p ? p.keywords : ""}`)).map((p) => ({ kind: "Page", title: t(p.label), summary: null, href: p.href, dated: null })),
      ...translated.slice(0, 40),
      ...must(found).map((r) => {
        const ward = /^Ward (\d+) councillor$/.exec(r.summary ?? "");
        return { ...r, title: content(r.title), summary: ward ? t("Ward {number} councillor", { number: ward[1] }) : content(r.summary) };
      }),
    ].filter((r, i, all) => all.findIndex((x) => x.href === r.href && x.title === r.title) === i);
  }
  return (
    <>
      <PageHeader title={t("Search")} crumbs={[{ label: t("Search") }]}>
        <Form action="/search" role="search" className="mt-7 flex max-w-2xl gap-0"><label htmlFor="page-search" className="sr-only">{t("Search the website")}</label><input id="page-search" name="q" type="search" defaultValue={q} key={q} required minLength={2} maxLength={100} placeholder={t("Search services, contacts and documents")} className="field min-h-13! rounded-r-none text-lg" /><button className={buttonClass("gold", "rounded-l-none")}>{t("Search")}</button></Form>
      </PageHeader>
      <div className="wrap mt-2">
        {q ? <ResultCount total={results.length} none={t("No results found")} one={t("1 result")} many={t("{count} results", { count: results.length })} /> : <p className="mt-6 text-lg text-muted">{t("Type at least two letters to search services, documents, contacts, councillors, facilities, news, notices, tenders and vacancies.")}</p>}
        {results.length ? <ul className="mt-2 max-w-4xl divide-y divide-line border-y border-line">{results.map((r, i) => <li key={r.kind + r.href + i} className="group relative py-5"><p className="flex items-center gap-3 text-sm text-muted"><Badge tone="navy">{t(r.kind)}</Badge>{formatDate(r.dated)}</p><h2 className="mt-1.5 text-xl font-semibold leading-snug"><Link href={r.href} className="decoration-gold-500 decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline">{r.title}</Link></h2>{r.summary ? <p className="mt-0.5 text-muted">{r.summary}</p> : null}</li>)}</ul> : q ? <div className="mt-4"><EmptyState title={t("Nothing was found for “{query}”", { query: q })}>{t("Check the spelling or try a more general word, such as water, budget or tender.")}</EmptyState></div> : null}
      </div>
    </>
  );
}
