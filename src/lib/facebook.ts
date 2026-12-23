import "server-only";
import { cache } from "react";
import { z } from "zod";

/**
 * The newest photos of the municipality's Facebook page, read through Meta's Graph API.
 * This needs a Page access token in FACEBOOK_PAGE_TOKEN; without one the website does not contact Facebook.
 * See docs/facebook-photos.md.
 */
const API = process.env.FACEBOOK_API_URL || "https://graph.facebook.com/v26.0";
const CHECK_EVERY = 15 * 60;
const FIELDS = "id,created_time,name,alt_text,link,page_story_id,images";
/** Photos kept for the slideshow, and the most from one post, so that one event does not fill it. */
const KEEP = 24, PER_POST = 3;

const photoSchema = z.object({
  id: z.string().regex(/^\d+$/),
  created_time: z.string(),
  name: z.string().optional(),
  alt_text: z.string().optional(),
  link: z.string().optional(),
  page_story_id: z.string().optional(),
  images: z.array(z.object({ source: z.string(), width: z.number(), height: z.number() })).min(1),
});
export type FacebookPhoto = { id: string; file: string; width: number; height: number; caption: string; alt: string; href: string; post: string; day: string; published: string };

/** The first sentence or line of a caption, without links and hashtags, cut at a whole word. */
export function shortCaption(text = "", max = 110) {
  const line = text.split("\n").map((l) => l.replace(/https?:\/\/\S+/g, "").replace(/[#@](?=[\p{L}\d_])/gu, "").replace(/\s+/g, " ").trim()).find((l) => /\p{L}{2}/u.test(l)) ?? "";
  const first = /^.{20,}?[.!?](?=\s)/u.exec(line)?.[0] ?? line;
  return first.length <= max ? first : `${first.slice(0, max).replace(/\s+\S*$/, "").replace(/[,;:.-]+$/, "")}…`;
}

const isFacebook = (url: string | undefined) => { try { const u = new URL(url ?? ""); return u.protocol === "https:" && /(^|\.)facebook\.com$/.test(u.hostname); } catch { return false; } };
const dayInRustenburg = (time: string) => new Date(time).toLocaleDateString("en-CA", { timeZone: "Africa/Johannesburg" });

/** Turns the answer of the Graph API into photos, newest first. Small pictures and entries that cannot be read are left out. */
export function readPhotos(answer: unknown): FacebookPhoto[] {
  const list = z.object({ data: z.array(z.unknown()) }).parse(answer).data;
  const perPost: Record<string, number> = {};
  return list.flatMap((entry) => photoSchema.safeParse(entry).data ?? [])
    .filter((p) => !Number.isNaN(Date.parse(p.created_time)))
    .sort((a, b) => Date.parse(b.created_time) - Date.parse(a.created_time))
    .flatMap((p): FacebookPhoto[] => {
      // The smallest version that is still sharp in the frame, or else the largest there is.
      const sizes = p.images.toSorted((a, b) => a.width - b.width), image = sizes.find((i) => i.width >= 1200) ?? sizes.at(-1)!;
      const post = p.page_story_id ?? p.id;
      if (image.width < 500 || (perPost[post] = (perPost[post] ?? 0) + 1) > PER_POST) return [];
      return [{
        id: p.id, file: image.source, width: image.width, height: image.height, caption: shortCaption(p.name), alt: p.alt_text?.trim().slice(0, 300) ?? "",
        href: isFacebook(p.link) ? p.link! : `https://www.facebook.com/photo/?fbid=${p.id}`, post, day: dayInRustenburg(p.created_time), published: new Date(p.created_time).toISOString(),
      }];
    })
    .slice(0, KEEP);
}

/** An empty list when no token is set or Facebook does not answer, so that the homepage never depends on Facebook. */
export const getFacebookPhotos = cache(async (): Promise<FacebookPhoto[]> => {
  const token = process.env.FACEBOOK_PAGE_TOKEN;
  if (!token) return [];
  try {
    // With a Page access token, "me" is the page itself.
    const response = await fetch(`${API}/me/photos?${new URLSearchParams({ type: "uploaded", fields: FIELDS, limit: "60" })}`, {
      headers: { authorization: `Bearer ${token}` }, next: { revalidate: CHECK_EVERY }, signal: AbortSignal.timeout(5000),
    });
    const answer: unknown = await response.json();
    if (!response.ok) throw new Error(z.object({ error: z.object({ message: z.string() }) }).safeParse(answer).data?.error.message ?? `status ${response.status}`);
    return readPhotos(answer);
  } catch (error) {
    console.error("Facebook photos could not be read:", error instanceof Error ? error.message : error);
    return [];
  }
});
