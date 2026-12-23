import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { FileLink, PdfPreview } from "@/components/site/files";
import { EmptyState, Facts, PageHeader } from "@/components/ui";
import { must } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { documentCategories, isTenderArchive } from "@/lib/labels";
import { publicDb } from "@/lib/supabase/public";

const getDocument = cache(async (slug: string) => must(await publicDb.from("documents").select("*, document_versions(*)").eq("slug", slug).limit(1))[0]);

export async function generateMetadata({ params }: PageProps<"/documents/[slug]">): Promise<Metadata> {
  const d = await getDocument((await params).slug);
  return d ? { title: d.title, description: d.description || undefined } : {};
}

export default async function DocumentPage({ params }: PageProps<"/documents/[slug]">) {
  const d = await getDocument((await params).slug);
  if (!d) notFound();
  const file = d.document_versions.find((v) => v.is_current);
  const label = documentCategories[d.category], archive = isTenderArchive(d.category);
  const home = archive ? { label: "Tender archive", href: "/tenders/archive" } : { label: "Documents", href: "/documents" };
  const more = `${home.href}?category=${d.category}`;
  return (
    <>
      <PageHeader title={d.title} crumbs={[...(archive ? [{ label: "Tenders", href: "/tenders" }] : []), home, { label, href: more }]} intro={d.description || undefined} />
      <div className="wrap mt-6 grid gap-x-16 gap-y-10 lg:grid-cols-[21rem_minmax(0,1fr)]">
        <div>
          <Facts items={[["Category", label], ["Financial year", d.financial_year], ["Date", formatDate(d.published_on)], ["Version", file ? String(file.version) : null], ["About this version", file?.change_note], ["Original title", d.source_title && d.source_title !== d.title ? d.source_title : null], ["Source", file?.external_url ? "Official municipal website" : null]]} />
          {file ? <div className="mt-6"><FileLink file={{ href: `/files/document/${file.id}`, title: "Download this document", mime: file.mime_type, size: file.size_bytes, external: Boolean(file.external_url) }} /></div> : null}
          <Link href={more} className="text-link mt-6 inline-block">More {label.replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase())}</Link>
        </div>
        {file?.mime_type === "application/pdf" ? <PdfPreview src={file.external_url ?? `/files/document/${file.id}?preview=1`} title={d.title} size={file.size_bytes} /> : <EmptyState title="A preview is not available for this file">Download it to open it on your device.</EmptyState>}
      </div>
    </>
  );
}
