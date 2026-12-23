import "server-only";
import { cache } from "react";
import * as stored from "@/lib/content";
import { getI18n } from "./server";

// The stored content of src/lib/content.ts in the language of the visitor.
export const getDepartments = cache(async () => (await getI18n()).rows("departments", await stored.getDepartments()));
export const getServices = cache(async () => (await getI18n()).rows("services", await stored.getServices()));
export const getSections = cache(async (page: string) => (await getI18n()).rows("content_sections", await stored.getSections(page)));
export const getStatistics = cache(async () => (await getI18n()).rows("statistics", await stored.getStatistics()));
export const getContacts = cache(async () => (await getI18n()).rows("contacts", await stored.getContacts()));
export const getSettings = cache(async (): Promise<stored.Settings> => {
  const { content } = await getI18n(), settings = await stored.getSettings();
  return { ...settings, hero_title: content(settings.hero_title), hero_intro: content(settings.hero_intro), announcement: content(settings.announcement) };
});
