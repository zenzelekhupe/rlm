import type { Metadata } from "next";
import Link from "@/i18n/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { EnglishNote } from "@/components/site/content-blocks";
import { NewsFooter } from "@/components/site/news/article";
import { FileLink } from "@/components/site/files";
import { Countdown } from "@/components/site/rows";
import { Badge, DemoBadge, Facts, PageHeader, RichText } from "@/components/ui";
import { must } from "@/lib/content";
import { publicDb } from "@/lib/supabase/public";
import { getI18n } from "@/i18n/server";

const getVacancy = cache(async (slug: string) => must(await publicDb.from("vacancies").select("id, reference, slug, title, employment_type, positions, location, description, responsibilities, requirements, qualifications, public_salary, how_to_apply, enquiries, published_on, closing_at, source_url, is_demo, departments(name, slug), attachments(*)").eq("slug", slug).limit(1))[0]);

export async function generateMetadata({ params }: PageProps<"/[locale]/vacancies/[slug]">): Promise<Metadata> {
  const { row } = await getI18n();
  const v = row("vacancies", await getVacancy((await params).slug));
  return v ? { title: v.title, description: v.description.slice(0, 160) } : {};
}

async function List({ title, items }: { title: string; items: string[] }) {
  const { langOf } = await getI18n();
  if (!items.length) return null;
  return <section><h2 className="text-2xl font-semibold">{title}</h2><ul className="mt-4 max-w-[44rem] list-[square] space-y-2 pl-5 marker:text-gold-700">{items.map((i) => <li key={i} lang={langOf(i)}>{i}</li>)}</ul></section>;
}

export default async function VacancyPage({ params }: PageProps<"/[locale]/vacancies/[slug]">) {
  const { t, row, formatDate, formatDateTime, langOf } = await getI18n();
  const v = row("vacancies", await getVacancy((await params).slug));
  if (!v) notFound();
  const open = new Date(v.closing_at) > new Date();
  return (
    <>
      <PageHeader title={v.title} titleLang={langOf(v.title)} crumbs={[{ label: t("Vacancies"), href: "/vacancies" }, { label: v.reference }]} intro={<span className="flex flex-wrap items-center gap-3 text-base">{t("Reference {reference}", { reference: v.reference })}<Badge tone={open ? "success" : "neutral"}>{open ? t("Open") : t("Closed")}</Badge>{v.is_demo ? <DemoBadge /> : null}</span>} />
      <div className="wrap mt-6 grid gap-x-20 gap-y-12 lg:grid-cols-[minmax(0,1fr)_23rem]">
        <div className="space-y-12">
          <EnglishNote text={v.title} official />
          <section><h2 className="text-2xl font-semibold">{t("About the position")}</h2><RichText text={v.description} lang={langOf(v.description)} className="mt-4 max-w-[44rem] text-lg" /></section>
          <List title={t("Responsibilities")} items={v.responsibilities} />
          <List title={t("Requirements")} items={v.requirements} />
          <List title={t("Qualifications")} items={v.qualifications} />
          <section><h2 className="text-2xl font-semibold">{t("How to apply")}</h2>{open ? null : <p className="mt-3 font-semibold text-danger">{t("This vacancy has closed. Applications are no longer accepted.")}</p>}<RichText text={v.how_to_apply} lang={langOf(v.how_to_apply)} className="mt-4 max-w-[44rem]" /></section>
          {v.attachments.length ? <section><h2 className="text-2xl font-semibold">{t("Forms and documents")}</h2><ul className="mt-4 space-y-3">{v.attachments.map((a) => <li key={a.id}><FileLink file={{ href: `/files/attachment/${a.id}`, title: a.title, mime: a.mime_type, size: a.size_bytes, external: Boolean(a.external_url) }} /></li>)}</ul></section> : null}
        </div>
        <aside className="self-start bg-mist p-7">
          <p className="text-sm font-semibold text-muted">{t("Closing date")}</p>
          <p className="tabular mt-1 text-2xl font-semibold leading-tight">{formatDateTime(v.closing_at)}</p>
          {open ? <p className="mt-2"><Countdown closing={v.closing_at} /></p> : null}
          <div className="mt-6"><Facts items={[
            [t("Department"), v.departments ? <Link key="d" href={`/departments/${v.departments.slug}`} className="text-link">{v.departments.name}</Link> : null],
            [t("Positions"), String(v.positions)], [t("Type"), v.employment_type], [t("Location"), v.location],
            [t("Salary"), v.public_salary], [t("Advertised"), formatDate(v.published_on)], [t("Enquiries"), v.enquiries],
          ]} /></div>
        </aside>
      </div>
      <div className="wrap"><NewsFooter id={v.id} path={`/vacancies/${v.slug}`} title={v.title} category="vacancies" /></div>
    </>
  );
}
