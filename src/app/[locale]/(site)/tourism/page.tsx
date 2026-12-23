import Image from "next/image";
import { ContentSection } from "@/components/site/content-blocks";
import { PlacePanels } from "@/components/site/place-panels";
import { Arc, LinkButton } from "@/components/ui";
import { must } from "@/lib/content";
import { placeGroups, placeTypes } from "@/lib/labels";
import { toPlace } from "@/lib/places";
import { getSections } from "@/i18n/content";
import { publicDb } from "@/lib/supabase/public";
import { getI18n, pageMetadata } from "@/i18n/server";

export const generateMetadata = pageMetadata("Tourism and attractions", "Game parks, golf, family outings, holiday places, malls and heritage in and around Rustenburg.");

export default async function TourismPage() {
  const { t, rows } = await getI18n();
  const [attractionsR, sections] = await Promise.all([publicDb.from("attractions").select("*").order("sort_order"), getSections("tourism")]);
  const english = must(attractionsR), places = rows("attractions", english).map((a, i) => toPlace(english[i], a));
  // A type that is not in the list any more still shows, with the nature places.
  const groups = placeGroups.map((g, i) => ({ ...g, places: places.filter((p) => g.types.includes(p.type) || (i === 0 && !placeTypes.includes(p.type))) })).filter((g) => g.places.length);
  return (
    <>
      <section className="relative isolate bg-navy-950 text-white">
        <Image src="/images/waterfall.jpg" alt="" fill priority sizes="100vw" className="-z-10 object-cover object-[50%_35%]" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-navy-950/90 via-navy-950/40 to-navy-950/20" />
        <div className="wrap flex min-h-[30rem] flex-col justify-end pb-24 pt-16 md:min-h-[38rem] md:pb-36"><h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] md:text-6xl">{t("Places to go in and around Rustenburg")}</h1><p className="mt-5 max-w-xl text-lg md:text-xl">{t("Rustenburg lies between the Magaliesberg and Pilanesberg, close to Johannesburg and Pretoria.")}</p><div className="mt-8 flex flex-wrap gap-3"><LinkButton href="/tourism/plan-your-visit" variant="gold">{t("Plan your visit")}</LinkButton><LinkButton href="/tourism/plan-your-visit?kind=accommodation" variant="outlineLight">{t("Places to stay")}</LinkButton></div></div>
        <Arc />
      </section>
      <div className="wrap mt-6">
        <nav aria-label={t("Kinds of places")}>
          <ul className="flex flex-wrap gap-x-8 gap-y-1 border-b border-line">{groups.map((g) => <li key={g.id}><a href={`#${g.id}`} className="inline-block py-3 font-semibold text-navy-800 decoration-gold-500 decoration-2 underline-offset-8 hover:underline">{t(g.title)}</a></li>)}</ul>
        </nav>
        <p className="mt-6 max-w-3xl text-muted">{t("Most of these places are run by private companies or other public bodies, not by the municipality. Check opening times and prices with them before you go.")}</p>
        {groups.map((g) => (
          <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="mt-16 scroll-mt-32 md:mt-24">
            <h2 id={`${g.id}-title`} className="text-3xl font-semibold leading-tight md:text-[2.25rem]">{t(g.title)}</h2>
            <p className="mb-8 mt-3 max-w-2xl text-lg text-muted">{t(g.intro)}</p>
            <PlacePanels label={t(g.title)} places={g.places} />
          </section>
        ))}
        {sections.length ? <div className="mt-24 grid gap-x-16 gap-y-12 bg-mist p-7 sm:p-12 lg:grid-cols-2">{sections.map((s) => <ContentSection key={s.id} section={s} />)}</div> : null}
      </div>
    </>
  );
}
