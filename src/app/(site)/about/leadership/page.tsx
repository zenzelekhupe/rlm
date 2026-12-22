import type { Metadata } from "next";
import Link from "next/link";
import { ConfirmBadge, ContactLines, Portrait } from "@/components/site/person";
import { PageHeader } from "@/components/ui";
import { must } from "@/lib/content";
import { publicDb } from "@/lib/supabase/public";

export const metadata: Metadata = { title: "Mayor and political leadership", description: "The Executive Mayor, Speaker, Single Whip and Members of the Mayoral Committee." };

export default async function LeadershipPage() {
  const leaders = must(await publicDb.from("leaders").select("*").in("leadership_group", ["political", "mayoral_committee"]).order("sort_order"));
  const [mayor, ...others] = leaders.filter((l) => l.leadership_group === "political");
  const committee = leaders.filter((l) => l.leadership_group === "mayoral_committee");
  return (
    <>
      <PageHeader title="Mayor and political leadership" crumbs={[{ label: "About us", href: "/about" }, { label: "Political leadership" }]} intro="Elected by council after the local government elections of 4 November 2026." />
      <div className="wrap mt-8">
        {mayor ? (
          <section className="grid gap-8 md:grid-cols-[17rem_1fr] md:items-center md:gap-14">
            <Portrait leader={mayor} className="aspect-4/5 w-full max-w-72 text-7xl!" />
            <div><p className="text-lg font-semibold text-gold-700">{mayor.position}</p><h2 className="mt-1 text-3xl font-semibold leading-tight md:text-5xl">{mayor.full_name}</h2><p className="mt-5 max-w-2xl font-serif text-xl leading-relaxed">{mayor.biography}</p><ContactLines leader={mayor} /><p className="mt-6"><Link href="/news/thabang-rampou-elected-executive-mayor-of-rustenburg" className="text-link">Read about the election of the Executive Mayor</Link></p></div>
          </section>
        ) : null}
        <section className="mt-16 grid gap-x-14 gap-y-10 border-t-2 border-navy-900 pt-10 md:grid-cols-2">
          {others.map((l) => (
            <div key={l.id} className="flex gap-6"><Portrait leader={l} className="h-32 w-28 shrink-0" /><div><p className="font-semibold text-gold-700">{l.position}</p><h2 className="mt-0.5 text-2xl font-semibold leading-tight">{l.full_name}</h2><p className="mt-1"><ConfirmBadge show={l.needs_confirmation} /></p><p className="mt-2 text-muted">{l.biography}</p><ContactLines leader={l} /></div></div>
          ))}
        </section>
        <section className="mt-20"><h2 className="text-3xl font-semibold">Mayoral Committee</h2><p className="mt-3 max-w-2xl text-muted">Members of the Mayoral Committee (MMCs) help the Executive Mayor oversee the work of the departments.</p>
          <ul className="mt-8 grid gap-x-14 border-t border-line md:grid-cols-2">{committee.map((l) => <li key={l.id} className="border-b border-line py-5"><h3 className="text-xl font-semibold leading-snug">{l.full_name}</h3><p className="text-muted">{l.position}</p></li>)}</ul>
        </section>
        <p className="mt-12"><Link href="/about/council" className="text-link">See all councillors</Link></p>
      </div>
    </>
  );
}
