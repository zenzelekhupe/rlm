import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { NewsFooter } from "@/components/site/news/article";
import { FileLink } from "@/components/site/files";
import { Countdown, TenderStatus } from "@/components/site/rows";
import { DemoBadge, EmptyState, Facts, PageHeader, RichText } from "@/components/ui";
import { must } from "@/lib/content";
import { formatDate, formatDateTime } from "@/lib/format";
import { effectiveTenderStatus } from "@/lib/labels";
import { publicDb } from "@/lib/supabase/public";

const getTender = cache(async (id: string) =>
  /^[0-9a-f-]{36}$/.test(id) ? must(await publicDb.from("tenders").select("*, departments(name, slug), attachments(*)").eq("id", id).limit(1))[0] : undefined);

export async function generateMetadata({ params }: PageProps<"/tenders/[id]">): Promise<Metadata> {
  const t = await getTender((await params).id);
  return t ? { title: `${t.reference}: ${t.title}`, description: t.description.slice(0, 160) } : {};
}

export default async function TenderPage({ params }: PageProps<"/tenders/[id]">) {
  const t = await getTender((await params).id);
  if (!t) notFound();
  const open = effectiveTenderStatus(t) === "open";
  return (
    <>
      <PageHeader title={t.title} crumbs={[{ label: "Tenders", href: "/tenders" }, { label: t.reference }]} intro={<span className="flex flex-wrap items-center gap-3 text-base"><span className="tabular font-semibold">{t.reference}</span><TenderStatus tender={t} />{t.is_demo ? <DemoBadge /> : null}</span>} />
      <div className="wrap mt-6 grid gap-x-20 gap-y-12 lg:grid-cols-[minmax(0,1fr)_23rem]">
        <div className="space-y-12">
          <section><h2 className="text-2xl font-semibold">Description</h2><RichText text={t.description || "See the tender document for the full scope of work."} className="mt-4 max-w-[44rem] text-lg" /></section>
          <section><h2 className="text-2xl font-semibold">Documents</h2>
            {t.attachments.length ? <ul className="mt-4 space-y-3">{t.attachments.map((a) => <li key={a.id}><FileLink file={{ href: `/files/attachment/${a.id}`, title: a.title, mime: a.mime_type, size: a.size_bytes, external: Boolean(a.external_url) }} /></li>)}</ul> : <div className="mt-4"><EmptyState title="No documents have been published for this tender" /></div>}
          </section>
          {t.submission_details ? <section><h2 className="text-2xl font-semibold">How to submit</h2><RichText text={t.submission_details} className="mt-4 max-w-[44rem]" />{open ? null : <p className="mt-3 font-semibold text-danger">This tender has closed. Bids are no longer accepted.</p>}</section> : null}
        </div>
        <aside className="self-start bg-mist p-7">
          <p className="text-sm font-semibold text-muted">Closing date and time</p>
          <p className="tabular mt-1 text-2xl font-semibold leading-tight">{formatDateTime(t.closing_at)}</p>
          {open ? <p className="mt-2"><Countdown closing={t.closing_at} /></p> : null}
          <div className="mt-6"><Facts items={[
            ["Department", t.departments ? <Link key="d" href={`/departments/${t.departments.slug}`} className="text-link">{t.departments.name}</Link> : null],
            ["Published", formatDate(t.published_on)],
            ["Briefing", t.briefing_at ? `${formatDateTime(t.briefing_at)}${t.briefing_venue ? `, ${t.briefing_venue}` : ""}${t.briefing_compulsory ? " (compulsory)" : ""}` : "No briefing session listed"],
            ["Contract period", t.contract_period], ["CIDB grade", t.cidb_grade],
            ["Technical questions", t.contact_technical], ["Bid questions", t.contact_scm],
          ]} /></div>
          {t.source_url ? <p className="mt-5 text-sm text-muted">Check the <a href={t.source_url} className="text-link">official tender page</a> for changes before you bid.</p> : null}
        </aside>
      </div>
      <div className="wrap"><NewsFooter id={t.id} path={`/tenders/${t.id}`} title={t.title} category="tenders" /></div>
    </>
  );
}
