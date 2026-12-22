import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { navigation } from "@/content/navigation";
import { services } from "@/content/services";
import { SITE_URL } from "@/lib/env";
import { publicDb } from "@/lib/supabase/public";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const [news, notices, tenders, vacancies, documents, departments, attractions] = await Promise.all([
    publicDb.from("news").select("slug, updated_at"), publicDb.from("notices").select("slug, updated_at"), publicDb.from("tenders").select("id, updated_at"),
    publicDb.from("vacancies").select("slug, updated_at"), publicDb.from("documents").select("slug, updated_at"), publicDb.from("departments").select("slug, updated_at"), publicDb.from("attractions").select("slug, updated_at"),
  ]);
  const fixed = new Set([...navigation.map((n) => n.href), ...navigation.flatMap((n) => (n.children ?? []).map((c) => c.href)).filter((h) => !h.includes("?")), "/privacy-and-paia", "/accessibility"]);
  const rows = (prefix: string, data: { slug: string; updated_at: string }[] | null) => (data ?? []).map((r) => ({ url: `${SITE_URL}${prefix}/${r.slug}`, lastModified: r.updated_at }));
  return [
    ...[...fixed].map((href) => ({ url: `${SITE_URL}${href}` })),
    ...services.map((s) => ({ url: `${SITE_URL}/services/${s.slug}` })),
    ...rows("/news", news.data), ...rows("/notices", notices.data), ...rows("/vacancies", vacancies.data), ...rows("/documents", documents.data), ...rows("/departments", departments.data), ...rows("/tourism", attractions.data),
    ...(tenders.data ?? []).map((t) => ({ url: `${SITE_URL}/tenders/${t.id}`, lastModified: t.updated_at })),
  ];
}
