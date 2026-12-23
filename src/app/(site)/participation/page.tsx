import type { Metadata } from "next";
import Link from "next/link";
import { PhoneList } from "@/components/site/content-blocks";
import { DateBlock } from "@/components/site/rows";
import { Badge, DemoBadge, EmptyState, PageHeader } from "@/components/ui";
import { getContacts, must } from "@/lib/content";
import { formatDateTime } from "@/lib/format";
import { eventKinds } from "@/lib/labels";
import type { Tables } from "@/lib/database.types";
import { publicDb } from "@/lib/supabase/public";

export const metadata: Metadata = { title: "Public participation", description: "Council meetings, IDP forums, community meetings and public comment." };

function Events({ events }: { events: Tables<"participation_events">[] }) {
  return <ul className="mt-6 divide-y divide-line border-y border-line">{events.map((e) => <li key={e.id} className="flex gap-6 py-6"><DateBlock value={e.starts_at} /><div><p className="flex flex-wrap items-center gap-2"><Badge tone="navy">{eventKinds[e.kind]}</Badge>{e.is_demo ? <DemoBadge /> : null}</p><h3 className="mt-2 text-xl font-semibold leading-snug"><Link href={`/participation/${e.id}`} className="decoration-gold-500 decoration-2 underline-offset-4 hover:underline">{e.title}</Link></h3><p className="mt-1 text-muted">{e.description}</p>{e.venue ? <p className="mt-1">{e.venue}{e.kind === "council_meeting" ? "" : `, ${formatDateTime(e.starts_at)}`}</p> : null}{e.external_url ? <p className="mt-2"><a href={e.external_url} target="_blank" rel="noreferrer" className="text-link">Read the official notice<span className="sr-only"> (opens in a new tab)</span></a></p> : null}</div></li>)}</ul>;
}

export default async function ParticipationPage() {
  const events = must(await publicDb.from("participation_events").select("*").order("starts_at", { ascending: false }).limit(40));
  const offices = (await getContacts()).filter((c) => c.phone && ["Public participation and ward committees", "Office of the Speaker", "Integrated Development Plan"].includes(c.name));
  const now = new Date().toISOString();
  const upcoming = events.filter((e) => (e.ends_at ?? e.starts_at) >= now).reverse(), past = events.filter((e) => (e.ends_at ?? e.starts_at) < now);
  return (
    <>
      <PageHeader title="Public participation" crumbs={[{ label: "Public participation" }]} intro="Residents have a right to take part in the decisions of their municipality. These are the ways to be heard." />
      <div className="wrap mt-8 grid gap-x-20 gap-y-16 lg:grid-cols-[minmax(0,1fr)_23rem]">
        <div className="space-y-16">
          <section><h2 className="text-3xl font-semibold">Upcoming meetings</h2>{upcoming.length ? <Events events={upcoming} /> : <div className="mt-6"><EmptyState title="No upcoming meetings have been published">New dates are announced here and in the <Link href="/notices" className="text-link">public notices</Link>.</EmptyState></div>}</section>
          <section><h2 className="text-3xl font-semibold">Ways to take part</h2><dl className="mt-6 border-t border-line">{[["Ward meetings", "Your ward councillor and ward committee hold meetings to discuss local needs. Contact your councillor for dates."], ["IDP Representative Forum", "Community groups, businesses and residents discuss the priorities of the Integrated Development Plan."], ["Comment on drafts", "Draft budgets, by-laws and policies are published for comment before council decides."], ["Council meetings", "Ordinary council meetings are open to the public. Notices give the date and venue."], ["Petitions", "Hand petitions to the Office of the Speaker. Include your contact details and a clear request."]].map(([t, d]) => <div key={t} className="grid gap-x-8 border-b border-line py-5 sm:grid-cols-[14rem_1fr]"><dt className="text-lg font-semibold">{t}</dt><dd className="text-muted">{d}</dd></div>)}</dl></section>
          {past.length ? <section><h2 className="text-3xl font-semibold">Recent meetings</h2><Events events={past} /></section> : null}
        </div>
        <aside className="self-start bg-mist p-7"><h2 className="text-xl font-semibold">Who to contact</h2><PhoneList items={offices.map((c) => ({ name: c.name, phone: c.phone!, note: c.email ?? undefined }))} className="mt-4 border-[#c9cfd8]" /><h2 className="mt-8 text-xl font-semibold">Documents and notices</h2><ul className="mt-3 space-y-2.5"><li><Link href="/notices?category=Public+participation" className="text-link">Public participation notices</Link></li><li><Link href="/documents?category=public_notice" className="text-link">Notices in the document library</Link></li><li><Link href="/idp" className="text-link">Integrated Development Plan</Link></li><li><Link href="/about/council" className="text-link">Find your ward councillor</Link></li></ul></aside>
      </div>
    </>
  );
}
