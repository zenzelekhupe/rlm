import Link from "@/i18n/link";
import { PhoneList } from "@/components/site/content-blocks";
import { PhotoSlideshow } from "@/components/site/photo-slideshow";
import { DateBlock } from "@/components/site/rows";
import { Badge, DemoBadge, EmptyState, PageHeader } from "@/components/ui";
import { withResidents } from "@/content/municipal-photos";
import * as stored from "@/lib/content";
import { eventKinds } from "@/lib/labels";
import type { Tables } from "@/lib/database.types";
import { publicDb } from "@/lib/supabase/public";
import { msg } from "@/i18n/translate";
import { getI18n, pageMetadata } from "@/i18n/server";

export const generateMetadata = pageMetadata("Public participation", "Council meetings, IDP forums, community meetings and public comment.");

async function Events({ events }: { events: Tables<"participation_events">[] }) {
  const { t, formatDateTime } = await getI18n();
  return <ul className="mt-6 divide-y divide-line border-y border-line">{events.map((e) => <li key={e.id} className="flex gap-6 py-6"><DateBlock value={e.starts_at} /><div><p className="flex flex-wrap items-center gap-2"><Badge tone="navy">{t(eventKinds[e.kind])}</Badge>{e.is_demo ? <DemoBadge /> : null}</p><h3 className="mt-2 text-xl font-semibold leading-snug"><Link href={`/participation/${e.id}`} className="decoration-gold-500 decoration-2 underline-offset-4 hover:underline">{e.title}</Link></h3><p className="mt-1 text-muted">{e.description}</p>{e.venue ? <p className="mt-1">{e.venue}{e.kind === "council_meeting" ? "" : `, ${formatDateTime(e.starts_at)}`}</p> : null}{e.external_url ? <p className="mt-2"><a href={e.external_url} target="_blank" rel="noreferrer" className="text-link">{t("Read the official notice")}<span className="sr-only">{" "}{t("(opens in a new tab)")}</span></a></p> : null}</div></li>)}</ul>;
}

export default async function ParticipationPage() {
  const { t, rich, rows } = await getI18n();
  const events = rows("participation_events", stored.must(await publicDb.from("participation_events").select("*").order("starts_at", { ascending: false }).limit(40)));
  const offices = rows("contacts", (await stored.getContacts()).filter((c) => c.phone && ["Public participation and ward committees", "Office of the Speaker", "Integrated Development Plan"].includes(c.name)));
  const now = new Date().toISOString();
  const upcoming = events.filter((e) => (e.ends_at ?? e.starts_at) >= now).reverse(), past = events.filter((e) => (e.ends_at ?? e.starts_at) < now);
  return (
    <>
      <PageHeader title={t("Public participation")} crumbs={[{ label: t("Public participation") }]} intro={t("Residents have a right to take part in the decisions of their municipality. These are the ways to be heard.")} />
      <div className="wrap mt-8 grid gap-x-20 gap-y-16 lg:grid-cols-[minmax(0,1fr)_23rem]">
        <div className="space-y-16">
          <section><h2 className="text-3xl font-semibold">{t("Upcoming meetings")}</h2>{upcoming.length ? <Events events={upcoming} /> : <div className="mt-6"><EmptyState title={t("No upcoming meetings have been published")}>{rich("New dates are announced here and in the <a>public notices</a>.", { a: (x) => <Link href="/notices" className="text-link">{x}</Link> })}</EmptyState></div>}</section>
          <PhotoSlideshow label={t("Meetings and events in pictures")} photos={withResidents.map((p) => ({ ...p, alt: t(p.alt), caption: t(p.caption) }))} sizes="(min-width: 1024px) 60vw, 100vw" />
          <section><h2 className="text-3xl font-semibold">{t("Ways to take part")}</h2><dl className="mt-6 border-t border-line">{[[msg("Ward meetings"), msg("Your ward councillor and ward committee hold meetings to discuss local needs. Contact your councillor for dates.")], [msg("IDP Representative Forum"), msg("Community groups, businesses and residents discuss the priorities of the Integrated Development Plan.")], [msg("Comment on drafts"), msg("Draft budgets, by-laws and policies are published for comment before council decides.")], [msg("Council meetings"), msg("Ordinary council meetings are open to the public. Notices give the date and venue.")], [msg("Petitions"), msg("Hand petitions to the Office of the Speaker. Include your contact details and a clear request.")]].map(([name, text]) => <div key={name} className="grid gap-x-8 border-b border-line py-5 sm:grid-cols-[14rem_1fr]"><dt className="text-lg font-semibold">{t(name)}</dt><dd className="text-muted">{t(text)}</dd></div>)}</dl></section>
          {past.length ? <section><h2 className="text-3xl font-semibold">{t("Recent meetings")}</h2><Events events={past} /></section> : null}
        </div>
        <aside className="self-start bg-mist p-7"><h2 className="text-xl font-semibold">{t("Who to contact")}</h2><PhoneList items={offices.map((c) => ({ name: c.name, phone: c.phone!, note: c.email ?? undefined }))} className="mt-4 border-[#c9cfd8]" /><h2 className="mt-8 text-xl font-semibold">{t("Documents and notices")}</h2><ul className="mt-3 space-y-2.5"><li><Link href="/notices?category=Public+participation" className="text-link">{t("Public participation notices")}</Link></li><li><Link href="/documents?category=public_notice" className="text-link">{t("Notices in the document library")}</Link></li><li><Link href="/idp" className="text-link">{t("Integrated Development Plan")}</Link></li><li><Link href="/about/council" className="text-link">{t("Find your ward councillor")}</Link></li></ul></aside>
      </div>
    </>
  );
}
