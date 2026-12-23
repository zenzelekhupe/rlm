import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { Article } from "@/components/site/news/article";
import { Badge, Facts } from "@/components/ui";
import { filePhoto } from "@/content/file-photos";
import { must } from "@/lib/content";
import { formatDate, formatRand } from "@/lib/format";
import { projectProgress, projectSectors } from "@/lib/labels";
import { publicDb } from "@/lib/supabase/public";

const getProject = cache(async (slug: string) => must(await publicDb.from("projects").select("*").eq("slug", slug).limit(1))[0]);

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const p = await getProject((await params).slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const p = await getProject((await params).slug);
  if (!p) notFound();
  return (
    <Article
      id={p.id} path={`/projects/${p.slug}`} title={p.title} summary={p.summary} body="" category="projects" demo={p.is_demo} photo={filePhoto(`${p.title} ${p.sector}`)}
      date={<Badge tone={p.progress === "completed" ? "success" : p.progress === "in_progress" ? "gold" : "neutral"}>{projectProgress[p.progress]}</Badge>}
    >
      <section className="bg-mist p-7">
        <h2 className="text-xl font-semibold">About the project</h2>
        <div className="mt-4"><Facts items={[
          ["Progress", projectProgress[p.progress]], ["Sector", projectSectors[p.sector] ?? p.sector], ["Location", p.location], ["Ward", p.ward_number ? String(p.ward_number) : null],
          ["Budget", formatRand(p.budget_rand) ?? "Not listed"], ["Budget year", p.financial_year], ["Start date", formatDate(p.starts_on)], ["End date", formatDate(p.ends_on)],
        ]} /></div>
        {p.source_url ? <p className="mt-5 text-sm text-muted">Source: <a href={p.source_url} target="_blank" rel="noreferrer" className="text-link">official municipal document<span className="sr-only"> (opens in a new tab)</span></a></p> : null}
        <p className="mt-5"><Link href="/projects" className="text-link">All development projects</Link></p>
      </section>
    </Article>
  );
}
