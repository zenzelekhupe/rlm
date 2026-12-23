"use server";

import { revalidateTag } from "next/cache";
import { catalogue } from "@/i18n/catalogue";
import { isLocale, type TranslatedLocale } from "@/i18n/config";
import { marksOf } from "@/i18n/translate";
import type { ActionResult } from "@/lib/admin/actions";
import { authorise, NotAllowed } from "@/lib/admin/auth";
import { friendlyError } from "@/lib/admin/fields";
import { getStoredTexts } from "@/lib/admin/stored-texts";
import { CONTENT_TAG, publicDb } from "@/lib/supabase/public";
import { staffDb } from "@/lib/supabase/server";

const refuse = (e: unknown): ActionResult => {
  if (e instanceof NotAllowed) return { message: e.message };
  throw e;
};
const isTranslated = (value: string): value is TranslatedLocale => isLocale(value) && value !== "en";

/** Publishes a translation that a person checked. It replaces the one in the catalogue on every page at once. */
export async function saveTranslation(form: FormData): Promise<ActionResult> {
  try {
    const staff = await authorise("translations");
    const locale = String(form.get("locale")), source = String(form.get("source")), text = String(form.get("text") ?? "").replace(/\r/g, "").trim();
    if (!isTranslated(locale)) return { message: "This page is out of date. Reload it and try again." };
    if (!text) return { errors: { text: "Enter the translation." } };
    if (text.length > 40000) return { errors: { text: "The translation is too long." } };
    if (marksOf(source) !== marksOf(text)) return { errors: { text: "Keep the parts in { } and < > exactly as they are in the English text. The website fills in numbers, dates and links there." } };
    if (form.get("checked") !== "on") return { errors: { checked: "Confirm that a fluent speaker has checked this translation." } };
    const known = Object.values(catalogue).some((list) => list.some((e) => e.en === source)) || (await getStoredTexts(publicDb)).some((x) => x.source === source);
    if (!known) return { message: "The English text has changed. Reload this page and try again." };
    const { error } = await (await staffDb()).from("translations").upsert({ locale, source, text, approved_by: staff.id }, { onConflict: "locale,source_hash" });
    if (error) return { message: friendlyError(error) };
  } catch (e) { return refuse(e); }
  revalidateTag(CONTENT_TAG, { expire: 0 });
  return { ok: true };
}

/** Withdraws an approved translation. The website goes back to the catalogue, or to English for official text. */
export async function removeTranslation(id: string): Promise<ActionResult> {
  try {
    await authorise("translations");
    if (!/^[0-9a-f-]{36}$/.test(id)) return { message: "This page is out of date. Reload it and try again." };
    const { error } = await (await staffDb()).from("translations").delete().eq("id", id);
    if (error) return { message: friendlyError(error) };
  } catch (e) { return refuse(e); }
  revalidateTag(CONTENT_TAG, { expire: 0 });
  return { ok: true };
}
