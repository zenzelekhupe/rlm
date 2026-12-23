import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { FileLink, PdfPreview } from "@/components/site/files";
import { NewsFooter } from "@/components/site/news/article";
import { DemoBadge, Facts, PageHeader, RichText } from "@/components/ui";
import { must } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { publicDb } from "@/lib/supabase/public";

const getNotice = cache(async (slug: string) => must(await publicDb.from("notices").select("*").eq("slug", slug).limit(1))[0]);

export async function generateMetadata({ params }: PageProps<"/notices/[slug]">): Promise<Metadata> {
  const n = await getNotice((await params).slug);
  return n ? { title: n.title, description: n.summary || undefined } : {};
}

export default async function NoticePage({ params }: PageProps<"/notices/[slug]">) {
  const n = await getNotice((await params).slug);
  if (!n) notFound();
  const external = Boolean(n.external_url && !n.file_path);
  const hasFile = Boolean(n.file_path || n.external_url);
  return (
    <>
      <PageHeader title={n.title} crumbs={[{ label: "Public notices", href: "/notices" }, { label: n.category }]} intro={n.is_demo ? <DemoBadge /> : undefined} />
      <div className="wrap mt-6 grid gap-x-16 gap-y-10 lg:grid-cols-[20rem_minmax(0,1fr)]">
        <div>
          <Facts items={[["Published", formatDate(n.published_on)], ["Notice number", n.notice_number], ["Type", n.category], ["Valid until", formatDate(n.expires_on)]]} />
          {hasFile ? <div className="mt-6"><FileLink file={{ href: `/files/notice/${n.id}`, title: "Download the signed notice", mime: "application/pdf", size: null, external }} /></div> : null}
          <Link href="/notices" className="text-link mt-6 inline-block">All public notices</Link>
        </div>
        <div>
          {n.summary ? <p className="mb-6 max-w-[42rem] font-serif text-xl leading-relaxed">{n.summary}</p> : null}
          {n.body ? <RichText text={n.body} className="mb-8 max-w-[42rem]" /> : null}
          {hasFile ? <PdfPreview src={external ? n.external_url! : `/files/notice/${n.id}?preview=1`} title={n.title} size={null} /> : null}
        </div>
      </div>
      <div className="wrap"><NewsFooter id={n.id} path={`/notices/${n.slug}`} title={n.title} category="notices" /></div>
    </>
  );
}
