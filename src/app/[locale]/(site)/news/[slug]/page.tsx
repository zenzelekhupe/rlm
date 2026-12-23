import type { Metadata } from "next";
import Link from "@/i18n/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { LinkList } from "@/components/site/content-blocks";
import { Article } from "@/components/site/news/article";
import { linksOf, mediaUrl, must } from "@/lib/content";
import { newsCategoryKey } from "@/lib/labels";
import { publicDb } from "@/lib/supabase/public";
import { getI18n } from "@/i18n/server";

const getStory = cache(async (slug: string) => must(await publicDb.from("news").select("*").eq("slug", slug).limit(1))[0]);

export async function generateMetadata({ params }: PageProps<"/[locale]/news/[slug]">): Promise<Metadata> {
  const story = (await getI18n()).row("news", await getStory((await params).slug));
  return story ? { title: story.title, description: story.summary, openGraph: { type: "article", title: story.title, description: story.summary, publishedTime: story.published_at ?? undefined, images: story.image_path ? [mediaUrl(story.image_path)!] : undefined } } : {};
}

export default async function StoryPage({ params }: PageProps<"/[locale]/news/[slug]">) {
  const { t, rows, row, formatDate } = await getI18n();
  const story = row("news", await getStory((await params).slug));
  if (!story) notFound();
  const latest = rows("news", must(await publicDb.from("news").select("slug, title, published_at").neq("id", story.id).order("published_at", { ascending: false }).limit(4)));
  const links = linksOf(story);
  return (
    <Article
      id={story.id} path={`/news/${story.slug}`} title={story.title} summary={story.summary} body={story.body} category={newsCategoryKey(story.category)} demo={story.is_demo}
      date={story.published_at ? <time dateTime={story.published_at}>{formatDate(story.published_at)}</time> : null}
      photo={story.image_path ? { src: mediaUrl(story.image_path)!, alt: story.image_alt ?? "", portrait: story.image_shape === "portrait", archive: story.image_is_archive } : null} caption={story.image_caption}
    >
      {links.length || story.source_url ? (
        <section className="bg-mist p-7">
          <h2 className="text-xl font-semibold">{t("Read further")}</h2>
          <LinkList links={links} className="mt-4" />
          {story.source_url ? <p className="mt-5 border-t border-[#c9cfd8] pt-4 text-sm text-muted">{t("Source:")} <a href={story.source_url} className="text-link">{new URL(story.source_url).hostname}</a></p> : null}
        </section>
      ) : null}
      {latest.length && story.image_shape !== "portrait" ? (
        <section>
          <h2 className="border-b-2 border-gold-500 pb-3 text-xl font-semibold">{t("Latest stories")}</h2>
          <ul className="divide-y divide-line">{latest.map((m) => <li key={m.slug} className="py-4"><Link href={`/news/${m.slug}`} className="font-semibold leading-snug decoration-gold-500 decoration-2 underline-offset-4 hover:underline">{m.title}</Link><p className="mt-1 text-sm text-muted">{formatDate(m.published_at)}</p></li>)}</ul>
        </section>
      ) : null}
    </Article>
  );
}
