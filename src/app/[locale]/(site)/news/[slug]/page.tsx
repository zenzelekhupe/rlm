import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/i18n/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { EnglishNote } from "@/components/site/content-blocks";
import { DemoBadge, PageHeader, RichText } from "@/components/ui";
import { mediaUrl, must } from "@/lib/content";
import { publicDb } from "@/lib/supabase/public";
import { getI18n } from "@/i18n/server";

const getStory = cache(async (slug: string) => must(await publicDb.from("news").select("*").eq("slug", slug).limit(1))[0]);

export async function generateMetadata({ params }: PageProps<"/[locale]/news/[slug]">): Promise<Metadata> {
  const { row } = await getI18n();
  const story = row("news", await getStory((await params).slug));
  return story ? { title: story.title, description: story.summary, openGraph: { type: "article", images: story.image_path ? [mediaUrl(story.image_path)!] : undefined } } : {};
}

export default async function StoryPage({ params }: PageProps<"/[locale]/news/[slug]">) {
  const { t, rows, row, langOf, formatDate } = await getI18n();
  const story = row("news", await getStory((await params).slug));
  if (!story) notFound();
  const more = rows("news", must(await publicDb.from("news").select("slug, title, published_at").neq("id", story.id).order("published_at", { ascending: false }).limit(4)));
  return (
    <>
      <PageHeader title={story.title} crumbs={[{ label: t("News"), href: "/news" }, { label: t(story.category) }]} intro={<span className="flex flex-wrap items-center gap-3 text-base">{formatDate(story.published_at)}{story.is_demo ? <DemoBadge /> : null}</span>} />
      <div className="wrap mt-6 grid gap-x-20 gap-y-14 lg:grid-cols-[minmax(0,1fr)_19rem]">
        <article>
          {story.image_path ? <Image src={mediaUrl(story.image_path)!} alt={story.image_alt ?? ""} width={1000} height={600} priority sizes="(min-width: 1024px) 60vw, 100vw" className="mb-10 aspect-16/9 w-full object-cover" /> : null}
          <EnglishNote text={story.body} />
          <p className="max-w-[42rem] font-serif text-xl font-semibold leading-relaxed md:text-2xl">{story.summary}</p>
          <RichText text={story.body} lang={langOf(story.body)} className="mt-7 max-w-[42rem] font-serif text-lg leading-[1.75]" />
          {story.source_url ? <p className="mt-10 border-t border-line pt-5 text-sm text-muted">{t("Source:")} <a href={story.source_url} className="text-link">{new URL(story.source_url).hostname}</a></p> : null}
        </article>
        <aside>
          <h2 className="border-b-2 border-gold-500 pb-3 text-xl font-semibold">{t("More news")}</h2>
          <ul className="divide-y divide-line">{more.map((m) => <li key={m.slug} className="py-4"><Link href={`/news/${m.slug}`} className="font-semibold leading-snug decoration-gold-500 decoration-2 underline-offset-4 hover:underline">{m.title}</Link><p className="mt-1 text-sm text-muted">{formatDate(m.published_at)}</p></li>)}</ul>
          <Link href="/news" className="text-link mt-3 inline-block">{t("All news")}</Link>
        </aside>
      </div>
    </>
  );
}
