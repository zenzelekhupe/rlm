import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/i18n/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { EnglishNote } from "@/components/site/content-blocks";
import { Facts, PageHeader, RichText } from "@/components/ui";
import { mediaUrl, must } from "@/lib/content";
import { directionsUrl } from "@/lib/places";
import { publicDb } from "@/lib/supabase/public";
import { getI18n } from "@/i18n/server";

const get = cache(async (slug: string) => must(await publicDb.from("attractions").select("*").eq("slug", slug).limit(1))[0]);
export async function generateMetadata({ params }: PageProps<"/[locale]/tourism/[slug]">): Promise<Metadata> {
  const { row } = await getI18n();
  const a = row("attractions", await get((await params).slug));
  return a ? { title: a.name, description: a.summary } : {};
}

export default async function AttractionPage({ params }: PageProps<"/[locale]/tourism/[slug]">) {
  const { t, row, langOf } = await getI18n();
  const english = await get((await params).slug), a = row("attractions", english);
  if (!a) notFound();
  return (
    <>
      <PageHeader title={a.name} crumbs={[{ label: t("Tourism"), href: "/tourism" }, { label: a.name }]} intro={a.summary} />
      <div className="wrap mt-6">
        {a.image_path ? <Image src={mediaUrl(a.image_path)!} alt={a.image_alt ?? ""} width={1400} height={700} priority sizes="(min-width: 1360px) 1264px, 100vw" className="max-h-[38rem] w-full object-cover" /> : null}
        <div className="mt-10 grid gap-x-20 gap-y-10 lg:grid-cols-[minmax(0,1fr)_23rem]"><div><EnglishNote text={a.description} /><RichText text={a.description} lang={langOf(a.description)} className="max-w-[42rem] font-serif text-lg leading-[1.75]" /></div><aside><Facts items={[[t("Type"), a.category], [t("Where"), a.location], [t("Managed by"), a.within_municipality ? null : t("A separate operator, outside the municipal area")], [t("Website"), a.website ? <a key="w" href={a.website} className="text-link break-all">{new URL(a.website).hostname}</a> : null], [t("Photo"), a.image_credit]]} /><p className="mt-6"><a href={directionsUrl(english)} target="_blank" rel="noreferrer" className="text-link">{t("Directions to {name} (opens in a new tab)", { name: a.name })}</a></p><p className="mt-6 text-muted">{t("Check opening times and prices with the operator before you go.")}</p><p className="mt-6"><Link href="/tourism" className="text-link">{t("All attractions")}</Link></p></aside></div>
      </div>
    </>
  );
}
