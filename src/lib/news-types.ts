import type { NewsCategory } from "@/lib/labels";

export type NewsKind = "news" | "notice" | "project" | "event" | "vacancy" | "tender";
export type NewsPhoto = { src: string; alt: string; portrait: boolean; /** A file photo does not show the event itself. */ archive: boolean };

/** One entry in the news magazine. Stories, notices, projects, meetings, vacancies and tenders all take this shape. */
export type NewsItem = {
  id: string; kind: NewsKind; category: NewsCategory; href: string;
  title: string; summary: string;
  /** Set when the title and summary are official text that is only published in English. */
  lang?: string;
  /** Empty for projects without a published start date. */
  date: string | null; dateLabel: string;
  status: { label: string; open: boolean } | null;
  photo: NewsPhoto | null; featured: boolean; demo: boolean;
};
