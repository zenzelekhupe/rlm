import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { NewsFooter } from "@/components/site/news/article";
import { FileLink } from "@/components/site/files";
import { Countdown } from "@/components/site/rows";
import { Badge, DemoBadge, Facts, PageHeader, RichText } from "@/components/ui";
import { must } from "@/lib/content";
import { formatDate, formatDateTime } from "@/lib/format";
import { publicDb } from "@/lib/supabase/public";

const getVacancy = cache(async (slug: string) => must(await publicDb.from("vacancies").select("id, reference, slug, title, employment_type, positions, location, description, responsibilities, requirements, qualifications, public_salary, how_to_apply, enquiries, published_on, closing_at, source_url, is_demo, departments(name, slug), attachments(*)").eq("slug", slug).limit(1))[0]);

export async function generateMetadata({ params }: PageProps<"/vacancies/[slug]">): Promise<Metadata> {
  const v = await getVacancy((await params).slug);
  return v ? { title: v.title, description: v.description.slice(0, 160) } : {};
}

function List({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null;
  return <section><h2 className="text-2xl font-semibold">{title}</h2><ul className="mt-4 max-w-[44rem] list-[square] space-y-2 pl-5 marker:text-gold-700">{items.map((i) => <li key={i}>{i}</li>)}</ul></section>;
}

export default async function VacancyPage({ params }: PageProps<"/vacancies/[slug]">) {
  const v = await getVacancy((await params).slug);
  if (!v) notFound();
  const open = new Date(v.closing_at) > new Date();
  return (
    <>
      <PageHeader title={v.title} crumbs={[{ label: "Vacancies", href: "/vacancies" }, { label: v.reference }]} intro={<span className="flex flex-wrap items-center gap-3 text-base">Reference {v.reference}<Badge tone={open ? "success" : "neutral"}>{open ? "Open" : "Closed"}</Badge>{v.is_demo ? <DemoBadge /> : null}</span>} />
      <div className="wrap mt-6 grid gap-x-20 gap-y-12 lg:grid-cols-[minmax(0,1fr)_23rem]">
        <div className="space-y-12">
          <section><h2 className="text-2xl font-semibold">About the position</h2><RichText text={v.description} className="mt-4 max-w-[44rem] text-lg" /></section>
          <List title="Responsibilities" items={v.responsibilities} />
          <List title="Requirements" items={v.requirements} />
          <List title="Qualifications" items={v.qualifications} />
          <section><h2 className="text-2xl font-semibold">How to apply</h2>{open ? null : <p className="mt-3 font-semibold text-danger">This vacancy has closed. Applications are no longer accepted.</p>}<RichText text={v.how_to_apply} className="mt-4 max-w-[44rem]" /></section>
          {v.attachments.length ? <section><h2 className="text-2xl font-semibold">Forms and documents</h2><ul className="mt-4 space-y-3">{v.attachments.map((a) => <li key={a.id}><FileLink file={{ href: `/files/attachment/${a.id}`, title: a.title, mime: a.mime_type, size: a.size_bytes, external: Boolean(a.external_url) }} /></li>)}</ul></section> : null}
        </div>
        <aside className="self-start bg-mist p-7">
          <p className="text-sm font-semibold text-muted">Closing date</p>
          <p className="tabular mt-1 text-2xl font-semibold leading-tight">{formatDateTime(v.closing_at)}</p>
          {open ? <p className="mt-2"><Countdown closing={v.closing_at} /></p> : null}
          <div className="mt-6"><Facts items={[
            ["Department", v.departments ? <Link key="d" href={`/departments/${v.departments.slug}`} className="text-link">{v.departments.name}</Link> : null],
            ["Positions", String(v.positions)], ["Type", v.employment_type], ["Location", v.location],
            ["Salary", v.public_salary], ["Advertised", formatDate(v.published_on)], ["Enquiries", v.enquiries],
          ]} /></div>
        </aside>
      </div>
      <div className="wrap"><NewsFooter id={v.id} path={`/vacancies/${v.slug}`} title={v.title} category="vacancies" /></div>
    </>
  );
}
