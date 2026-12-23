import Image from "next/image";
import Link from "@/i18n/link";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { EnglishNote } from "@/components/site/content-blocks";
import { FilePhotoLabel } from "@/components/site/news/bits";
import { StoryCard } from "@/components/site/news/cards";
import { ShareBar } from "@/components/site/news/share-bar";
import { cx, DemoBadge, PageHeader, RichText } from "@/components/ui";
import { T } from "@/i18n/client";
import { getI18n } from "@/i18n/server";
import { SITE_URL } from "@/lib/env";
import { newsCategoryLabel, type NewsCategory } from "@/lib/labels";
import { getRelatedNews } from "@/lib/news-feed";
import type { NewsPhoto } from "@/lib/news-types";

export const BackToNews = () => <Link href="/news" className="text-link inline-flex min-h-11 items-center gap-2"><ArrowLeft aria-hidden className="size-4" /><T text="Back to Latest News" /></Link>;

type Props = {
  id: string; path: string; title: string; summary: string; body: string; category: NewsCategory; date: ReactNode; demo?: boolean;
  photo: NewsPhoto | null; caption?: string | null; children?: ReactNode;
};

/** The full page of a story, a project or a meeting. */
export async function Article({ id, path, title, summary, body, category, date, demo, photo, caption, children }: Props) {
  const { t, langOf } = await getI18n();
  const label = t(newsCategoryLabel(category));
  const figure = photo ? (
    <figure className={cx("relative z-10", photo.portrait ? "max-w-sm lg:max-w-none" : "-mt-14 md:-mt-24")}>
      <div className="relative bg-navy-100">
        {/* The whole photo is shown: the browser takes the height from the file, not from these numbers. */}
        <Image src={photo.src} alt={t(photo.alt)} width={photo.portrait ? 720 : 1280} height={photo.portrait ? 900 : 800} priority sizes={photo.portrait ? "(min-width: 1024px) 26rem, 100vw" : "(min-width: 1360px) 80rem, 100vw"} className={cx("h-auto w-full", !photo.portrait && "max-h-[46rem] object-contain")} />
        {photo.archive ? <FilePhotoLabel className="absolute right-0 top-0" /> : null}
      </div>
      {caption || photo.archive ? <figcaption className="mt-3 text-sm text-muted">{caption} {photo.archive ? t("File photo, not taken at the event in this story.") : null} <Link href="/image-credits" className="underline underline-offset-2 hover:text-navy-900">{t("Image credits")}</Link></figcaption> : null}
    </figure>
  ) : null;
  return (
    <article>
      <PageHeader title={title} titleLang={langOf(title)} crumbs={[{ label: t("News"), href: "/news" }, { label, href: `/news?topic=${category}` }]} intro={<span className="flex flex-wrap items-center gap-x-4 gap-y-2 text-base"><span className="bg-gold-400 px-2.5 py-0.5 font-semibold text-navy-950">{label}</span>{date}{demo ? <DemoBadge /> : null}</span>}>{photo && !photo.portrait ? <div className="h-6 md:h-10" /> : null}</PageHeader>
      <div className="wrap">
        {photo && !photo.portrait ? figure : null}
        <div className={cx("mt-10 grid gap-x-16 gap-y-12", photo?.portrait ? "lg:grid-cols-[minmax(0,1fr)_26rem]" : "lg:grid-cols-[minmax(0,44rem)_minmax(0,1fr)] lg:justify-between")}>
          <div>
            <EnglishNote text={body || summary} />
            <p lang={langOf(summary)} className="max-w-[44rem] border-l-4 border-gold-500 pl-5 font-serif text-xl font-semibold leading-relaxed md:text-2xl">{summary}</p>
            {body ? <RichText text={body} lang={langOf(body)} className="news-body mt-9 max-w-[42rem] font-serif text-lg leading-[1.8]" /> : null}
          </div>
          <div className="space-y-10">{photo?.portrait ? figure : null}{children}</div>
        </div>
        <NewsFooter id={id} path={path} title={title} category={category} />
      </div>
    </article>
  );
}

/** Share buttons, the way back and related news. Also used under notices, vacancies and tenders. */
export async function NewsFooter({ id, path, title, category }: { id: string; path: string; title: string; category: NewsCategory }) {
  const { t, path: localised } = await getI18n();
  const related = await getRelatedNews(id, category);
  return (
    <>
      <div className="mt-14 flex flex-wrap items-center justify-between gap-x-10 gap-y-4 border-y border-line py-5"><ShareBar title={title} address={`${SITE_URL}${localised(path)}`} /><BackToNews /></div>
      {related.length ? (
        <section aria-labelledby="related-news" className="mt-16">
          <h2 id="related-news" className="text-2xl font-semibold leading-tight sm:text-3xl">{t("Related news")}</h2>
          <ul className="mt-7 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{related.map((i, n) => <li key={i.id} className={n === 2 ? "sm:max-lg:hidden" : ""}><StoryCard item={i} as="h3" /></li>)}</ul>
        </section>
      ) : null}
    </>
  );
}
