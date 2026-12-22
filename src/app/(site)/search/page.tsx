import type { Metadata } from "next";
import Link from "next/link";
import { ResultCount } from "@/components/site/filters";
import { Badge, buttonClass, EmptyState, PageHeader } from "@/components/ui";
import { navigation } from "@/content/navigation";
import { services } from "@/content/services";
import { must, readText } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { publicDb } from "@/lib/supabase/public";

export const metadata: Metadata = { title: "Search" };

type Result = { kind: string; title: string; summary: string | null; href: string; dated: string | null };
const pages: Result[] = [...navigation, ...navigation.flatMap((n) => n.children ?? [])]
  .filter((n, i, all) => n.href !== "/" && !n.href.includes("?") && all.findIndex((x) => x.href === n.href) === i)
  .map((n) => ({ kind: "Page", title: n.label, summary: null, href: n.href, dated: null }));

export default async function SearchPage({ searchParams }: PageProps<"/search">) {
  const q = readText((await searchParams).q);
  let results: Result[] = [];
  if (q.length >= 2) {
    const words = q.toLowerCase().split(/\s+/);
    const has = (text: string) => words.every((w) => text.toLowerCase().includes(w));
    const found = must(await publicDb.rpc("search_site", { p_query: q }));
    results = [
      ...services.filter((s) => has(`${s.name} ${s.summary} ${s.intro}`)).map((s) => ({ kind: "Service", title: s.name, summary: s.summary, href: `/services/${s.slug}`, dated: null })),
      ...pages.filter((p) => has(p.title)),
      ...found,
    ];
  }
  return (
    <>
      <PageHeader title="Search" crumbs={[{ label: "Search" }]}>
        <form action="/search" role="search" className="mt-7 flex max-w-2xl gap-0"><label htmlFor="page-search" className="sr-only">Search the website</label><input id="page-search" name="q" type="search" defaultValue={q} key={q} required minLength={2} maxLength={100} placeholder="Search services, notices and documents" className="field min-h-13! rounded-r-none text-lg" /><button className={buttonClass("gold", "rounded-l-none")}>Search</button></form>
      </PageHeader>
      <div className="wrap mt-2">
        {q ? <ResultCount total={results.length} noun="result" plural="results" /> : <p className="mt-6 text-lg text-muted">Type at least two letters to search services, news, notices, tenders, vacancies and documents.</p>}
        {results.length ? <ul className="mt-2 max-w-4xl divide-y divide-line border-y border-line">{results.map((r) => <li key={r.kind + r.href} className="group relative py-5"><p className="flex items-center gap-3 text-sm text-muted"><Badge tone="navy">{r.kind}</Badge>{formatDate(r.dated)}</p><h2 className="mt-1.5 text-xl font-semibold leading-snug"><Link href={r.href} className="decoration-gold-500 decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline">{r.title}</Link></h2>{r.summary ? <p className="mt-0.5 text-muted">{r.summary}</p> : null}</li>)}</ul> : q ? <div className="mt-4"><EmptyState title={`Nothing was found for “${q}”`}>Check the spelling or try a more general word, such as water, budget or tender.</EmptyState></div> : null}
      </div>
    </>
  );
}
