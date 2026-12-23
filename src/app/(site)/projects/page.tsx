import type { Metadata } from "next";
import Link from "next/link";
import { SourceLine } from "@/components/site/content-blocks";
import { Filters, ResultCount } from "@/components/site/filters";
import { Badge, DemoBadge, EmptyState, PageHeader } from "@/components/ui";
import { getStatistics, must, readText } from "@/lib/content";
import { formatDate, formatRand } from "@/lib/format";
import { projectProgress, projectSectors } from "@/lib/labels";
import { publicDb } from "@/lib/supabase/public";

export const metadata: Metadata = { title: "Development projects", description: "Water, sanitation, roads and transport projects in Rustenburg." };

export default async function ProjectsPage({ searchParams }: PageProps<"/projects">) {
  const sp = await searchParams;
  const q = readText(sp.q), sector = readText(sp.sector), progress = readText(sp.progress);
  const [projectsR, stats] = await Promise.all([publicDb.from("projects").select("*").order("sort_order"), getStatistics()]);
  const all = must(projectsR), capital = stats.filter((s) => s.topic === "capital_budget");
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const projects = all.filter((p) => (!sector || p.sector === sector) && (!progress || p.progress === progress) && words.every((w) => `${p.title} ${p.summary} ${p.location ?? ""} ${p.ward_number ? `ward ${p.ward_number}` : ""}`.toLowerCase().includes(w)));
  const sectors = [...new Set(all.map((p) => p.sector))].sort();
  return (
    <>
      <PageHeader title="Development projects" crumbs={[{ label: "About us", href: "/about" }, { label: "Projects" }]} intro="Capital projects reported by the municipality, with their budgets and progress." />
      <div className="wrap mt-6"><Filters path="/projects" query={q} placeholder="Project or place" filters={[
        { name: "sector", label: "Sector", any: "All sectors", value: sector, options: sectors.map((s) => [s, projectSectors[s] ?? s]) },
        { name: "progress", label: "Progress", any: "Any progress", value: progress, options: Object.entries(projectProgress) },
      ]} /><ResultCount total={projects.length} noun="project" plural="projects" /></div>
      <div className="wrap mt-8 space-y-14">
        {(["in_progress", "planned", "completed"] as const).map((state) => { const list = projects.filter((p) => p.progress === state); return list.length ? (
          <section key={state} className="grid gap-x-14 gap-y-4 lg:grid-cols-[15rem_1fr]"><h2 className="text-2xl font-semibold">{projectProgress[state]}</h2><div className="border-t-2 border-navy-900">{list.map((p) => <article key={p.id} className="grid gap-x-8 gap-y-2 border-b border-line py-6 md:grid-cols-[1fr_10rem]"><div><h3 className="text-xl font-semibold leading-snug"><Link href={`/projects/${p.slug}`} className="decoration-gold-500 decoration-2 underline-offset-4 hover:underline">{p.title}</Link></h3><p className="mt-1 max-w-2xl text-muted">{p.summary}</p><p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm"><Badge tone="navy">{projectSectors[p.sector] ?? p.sector}</Badge>{p.location}{p.ward_number && !p.location?.includes(`Ward ${p.ward_number}`) ? <span>Ward {p.ward_number}</span> : null}{p.financial_year ? <span className="text-muted">{p.financial_year}</span> : null}{p.starts_on && p.ends_on ? <span className="text-muted">{formatDate(p.starts_on)} to {formatDate(p.ends_on)}</span> : null}{p.is_demo ? <DemoBadge /> : null}</p></div><p className="tabular md:text-right">{p.budget_rand ? <><span className="block text-2xl font-semibold">{formatRand(p.budget_rand)}</span><span className="text-sm text-muted">budget</span></> : <span className="text-muted">Budget not listed</span>}</p></article>)}</div></section>) : null; })}
        {projects.length ? null : <EmptyState title="No projects match these filters">Clear the filters to see every project.</EmptyState>}
        {capital.length ? <section className="bg-mist p-7 sm:p-10"><h2 className="text-2xl font-semibold">Where the capital budget comes from</h2><dl className="mt-5 grid gap-x-10 gap-y-5 sm:grid-cols-3">{capital.map((r) => <div key={r.id} className="flex flex-col-reverse justify-end"><dt className="text-muted">{r.label}{r.needs_confirmation ? <span className="block text-sm font-semibold text-gold-700">To be confirmed</span> : null}</dt><dd className="tabular text-2xl font-semibold">{r.value}</dd></div>)}</dl><p className="mt-4 max-w-3xl text-sm text-muted">The development plan and the budget speech give different totals for the capital budget. The speech gives R449 million.</p><SourceLine rows={capital} /></section> : null}
        <p className="text-muted">Sources: <Link href="/documents/budget-speech-2026-27" className="text-link">Budget speech 2026/27</Link> and the <Link href="/idp" className="text-link">Integrated Development Plan 2026/27</Link>. Report a problem at a project site through <Link href="/customer-care/report" className="text-link">customer care</Link>.</p>
      </div>
    </>
  );
}
