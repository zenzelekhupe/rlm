import type { Metadata } from "next";
import Link from "@/i18n/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { EnglishNote } from "@/components/site/content-blocks";
import { NewsFooter } from "@/components/site/news/article";
import { FileLink } from "@/components/site/files";
import { Countdown, TenderStatus } from "@/components/site/rows";
import { DemoBadge, EmptyState, Facts, PageHeader, RichText } from "@/components/ui";
import { must } from "@/lib/content";
import { effectiveTenderStatus } from "@/lib/labels";
import { publicDb } from "@/lib/supabase/public";
import { getI18n } from "@/i18n/server";

const getTender = cache(async (id: string) =>
  /^[0-9a-f-]{36}$/.test(id) ? must(await publicDb.from("tenders").select("*, departments(name, slug), attachments(*)").eq("id", id).limit(1))[0] : undefined);

export async function generateMetadata({ params }: PageProps<"/[locale]/tenders/[id]">): Promise<Metadata> {
  const { row } = await getI18n();
  const t = row("tenders", await getTender((await params).id));
  return t ? { title: `${t.reference}: ${t.title}`, description: t.description.slice(0, 160) } : {};
}

export default async function TenderPage({ params }: PageProps<"/[locale]/tenders/[id]">) {
  const { t, rich, row, formatDate, formatDateTime, langOf } = await getI18n();
  const tender = row("tenders", await getTender((await params).id));
  if (!tender) notFound();
  const open = effectiveTenderStatus(tender) === "open";
  return (
    <>
      <PageHeader title={tender.title} titleLang={langOf(tender.title)} crumbs={[{ label: t("Tenders"), href: "/tenders" }, { label: tender.reference }]} intro={<span className="flex flex-wrap items-center gap-3 text-base"><span className="tabular font-semibold">{tender.reference}</span><TenderStatus tender={tender} />{tender.is_demo ? <DemoBadge /> : null}</span>} />
      <div className="wrap mt-6 grid gap-x-20 gap-y-12 lg:grid-cols-[minmax(0,1fr)_23rem]">
        <div className="space-y-12">
          <EnglishNote text={tender.title} official />
          <section><h2 className="text-2xl font-semibold">{t("Description")}</h2><RichText lang={langOf(tender.description)} text={tender.description || t("See the tender document for the full scope of work.")} className="mt-4 max-w-[44rem] text-lg" /></section>
          <section><h2 className="text-2xl font-semibold">{t("Documents")}</h2>
            {tender.attachments.length ? <ul className="mt-4 space-y-3">{tender.attachments.map((a) => <li key={a.id}><FileLink file={{ href: `/files/attachment/${a.id}`, title: a.title, mime: a.mime_type, size: a.size_bytes, external: Boolean(a.external_url) }} /></li>)}</ul> : <div className="mt-4"><EmptyState title={t("No documents have been published for this tender")} /></div>}
          </section>
          {tender.submission_details ? <section><h2 className="text-2xl font-semibold">{t("How to submit")}</h2><RichText lang={langOf(tender.submission_details)} text={tender.submission_details} className="mt-4 max-w-[44rem]" />{open ? null : <p className="mt-3 font-semibold text-danger">{t("This tender has closed. Bids are no longer accepted.")}</p>}</section> : null}
        </div>
        <aside className="self-start bg-mist p-7">
          <p className="text-sm font-semibold text-muted">{t("Closing date and time")}</p>
          <p className="tabular mt-1 text-2xl font-semibold leading-tight">{formatDateTime(tender.closing_at)}</p>
          {open ? <p className="mt-2"><Countdown closing={tender.closing_at} /></p> : null}
          <div className="mt-6"><Facts items={[
            [t("Department"), tender.departments ? <Link key="d" href={`/departments/${tender.departments.slug}`} className="text-link">{tender.departments.name}</Link> : null],
            [t("Published"), formatDate(tender.published_on)],
            [t("Briefing"), tender.briefing_at ? `${formatDateTime(tender.briefing_at)}${tender.briefing_venue ? `, ${tender.briefing_venue}` : ""}${tender.briefing_compulsory ? ` ${t("(compulsory)")}` : ""}` : t("No briefing session listed")],
            [t("Contract period"), tender.contract_period], [t("CIDB grade"), tender.cidb_grade],
            [t("Technical questions"), tender.contact_technical], [t("Bid questions"), tender.contact_scm],
          ]} /></div>
          {tender.source_url ? <p className="mt-5 text-sm text-muted">{rich("Check the <a>official tender page</a> for changes before you bid.", { a: (x) => <a href={tender.source_url!} className="text-link">{x}</a> })}</p> : null}
        </aside>
      </div>
      <div className="wrap"><NewsFooter id={tender.id} path={`/tenders/${tender.id}`} title={tender.title} category="tenders" /></div>
    </>
  );
}
