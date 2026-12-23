import "server-only";
import { cache } from "react";
import { filePhoto } from "@/content/file-photos";
import { getI18n } from "@/i18n/server";
import { mediaUrl, must } from "@/lib/content";
import type { TranslatedTable } from "@/i18n/columns";
import { effectiveTenderStatus, eventKinds, newsCategories, newsCategoryKey, projectProgress, tenderStatuses, type NewsCategory } from "@/lib/labels";
import type { NewsItem } from "@/lib/news-types";
import { publicDb } from "@/lib/supabase/public";

const byDate = (a: NewsItem, b: NewsItem) => (b.date ?? "").localeCompare(a.date ?? "");

/**
 * Everything the magazine can show, newest first. Vacancies, tenders, notices, meetings and projects are read from their own records.
 * The rules for photos and double entries look at the English words, so they run before the translation.
 */
const readFeed = cache(async (): Promise<{ items: NewsItem[]; words: Map<string, string> }> => {
  const { t, rows, langOf, formatDate, formatShortDate } = await getI18n();
  const [news, notices, projects, events, vacancies, tenders] = await Promise.all([
    publicDb.from("news").select("id, slug, title, summary, category, published_at, image_path, image_alt, image_shape, image_is_archive, is_featured, is_demo").order("published_at", { ascending: false }).limit(300),
    publicDb.from("notices").select("id, slug, title, summary, category, published_on, is_demo").order("published_on", { ascending: false }).limit(200),
    publicDb.from("projects").select("id, slug, title, summary, sector, progress, financial_year, starts_on, is_demo").order("sort_order").limit(200),
    publicDb.from("participation_events").select("id, title, description, kind, starts_at, is_demo").order("starts_at", { ascending: false }).limit(100),
    publicDb.from("vacancies").select("id, slug, title, description, published_on, closing_at, is_demo").order("published_on", { ascending: false }).limit(100),
    publicDb.from("tenders").select("id, title, description, published_on, closing_at, tender_status, is_demo").order("published_on", { ascending: false }).limit(200),
  ]);
  const now = new Date().toISOString();
  // A meeting that already has its own story is not listed a second time.
  const headlines = must(news).map((n) => n.title);
  const photoFor = (words: string) => { const p = filePhoto(words); return p && { ...p, alt: t(p.alt) }; };
  /** Pairs every stored row with its translation: [translated, English]. */
  const both = <T extends { id: string; title: string }>(table: TranslatedTable, list: T[]) => rows(table, list).map((row, i) => [row, list[i]] as const);
  const words = new Map([...must(news), ...must(notices), ...must(projects), ...must(events), ...must(vacancies), ...must(tenders)]
    .map((x) => [x.id, `${x.title} ${"summary" in x ? x.summary : x.description}`]));
  const items: NewsItem[] = [
    ...both("news", must(news)).map(([n]): NewsItem => ({
      id: n.id, kind: "news", category: newsCategoryKey(n.category), href: `/news/${n.slug}`, title: n.title, summary: n.summary, lang: langOf(n.title),
      date: n.published_at, dateLabel: formatDate(n.published_at), status: null, featured: n.is_featured, demo: n.is_demo,
      photo: n.image_path ? { src: mediaUrl(n.image_path)!, alt: n.image_alt ?? "", portrait: n.image_shape === "portrait", archive: n.image_is_archive } : null,
    })),
    ...both("notices", must(notices)).map(([n, en]): NewsItem => ({
      id: n.id, kind: "notice", category: "notices", href: `/notices/${n.slug}`, title: n.title, summary: n.summary, lang: langOf(n.title),
      date: n.published_on, dateLabel: formatDate(n.published_on), status: null, featured: false, demo: n.is_demo, photo: photoFor(`${en.title} ${en.category}`),
    })),
    ...both("projects", must(projects)).map(([p, en]): NewsItem => ({
      id: p.id, kind: "project", category: "projects", href: `/projects/${p.slug}`, title: p.title, summary: p.summary, lang: langOf(p.title),
      date: p.starts_on && p.starts_on <= now ? p.starts_on : null,
      dateLabel: p.starts_on ? t("Start date {date}", { date: formatDate(p.starts_on) }) : p.financial_year ? t("Budget year {year}", { year: p.financial_year }) : "",
      status: { label: t(projectProgress[p.progress]), open: p.progress === "in_progress" }, featured: false, demo: p.is_demo, photo: photoFor(`${en.title} ${en.sector}`),
    })),
    ...both("participation_events", must(events).filter((e) => !headlines.some((h) => h.startsWith(e.title)))).map(([e, en]): NewsItem => ({
      id: e.id, kind: "event", category: e.kind === "council_meeting" || e.kind === "municipal_event" ? "events" : "community", href: `/participation/${e.id}`,
      title: e.title, summary: e.description, lang: langOf(e.title), date: e.starts_at, dateLabel: formatDate(e.starts_at),
      status: { label: e.starts_at > now ? t("Upcoming") : t(eventKinds[e.kind]), open: e.starts_at > now }, featured: false, demo: e.is_demo, photo: photoFor(`${en.title} ${eventKinds[e.kind]}`),
    })),
    ...both("vacancies", must(vacancies)).map(([v, en]): NewsItem => {
      const open = v.closing_at > now;
      return {
        id: v.id, kind: "vacancy", category: "vacancies", href: `/vacancies/${v.slug}`, title: v.title, summary: v.description, lang: langOf(v.title), date: v.published_on, dateLabel: formatDate(v.published_on),
        status: { label: open ? t("Closes {date}", { date: formatShortDate(v.closing_at) }) : t("Closed"), open }, featured: false, demo: v.is_demo, photo: photoFor(en.title),
      };
    }),
    ...both("tenders", must(tenders)).map(([x, en]): NewsItem => {
      const status = effectiveTenderStatus(x), open = status === "open";
      return {
        id: x.id, kind: "tender", category: "tenders", href: `/tenders/${x.id}`, title: x.title, summary: x.description, lang: langOf(x.title), date: x.published_on, dateLabel: formatDate(x.published_on),
        status: { label: open ? t("Closes {date}", { date: formatShortDate(x.closing_at) }) : t(tenderStatuses[status]), open }, featured: false, demo: x.is_demo, photo: photoFor(en.title),
      };
    }),
  ];
  return { items: items.sort(byDate), words };
});
export const getNewsFeed = async () => (await readFeed()).items;
/** The English title and summary of every item, so that a search in another language also finds English words. */
export const getEnglishWords = async () => (await readFeed()).words;

