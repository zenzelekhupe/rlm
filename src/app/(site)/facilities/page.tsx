import type { Metadata } from "next";
import Link from "next/link";
import { FacilityList } from "@/components/site/facility-list";
import { Filters, ResultCount } from "@/components/site/filters";
import { EmptyState, PageHeader } from "@/components/ui";
import { must, readText } from "@/lib/content";
import { facilityKinds } from "@/lib/labels";
import { publicDb } from "@/lib/supabase/public";

export const metadata: Metadata = { title: "Community facilities", description: "Halls, sports grounds, swimming pools, parks, cemeteries, waste sites and municipal offices." };

export default async function FacilitiesPage({ searchParams }: PageProps<"/facilities">) {
  const sp = await searchParams;
  const q = readText(sp.q), rawKind = readText(sp.kind), kind = rawKind in facilityKinds ? rawKind : "";
  const all = must(await publicDb.from("facilities").select("*").order("sort_order").order("name"));
  const kinds = Object.keys(facilityKinds).filter((k) => all.some((f) => f.kind === k));
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const found = all.filter((f) => (!kind || f.kind === kind) && words.every((w) => `${f.name} ${f.area ?? ""} ${f.address ?? ""} ${f.description ?? ""} ${facilityKinds[f.kind]}`.toLowerCase().includes(w)));
  return (
    <>
      <PageHeader title={kind ? facilityKinds[kind] : "Community facilities"} crumbs={kind ? [{ label: "Community facilities", href: "/facilities" }, { label: facilityKinds[kind] }] : [{ label: "Community facilities" }]} intro="Find a hall, library, sports ground, park, cemetery or municipal office, and the number to phone." />
      <div className="wrap mt-6">
        <Filters path="/facilities" query={q} placeholder="Name, area or ward" filters={[{ name: "kind", label: "Type of facility", any: "All facilities", value: kind, options: kinds.map((k) => [k, facilityKinds[k]]) }]} />
        <ResultCount total={found.length} noun="facility" plural="facilities" />
        {found.length ? <div className="mt-6 space-y-16">{kinds.map((k) => { const list = found.filter((f) => f.kind === k); return list.length ? <section key={k}><h2 className="text-3xl font-semibold leading-tight">{facilityKinds[k]}</h2><FacilityList facilities={list} className="mt-6" /></section> : null; })}</div> : <div className="mt-4"><EmptyState title="No facilities match your search">Try the name of a town or ward, or clear the filters.</EmptyState></div>}
        <p className="mt-14 max-w-3xl text-muted">The list comes from the official website and the Integrated Development Plan 2026/27. It does not yet include every facility. To book a hall, phone Civil Facilities. The <Link href="/services/community-facilities" className="text-link">service page</Link> explains how.</p>
      </div>
    </>
  );
}
