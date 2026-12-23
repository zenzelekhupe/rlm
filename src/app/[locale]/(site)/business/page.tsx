import Image from "next/image";
import Link from "@/i18n/link";
import { SectionColumns, SmartLink, SourceLine } from "@/components/site/content-blocks";
import { buttonClass, PageHeader } from "@/components/ui";
import { getContacts, getSections, getStatistics } from "@/i18n/content";
import { telHref } from "@/lib/format";
import { msg } from "@/i18n/translate";
import { getI18n, pageMetadata } from "@/i18n/server";

export const generateMetadata = pageMetadata("Business and investment", "Business licences, enterprise support and investment in Rustenburg.");

const routes = [
  [msg("Get a business licence"), msg("See which businesses need a licence, then apply online on LED Connect."), "/services/business-licensing", msg("Business licences")],
  [msg("Supply the municipality"), msg("Find open tenders and quotations with their documents."), "/tenders", msg("See tenders")],
  [msg("Plan a building or development"), msg("Speak to Development Planning about zoning and building plans."), "/services/building-plans", msg("Planning and building")],
] as const;

export default async function BusinessPage() {
  const { t } = await getI18n();
  const [sections, stats, contacts] = await Promise.all([getSections("business"), getStatistics(), getContacts()]);
  const economy = stats.filter((s) => s.topic === "economy"), numbers = contacts.filter((c) => c.topic === "Business, tenders and jobs" && c.phone);
  return (
    <>
      <PageHeader title={t("Business and investment")} crumbs={[{ label: t("Business and investment") }]} intro={t("Rustenburg's economy is built on platinum mining, with plans to grow trade, manufacturing, agriculture and tourism.")} />
      <div className="wrap mt-8">
        <div className="grid border-t-2 border-navy-900 lg:grid-cols-3">
          {routes.map(([name, text, href, action]) => <section key={href} className="flex flex-col border-line py-8 max-lg:border-b lg:px-9 lg:first:pl-0 lg:not-first:border-l"><h2 className="text-2xl font-semibold leading-tight">{t(name)}</h2><p className="mb-6 mt-3 flex-1 text-lg text-muted">{t(text)}</p><Link href={href} className={buttonClass("outline", "self-start")}>{t(action)}</Link></section>)}
        </div>
        <section className="mt-20 grid items-center gap-x-16 gap-y-10 lg:grid-cols-2">
          <Image src="/images/royal-bafokeng-stadium.jpg" alt={t("Night match at Royal Bafokeng Stadium in Phokeng")} width={860} height={640} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-4/3 w-full object-cover" />
          <div><h2 className="text-3xl font-semibold leading-tight">{t("Why Rustenburg")}</h2>
            {economy.length ? <dl className="mt-6 grid grid-cols-2 border-y border-line">{economy.map((r) => <div key={r.id} className="flex flex-col-reverse justify-end px-5 py-6 first:pl-0 not-first:border-l not-first:border-line"><dt className="mt-1 text-muted">{r.label}</dt><dd className="tabular text-4xl font-semibold">{r.value}</dd></div>)}</dl> : null}
            <SourceLine rows={economy} />
            <p className="mt-6 text-lg">{t("The N4 Platinum Corridor links the city to Pretoria in the east and Botswana in the west. Visitors to Sun City and Pilanesberg National Park, both outside the municipality, travel through the area all year.")}</p>
            <p className="mt-5"><SmartLink href="https://rustenburgconnect.com/index.php">{t("Open LED Connect")}</SmartLink></p></div>
        </section>
        <SectionColumns sections={sections} className="mt-20" />
        <section className="mt-6 grid gap-x-16 gap-y-8 bg-navy-900 p-8 text-white sm:p-12 lg:grid-cols-2"><div><h2 className="text-3xl font-semibold leading-tight">{t("Talk to the right office")}</h2><p className="mt-4 text-lg text-navy-100">{t("Local Economic Development supports small businesses, farmers and investors. Supply Chain Management answers questions about bids.")}</p></div><ul className="divide-y divide-white/20">{numbers.map((c) => <li key={c.id} className="flex justify-between gap-6 py-3.5"><span>{c.name}</span><a href={telHref(c.phone!)} className="tabular whitespace-nowrap font-semibold hover:underline">{c.phone}</a></li>)}</ul></section>
      </div>
    </>
  );
}
