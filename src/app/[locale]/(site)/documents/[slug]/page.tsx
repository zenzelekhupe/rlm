import type { Metadata } from "next";
import Link from "@/i18n/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { FileLink, PdfPreview } from "@/components/site/files";
import { EmptyState, Facts, PageHeader } from "@/components/ui";
import { must } from "@/lib/content";
import { documentCategories, isTenderArchive } from "@/lib/labels";
import { publicDb } from "@/lib/supabase/public";
import { getI18n } from "@/i18n/server";

const getDocument = cache(async (slug: string) => must(await publicDb.from("documents").select("*, document_versions(*)").eq("slug", slug).limit(1))[0]);

export async function generateMetadata({ params }: PageProps<"/[locale]/documents/[slug]">): Promise<Metadata> {
  const { row } = await getI18n();
  const d = row("documents", await getDocument((await params).slug));
  return d ? { title: d.title, description: d.description || undefined } : {};
}

export default async function DocumentPage({ params }: PageProps<"/[locale]/documents/[slug]">) {
  const { t, row, content, langOf, formatDate } = await getI18n();
  const d = row("documents", await getDocument((await params).slug));
  if (!d) notFound();
  const file = d.document_versions.find((v) => v.is_current);
  const label = t(documentCategories[d.category]), archive = isTenderArchive(d.category);
  const home = archive ? { label: t("Tender archive"), href: "/tenders/archive" } : { label: t("Documents"), href: "/documents" };
  const more = `${home.href}?category=${d.category}`;
  return (
    <>
      <PageHeader title={d.title} titleLang={langOf(d.title)} crumbs={[...(archive ? [{ label: t("Tenders"), href: "/tenders" }] : []), home, { label, href: more }]} intro={d.description || undefined} />
      <div className="wrap mt-6 grid gap-x-16 gap-y-10 lg:grid-cols-[21rem_minmax(0,1fr)]">
        <div>
          <Facts items={[[t("Category"), label], [t("Financial year"), d.financial_year], [t("Date"), formatDate(d.published_on)], [t("Version"), file ? String(file.version) : null], [t("About this version"), content(file?.change_note)], [t("Original title"), d.source_title && d.source_title !== d.title ? d.source_title : null], [t("Source"), file?.external_url ? t("Official municipal website") : null]]} />
          {file ? <div className="mt-6"><FileLink file={{ href: `/files/document/${file.id}`, title: t("Download this document"), mime: file.mime_type, size: file.size_bytes, external: Boolean(file.external_url) }} /></div> : null}
          <Link href={more} className="text-link mt-6 inline-block">{t("More {category}", { category: label.replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase()) })}</Link>
        </div>
        {file?.mime_type === "application/pdf" ? <PdfPreview src={file.external_url ?? `/files/document/${file.id}?preview=1`} title={d.title} size={file.size_bytes} /> : <EmptyState title={t("A preview is not available for this file")}>{t("Download it to open it on your device.")}</EmptyState>}
      </div>
    </>
  );
}
