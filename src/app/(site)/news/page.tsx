import type { Metadata } from "next";
import Link from "next/link";
import { BriefCard, LeadCard, StoryCard } from "@/components/site/news/cards";
import { CategoryNav } from "@/components/site/news/category-nav";
import { FeaturedCarousel } from "@/components/site/news/featured-carousel";
import { LatestUpdates } from "@/components/site/news/latest-updates";
import { ResultCount } from "@/components/site/filters";
import { buttonClass, EmptyState, PageHeader, Pagination, SectionTitle } from "@/components/ui";
import { PAGE_SIZE, pageRange, readPage, readText } from "@/lib/content";
import { newsCategories, newsCategoryLabel, type NewsCategory } from "@/lib/labels";
import { getNewsFeed, newsGroup, selectNews, withoutRepeatedPhotos } from "@/lib/news-feed";
import type { NewsItem } from "@/lib/news-types";

type Search = PageProps<"/news">;
async function readSearch(searchParams: Search["searchParams"]) {
  const sp = await searchParams, topic = readText(sp.topic);
  return { q: readText(sp.q), category: newsCategories.find((c) => c.key === topic)?.key, page: readPage(sp.page), everything: topic === "all" };
}

export async function generateMetadata({ searchParams }: Search): Promise<Metadata> {
  const { category } = await readSearch(searchParams);
  return { title: category ? newsCategoryLabel(category) : "Latest News", description: "News, projects, events, public notices, vacancies and tenders from Rustenburg Local Municipality." };
}

export default async function NewsPage({ searchParams }: Search) {
  const { q, category, page, everything } = await readSearch(searchParams);
  const feed = await getNewsFeed();
  const front = !q && !category && !everything;
  return (
    <>
      <PageHeader title={category ? newsCategoryLabel(category) : "Latest News"} crumbs={category ? [{ label: "News", href: "/news" }, { label: newsCategoryLabel(category) }] : [{ label: "News" }]} intro={category ? undefined : "Council decisions, projects, events and notices from across Rustenburg."}>
        <form action="/news" role="search" className="mt-7 max-w-md">
          <input type="hidden" name="topic" value={category ?? "all"} />
          <label htmlFor="q" className="mb-1 block text-sm font-semibold">{category ? "Search in this category" : "Search the news"}</label>
          <div className="flex gap-2"><input id="q" name="q" type="search" defaultValue={q} maxLength={100} className="field min-w-0 flex-1 border-white!" /><button className={buttonClass("gold", "min-h-[2.875rem]!")}>Search</button></div>
        </form>
      </PageHeader>
      <div className="wrap mt-6">
        <CategoryNav active={category ?? (everything || q ? "none" : "")} />
        {front ? <FrontPage feed={feed} /> : <Results feed={feed} q={q} category={category} page={page} everything={everything} />}
      </div>
    </>
  );
}

