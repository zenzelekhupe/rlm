import type { Metadata } from "next";
import Link from "@/i18n/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { EnglishNote } from "@/components/site/content-blocks";
import { FileLink, PdfPreview } from "@/components/site/files";
import { NewsFooter } from "@/components/site/news/article";
import { DemoBadge, Facts, PageHeader, RichText } from "@/components/ui";
import { must } from "@/lib/content";
import { publicDb } from "@/lib/supabase/public";
import { getI18n } from "@/i18n/server";

const getNotice = cache(async (slug: string) => must(await publicDb.from("notices").select("*").eq("slug", slug).limit(1))[0]);

export async function generateMetadata({ params }: PageProps<"/[locale]/notices/[slug]">): Promise<Metadata> {
  const { row } = await getI18n();
  const n = row("notices", await getNotice((await params).slug));
  return n ? { title: n.title, description: n.summary || undefined } : {};
}

export default async function NoticePage({ params }: PageProps<"/[locale]/notices/[slug]">) {
  const { t, row, formatDate, langOf } = await getI18n();
  const n = row("notices", await getNotice((await params).slug));
  if (!n) notFound();
  const external = Boolean(n.external_url && !n.file_path);
  const hasFile = Boolean(n.file_path || n.external_url);
  return (
    <>
      <PageHeader title={n.title} titleLang={langOf(n.title)} crumbs={[{ label: t("Public notices"), href: "/notices" }, { label: t(n.category) }]} intro={n.is_demo ? <DemoBadge /> : undefined} />
      <div className="wrap mt-6 grid gap-x-16 gap-y-10 lg:grid-cols-[20rem_minmax(0,1fr)]">
        <div>
          <Facts items={[[t("Published"), formatDate(n.published_on)], [t("Notice number"), n.notice_number], [t("Type"), t(n.category)], [t("Valid until"), formatDate(n.expires_on)]]} />
          {hasFile ? <div className="mt-6"><FileLink file={{ href: `/files/notice/${n.id}`, title: t("Download the signed notice"), mime: "application/pdf", size: null, external }} /></div> : null}
          <Link href="/notices" className="text-link mt-6 inline-block">{t("All public notices")}</Link>
        </div>
        <div>
          <EnglishNote text={n.title} official />
          {n.summary ? <p lang={langOf(n.summary)} className="mb-6 max-w-[42rem] font-serif text-xl leading-relaxed">{n.summary}</p> : null}
          {n.body ? <RichText text={n.body} lang={langOf(n.body)} className="mb-8 max-w-[42rem]" /> : null}
          {hasFile ? <PdfPreview src={external ? n.external_url! : `/files/notice/${n.id}?preview=1`} title={n.title} size={null} /> : null}
        </div>
      </div>
      <div className="wrap"><NewsFooter id={n.id} path={`/notices/${n.slug}`} title={n.title} category="notices" /></div>
    </>
  );
}
