import Link from "@/i18n/link";
import { SectionColumns } from "@/components/site/content-blocks";
import { FacilityList } from "@/components/site/facility-list";
import { LibraryMap } from "@/components/site/map/municipal-map";
import { LinkButton, PageHeader, RichText } from "@/components/ui";
import { must, servicePhones } from "@/lib/content";
import { getSections, getServices } from "@/i18n/content";
import { telHref } from "@/lib/format";
import { publicDb } from "@/lib/supabase/public";
import { getI18n, pageMetadata } from "@/i18n/server";

export const generateMetadata = pageMetadata("Libraries", "Addresses, hours and services of the municipal libraries, and how to join.");

export default async function LibrariesPage() {
  const { t, rows } = await getI18n();
  const [librariesR, sections, services] = await Promise.all([publicDb.from("facilities").select("*").eq("kind", "library").order("sort_order"), getSections("libraries"), getServices()]);
  const libraries = rows("facilities", must(librariesR)), service = services.find((s) => s.slug === "libraries-facilities"), phones = service ? servicePhones(service) : [];
  // Every library carries the same warning about its hours, so say it once above the list.
  const notes = new Set(libraries.map((l) => l.confirmation_note)), shared = notes.size === 1 ? [...notes][0] : null;
  return (
    <>
      <PageHeader title={t("Libraries")} crumbs={[{ label: t("Municipal services"), href: "/services" }, { label: t("Libraries") }]} intro={t("Borrow books, study or join a programme at one of {count} libraries. Membership forms are available at every library.", { count: libraries.length })}>
        <div className="mt-7"><LinkButton href="#map" variant="gold">{t("Find your nearest library")}</LinkButton></div>
      </PageHeader>
      <div className="wrap mt-8">
        <div className="grid gap-x-20 gap-y-12 lg:grid-cols-[minmax(0,1fr)_23rem]">
          {service ? <RichText text={service.body} className="max-w-[44rem] text-lg" /> : <div />}
          <aside className="self-start bg-navy-900 p-7 text-white"><h2 className="text-xl font-semibold">{t("Library and Information Services")}</h2><ul className="mt-3 divide-y divide-white/20">{phones.map((c) => <li key={c.phone} className="py-3"><span className="block text-navy-200">{c.name}</span><a href={telHref(c.phone)} className="tabular text-2xl font-semibold hover:underline">{c.phone}</a></li>)}</ul></aside>
        </div>
      </div>
      <div id="map" className="mt-20 scroll-mt-28"><LibraryMap libraries={libraries} /></div>
      <div className="wrap">
        <section id="find" className="mt-20 scroll-mt-28"><h2 className="text-3xl font-semibold leading-tight">{t("Find a library")}</h2>{shared ? <p className="mt-4 max-w-3xl border-l-4 border-gold-500 bg-mist px-5 py-4"><strong className="font-semibold">{t("Phone before you visit.")}</strong> {t("The official website describes these hours as adapted for Covid-19, so they may have changed.")}</p> : null}<FacilityList facilities={shared ? libraries.map((l) => ({ ...l, needs_confirmation: false })) : libraries} className="mt-7" /></section>
        <SectionColumns sections={sections} className="mt-20" />
        <p><Link href="/facilities" className="text-link">{t("Halls, sports grounds, parks and other facilities")}</Link></p>
      </div>
    </>
  );
}
