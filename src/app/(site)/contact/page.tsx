import type { Metadata } from "next";
import Link from "next/link";
import { LinkButton, PageHeader } from "@/components/ui";
import { getDepartments, getSettings, unitsOf } from "@/lib/content";
import { telHref } from "@/lib/format";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = { title: "Contact us", description: "Phone numbers, emergency contacts, address and enquiry form for Rustenburg Local Municipality." };

export default async function ContactPage() {
  const [s, departments] = await Promise.all([getSettings(), getDepartments()]);
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Missionary Mpheni House, Rustenburg")}`;
  return (
    <>
      <PageHeader title="Contact us" crumbs={[{ label: "Contact" }]} intro={<>Phone the switchboard on <a href={telHref(s.switchboard)} className="tabular font-semibold text-white underline">{s.switchboard}</a>. Choose 1 for the switchboard, 2 for customer care or 3 for disaster and emergency.</>} />
      <div className="wrap mt-8">
        <section id="emergency" className="grid border-2 border-danger lg:grid-cols-[1fr_2.4fr]">
          <div className="bg-danger p-7 text-white"><h2 className="text-2xl font-semibold leading-tight">Emergency numbers</h2><p className="mt-2">From a cellphone you can also dial 112.</p></div>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3">{[["Fire and disaster", s.emergency_fire], ["Law enforcement", s.emergency_law], ["Traffic", s.emergency_traffic], ["Water faults", s.emergency_water], ["Police, Rustenburg", "014 590 4100"], ["Anti-corruption hotline", s.fraud_hotline]].map(([l, n]) => <li key={l} className="-ml-px -mt-px border border-line p-5"><span className="text-muted">{l}</span><a href={telHref(n)} className="tabular block text-xl font-semibold hover:underline">{n}</a></li>)}</ul>
        </section>
        <div className="mt-20 grid gap-x-20 gap-y-14 lg:grid-cols-[minmax(0,1fr)_23rem]">
          <section><h2 className="text-3xl font-semibold">Send a message</h2><p className="mb-8 mt-3 max-w-2xl text-muted">Use this form for general questions. To report a fault, <Link href="/customer-care/report" className="text-link">report a problem</Link> instead, so that you can track it.</p><ContactForm /></section>
          <aside className="space-y-9 self-start bg-mist p-7"><div><h2 className="text-xl font-semibold">Visit</h2><p className="mt-2">{s.address}</p><p className="mt-3"><a href={map} target="_blank" rel="noreferrer" className="text-link">Open in Google Maps<span className="sr-only"> (opens in a new tab)</span></a></p></div><div><h2 className="text-xl font-semibold">Post</h2><p className="mt-2">{s.postal_address}</p></div><div><h2 className="text-xl font-semibold">Customer care</h2><p className="mt-2"><a href={telHref(s.customer_care)} className="tabular text-link">{s.customer_care}</a>, option 2</p><LinkButton href="/customer-care/track" variant="outline" className="mt-4 w-full">Track a complaint</LinkButton></div></aside>
        </div>
        <section className="mt-20"><h2 className="text-3xl font-semibold">Departments and units</h2><p className="mt-3 text-muted">To search every number by service, use the <Link href="/contact/directory" className="text-link">contact directory</Link>.</p><div className="mt-7 border-t-2 border-navy-900">{departments.map((d) => <details key={d.id} className="group border-b border-line"><summary className="flex list-none flex-wrap items-center justify-between gap-x-6 py-4 text-lg font-semibold hover:text-gold-700 [&::-webkit-details-marker]:hidden"><span>{d.name}</span><span className="tabular text-base font-normal text-muted group-open:hidden">Show {unitsOf(d).length + 1} numbers</span></summary><ul className="grid gap-x-12 pb-5 sm:grid-cols-2 lg:grid-cols-3">{[...(d.phone ? [{ name: "Directorate office", phone: d.phone }] : []), ...unitsOf(d)].map((u) => <li key={u.name + u.phone} className="flex justify-between gap-5 border-t border-line py-2.5"><span>{u.name}</span><a href={telHref(u.phone)} className="tabular text-link whitespace-nowrap">{u.phone}</a></li>)}</ul></details>)}</div></section>
      </div>
    </>
  );
}
