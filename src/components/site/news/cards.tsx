import Link from "@/i18n/link";
import { Arcs, FilePhotoLabel, ItemMeta, KindIcon, Thumb } from "@/components/site/news/bits";
import { T } from "@/i18n/client";
import { cx } from "@/components/ui";
import type { NewsItem } from "@/lib/news-types";

type Level = "h2" | "h3";
const link = "decoration-gold-500 decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline";

/** Photo and text side by side across the page, for the most important item of a list. */
export function LeadCard({ item, as: H = "h2" }: { item: NewsItem; as?: Level }) {
  return (
    <article className={cx("group relative grid items-stretch bg-mist", item.photo?.portrait ? "sm:grid-cols-[1fr_1.4fr]" : "lg:grid-cols-[1.45fr_1fr]")}>
      <div className="relative"><Thumb item={item} sizes="(min-width: 1024px) 58vw, 100vw" className={cx("h-full w-full lg:min-h-[27rem]", item.photo?.portrait ? "aspect-square sm:aspect-auto" : "aspect-16/10 lg:aspect-auto")} />{item.photo?.archive ? <FilePhotoLabel className="absolute right-0 top-0" /> : null}</div>
      <div className="flex flex-col justify-center border-t-4 border-gold-500 p-6 sm:p-10 lg:border-l-4 lg:border-t-0">
        <ItemMeta item={item} />
        <H className="mt-3 text-3xl font-semibold leading-[1.12] xl:text-[2.5rem]"><Link href={item.href} className={link} lang={item.lang}>{item.title}</Link></H>
        <p lang={item.lang} className="mt-4 line-clamp-5 font-serif text-lg leading-relaxed">{item.summary}</p>
        <span aria-hidden className="mt-6 font-semibold text-navy-800 underline decoration-gold-500 decoration-2 underline-offset-[0.3em]"><T text="Read More" /></span>
      </div>
    </article>
  );
}

/** Photo on top. An item without a photo becomes a text card on navy. */
export function StoryCard({ item, as: H = "h2" }: { item: NewsItem; as?: Level }) {
  if (!item.photo) return (
    <article className="group relative isolate flex h-full min-h-72 flex-col justify-end overflow-hidden bg-navy-900 p-6 text-white transition-colors hover:bg-navy-800 sm:p-7">
      <Arcs className="text-gold-400 opacity-10" />
      <KindIcon kind={item.kind} className="mb-auto size-10 text-gold-400" />
      <ItemMeta item={item} light />
      <H className="mt-2 text-2xl font-semibold leading-tight"><Link href={item.href} className={link} lang={item.lang}>{item.title}</Link></H>
      <p lang={item.lang} className="mt-3 line-clamp-3 text-navy-100">{item.summary}</p>
    </article>
  );
  return (
    <article className="group relative flex h-full flex-col border-b border-line pb-6">
      <div className="relative"><Thumb item={item} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 48vw, 100vw" className="aspect-3/2 w-full" />{item.photo.archive ? <FilePhotoLabel className="absolute right-0 top-0" /> : null}</div>
      <div className="mt-4"><ItemMeta item={item} /></div>
      <H className="mt-1.5 text-xl font-semibold leading-snug sm:text-[1.4rem]"><Link href={item.href} className={link} lang={item.lang}>{item.title}</Link></H>
      <p lang={item.lang} className="mt-2 line-clamp-3 text-muted">{item.summary}</p>
    </article>
  );
}

/** One line in a dense list. */
export function BriefCard({ item, as: H = "h2", showThumb = true, className }: { item: NewsItem; as?: Level; showThumb?: boolean; className?: string }) {
  return (
    <article className={cx("group relative flex gap-5 border-b border-line py-6", className)}>
      {showThumb ? <Thumb item={item} sizes="144px" className="aspect-4/3 w-28 shrink-0 self-start sm:w-36" /> : null}
      <div className="min-w-0">
        <ItemMeta item={item} hideCategory={!showThumb} />
        <H className="mt-1 text-lg font-semibold leading-snug"><Link href={item.href} className={link} lang={item.lang}>{item.title}</Link></H>
        {item.summary ? <p lang={item.lang} className="mt-1 line-clamp-2 text-muted">{item.summary}</p> : null}
      </div>
    </article>
  );
}
