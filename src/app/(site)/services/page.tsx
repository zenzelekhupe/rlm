import type { Metadata } from "next";
import Link from "next/link";
import { LinkButton, PageHeader } from "@/components/ui";
import { services } from "@/content/services";

export const metadata: Metadata = { title: "Municipal services", description: "Water, electricity, refuse, roads, accounts, licences, housing and more." };

const groups: [string, string[]][] = [
  ["Your home and street", ["water", "electricity", "sanitation", "waste", "roads", "streetlights"]],
  ["Accounts, permits and business", ["accounts", "building-plans", "housing", "business-licensing", "traffic-licensing"]],
  ["Safety, community and transport", ["fire-emergency", "parks-cemeteries", "libraries-facilities", "public-transport"]],
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader title="Municipal services" crumbs={[{ label: "Municipal services" }]} intro="Find out how a service works, who to phone and how to report a problem.">
        <div className="mt-7 flex flex-wrap gap-3"><LinkButton href="/customer-care/report" variant="gold">Report a problem</LinkButton><LinkButton href="/customer-care/track" variant="outlineLight">Track a complaint</LinkButton></div>
      </PageHeader>
      <div className="wrap mt-8 space-y-16">
        {groups.map(([title, slugs]) => (
          <section key={title} className="grid gap-x-14 gap-y-5 border-t-2 border-navy-900 pt-7 lg:grid-cols-[17rem_1fr]">
            <h2 className="text-2xl font-semibold leading-tight">{title}</h2>
            <ul className="grid gap-x-12 sm:grid-cols-2">
              {slugs.map((slug) => services.find((s) => s.slug === slug)!).map(({ slug, name, summary, icon: Icon }) => (
                <li key={slug} className="group relative flex gap-4 border-b border-line py-5"><Icon aria-hidden strokeWidth={1.5} className="mt-0.5 size-8 shrink-0 text-gold-700" /><div><h3 className="text-xl font-semibold leading-snug"><Link href={`/services/${slug}`} className="decoration-gold-500 decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline">{name}</Link></h3><p className="mt-0.5 text-muted">{summary}</p></div></li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
