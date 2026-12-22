import type { Metadata } from "next";
import Link from "next/link";
import { Filters } from "@/components/site/filters";
import { Badge, EmptyState, PageHeader } from "@/components/ui";
import { must, readText } from "@/lib/content";
import { publicDb } from "@/lib/supabase/public";

export const metadata: Metadata = { title: "Council and ward councillors", description: "Find your ward councillor and the members of the Rustenburg council." };

const seats: [string, number][] = [["ANC", 35], ["DA", 13], ["EFF", 12], ["ActionSA", 6], ["SACP", 4], ["VF Plus", 3], ["MKP", 3], ["Labour", 3], ["SLK26", 2], ["RPP", 2]];
const singles = ["LSM", "PA", "BBS", "Tsogang", "ATM", "Purple", "BakanaPC"];

export default async function CouncilPage({ searchParams }: PageProps<"/about/council">) {
  const sp = await searchParams;
  const q = readText(sp.q), ward = readText(sp.ward);
  const [councillorsR, wardsR] = await Promise.all([publicDb.from("councillors").select("*").order("ward_number").order("full_name"), publicDb.from("wards").select("number, areas").order("number")]);
  const all = must(councillorsR), wards = must(wardsR);
  const matches = (name: string) => !q || name.toLowerCase().includes(q.toLowerCase());
  const shownWards = wards.filter((w) => (!ward || String(w.number) === ward) && (!q || all.some((c) => c.ward_number === w.number && matches(c.full_name))));
  const proportional = ward ? [] : all.filter((c) => c.seat === "proportional" && matches(c.full_name)).sort((a, b) => a.full_name.split(" ").slice(2).join(" ").localeCompare(b.full_name.split(" ").slice(2).join(" ")));
  return (
    <>
      <PageHeader title="Council and ward councillors" crumbs={[{ label: "About us", href: "/about" }, { label: "Council" }]} intro="Council has 90 members: 45 ward councillors chosen by the residents of each ward, and 45 councillors from party lists." />
      <div className="wrap mt-6">
        <Filters path="/about/council" query={q} placeholder="Councillor surname" filters={[{ name: "ward", label: "Ward", any: "All wards", value: ward, options: wards.map((w) => [String(w.number), `Ward ${w.number}`]) }]} />
        <p className="mt-4 text-sm text-muted">Not sure of your ward? Look it up with your address or ID number on the <a href="https://www.elections.org.za" className="text-link">Electoral Commission website</a>.</p>
        <section className="mt-12"><h2 className="text-3xl font-semibold">Ward councillors</h2>
          {shownWards.length ? <ul className="mt-6 grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-3">{shownWards.map((w) => {
            const list = all.filter((c) => c.ward_number === w.number);
            return <li key={w.number} className="flex gap-5 border-b border-r border-line p-5"><span className="tabular w-12 shrink-0 text-3xl font-semibold text-navy-800"><span className="sr-only">Ward </span>{w.number}</span><div>{list.length ? list.map((c) => <p key={c.id} className="font-semibold">{c.full_name}</p>) : <p className="text-muted">Not listed on the municipal website</p>}{list.length > 1 || !list.length ? <p className="mt-1"><Badge tone="gold">To be confirmed</Badge></p> : null}{w.areas ? <p className="mt-1 text-sm text-muted">{w.areas}</p> : null}</div></li>;
          })}</ul> : <div className="mt-6"><EmptyState title="No ward councillor matches your search" /></div>}
        </section>
        {proportional.length ? <section className="mt-16"><h2 className="text-3xl font-semibold">Proportional representation councillors</h2><ul className="mt-6 grid gap-x-10 border-t border-line sm:grid-cols-2 lg:grid-cols-3">{proportional.map((c) => <li key={c.id} className="border-b border-line py-3">{c.full_name}</li>)}</ul></section> : null}
        <section className="mt-16 grid gap-x-16 gap-y-10 bg-mist p-7 sm:p-10 lg:grid-cols-2">
          <div><h2 className="text-2xl font-semibold">Seats by party</h2><p className="mt-1 text-sm text-muted">Local government elections, 4 November 2026.</p>
            <table className="mt-5 w-full"><thead className="sr-only"><tr><th>Party</th><th>Seats</th></tr></thead><tbody>{seats.map(([p, n]) => <tr key={p}><th scope="row" className="w-24 py-1 text-left font-semibold">{p}</th><td className="py-1"><span className="flex items-center gap-3"><span aria-hidden className="h-4 bg-navy-800" style={{ width: `${(n / 35) * 75}%` }} /><span className="tabular">{n}</span></span></td></tr>)}</tbody></table>
            <p className="mt-3 text-sm text-muted">One seat each: {singles.join(", ")}. Source: municipalities.co.za.</p></div>
          <div><h2 className="text-2xl font-semibold">Attend a council meeting</h2><p className="mt-3">Notices of council meetings are published before each meeting, with the date and venue. Minutes are added to the document library.</p><ul className="mt-5 space-y-2.5"><li><Link href="/notices?category=Council+meetings" className="text-link">Council meeting notices</Link></li><li><Link href="/documents?category=council_document" className="text-link">Council minutes</Link></li><li><Link href="/documents/rules-of-order-by-law" className="text-link">Rules of Order By-law</Link></li></ul></div>
        </section>
      </div>
    </>
  );
}
