import type { Metadata } from "next";
import Link from "next/link";
import { SmartLink } from "@/components/site/content-blocks";
import { PageHeader } from "@/components/ui";
import { must } from "@/lib/content";
import { publicDb } from "@/lib/supabase/public";

export const metadata: Metadata = { title: "Image credits" };

export default async function ImageCreditsPage() {
  const photos = must(await publicDb.from("photos").select("*").order("sort_order").order("title"));
  const list = (rows: typeof photos) => <ul className="mt-6 max-w-4xl divide-y divide-line border-y border-line">{rows.map((p) => <li key={p.id} className="flex flex-wrap justify-between gap-x-8 gap-y-1 py-4">{p.source_url ? <SmartLink href={p.source_url}>{p.title}</SmartLink> : <span className="font-semibold">{p.title}</span>}<span className="text-muted">{p.credit}</span></li>)}</ul>;
  const open = photos.filter((p) => p.rights_confirmed), municipal = photos.filter((p) => !p.rights_confirmed);
  return (
    <>
      <PageHeader title="Image credits" crumbs={[{ label: "Image credits" }]} intro="Where the photographs on this website come from. Some have been cropped and resized." />
      <div className="wrap mt-8 space-y-16">
        {open.length ? <section><h2 className="text-3xl font-semibold">Photographs under open licences</h2><p className="mt-3 text-muted">Licence texts: <SmartLink href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</SmartLink>, <SmartLink href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</SmartLink> and <SmartLink href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</SmartLink>.</p>{list(open)}</section> : null}
        {municipal.length ? <section><h2 className="text-3xl font-semibold">Photographs from the municipality</h2><p className="mt-3 max-w-3xl text-muted">These come from the official website and newsletters, as do the portraits of councillors and directors and the municipal logo. The municipality still has to confirm that they may be used here.</p>{list(municipal)}</section> : null}
        <p><Link href="/gallery" className="text-link">Photo gallery</Link></p>
      </div>
    </>
  );
}
