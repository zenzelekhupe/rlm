import Link from "@/i18n/link";
import { PlacesMap } from "@/components/site/map/municipal-map";
import { LinkButton, PageHeader } from "@/components/ui";
import { unitsOf } from "@/lib/content";
import { getDepartments, getSettings } from "@/i18n/content";
import { telHref } from "@/lib/format";
import { msg } from "@/i18n/translate";
import { getI18n, pageMetadata } from "@/i18n/server";
import { ContactForm } from "./contact-form";

export const generateMetadata = pageMetadata("Contact us", "Phone numbers, emergency contacts, address and enquiry form for Rustenburg Local Municipality.");

export default async function ContactPage() {
  const { t, rich } = await getI18n();
  const [s, departments] = await Promise.all([getSettings(), getDepartments()]);
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Missionary Mpheni House, Rustenburg")}`;
  return (
    <>
      <PageHeader title={t("Contact us")} crumbs={[{ label: t("Contact") }]} intro={rich("Phone the switchboard on <a>{number}</a>. Choose 1 for the switchboard, 2 for customer care or 3 for disaster and emergency.", { a: (x) => <a href={telHref(s.switchboard)} className="tabular font-semibold text-white underline">{x}</a> }, { number: s.switchboard })} />
      <div className="wrap mt-8">
        <section id="emergency" className="grid border-2 border-danger lg:grid-cols-[1fr_2.4fr]">
          <div className="bg-danger p-7 text-white"><h2 className="text-2xl font-semibold leading-tight">{t("Emergency numbers")}</h2><p className="mt-2">{t("From a cellphone you can also dial 112.")}</p></div>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3">{[[msg("Fire and disaster"), s.emergency_fire], [msg("Law enforcement"), s.emergency_law], [msg("Traffic"), s.emergency_traffic], [msg("Water faults"), s.emergency_water], [msg("Police, Rustenburg"), "014 590 4100"], [msg("Anti-corruption hotline"), s.fraud_hotline]].map(([l, n]) => <li key={l} className="-ml-px -mt-px border border-line p-5"><span className="text-muted">{t(l)}</span><a href={telHref(n)} className="tabular block text-xl font-semibold hover:underline">{n}</a></li>)}</ul>
        </section>
        <section className="mt-8 flex flex-wrap items-center justify-between gap-x-10 gap-y-5 bg-gold-100 px-6 py-7 sm:px-9">
          <div className="max-w-2xl"><h2 className="text-2xl font-semibold leading-tight">{t("Pay your municipal account")}</h2><p className="mt-1.5">{t("Bank account number, branch code and reference for paying your municipal account.")}</p></div>
          <LinkButton href="/pay-account">{t("See the banking details")}</LinkButton>
        </section>
        <div className="mt-20 grid gap-x-20 gap-y-14 lg:grid-cols-[minmax(0,1fr)_23rem]">
          <section><h2 className="text-3xl font-semibold">{t("Send a message")}</h2><p className="mb-8 mt-3 max-w-2xl text-muted">{rich("Use this form for general questions. To report a fault, <a>report a problem</a> instead, so that you can track it.", { a: (x) => <Link href="/customer-care/report" className="text-link">{x}</Link> })}</p><ContactForm /></section>
          <aside className="space-y-9 self-start bg-mist p-7"><div><h2 className="text-xl font-semibold">{t("Visit")}</h2><p className="mt-2">{s.address}</p><p className="mt-3"><a href={map} target="_blank" rel="noreferrer" className="text-link">{t("Open in Google Maps")}<span className="sr-only">{" "}{t("(opens in a new tab)")}</span></a></p></div><div><h2 className="text-xl font-semibold">{t("Post")}</h2><p className="mt-2">{s.postal_address}</p></div><div><h2 className="text-xl font-semibold">{t("Customer care")}</h2><p className="mt-2"><a href={telHref(s.customer_care)} className="tabular text-link">{s.customer_care}</a>, {t("option 2")}</p><LinkButton href="/customer-care/track" variant="outline" className="mt-4 w-full">{t("Track a complaint")}</LinkButton></div></aside>
        </div>
      </div>
      <div id="map" className="mt-20 scroll-mt-28"><PlacesMap /></div>
      <div className="wrap">
        <section className="mt-20"><h2 className="text-3xl font-semibold">{t("Departments and units")}</h2><p className="mt-3 text-muted">{rich("To search every number by service, use the <a>contact directory</a>.", { a: (x) => <Link href="/contact/directory" className="text-link">{x}</Link> })}</p><div className="mt-7 border-t-2 border-navy-900">{departments.map((d) => <details key={d.id} className="group border-b border-line"><summary className="flex list-none flex-wrap items-center justify-between gap-x-6 py-4 text-lg font-semibold hover:text-gold-700 [&::-webkit-details-marker]:hidden"><span>{d.name}</span><span className="tabular text-base font-normal text-muted group-open:hidden">{t("Show {count} numbers", { count: unitsOf(d).length + 1 })}</span></summary><ul className="grid gap-x-12 pb-5 sm:grid-cols-2 lg:grid-cols-3">{[...(d.phone ? [{ name: t("Directorate office"), phone: d.phone }] : []), ...unitsOf(d)].map((u) => <li key={u.name + u.phone} className="flex justify-between gap-5 border-t border-line py-2.5"><span>{u.name}</span><a href={telHref(u.phone)} className="tabular text-link whitespace-nowrap">{u.phone}</a></li>)}</ul></details>)}</div></section>
      </div>
    </>
  );
}
