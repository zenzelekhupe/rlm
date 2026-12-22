import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { buttonClass, PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Business and investment", description: "Business licences, enterprise support and investment in Rustenburg." };

const routes = [
  ["Get a business licence", "Apply online for licences and permits on LED Connect.", "https://rustenburgconnect.com/index.php", "Open LED Connect"],
  ["Supply the municipality", "Find open tenders and quotations with their documents.", "/tenders", "See tenders"],
  ["Plan a building or development", "Speak to Development Planning about zoning and building plans.", "/services/building-plans", "Planning and building"],
] as const;

export default function BusinessPage() {
  return (
    <>
      <PageHeader title="Business and investment" crumbs={[{ label: "Business and investment" }]} intro="Rustenburg's economy is built on platinum mining, with growing trade, services, agriculture and tourism." />
      <div className="wrap mt-8">
        <div className="grid border-t-2 border-navy-900 lg:grid-cols-3">
          {routes.map(([t, d, h, l]) => <section key={t} className="flex flex-col border-line py-8 max-lg:border-b lg:px-9 lg:first:pl-0 lg:not-first:border-l"><h2 className="text-2xl font-semibold leading-tight">{t}</h2><p className="mb-6 mt-3 flex-1 text-lg text-muted">{d}</p>{h.startsWith("http") ? <a href={h} target="_blank" rel="noreferrer" className={buttonClass("primary", "self-start")}>{l}<span className="sr-only"> (opens in a new tab)</span></a> : <Link href={h} className={buttonClass("outline", "self-start")}>{l}</Link>}</section>)}
        </div>
        <section className="mt-20 grid items-center gap-x-16 gap-y-10 lg:grid-cols-2">
          <Image src="/images/royal-bafokeng-stadium.jpg" alt="Night match at Royal Bafokeng Stadium in Phokeng" width={860} height={640} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-4/3 w-full object-cover" />
          <div><h2 className="text-3xl font-semibold leading-tight">Why Rustenburg</h2><dl className="mt-6 border-t border-line">{[["Platinum economy", "Mining makes up about 73% of local economic output and supports a wide supplier network."], ["Location", "The N4 highway links Rustenburg to Pretoria in the east and Botswana in the west."], ["Growing market", "Census 2022 counted 562 031 residents in the municipality."], ["Visitors", "Sun City and Pilanesberg National Park bring tourists through the area all year."]].map(([t, d]) => <div key={t} className="grid gap-x-6 border-b border-line py-4 sm:grid-cols-[11rem_1fr]"><dt className="font-semibold">{t}</dt><dd className="text-muted">{d}</dd></div>)}</dl><p className="mt-4 text-sm text-muted">Sources: municipal IDP and Statistics South Africa.</p></div>
        </section>
        <section className="mt-20 grid gap-x-16 gap-y-8 bg-navy-900 p-8 text-white sm:p-12 lg:grid-cols-2"><div><h2 className="text-3xl font-semibold leading-tight">Talk to Local Economic Development</h2><p className="mt-4 text-lg text-navy-100">The directorate supports small businesses, farmers and investors.</p></div><ul className="divide-y divide-white/20">{[["Directorate office", "014 590 3528"], ["Enterprise Development", "014 590 3054"], ["Rural Development", "014 590 3095"]].map(([l, n]) => <li key={l} className="flex justify-between gap-6 py-3.5"><span>{l}</span><a href={`tel:+27${n.replace(/\s/g, "").slice(1)}`} className="tabular font-semibold hover:underline">{n}</a></li>)}</ul></section>
        <p className="mt-8"><Link href="/documents/local-economic-development-plan" className="text-link">Read the Local Economic Development Plan</Link></p>
      </div>
    </>
  );
}