/** The front page: slideshow and latest updates, then a part for each kind of news with its own layout. */
function FrontPage({ feed }: { feed: NewsItem[] }) {
  const { slides, updates } = newsGroup(selectNews(feed), true);
  const pick = (key: NewsCategory, n: number) => feed.filter((i) => i.category === key).slice(0, n);
  const active = feed.filter((i) => i.kind === "project").sort((a, b) => Number(b.status?.open) - Number(a.status?.open));
  const projects = withoutRepeatedPhotos(active.slice(0, 5)), [leadProject, ...moreProjects] = projects;
  const meetings = withoutRepeatedPhotos(feed.filter((i) => i.kind === "event" || i.category === "events" || i.category === "community").slice(0, 3));
  const notices = pick("notices", 5), tenders = pick("tenders", 4), vacancies = pick("vacancies", 4);
  return (
    <>
      <div className="mt-9 grid gap-x-10 gap-y-12 lg:grid-cols-[1.6fr_1fr] xl:gap-x-14">
        <div className="min-w-0"><FeaturedCarousel items={slides} level={2} priority /></div>
        <div className="min-w-0"><LatestUpdates items={updates} level={2} /></div>
      </div>

      {leadProject ? (
        <section className="mt-20 md:mt-28">
          <SectionTitle action={{ href: "/news?topic=projects", label: "All projects and development" }}>Projects and development</SectionTitle>
          <div className="mt-8"><LeadCard item={leadProject} as="h3" /></div>
          <div className="mt-2 grid gap-x-12 md:grid-cols-2">{moreProjects.map((i) => <BriefCard key={i.id} item={i} as="h3" />)}</div>
        </section>
      ) : null}

      {meetings.length ? (
        <section className="mt-20 md:mt-28">
          <SectionTitle action={{ href: "/news?topic=events", label: "All events" }}>Events and community</SectionTitle>
          <ul className="mt-8 grid gap-x-8 gap-y-10 md:grid-cols-[1.35fr_1fr_1fr]">{meetings.map((i) => <li key={i.id}><StoryCard item={i} as="h3" /></li>)}</ul>
        </section>
      ) : null}

      <div className="mt-20 grid gap-x-14 gap-y-16 md:mt-28 lg:grid-cols-[1.25fr_1fr]">
        <section>
          <SectionTitle action={{ href: "/news?topic=notices", label: "All notices" }}>Public notices</SectionTitle>
          <div className="mt-6 border-t-2 border-navy-900">{notices.map((i) => <BriefCard key={i.id} item={i} as="h3" showThumb={false} />)}</div>
        </section>
        <div className="space-y-14 bg-mist p-6 sm:p-9">
          <section>
            <SectionTitle action={{ href: "/news?topic=vacancies", label: "All vacancies" }}>Vacancies</SectionTitle>
            <div className="mt-5 border-t-2 border-navy-900">{vacancies.length ? vacancies.map((i) => <BriefCard key={i.id} item={{ ...i, summary: "" }} as="h3" showThumb={false} className="border-[#c9cfd8] py-4" />) : <p className="py-5">There are no vacancies at the moment.</p>}</div>
          </section>
          <section>
            <SectionTitle action={{ href: "/news?topic=tenders", label: "All tenders" }}>Tenders</SectionTitle>
            <div className="mt-5 border-t-2 border-navy-900">{tenders.length ? tenders.map((i) => <BriefCard key={i.id} item={{ ...i, summary: "" }} as="h3" showThumb={false} className="border-[#c9cfd8] py-4" />) : <p className="py-5">There are no tenders at the moment.</p>}</div>
          </section>
        </div>
      </div>
      <p className="mt-14 text-center"><Link href="/news?topic=all" className={buttonClass("outline")}>Browse everything by date</Link></p>
    </>
  );
}

/** One category or the results of a search. The first page opens large and gets denser further down. */
function Results({ feed, q, category, page, everything }: { feed: NewsItem[]; q: string; category?: NewsCategory; page: number; everything: boolean }) {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const found = (category ? selectNews(feed, category) : feed).filter((i) => words.every((w) => `${i.title} ${i.summary} ${newsCategoryLabel(i.category)}`.toLowerCase().includes(w)));
  const [from, to] = pageRange(page), items = withoutRepeatedPhotos(found.slice(from, to + 1));
  const large = page === 1 && !q;
  const lead = large ? items[0] : undefined, cards = large ? items.slice(1, 4) : [], rest = large ? items.slice(4) : items;
  return (
    <>
      <ResultCount total={found.length} noun="item" plural="items" />
      {items.length ? (
        <div className="mt-4">
          <h2 className="sr-only">Results</h2>
          {lead ? <LeadCard item={lead} as="h3" /> : null}
          {cards.length ? <ul className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{cards.map((i) => <li key={i.id}><StoryCard item={i} as="h3" /></li>)}</ul> : null}
          {rest.length ? <div className={`grid gap-x-12 border-t-2 border-navy-900 md:grid-cols-2 ${large ? "mt-12" : "mt-2"}`}>{rest.map((i) => <BriefCard key={i.id} item={i} as="h3" />)}</div> : null}
        </div>
      ) : <div className="mt-4"><EmptyState title={q ? "Nothing matches your search" : "Nothing has been published in this category yet"}>{q ? <>Try fewer words, or <Link href="/news" className="text-link">go back to all news</Link>.</> : <Link href="/news" className="text-link">Go back to all news</Link>}</EmptyState></div>}
      <Pagination page={page} total={found.length} size={PAGE_SIZE} path="/news" params={{ q, topic: category ?? (everything || q ? "all" : "") }} />
    </>
  );
}
