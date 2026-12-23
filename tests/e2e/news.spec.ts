import { expect, test } from "@playwright/test";
import { expectNoSidewaysScroll, session, sql, unique } from "./helpers";

const magazine = "section[aria-labelledby=latest-news]";
const carousel = '[aria-roledescription="carousel"]';
const shown = `${carousel} [aria-roledescription="slide"]:not([inert])`;

test("the slideshow turns by itself, pauses, and follows the arrows and indicators", async ({ page, isMobile }) => {
  await page.goto("/");
  const show = page.locator(`${magazine} ${carousel}`), slide = page.locator(`${magazine} ${shown}`);
  await show.scrollIntoViewIfNeeded();
  await page.mouse.move(0, 0);
  await expect(slide).toHaveAttribute("aria-label", /^1 of/);
  const start = Date.now();
  await expect(slide).toHaveAttribute("aria-label", /^2 of/, { timeout: 9000 });
  expect(Date.now() - start).toBeGreaterThan(3000);
  await show.getByRole("button", { name: "Next story" }).click();
  await expect(slide).toHaveAttribute("aria-label", /^3 of/);
  await expect(show.getByRole("button", { name: "Play the slideshow" })).toBeVisible();
  await show.getByRole("button", { name: "Previous story" }).click();
  await expect(slide).toHaveAttribute("aria-label", /^2 of/);
  await show.getByRole("button", { name: /^Show story 1/ }).click();
  await page.mouse.move(0, 0);
  await page.waitForTimeout(7000);
  await expect(slide).toHaveAttribute("aria-label", /^1 of/);
  if (!isMobile) await expectNoSidewaysScroll(page);
});

test("the slideshow stays still for visitors who asked for less motion", async ({ browser }) => {
  const page = await (await browser.newContext({ reducedMotion: "reduce" })).newPage();
  await page.goto("/news");
  await page.waitForTimeout(8000);
  await expect(page.locator(shown)).toHaveAttribute("aria-label", /^1 of/);
});

test("the filters change the homepage section and lead to the category page", async ({ page }) => {
  await page.goto("/");
  const section = page.locator(magazine);
  for (const [name, topic] of [["Tenders", "tenders"], ["Vacancies", "vacancies"], ["Public Notices", "notices"], ["Projects & Development", "projects"], ["Events", "events"], ["Community", "community"], ["Municipal News", "municipal"]]) {
    await section.getByRole("button", { name, exact: true }).click();
    await expect(section.getByRole("button", { name, exact: true })).toHaveAttribute("aria-pressed", "true");
    await expect(section.locator(shown).getByText(name, { exact: true })).toBeVisible();
    await expect(section.getByRole("link", { name: `All in ${name}` })).toHaveAttribute("href", `/news?topic=${topic}`);
    await expectNoSidewaysScroll(page);
  }
  await section.getByRole("link", { name: "All in Municipal News" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Municipal News" })).toBeVisible();
});

test("a story opens from the slideshow, with related news, sharing and a way back", async ({ page }) => {
  await page.goto("/");
  const slide = page.locator(`${magazine} ${shown}`), title = await slide.getByRole("heading").innerText();
  await slide.getByRole("link", { name: /^Read more/ }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
  await expect(page.getByRole("heading", { name: "Related news" })).toBeVisible();
  await expect(page.getByRole("link", { name: /Share on WhatsApp/ })).toHaveAttribute("href", new RegExp(`wa\\.me.*${encodeURIComponent(new URL(page.url()).pathname)}`));
  await page.getByRole("link", { name: "Back to Latest News" }).click();
  await expect(page).toHaveURL(/\/news$/);
  await expect(page.getByRole("heading", { level: 1, name: "Latest News" })).toBeVisible();
});

test("every update beside the slideshow opens", async ({ page, request }) => {
  await page.goto("/news");
  const links = await page.locator("ul.news-scroll a").evaluateAll((a) => a.map((x) => x.getAttribute("href")!));
  expect(links.length).toBeGreaterThan(4);
  for (const href of links) expect((await request.get(href)).status(), href).toBe(200);
});

test("the search finds tenders, projects and stories", async ({ page }) => {
  await page.goto("/news");
  await page.getByLabel("Search the news").fill("water");
  await page.locator("main form[role=search], form[role=search]").getByRole("button", { name: "Search" }).last().click();
  await expect(page.getByRole("link", { name: "Drinking water quality monitoring programme" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Phatsima bulk water supply" })).toBeVisible();
});

test.describe("the news editor", () => {
  test.use({ storageState: session("admin") });
  test("sets category, featured, caption, file photo and links, and schedules a story", async ({ page, browser }) => {
    const title = `Magazine test ${unique()}`;
    await page.goto("/admin/content/news/new");
    await page.getByLabel("Title").fill(title);
    await page.getByLabel("Summary").fill("A short summary for the magazine.");
    await page.getByLabel("Category").selectOption("Community");
    await page.getByLabel(/^Photo caption/).fill("A caption.");
    await page.getByLabel(/^Links under the story/).fill("Wrong line");
    await page.getByLabel("Featured story").check();
    await page.getByLabel("Visibility").selectOption("published");
    await page.getByLabel("Publication date and time").fill("2031-01-01T08:00");
    await page.getByRole("button", { name: "Create story" }).click();
    await expect(page.getByText(/write each line as text/).first()).toBeVisible();
    await page.getByLabel(/^Links under the story/).fill("Another article | /news/led-connect-brings-business-licensing-online\nOfficial website | https://www.rustenburg.gov.za/");
    await page.getByRole("button", { name: "Create story" }).click();
    await expect(page.getByText("The story has been created.")).toBeVisible();
    const address = `/news/${sql(`select slug from news where title = '${title}'`)}`;
    const visitor = await (await browser.newContext({ storageState: { cookies: [], origins: [] } })).newPage();
    try {
      // Scheduled: hidden from the public and marked in the list.
      expect((await visitor.goto(address))?.status()).toBe(404);
      const list = await page.context().newPage();
      await list.goto(`/admin/content/news?q=${encodeURIComponent(title)}`);
      await expect(list.getByRole("cell", { name: "Scheduled" })).toBeVisible();
      await list.close();
      await page.bringToFront();
      // Due: visible, featured and linked.
      await page.getByLabel("Publication date and time").fill("2026-12-20T08:00");
      await page.getByRole("button", { name: "Save changes" }).click();
      await expect(page.getByText("Your changes have been saved.")).toBeVisible();
      expect((await visitor.goto(address))?.status()).toBe(200);
      await expect(visitor.getByRole("link", { name: "Another article" })).toHaveAttribute("href", "/news/led-connect-brings-business-licensing-online");
      await expect(visitor.getByRole("link", { name: /Official website/ })).toHaveAttribute("href", "https://www.rustenburg.gov.za/");
      await visitor.goto("/");
      await expect(visitor.locator(`${magazine} ${carousel} h3`).filter({ hasText: title })).toHaveCount(1);
    } finally { sql(`delete from news where title = '${title}'`); }
  });
});
