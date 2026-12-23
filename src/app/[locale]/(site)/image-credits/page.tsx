import { Fragment } from "react";
import Link from "@/i18n/link";
import { SmartLink } from "@/components/site/content-blocks";
import { PageHeader } from "@/components/ui";
import { must } from "@/lib/content";
import { publicDb } from "@/lib/supabase/public";
import { getI18n, pageMetadata } from "@/i18n/server";

export const generateMetadata = pageMetadata("Image credits");

const licences = [["CC BY 2.0", "by/2.0"], ["CC BY 4.0", "by/4.0"], ["CC BY-SA 2.5", "by-sa/2.5"], ["CC BY-SA 3.0", "by-sa/3.0"], ["CC BY-SA 4.0", "by-sa/4.0"]];

export default async function ImageCreditsPage() {
  const { t, rows } = await getI18n();
  const photos = rows("photos", must(await publicDb.from("photos").select("*").order("sort_order").order("title")));
  const list = (items: typeof photos) => <ul className="mt-6 max-w-4xl divide-y divide-line border-y border-line">{items.map((p) => <li key={p.id} className="flex flex-wrap justify-between gap-x-8 gap-y-1 py-4">{p.source_url ? <SmartLink href={p.source_url}>{p.title}</SmartLink> : <span className="font-semibold">{p.title}</span>}<span className="text-muted">{p.credit}</span></li>)}</ul>;
  const open = photos.filter((p) => p.rights_confirmed), municipal = photos.filter((p) => !p.rights_confirmed);
  return (
    <>
      <PageHeader title={t("Image credits")} crumbs={[{ label: t("Image credits") }]} intro={t("Where the photographs on this website come from. Some have been cropped and resized.")} />
      <div className="wrap mt-8 space-y-16">
        {open.length ? <section><h2 className="text-3xl font-semibold">{t("Photographs under open licences")}</h2><p className="mt-3 text-muted">{t("Licence texts:")} {licences.map(([name, path], i) => <Fragment key={path}>{i ? ", " : ""}<SmartLink href={`https://creativecommons.org/licenses/${path}/`}>{name}</SmartLink></Fragment>)}.</p>{list(open)}</section> : null}
        {municipal.length ? <section><h2 className="text-3xl font-semibold">{t("Photographs from the municipality")}</h2><p className="mt-3 max-w-3xl text-muted">{t("These come from the official website and newsletters, as do the portraits of councillors and directors and the municipal logo. The municipality still has to confirm that they may be used here.")} {t("Photographs without a link were supplied for this website.")}</p>{list(municipal)}</section> : null}
        <p><Link href="/gallery" className="text-link">{t("Photo gallery")}</Link></p>
      </div>
    </>
  );
}
