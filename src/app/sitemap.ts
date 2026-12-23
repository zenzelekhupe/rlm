import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { navigation } from "@/content/navigation";
import { SITE_URL } from "@/lib/env";
import { publicDb } from "@/lib/supabase/public";

/** The API returns at most 1 000 rows at a time and the library is larger than that. */
async function allDocuments() {
  const rows: { slug: string; updated_at: string }[] = [];
  for (let from = 0; ; from += 1000) {
    const { data } = await publicDb.from("documents").select("slug, updated_at").order("id").range(from, from + 999);
    rows.push(...(data ?? []));
    if (!data || data.length < 1000) return rows;
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const [news, notices, tenders, vacancies, documents, departments, attractions, services, projects, events] = await Promise.all([
    publicDb.from("news").select("slug, updated_at"), publicDb.from("notices").select("slug, updated_at"), publicDb.from("tenders").select("id, updated_at"),
    publicDb.from("vacancies").select("slug, updated_at"), allDocuments(), publicDb.from("departments").select("slug, updated_at"), publicDb.from("attractions").select("slug, updated_at"), publicDb.from("services").select("slug, updated_at"),
    publicDb.from("projects").select("slug, updated_at"), publicDb.from("participation_events").select("id, updated_at"),
  ]);
  const fixed = new Set([...navigation.map((n) => n.href), ...navigation.flatMap((n) => (n.children ?? []).map((c) => c.href)).filter((h) => !h.includes("?")), "/privacy-and-paia", "/accessibility", "/image-credits"]);
  const rows = (prefix: string, data: { slug: string; updated_at: string }[] | null) => (data ?? []).map((r) => ({ url: `${SITE_URL}${prefix}/${r.slug}`, lastModified: r.updated_at }));
  return [
    ...[...fixed].map((href) => ({ url: `${SITE_URL}${href}` })),
    ...rows("/services", services.data), ...rows("/news", news.data), ...rows("/notices", notices.data), ...rows("/vacancies", vacancies.data), ...rows("/documents", documents), ...rows("/departments", departments.data), ...rows("/tourism", attractions.data), ...rows("/projects", projects.data),
    ...(events.data ?? []).map((e) => ({ url: `${SITE_URL}/participation/${e.id}`, lastModified: e.updated_at })),
    ...(tenders.data ?? []).map((t) => ({ url: `${SITE_URL}/tenders/${t.id}`, lastModified: t.updated_at })),
  ];
}
