import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/i18n/link";
import { notFound } from "next/navigation";
import { ConfirmNote, PhoneList } from "@/components/site/content-blocks";
import { Portrait } from "@/components/site/person";
import { ServiceIcon } from "@/components/site/service-icon";
import { Facts, LinkButton, PageHeader, RichText } from "@/components/ui";
import { mediaUrl, must, unitsOf } from "@/lib/content";
import { getDepartments, getServices } from "@/i18n/content";
import { telHref } from "@/lib/format";
import { publicDb } from "@/lib/supabase/public";
import * as stored from "@/lib/content";
import { getI18n } from "@/i18n/server";

const find = async (slug: string) => (await getDepartments()).find((d) => d.slug === slug);
export async function generateMetadata({ params }: PageProps<"/[locale]/departments/[slug]">): Promise<Metadata> {
  const { row } = await getI18n();
  const d = await find((await params).slug);
  return d ? { title: d.name, description: d.summary } : {};
}

export default async function DepartmentPage({ params }: PageProps<"/[locale]/departments/[slug]">) {
  const { t, rows, langOf } = await getI18n();
  const d = await find((await params).slug);
  if (!d) notFound();
  // Phones, letters and documents use the English name.
  const official = (await stored.getDepartments()).find((x) => x.id === d.id)?.name;
  const [services, leadersR, tendersR] = await Promise.all([
    getServices(),
    publicDb.from("leaders").select("*").eq("department_id", d.id).eq("leadership_group", "administration").order("sort_order").limit(1),
    publicDb.from("tenders").select("id, title").eq("department_id", d.id).eq("tender_status", "open").gt("closing_at", new Date().toISOString()).order("closing_at"),
  ]);
  const own = services.filter((s) => s.department_id === d.id), units = unitsOf(d), head = rows("leaders", must(leadersR))[0], tenders = rows("tenders", must(tendersR));
  return (
    <>
      <PageHeader title={d.name} crumbs={[{ label: t("Departments"), href: "/departments" }, { label: d.name }]} intro={d.summary} />
      <div className="wrap mt-6 grid gap-x-20 gap-y-14 lg:grid-cols-[minmax(0,1fr)_23rem]">
        <div className="space-y-14">
          {d.description || d.image_path ? <div>{d.image_path ? <Image src={mediaUrl(d.image_path)!} alt={d.image_alt ?? ""} width={1000} height={560} priority sizes="(min-width: 1024px) 60vw, 100vw" className="mb-9 aspect-16/9 w-full object-cover" /> : null}{d.description ? <RichText text={d.description} className="max-w-[44rem] text-lg leading-relaxed" /> : null}</div> : null}
          <section><h2 className="text-3xl font-semibold">{t("What this department does")}</h2><ul className="mt-6 border-t border-line">{d.functions.map((f) => <li key={f} className="border-b border-line py-3.5 text-lg">{f}</li>)}</ul></section>
          {own.length ? <section><h2 className="text-3xl font-semibold">{t("Services")}</h2><ul className="mt-6 grid gap-x-12 border-t border-line sm:grid-cols-2">{own.map((s) => <li key={s.slug} className="group relative flex gap-4 border-b border-line py-5"><ServiceIcon name={s.icon} className="mt-0.5 size-7 shrink-0 text-navy-800" /><div><h3 className="text-lg font-semibold"><Link href={`/services/${s.slug}`} className="decoration-gold-500 decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline">{s.name}</Link></h3><p className="text-muted">{s.summary}</p></div></li>)}</ul></section> : null}
          {units.length ? <section><h2 className="text-3xl font-semibold">{t("Units and phone numbers")}</h2><PhoneList items={units} className="mt-6 grid gap-x-12 sm:grid-cols-2" /></section> : null}
          {tenders.length ? <section><h2 className="text-3xl font-semibold">{t("Open tenders")}</h2><ul className="mt-6 space-y-2.5">{tenders.map((x) => <li key={x.id}><Link href={`/tenders/${x.id}`} className="text-link" lang={langOf(x.title)}>{x.title}</Link></li>)}</ul></section> : null}
        </div>
        <aside className="self-start bg-mist p-7">
          {head ? <div className="mb-7"><Portrait leader={head} className="aspect-4/5 w-40" /><h2 className="mt-5 text-xl font-semibold leading-snug">{head.full_name}</h2><p className="text-muted">{head.position}</p>{head.biography ? <p className="mt-3">{head.biography}</p> : null}{head.needs_confirmation ? <ConfirmNote>{head.confirmation_note}</ConfirmNote> : null}</div> : null}
          <h2 className="text-xl font-semibold">{t("Contact")}</h2>
          <div className="mt-5"><Facts items={[...(head ? [] : [[d.head_title ?? t("Head"), d.head_name ?? t("To be confirmed")] as [string, string]]), [t("Phone"), d.phone ? <a key="p" href={telHref(d.phone)} className="tabular text-link">{d.phone}</a> : null], [t("Email"), d.email ? <a key="e" href={`mailto:${d.email}`} className="text-link break-all">{d.email}</a> : null], [t("Office"), d.location], [t("Official name"), official && official !== d.name ? <span key="o" lang="en-ZA">{official}</span> : null]]} /></div>
          <LinkButton href="/customer-care/report" className="mt-6 w-full">{t("Report a problem")}</LinkButton>
        </aside>
      </div>
    </>
  );
}
