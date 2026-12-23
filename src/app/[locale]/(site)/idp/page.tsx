import Link from "@/i18n/link";
import { DocumentList, documentSelect } from "@/components/site/document-list";
import { PageHeader } from "@/components/ui";
import { must } from "@/lib/content";
import { getContacts } from "@/i18n/content";
import type { Enums } from "@/lib/database.types";
import { telHref } from "@/lib/format";
import { publicDb } from "@/lib/supabase/public";
import { msg } from "@/i18n/translate";
import { getI18n, pageMetadata } from "@/i18n/server";

export const generateMetadata = pageMetadata("Integrated Development Plan", "The Integrated Development Plan of Rustenburg Local Municipality and how to take part.");

const steps = [[msg("Analysis"), msg("Communities and officials identify needs and problems in each ward.")], [msg("Strategies"), msg("Council agrees on its vision, objectives and priorities.")], [msg("Projects"), msg("Departments prepare projects with locations, costs and targets.")], [msg("Integration"), msg("Projects are checked against the budget and sector plans.")], [msg("Approval"), msg("A draft is published for comment before council adopts the final plan.")]];
const light = "font-semibold underline decoration-gold-400 decoration-2 underline-offset-[0.3em] hover:text-gold-400";

const latest = async (category: Enums<"document_category">, limit: number) =>
  must(await publicDb.from("documents").select(documentSelect).eq("category", category).order("financial_year", { ascending: false, nullsFirst: false }).order("published_on", { ascending: false, nullsFirst: false }).order("title").limit(limit));

export default async function IdpPage() {
  const { t, rows } = await getI18n();
  const [idp, sdbip, plans, contacts] = await Promise.all([latest("idp", 8), latest("sdbip", 5), latest("sector_plan", 20), getContacts()]);
  const documents = (list: Awaited<ReturnType<typeof latest>>) => rows("documents", list);
  const phone = contacts.find((c) => c.name === "Integrated Development Plan")?.phone;
  return (
    <>
      <PageHeader title={t("Integrated Development Plan")} crumbs={[{ label: t("Documents"), href: "/documents" }, { label: t("IDP") }]} intro={t("The IDP is the five-year plan that guides all municipal planning, budgets and projects. It is reviewed every year.")} />
      <div className="wrap mt-8 grid gap-x-20 gap-y-14 lg:grid-cols-[minmax(0,1fr)_23rem]">
        <div className="space-y-16">
          <section><h2 className="text-3xl font-semibold">{t("Plans and reviews")}</h2><div className="mt-6"><DocumentList documents={documents(idp)} heading="h3" /></div><p className="mt-5"><Link href="/documents?category=idp" className="text-link">{t("All IDP documents")}</Link></p></section>
          <section><h2 className="text-3xl font-semibold">{t("Service Delivery and Budget Implementation Plan")}</h2><p className="mt-3 text-muted">{t("The SDBIP turns the IDP and the budget into targets for each quarter.")}</p><div className="mt-6"><DocumentList documents={documents(sdbip)} heading="h3" /></div><p className="mt-5"><Link href="/documents?category=sdbip" className="text-link">{t("All SDBIP documents")}</Link></p></section>
          <section><h2 className="text-3xl font-semibold">{t("Sector plans")}</h2><p className="mt-3 text-muted">{t("Long-term plans for land, housing, water, electricity, transport, disaster management and the economy.")}</p><div className="mt-6"><DocumentList documents={documents(plans)} heading="h3" /></div></section>
          <section><h2 className="text-3xl font-semibold">{t("How the plan is made")}</h2><ol className="mt-6 border-t border-line">{steps.map(([name, text], i) => <li key={name} className="grid gap-x-6 border-b border-line py-5 sm:grid-cols-[2rem_10rem_1fr]"><span className="tabular text-xl font-semibold text-gold-700">{i + 1}</span><h3 className="text-xl font-semibold">{t(name)}</h3><p className="text-muted">{t(text)}</p></li>)}</ol></section>
        </div>
        <aside className="self-start bg-navy-900 p-8 text-white"><h2 className="text-2xl font-semibold leading-tight">{t("Preparing the 2027 to 2032 plan")}</h2><p className="mt-4 text-navy-100">{t("Work on the next five-year IDP has started. The process plan shows when residents and organisations can take part.")}</p><p className="mt-5"><Link href="/documents/idp-budget-and-pms-process-plan-2027-to-2032" className={light}>{t("Read the process plan")}</Link></p><p className="mt-3"><Link href="/participation" className={light}>{t("How to take part")}</Link></p><p className="mt-3"><Link href="/about#needs" className={light}>{t("What wards ask for")}</Link></p>{phone ? <p className="mt-7 border-t border-white/20 pt-5 text-navy-100">{t("IDP unit")}<br /><a href={telHref(phone)} className="tabular text-2xl font-semibold text-white hover:underline">{phone}</a></p> : null}</aside>
      </div>
    </>
  );
}
