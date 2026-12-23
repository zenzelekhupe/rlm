import type { Metadata } from "next";
import { ConfirmNote, SmartLink } from "@/components/site/content-blocks";
import { Filters, ResultCount } from "@/components/site/filters";
import { EmptyState, PageHeader } from "@/components/ui";
import { must, readText } from "@/lib/content";
import { telHref } from "@/lib/format";
import { listingKinds } from "@/lib/labels";
import { publicDb } from "@/lib/supabase/public";

export const metadata: Metadata = { title: "Plan your visit", description: "Places to stay, tour operators and visitor information for Rustenburg." };

const order = ["information", "accommodation", "tour_operator"];

export default async function PlanPage({ searchParams }: PageProps<"/tourism/plan-your-visit">) {
  const sp = await searchParams;
  const q = readText(sp.q), rawKind = readText(sp.kind), kind = rawKind in listingKinds ? rawKind : "";
  const all = must(await publicDb.from("tourism_listings").select("*").order("sort_order").order("name"));
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const found = all.filter((l) => (!kind || l.kind === kind) && words.every((w) => `${l.name} ${l.location ?? ""} ${l.description ?? ""}`.toLowerCase().includes(w)));
  const kinds = [...order, ...Object.keys(listingKinds).filter((k) => !order.includes(k))];
  return (
    <>
      <PageHeader title="Plan your visit" crumbs={[{ label: "Tourism", href: "/tourism" }, { label: "Plan your visit" }]} intro="Places to stay and tour operators listed by the municipality. They are private businesses, so check prices and availability with them." />
      <div className="wrap mt-6">
        <Filters path="/tourism/plan-your-visit" query={q} placeholder="Name or place" filters={[{ name: "kind", label: "Show", any: "Everything", value: kind, options: order.map((k) => [k, listingKinds[k]]) }]} />
        <ResultCount total={found.length} noun="listing" plural="listings" />
        {found.length ? <div className="mt-6 space-y-16">{kinds.map((k) => { const list = found.filter((l) => l.kind === k); return list.length ? (
          <section key={k} className="grid gap-x-14 gap-y-4 border-t-2 border-navy-900 pt-6 lg:grid-cols-[17rem_1fr]"><h2 className="text-2xl font-semibold leading-tight">{listingKinds[k]}</h2>
            <ul className="grid gap-x-12 md:grid-cols-2">{list.map((l) => <li key={l.id} className="border-b border-line py-5"><h3 className="text-xl font-semibold leading-snug">{l.name}</h3>{l.location ? <p className="text-muted">{l.location}</p> : null}{l.description ? <p className="mt-2">{l.description}</p> : null}<p className="mt-2 flex flex-wrap gap-x-6 gap-y-1">{l.phone ? <a href={telHref(l.phone)} className="tabular text-link">{l.phone}</a> : null}{l.email ? <a href={`mailto:${l.email}`} className="text-link break-all">{l.email}</a> : null}{l.website ? <SmartLink href={l.website}>{new URL(l.website).hostname.replace(/^www\./, "")}</SmartLink> : null}</p>{l.needs_confirmation ? <ConfirmNote>No website of its own was found for this listing.</ConfirmNote> : null}</li>)}</ul>
          </section>
        ) : null; })}</div> : <div className="mt-4"><EmptyState title="Nothing matches your search">Try fewer words, or clear the filters.</EmptyState></div>}
      </div>
    </>
  );
}
