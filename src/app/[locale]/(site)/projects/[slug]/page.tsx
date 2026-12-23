import type { Metadata } from "next";
import Link from "@/i18n/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { Article } from "@/components/site/news/article";
import { Badge, Facts } from "@/components/ui";
import { filePhoto } from "@/content/file-photos";
import { must } from "@/lib/content";
import { projectProgress, projectSectors } from "@/lib/labels";
import { publicDb } from "@/lib/supabase/public";
import { getI18n } from "@/i18n/server";

const getProject = cache(async (slug: string) => must(await publicDb.from("projects").select("*").eq("slug", slug).limit(1))[0]);

export async function generateMetadata({ params }: PageProps<"/[locale]/projects/[slug]">): Promise<Metadata> {
  const p = (await getI18n()).row("projects", await getProject((await params).slug));
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function ProjectPage({ params }: PageProps<"/[locale]/projects/[slug]">) {
  const { t, rich, row, formatDate, formatRand } = await getI18n();
  const stored = await getProject((await params).slug), p = row("projects", stored);
  if (!stored || !p) notFound();
  return (
    <Article
      id={p.id} path={`/projects/${p.slug}`} title={p.title} summary={p.summary} body="" category="projects" demo={p.is_demo} photo={filePhoto(`${stored.title} ${stored.sector}`)}
      date={<Badge tone={p.progress === "completed" ? "success" : p.progress === "in_progress" ? "gold" : "neutral"}>{t(projectProgress[p.progress])}</Badge>}
    >
      <section className="bg-mist p-7">
        <h2 className="text-xl font-semibold">{t("About the project")}</h2>
        <div className="mt-4"><Facts items={[
          [t("Progress"), t(projectProgress[p.progress])], [t("Sector"), t(projectSectors[p.sector] ?? p.sector)], [t("Location"), p.location], [t("Ward"), p.ward_number ? String(p.ward_number) : null],
          [t("Budget"), formatRand(p.budget_rand) ?? t("Not listed")], [t("Budget year"), p.financial_year], [t("Start date"), formatDate(p.starts_on)], [t("End date"), formatDate(p.ends_on)],
        ]} /></div>
        {p.source_url ? <p className="mt-5 text-sm text-muted">{rich("Source: <a>official municipal document</a>", { a: (x) => <a href={p.source_url!} target="_blank" rel="noreferrer" className="text-link">{x}<span className="sr-only">{" "}{t("(opens in a new tab)")}</span></a> })}</p> : null}
        <p className="mt-5"><Link href="/projects" className="text-link">{t("All development projects")}</Link></p>
      </section>
    </Article>
  );
}
