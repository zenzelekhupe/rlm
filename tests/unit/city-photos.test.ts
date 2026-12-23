import { afterEach, describe, expect, it, vi } from "vitest";
import { existsSync } from "node:fs";
import { notInSlideshow, photoPlaces } from "@/content/photo-places";
import { getFacebookPhotos, readPhotos, shortCaption } from "@/lib/facebook";
import { nextPhoto } from "@/lib/photo-order";

const photo = (id: string, groups: string[], weight = 1) => ({ id, groups, weight });
function play(photos: ReturnType<typeof photo>[], turns: number) {
  const shown: string[] = [];
  for (let i = 0; i < turns; i++) shown.push(nextPhoto(photos, shown)!.id);
  return shown;
}

describe("the order of the homepage pictures", () => {
  const photos = [..."abcdefghijkl"].map((id, i) => photo(id, [`place-${i % 4}`]));
  it("never shows the same place twice in a row", () => {
    const shown = play(photos, 3000).map((id) => photos.find((p) => p.id === id)!.groups[0]);
    expect(shown.filter((g, i) => g === shown[i - 1])).toEqual([]);
  });
  it("shows every picture and brings none back early", () => {
    const shown = play(photos, 3000);
    expect(new Set(shown).size).toBe(photos.length);
    expect(shown.filter((id, i) => shown.slice(Math.max(0, i - 3), i).includes(id))).toEqual([]);
  });
  it("has no fixed order", () => {
    expect(new Set(Array.from({ length: 20 }, () => play(photos, 6).join(""))).size).toBeGreaterThan(15);
  });
  it("starts with a new picture more often than with an old one", () => {
    const list = [photo("new", ["1"], 10), photo("old", ["2"], 1)];
    expect(Array.from({ length: 1000 }, () => nextPhoto(list, [])!.id).filter((id) => id === "new").length).toBeGreaterThan(750);
  });
  it("copes with one place, one picture and no pictures", () => {
    const same = play([photo("a", ["x"]), photo("b", ["x"])], 10);
    expect(same.filter((id, i) => id === same[i - 1])).toEqual([]);
    expect(play([photo("a", ["x"])], 3)).toEqual(["a", "a", "a"]);
    expect(nextPhoto([], [])).toBeUndefined();
  });
  it("lists only photographs that exist", () => {
    expect([...Object.keys(photoPlaces), ...notInSlideshow].filter((p) => !existsSync(`public${p}`))).toEqual([]);
  });
});

const entry = (id: number, time: string, extra = {}) => ({ id: String(id), created_time: time, images: [{ source: `https://cdn.example/${id}-2000.jpg`, width: 2000, height: 1500 }, { source: `https://cdn.example/${id}-1300.jpg`, width: 1300, height: 975 }, { source: `https://cdn.example/${id}-130.jpg`, width: 130, height: 98 }], ...extra });

describe("photos from the Facebook page", () => {
  afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); });
  it("puts the newest first and takes a suitable size", () => {
    const list = readPhotos({ data: [entry(1, "2026-12-20T08:00:00+0000"), entry(2, "2026-12-22T23:30:00+0000")] });
    expect(list.map((p) => p.id)).toEqual(["2", "1"]);
    expect(list[0]).toMatchObject({ file: "https://cdn.example/2-1300.jpg", day: "2026-12-23", href: "https://www.facebook.com/photo/?fbid=2" });
  });
  it("takes at most three photos of one post and leaves out small and unreadable ones", () => {
    const list = readPhotos({ data: [...[1, 2, 3, 4, 5].map((n) => entry(n, "2026-12-20T08:00:00+0000", { page_story_id: "9_1" })), entry(6, "2026-12-19T08:00:00+0000", { images: [{ source: "x", width: 200, height: 200 }] }), { id: "7" }, null] });
    expect(list.map((p) => p.id)).toEqual(["1", "2", "3"]);
  });
  it("does not link to other websites", () => {
    expect(readPhotos({ data: [entry(1, "2026-12-20T08:00:00+0000", { link: "https://facebook.com.example.org/x" })] })[0].href).toBe("https://www.facebook.com/photo/?fbid=1");
  });
  it("shortens captions", () => {
    expect(shortCaption("📍 https://x.y/z\nThe Executive Mayor opened the new hall in Phatsima. More than 200 people came.")).toBe("The Executive Mayor opened the new hall in Phatsima.");
    expect(shortCaption("#Rustenburg #ServiceDelivery teams at work")).toBe("Rustenburg ServiceDelivery teams at work");
    expect(shortCaption("word ".repeat(60)).length).toBeLessThanOrEqual(111);
    expect(shortCaption(undefined)).toBe("");
  });
  it("does not contact Facebook without a token", async () => {
    const request = vi.fn(); vi.stubGlobal("fetch", request); vi.stubEnv("FACEBOOK_PAGE_TOKEN", "");
    expect(await getFacebookPhotos()).toEqual([]);
    expect(request).not.toHaveBeenCalled();
  });
  it("gives an empty list when Facebook refuses, and keeps the token out of the log", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubGlobal("fetch", vi.fn(async () => Response.json({ error: { message: "Session has expired" } }, { status: 400 }))); vi.stubEnv("FACEBOOK_PAGE_TOKEN", "secret-token");
    expect(await getFacebookPhotos()).toEqual([]);
    expect(log.mock.calls.flat().join(" ")).toContain("Session has expired");
    expect(log.mock.calls.flat().join(" ")).not.toContain("secret-token");
  });
});