/**
 * The items for one category, or for the front page when no category is given. The front page leaves out
 * past meetings, which already have a notice or a story, and vacancies and tenders that have closed.
 */
export function selectNews(feed: NewsItem[], category?: NewsCategory) {
  if (category) return feed.filter((i) => i.category === category);
  return feed.filter((i) => (i.kind === "event" || i.kind === "vacancy" || i.kind === "tender" ? i.status?.open : true));
}

/** The same file photo is shown once in a list; the next item with it gets a plain tile instead. */
export function withoutRepeatedPhotos(items: NewsItem[], seen = new Set<string>()): NewsItem[] {
  return items.map((i) => {
    if (!i.photo) return i;
    if (i.photo.archive && seen.has(i.photo.src)) return { ...i, photo: null };
    seen.add(i.photo.src);
    return i;
  });
}

export type NewsGroup = { slides: NewsItem[]; updates: NewsItem[] };

/** Splits a list into the large slideshow and the column of latest updates beside it. */
export function newsGroup(items: NewsItem[], mixed: boolean): NewsGroup {
  const featured = items.filter((i) => i.featured);
  // Without a featured story the newest items take its place, those with a photo first.
  const pool = featured.length ? featured : [...items.filter((i) => i.kind === "news"), ...items.filter((i) => i.kind !== "news" && i.photo), ...items.filter((i) => i.kind !== "news" && !i.photo)];
  const seen = new Set<string>();
  const slides = withoutRepeatedPhotos(pool.slice(0, featured.length ? 6 : Math.max(1, Math.min(3, items.length - 3))), seen);
  const rest = items.filter((i) => !slides.some((s) => s.id === i.id));
  if (!mixed) return { slides, updates: withoutRepeatedPhotos(rest.slice(0, 8), seen) };
  // At most three of each category, so that a run of notices does not push everything else out.
  const count: Record<string, number> = {};
  const varied = rest.filter((i) => (count[i.category] = (count[i.category] ?? 0) + 1) <= (i.category === "projects" ? 2 : 3));
  return { slides, updates: withoutRepeatedPhotos(varied.slice(0, 10), seen) };
}

export type NewsGroups = Partial<Record<NewsCategory | "all", NewsGroup>>;
export async function getNewsGroups(): Promise<NewsGroups> {
  const feed = await getNewsFeed();
  return Object.fromEntries([
    ["all", newsGroup(selectNews(feed), true)],
    ...newsCategories.map(({ key }) => [key, newsGroup(selectNews(feed, key), false)]),
  ]);
}

/** Related items: the same category first, then the newest stories. */
export async function getRelatedNews(id: string, category: NewsCategory, limit = 3) {
  const feed = (await getNewsFeed()).filter((i) => i.id !== id);
  const same = feed.filter((i) => i.category === category && (i.kind === "news" || i.photo));
  const others = [...feed.filter((i) => i.category === category && !same.includes(i)), ...feed.filter((i) => i.kind === "news")];
  return withoutRepeatedPhotos([...new Set([...same, ...others])].slice(0, limit));
}

