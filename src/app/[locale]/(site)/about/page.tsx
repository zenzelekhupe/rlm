import Image from "next/image";
import Link from "@/i18n/link";
import { BarTable, SectionColumns, FigureRow, SourceLine } from "@/components/site/content-blocks";
import { PhotoSlideshow } from "@/components/site/photo-slideshow";
import { PageHeader, RichText } from "@/components/ui";
import { atWork } from "@/content/municipal-photos";
import { getSections, getStatistics } from "@/i18n/content";
import { msg } from "@/i18n/translate";
import { getI18n, pageMetadata } from "@/i18n/server";

export const generateMetadata = pageMetadata("About the municipality", "The history, area, people, vision and governance of Rustenburg Local Municipality.");

export default async function AboutPage() {
  const { t } = await getI18n();
  const [sections, strategy, stats] = await Promise.all([getSections("about"), getSections("strategy"), getStatistics()]);
  const topic = (name: string) => stats.filter((s) => s.topic === name);
  const [vision, mission, ...principles] = strategy;
  const people = topic("population"), age = topic("population_age"), education = topic("education"), water = topic("water_access"), households = topic("households"), infrastructure = topic("infrastructure"), health = topic("health"), needs = topic("needs").slice(0, 10);
  return (
    <>
      <PageHeader title={t("About the municipality")} crumbs={[{ label: t("About us") }]} intro={t("Rustenburg Local Municipality is a Category B municipality in the Bojanala Platinum District of North West.")} />
      <div className="wrap mt-8 grid items-center gap-x-16 gap-y-10 lg:grid-cols-2">
        <Image src="/images/olifantsnek.jpg" alt={t("Cliffs of the Magaliesberg rising above grassland")} width={1000} height={620} priority sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-3/2 w-full object-cover" />
        <div>
          <p className="font-serif text-xl leading-relaxed md:text-2xl">{t("The municipality lies on the northern side of the Magaliesberg, on some of the richest platinum deposits in the world. Mining is the largest part of the local economy.")}</p>
          <nav aria-label={t("On this page")} className="mt-7"><ul className="flex flex-wrap gap-x-7 gap-y-2.5">{[[msg("Vision and mission"), "#vision"], [msg("Our people"), "#people"], [msg("Services and infrastructure"), "#infrastructure"], [msg("What wards ask for"), "#needs"], [msg("Mayor and leadership"), "/about/leadership"], [msg("Council"), "/about/council"]].map(([l, h]) => <li key={h}><Link href={h} className="text-link">{t(l)}</Link></li>)}</ul></nav>
        </div>
      </div>
      <div className="wrap mt-16"><FigureRow rows={topic("overview")} /><SourceLine rows={topic("overview")} /></div>

      <section className="wrap mt-20 grid items-center gap-x-16 gap-y-8 lg:grid-cols-[1.6fr_1fr]">
        <PhotoSlideshow label={t("The municipality at work")} photos={atWork.map((p) => ({ ...p, alt: t(p.alt), caption: t(p.caption) }))} sizes="(min-width: 1024px) 60vw, 100vw" className="max-lg:order-2" />
        <div><h2 className="text-3xl font-semibold leading-tight md:text-[2.25rem]">{t("The municipality at work")}</h2><p className="mt-4 max-w-md text-lg text-muted">{t("Roads, meetings and time spent with communities, in photographs.")}</p><p className="mt-5"><Link href="/gallery" className="text-link">{t("See all photographs")}</Link></p></div>
      </section>

      <div className="wrap mt-20"><SectionColumns sections={sections} /></div>

      {vision ? (
        <section id="vision" className="mt-20 scroll-mt-20 bg-navy-900 py-16 text-white md:py-24">
          <div className="wrap grid gap-x-20 gap-y-12 lg:grid-cols-2">
            <div><h2 className="text-2xl font-semibold text-gold-400">{vision.title}</h2><p className="mt-4 font-serif text-2xl leading-snug md:text-4xl md:leading-snug">{vision.body}</p></div>
            {mission ? <div className="lg:border-l lg:border-white/20 lg:pl-20"><h2 className="text-2xl font-semibold text-gold-400">{mission.title}</h2><p className="mt-4 text-lg leading-relaxed text-navy-100">{mission.body}</p></div> : null}
          </div>
        </section>
      ) : null}
      {principles.length ? <div className="wrap mt-16 grid gap-x-20 gap-y-12 lg:grid-cols-2">{principles.map((s) => <section key={s.id}><h2 className="text-3xl font-semibold">{s.title}</h2><RichText text={s.body} className="mt-5 text-lg" /></section>)}<p className="lg:col-span-2"><Link href="/idp" className="text-link">{t("Read the Integrated Development Plan")}</Link></p></div> : null}

      <section id="people" className="mt-20 scroll-mt-20 bg-mist py-16 md:py-20">
        <div className="wrap">
          <h2 className="text-3xl font-semibold leading-tight md:text-[2.25rem]">{t("Our people")}</h2>
          <div className="mt-9 grid gap-x-20 gap-y-14 lg:grid-cols-2">
            {people.length ? <div><BarTable caption={t("Population")} rows={people} labelHeading={t("Count")} valueHeading={t("People")} /><SourceLine rows={people} /></div> : null}
            {education.length ? <div><BarTable caption={t("Highest level of education, adults")} rows={education} labelHeading={t("Level")} valueHeading={t("Share of adults")} /><SourceLine rows={education} /></div> : null}
            {age.length ? <div><BarTable caption={t("Age")} rows={age} labelHeading={t("Age group")} valueHeading={t("Share of residents")} /><SourceLine rows={age} /></div> : null}
            {water.length ? <div><BarTable caption={t("Households by access to water")} rows={water} labelHeading={t("Access")} valueHeading={t("Households")} /><SourceLine rows={water} /></div> : null}
          </div>
          <div className="mt-14 bg-white px-1"><FigureRow rows={households} className="lg:grid-cols-3!" /></div><SourceLine rows={households} />
        </div>
      </section>

      <section id="infrastructure" className="wrap mt-20 scroll-mt-28">
        <h2 className="text-3xl font-semibold leading-tight md:text-[2.25rem]">{t("Services and infrastructure")}</h2>
        <dl className="mt-8 grid gap-x-14 border-t-2 border-navy-900 md:grid-cols-2">{[...infrastructure, ...health].map((r) => <div key={r.id} className="grid gap-x-6 border-b border-line py-5 sm:grid-cols-[13rem_1fr]"><dt className="text-muted sm:order-2">{r.label}{r.note ? <span className="block text-sm">{r.note}</span> : null}</dt><dd className="tabular text-2xl font-semibold leading-tight">{r.value}</dd></div>)}</dl>
        <SourceLine rows={[...infrastructure, ...health]} />
      </section>

      {needs.length ? <section id="needs" className="wrap mt-20 grid scroll-mt-28 gap-x-20 gap-y-8 lg:grid-cols-[1fr_1.3fr]"><div><h2 className="text-3xl font-semibold leading-tight md:text-[2.25rem]">{t("What wards ask for")}</h2><p className="mt-4 max-w-md text-lg text-muted">{t("Residents name their needs at community meetings. The Integrated Development Plan counts how many of the 45 wards raised each one.")}</p><p className="mt-5"><Link href="/participation" className="text-link">{t("Take part in the next round")}</Link></p></div><div><BarTable caption={t("Needs raised most often")} rows={needs} labelHeading={t("Need")} valueHeading={t("Wards")} /><SourceLine rows={needs} /></div></section> : null}
    </>
  );
}
