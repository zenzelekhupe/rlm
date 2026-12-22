import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { Facts, PageHeader, RichText } from "@/components/ui";
import { mediaUrl, must } from "@/lib/content";
import { publicDb } from "@/lib/supabase/public";

const get = cache(async (slug: string) => must(await publicDb.from("attractions").select("*").eq("slug", slug).limit(1))[0]);
export async function generateMetadata({ params }: PageProps<"/tourism/[slug]">): Promise<Metadata> {
  const a = await get((await params).slug);
  return a ? { title: a.name, description: a.summary } : {};
}

export default async function AttractionPage({ params }: PageProps<"/tourism/[slug]">) {
  const a = await get((await params).slug);
  if (!a) notFound();
  return (
    <>
      <PageHeader title={a.name} crumbs={[{ label: "Tourism", href: "/tourism" }, { label: a.name }]} intro={a.summary} />
      <div className="wrap mt-6">
        {a.image_path ? <Image src={mediaUrl(a.image_path)!} alt={a.image_alt ?? ""} width={1400} height={700} priority sizes="(min-width: 1360px) 1264px, 100vw" className="max-h-[38rem] w-full object-cover" /> : null}
        <div className="mt-10 grid gap-x-20 gap-y-10 lg:grid-cols-[minmax(0,1fr)_23rem]"><RichText text={a.description} className="max-w-[42rem] font-serif text-lg leading-[1.75]" /><aside><Facts items={[["Type", a.category], ["Where", a.location], ["Managed by", a.within_municipality ? null : "A separate operator, outside the municipal area"], ["Website", a.website ? <a key="w" href={a.website} className="text-link break-all">{new URL(a.website).hostname}</a> : null], ["Photo", a.image_credit]]} /><p className="mt-6"><Link href="/tourism" className="text-link">All attractions</Link></p></aside></div>
      </div>
    </>
  );
}
