import Link from "@/i18n/link";
import { ConfirmNote, SectionColumns } from "@/components/site/content-blocks";
import { ContactLines, Portrait } from "@/components/site/person";
import { PageHeader } from "@/components/ui";
import { must } from "@/lib/content";
import { getSections } from "@/i18n/content";
import { publicDb } from "@/lib/supabase/public";
import { getI18n, pageMetadata } from "@/i18n/server";

export const generateMetadata = pageMetadata("Mayor and political leadership", "The Executive Mayor, Speaker, Single Whip and Members of the Mayoral Committee.");

export default async function LeadershipPage() {
  const { t, rows } = await getI18n();
  const [leadersR, mayorOffice, speakerOffice, whipOffice] = await Promise.all([
    publicDb.from("leaders").select("*").in("leadership_group", ["political", "mayoral_committee"]).order("sort_order"),
    getSections("mayor"), getSections("speaker"), getSections("whip"),
  ]);
  const leaders = rows("leaders", must(leadersR));
  const [mayor, ...others] = leaders.filter((l) => l.leadership_group === "political");
  const committee = leaders.filter((l) => l.leadership_group === "mayoral_committee");
  const offices = [...mayorOffice, ...speakerOffice, ...whipOffice];
  return (
    <>
      <PageHeader title={t("Mayor and political leadership")} crumbs={[{ label: t("About us"), href: "/about" }, { label: t("Political leadership") }]} intro={t("Elected by council after the local government elections of 4 November 2026.")} />
      <div className="wrap mt-8">
        {mayor ? (
          <section className="grid gap-8 md:grid-cols-[20rem_1fr] md:items-center md:gap-14">
            <Portrait leader={mayor} priority className="aspect-4/5 w-full max-w-80 text-7xl!" />
            <div><p className="text-lg font-semibold text-gold-700">{mayor.position}</p><h2 className="mt-1 text-3xl font-semibold leading-tight md:text-5xl">{mayor.full_name}</h2><p className="mt-5 max-w-2xl font-serif text-xl leading-relaxed">{mayor.biography}</p><ContactLines leader={mayor} />{mayor.needs_confirmation ? <ConfirmNote>{mayor.confirmation_note}</ConfirmNote> : null}<p className="mt-6"><Link href="/news/thabang-rampou-elected-executive-mayor-of-rustenburg" className="text-link">{t("Read about the election of the Executive Mayor")}</Link></p></div>
          </section>
        ) : null}
        <section className="mt-16 grid gap-x-14 gap-y-10 border-t-2 border-navy-900 pt-10 md:grid-cols-2">
          {others.map((l) => (
            <div key={l.id} className="flex gap-6 max-sm:flex-col"><Portrait leader={l} className="aspect-4/5 w-40 shrink-0 self-start" /><div><p className="font-semibold text-gold-700">{l.position}</p><h2 className="mt-0.5 text-2xl font-semibold leading-tight">{l.full_name}</h2><p className="mt-2 text-muted">{l.biography}</p><ContactLines leader={l} />{l.needs_confirmation && l.confirmation_note ? <ConfirmNote>{l.confirmation_note}</ConfirmNote> : null}</div></div>
          ))}
        </section>
        {committee.length ? <section className="mt-20"><h2 className="text-3xl font-semibold">{t("Mayoral Committee")}</h2><p className="mt-3 max-w-2xl text-muted">{t("Members of the Mayoral Committee (MMCs) help the Executive Mayor oversee the work of the departments.")}</p>
          <ul className="mt-9 grid grid-cols-2 gap-x-5 gap-y-10 sm:gap-x-8 md:grid-cols-3 lg:grid-cols-5">{committee.map((l) => <li key={l.id}><Portrait leader={l} className="aspect-4/5 w-full" /><h3 className="mt-4 text-lg font-semibold leading-snug">{l.full_name}</h3><p className="mt-0.5 text-muted">{l.position}</p>{l.needs_confirmation ? <p className="mt-1.5 text-sm font-semibold text-gold-700">{t("Name to be confirmed")}</p> : null}</li>)}</ul>
          {committee.some((l) => l.needs_confirmation) ? <p className="mt-9 max-w-3xl text-sm text-muted">{t("Official sources spell some of these names in more than one way. The spelling of council minutes or election results is used where it is known, and the municipality still has to confirm it.")}</p> : null}
        </section> : null}
        <SectionColumns sections={offices} className="mt-20 border-t-2 border-navy-900 pt-12" />
        <p><Link href="/about/council" className="text-link">{t("See all councillors")}</Link></p>
      </div>
    </>
  );
}
