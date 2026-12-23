import Image from "next/image";
import Link from "@/i18n/link";
import { ContentSection } from "@/components/site/content-blocks";
import { Arc, LinkButton } from "@/components/ui";
import { mediaUrl, must } from "@/lib/content";
import { getSections } from "@/i18n/content";
import type { Tables } from "@/lib/database.types";
import { publicDb } from "@/lib/supabase/public";
import { getI18n, pageMetadata } from "@/i18n/server";

export const generateMetadata = pageMetadata("Tourism and attractions", "Mountain reserves, heritage and wildlife in and around Rustenburg.");

function Row({ a, flip }: { a: Tables<"attractions">; flip: boolean }) {
  return (
    <article className="group relative grid items-center gap-x-14 gap-y-6 md:grid-cols-2">
      {a.image_path ? <div className={`overflow-hidden ${flip ? "md:order-2" : ""}`}><Image src={mediaUrl(a.image_path)!} alt={a.image_alt ?? ""} width={860} height={560} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-3/2 w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" /></div> : null}
      <div className={a.image_path ? "" : "md:col-span-2 border-l-4 border-gold-500 pl-7"}><p className="text-muted">{a.category}, {a.location}</p><h3 className="mt-1 text-2xl font-semibold leading-tight md:text-3xl"><Link href={`/tourism/${a.slug}`} className="decoration-gold-500 decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline">{a.name}</Link></h3><p className="mt-3 max-w-xl text-lg text-muted">{a.summary}</p></div>
    </article>
  );
}

export default async function TourismPage() {
  const { t, rows } = await getI18n();
  const [attractionsR, sections] = await Promise.all([publicDb.from("attractions").select("*").order("sort_order"), getSections("tourism")]);
  const all = rows("attractions", must(attractionsR));
  const local = all.filter((a) => a.within_municipality), nearby = all.filter((a) => !a.within_municipality);
  return (
    <>
      <section className="relative isolate bg-navy-950 text-white">
        <Image src="/images/waterfall.jpg" alt="" fill priority sizes="100vw" className="-z-10 object-cover object-[50%_35%]" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-navy-950/90 via-navy-950/40 to-navy-950/20" />
        <div className="wrap flex min-h-[30rem] flex-col justify-end pb-24 pt-16 md:min-h-[38rem] md:pb-36"><h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] md:text-6xl">{t("Mountains, wildlife and heritage")}</h1><p className="mt-5 max-w-xl text-lg md:text-xl">{t("Rustenburg lies between the Magaliesberg and Pilanesberg, close to Johannesburg and Pretoria.")}</p><div className="mt-8 flex flex-wrap gap-3"><LinkButton href="/tourism/plan-your-visit" variant="gold">{t("Plan your visit")}</LinkButton><LinkButton href="/tourism/plan-your-visit?kind=accommodation" variant="outlineLight">{t("Places to stay")}</LinkButton></div></div>
        <Arc />
      </section>
      <div className="wrap mt-10">
        <h2 className="text-3xl font-semibold">{t("In and around the city")}</h2><div className="mt-9 space-y-14 md:space-y-20">{local.map((a, i) => <Row key={a.id} a={a} flip={i % 2 === 1} />)}</div>
        {sections.length ? <div className="mt-24 grid gap-x-16 gap-y-12 bg-mist p-7 sm:p-12 lg:grid-cols-2">{sections.map((s) => <ContentSection key={s.id} section={s} />)}</div> : null}
        <section className="mt-24 border-t-2 border-navy-900 pt-10"><h2 className="text-3xl font-semibold">{t("A short drive away")}</h2><p className="mt-2 max-w-2xl text-muted">{t("These attractions are outside the municipal area. Their operators set the prices and opening times.")}</p><div className="mt-9 space-y-14">{nearby.map((a, i) => <Row key={a.id} a={a} flip={i % 2 === 1} />)}</div></section>
      </div>
    </>
  );
}
