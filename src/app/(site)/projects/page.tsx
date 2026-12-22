import type { Metadata } from "next";
import Link from "next/link";
import { Badge, DemoBadge, EmptyState, PageHeader } from "@/components/ui";
import { must } from "@/lib/content";
import { formatDate, formatRand } from "@/lib/format";
import { projectProgress } from "@/lib/labels";
import { publicDb } from "@/lib/supabase/public";

export const metadata: Metadata = { title: "Development projects", description: "Water, sanitation, roads and transport projects in Rustenburg." };

export default async function ProjectsPage() {
  const projects = must(await publicDb.from("projects").select("*").order("sort_order"));
  return (
    <>
      <PageHeader title="Development projects" crumbs={[{ label: "About us", href: "/about" }, { label: "Projects" }]} intro="Capital projects reported by the municipality, with their budgets and progress." />
      <div className="wrap mt-8 space-y-14">
        {(["in_progress", "planned", "completed"] as const).map((state) => { const list = projects.filter((p) => p.progress === state); return list.length ? (
          <section key={state} className="grid gap-x-14 gap-y-4 lg:grid-cols-[15rem_1fr]"><h2 className="text-2xl font-semibold">{projectProgress[state]}</h2><div className="border-t-2 border-navy-900">{list.map((p) => <article key={p.id} className="grid gap-x-8 gap-y-2 border-b border-line py-6 md:grid-cols-[1fr_10rem]"><div><h3 className="text-xl font-semibold leading-snug">{p.title}</h3><p className="mt-1 max-w-2xl text-muted">{p.summary}</p><p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm"><Badge tone="navy">{p.sector[0].toUpperCase() + p.sector.slice(1)}</Badge>{p.location}{p.starts_on && p.ends_on ? <span className="text-muted">{formatDate(p.starts_on)} to {formatDate(p.ends_on)}</span> : null}{p.is_demo ? <DemoBadge /> : null}</p></div><p className="tabular md:text-right">{p.budget_rand ? <><span className="block text-2xl font-semibold">{formatRand(p.budget_rand)}</span><span className="text-sm text-muted">budget</span></> : <span className="text-muted">Budget not listed</span>}</p></article>)}</div></section>) : null; })}
        {projects.length ? null : <EmptyState title="No projects have been published" />}
        <p className="text-muted">Source: <Link href="/documents/budget-speech-2026-27" className="text-link">Budget speech 2026/27</Link>. Report a problem at a project site through <Link href="/customer-care/report" className="text-link">customer care</Link>.</p>
      </div>
    </>
  );
}
