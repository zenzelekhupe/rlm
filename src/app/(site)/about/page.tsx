import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "About the municipality", description: "The history, vision, council and communities of Rustenburg Local Municipality." };

const places = ["Rustenburg", "Tlhabane", "Boitekong", "Phatsima", "Hartbeesfontein", "Kroondal", "Marikana", "Phokeng", "Luka", "Kanana", "Lethabong"];
const priorities = ["Basic services and infrastructure", "Economic growth and jobs", "Financial viability", "A clean, green and safe environment", "Rural development", "Good governance and public participation", "Institutional development"];
const facts = [["562 031", "people counted in Census 2022"], ["3 423 km²", "municipal area"], ["45", "wards"], ["90", "councillors"]];

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About the municipality" crumbs={[{ label: "About us" }]} intro="Rustenburg Local Municipality is a Category B municipality in the Bojanala Platinum District of North West." />
      <div className="wrap mt-8 grid items-center gap-x-16 gap-y-10 lg:grid-cols-2">
        <Image src="/images/olifantsnek.jpg" alt="Cliffs of the Magaliesberg rising above grassland" width={1000} height={620} priority sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-3/2 w-full object-cover" />
        <div>
          <p className="font-serif text-xl leading-relaxed md:text-2xl">The municipality lies on the northern side of the Magaliesberg, on some of the richest platinum deposits in the world. Mining is the largest part of the local economy.</p>
          <p className="mt-5 text-muted">It was established by North West Provincial Gazette 5574 of 29 September 2000, under section 12 of the Municipal Structures Act, 117 of 1998. It serves the city of Rustenburg and the towns and villages around it.</p>
          <p className="mt-6"><Link href="/about/council" className="text-link">Council and ward councillors</Link></p>
        </div>
      </div>
      <div className="wrap mt-16">
        <dl className="grid grid-cols-2 border-y-2 border-navy-900 lg:grid-cols-4">
          {facts.map(([n, l]) => <div key={l} className="flex flex-col-reverse justify-end border-line px-5 py-7 even:border-l lg:not-first:border-l max-lg:nth-[n+3]:border-t"><dt className="mt-1 text-muted">{l}</dt><dd className="tabular whitespace-nowrap text-2xl font-semibold sm:text-4xl">{n}</dd></div>)}
        </dl>
        <p className="mt-3 text-sm text-muted">Source: Integrated Development Plan 2026/27.</p>
      </div>
      <section className="mt-20 bg-navy-900 py-16 text-white md:py-24">
        <div className="wrap grid gap-x-20 gap-y-12 lg:grid-cols-2">
          <div><h2 className="text-2xl font-semibold text-gold-400">Vision</h2><p className="mt-4 font-serif text-2xl leading-snug md:text-4xl md:leading-snug">A smart and environmentally friendly city where all communities enjoy a high quality of life and diversity.</p></div>
          <div className="lg:border-l lg:border-white/20 lg:pl-20"><h2 className="text-2xl font-semibold text-gold-400">Mission</h2><p className="mt-4 text-lg leading-relaxed text-navy-100">To continuously improve the quality of life of residents by stimulating economic growth, improving the quality of services through best practice, and working sustainably with an inclusive approach to government.</p></div>
        </div>
      </section>
      <div className="wrap mt-20 grid gap-x-20 gap-y-14 lg:grid-cols-2">
        <section><h2 className="text-3xl font-semibold">Strategic priorities</h2><ol className="mt-6 border-t border-line">{priorities.map((p, i) => <li key={p} className="flex gap-5 border-b border-line py-3.5 text-lg"><span className="tabular w-5 font-semibold text-gold-700">{i + 1}</span>{p}</li>)}</ol><p className="mt-5"><Link href="/idp" className="text-link">Read the Integrated Development Plan</Link></p></section>
        <section><h2 className="text-3xl font-semibold">Our communities</h2><p className="mt-4 text-muted">Places served by the municipality include:</p><ul className="mt-5 flex flex-wrap gap-x-7 gap-y-2 font-serif text-2xl text-navy-800">{places.map((p) => <li key={p}>{p}</li>)}</ul>
          <h2 className="mt-12 text-3xl font-semibold">How the municipality works</h2><ul className="mt-5 border-t border-line">{[["Mayor and political leadership", "/about/leadership"], ["Municipal Manager", "/about/municipal-manager"], ["Departments", "/departments"], ["Development projects", "/projects"]].map(([l, h]) => <li key={h} className="border-b border-line"><Link href={h} className="block py-3.5 font-semibold text-navy-800 decoration-gold-500 decoration-2 underline-offset-4 hover:underline">{l}</Link></li>)}</ul>
        </section>
      </div>
    </>
  );
}
