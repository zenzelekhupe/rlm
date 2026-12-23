import Link from "@/i18n/link";
import { BarTable, SectionColumns, SourceLine } from "@/components/site/content-blocks";
import { Filters } from "@/components/site/filters";
import { PhotoSlideshow } from "@/components/site/photo-slideshow";
import { Badge, EmptyState, PageHeader } from "@/components/ui";
import { inMeetings } from "@/content/municipal-photos";
import { must, readText } from "@/lib/content";
import { getSections, getStatistics } from "@/i18n/content";
import { publicDb } from "@/lib/supabase/public";
import { getI18n, pageMetadata } from "@/i18n/server";

export const generateMetadata = pageMetadata("Council and ward councillors", "Find your ward councillor and the members of the Rustenburg council.");

const surname = (name: string) => name.trim().split(" ").at(-1) ?? name;

export default async function CouncilPage({ searchParams }: PageProps<"/[locale]/about/council">) {
  const { t, rich, rows } = await getI18n();
  const sp = await searchParams;
  const q = readText(sp.q), ward = readText(sp.ward);
  const [councillorsR, wardsR, sections, stats] = await Promise.all([publicDb.from("councillors").select("*").order("ward_number").order("full_name"), publicDb.from("wards").select("number, areas").order("number"), getSections("council"), getStatistics()]);
  const all = rows("councillors", must(councillorsR)), wards = rows("wards", must(wardsR));
  const seats = stats.filter((s) => s.topic === "council_seats"), district = stats.filter((s) => s.topic === "district_seats");
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = (text: string) => words.every((w) => text.toLowerCase().includes(w));
  const shownWards = wards.filter((w) => (!ward || String(w.number) === ward) && (!q || matches(w.areas ?? "") || all.some((c) => c.ward_number === w.number && matches(c.full_name))));
  const proportional = ward ? [] : all.filter((c) => c.seat === "proportional" && matches(c.full_name)).sort((a, b) => surname(a.full_name).localeCompare(surname(b.full_name)));
  const none = !shownWards.length && !proportional.length;
  return (
    <>
      <PageHeader title={t("Council and ward councillors")} crumbs={[{ label: t("About us"), href: "/about" }, { label: t("Council") }]} intro={t("Council has 90 members: 45 ward councillors chosen by the residents of each ward, and 45 councillors from party lists. They were sworn in on 24 November 2026.")} />
      <div className="wrap mt-6">
        <Filters path="/about/council" query={q} placeholder={t("Councillor name or area")} filters={[{ name: "ward", label: t("Ward"), any: t("All wards"), value: ward, options: wards.map((w) => [String(w.number), t("Ward {number}", { number: w.number })]) }]} />
        <p className="mt-4 text-sm text-muted">{rich("Not sure of your ward? Look it up with your address or ID number on the <iec>Electoral Commission website</iec>. For a councillor's contact details, phone the <speaker>Office of the Speaker</speaker>.", {
          iec: (x) => <a href="https://www.elections.org.za" className="text-link">{x}</a>,
          speaker: (x) => <Link href="/contact/directory?topic=Council+and+administration" className="text-link">{x}</Link>,
        })}</p>
        {none ? <div className="mt-10"><EmptyState title={t("No councillor or ward matches your search")}>{t("Try only a surname, or clear the filters.")}</EmptyState></div> : null}
        {shownWards.length ? <section className="mt-12"><h2 className="text-3xl font-semibold">{t("Ward councillors")}</h2>
          <ul className="mt-6 grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-3">{shownWards.map((w) => {
            const list = all.filter((c) => c.ward_number === w.number);
            return <li key={w.number} className="flex gap-5 border-b border-r border-line p-5"><span className="tabular w-12 shrink-0 text-3xl font-semibold text-navy-800"><span className="sr-only">{t("Ward")}{" "}</span>{w.number}</span><div>{list.length ? list.map((c) => <div key={c.id}><p className="font-semibold">{c.full_name}{c.party ? <span className="font-normal text-muted">, {c.party}</span> : null}</p>{c.needs_confirmation ? <div className="mt-1"><Badge tone="gold">{t("To be confirmed")}</Badge>{c.confirmation_note ? <p className="mt-1 text-sm text-muted">{c.confirmation_note}</p> : null}</div> : null}</div>) : <p className="text-muted">{t("Not listed")}</p>}{w.areas ? <p className="mt-1 text-sm text-muted">{w.areas}</p> : null}</div></li>;
          })}</ul>
        </section> : null}
        {proportional.length ? <section className="mt-16"><h2 className="text-3xl font-semibold">{t("Proportional representation councillors")}</h2><p className="mt-3 max-w-2xl text-muted">{t("These councillors come from party lists and represent the whole municipality.")}{proportional.every((c) => !c.party) ? ` ${t("The minutes of the first council meeting do not name their parties.")}` : ""}</p><ul className="mt-6 grid gap-x-10 border-t border-line sm:grid-cols-2 lg:grid-cols-3">{proportional.map((c) => <li key={c.id} className="border-b border-line py-3">{c.full_name}{c.party ? <span className="text-muted">, {c.party}</span> : null}{c.needs_confirmation && c.confirmation_note ? <span className="block text-sm text-gold-700">{c.confirmation_note}</span> : null}</li>)}</ul></section> : null}
        <section className="mt-16 grid items-center gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.6fr]">
          <div><h2 className="text-3xl font-semibold leading-tight md:text-[2.25rem]">{t("Inside the meeting room")}</h2><p className="mt-4 max-w-md text-lg text-muted">{t("Photographs from meetings at the municipality.")}</p></div>
          <PhotoSlideshow label={t("Inside the meeting room")} photos={inMeetings.map((p) => ({ ...p, alt: t(p.alt), caption: t(p.caption) }))} sizes="(min-width: 1024px) 60vw, 100vw" />
        </section>
        <section className="mt-16 grid gap-x-16 gap-y-12 bg-mist p-7 sm:p-10 lg:grid-cols-2">
          <div><BarTable caption={t("Seats by party")} rows={seats} labelHeading={t("Party")} valueHeading={t("Seats")} /><SourceLine rows={seats} /></div>
          <div className="space-y-10">
            <div><h2 className="text-2xl font-semibold">{t("Attend a council meeting")}</h2><p className="mt-3">{t("Notices of council meetings are published before each meeting, with the date and venue. Minutes are added to the document library.")}</p><ul className="mt-5 space-y-2.5"><li><Link href="/notices?category=Council+meetings" className="text-link">{t("Council meeting notices")}</Link></li><li><Link href="/documents?category=council_document" className="text-link">{t("Council minutes")}</Link></li><li><Link href="/documents/rules-of-order-by-law" className="text-link">{t("Rules of Order By-law")}</Link></li></ul></div>
            {district.length ? <div><h2 className="text-2xl font-semibold">{t("Seats on the district council")}</h2><p className="mt-3">{t("Council sends {count} members to the Bojanala Platinum District Municipality: {parties}.", { count: district.reduce((n, s) => n + (s.amount ?? 0), 0), parties: district.map((s) => `${s.label} ${s.value}`).join(", ") })}</p><SourceLine rows={district} /></div> : null}
          </div>
        </section>
        <SectionColumns sections={sections} className="mt-16" />
      </div>
    </>
  );
}
