import "server-only";
import { cache } from "react";
import type { Tables } from "@/lib/database.types";
import { SUPABASE_URL } from "@/lib/env";
import { publicDb } from "@/lib/supabase/public";

export class ContentError extends Error {}

/** Unwraps a Supabase result and turns database errors into a page-level error. */
export function must<T>(result: { data: T; error: { message: string } | null }): NonNullable<T> {
  if (result.error) throw new ContentError(result.error.message);
  return result.data as NonNullable<T>;
}

export type Settings = Record<string, string>;
export const getSettings = cache(async (): Promise<Settings> => {
  const rows = must(await publicDb.from("site_settings").select("key, value"));
  return Object.fromEntries(rows.map((r) => [r.key, r.value]));
});

export const getDepartments = cache(async () =>
  must(await publicDb.from("departments").select("*").order("sort_order")));

export type Unit = { name: string; phone: string; note?: string };
const unitList = (value: unknown) => (Array.isArray(value) ? (value as Unit[]) : []);
export const unitsOf = (d: Pick<Tables<"departments">, "units">) => unitList(d.units);

export type PageLink = { label: string; href: string };
export const linksOf = (row: { links: unknown }) => (Array.isArray(row.links) ? (row.links as PageLink[]) : []);

export const getServices = cache(async () => must(await publicDb.from("services").select("*").order("sort_order")));
export const servicePhones = (s: Pick<Tables<"services">, "contacts">) => unitList(s.contacts);

/** Text blocks that staff manage under Page content. */
export const getSections = cache(async (page: string) =>
  must(await publicDb.from("content_sections").select("*").eq("page", page).order("sort_order")));

export const getStatistics = cache(async () => must(await publicDb.from("statistics").select("*").order("sort_order")));
export type Statistic = Tables<"statistics">;

/** Finds the office number for a contact by its name in the directory. */
export const getContacts = cache(async () => must(await publicDb.from("contacts").select("*").order("sort_order").order("name")));

/** Files published with the site live in /images; staff uploads live in the public media bucket. */
export function mediaUrl(path: string | null) {
  if (!path) return null;
  return path.startsWith("/images/") ? path : `${SUPABASE_URL}/storage/v1/object/public/media/${path}`;
}

export const PAGE_SIZE = 12;
export const pageRange = (page: number, size = PAGE_SIZE) => [(page - 1) * size, page * size - 1] as const;
export const readPage = (value: unknown) => Math.min(500, Math.max(1, Number.parseInt(String(value ?? "1"), 10) || 1));
export const readText = (value: unknown, max = 100) => (typeof value === "string" ? value.trim().slice(0, max) : "");

/** An extra `or` clause for titles that were found through their translation. */
export const titlesIn = (titles: string[]) => (titles.length ? `,title.in.(${titles.map((x) => JSON.stringify(x)).join(",")})` : "");

/** Makes a search phrase safe inside a PostgREST `or` filter. */
export const likePattern = (text: string) => `%${text.replace(/[%_,()"\\*]/g, " ").trim()}%`;
