import { expect, test } from "@playwright/test";
import { expectNoSidewaysScroll } from "./helpers";

for (const path of ["/about", "/about/council", "/participation"]) {
  test(`the photo slideshow on ${path} turns, pauses and shows every photo`, async ({ page }) => {
    await page.goto(path);
    const show = page.locator("[data-photos]"), slide = show.locator("[data-slide]:not([inert])");
    await show.scrollIntoViewIfNeeded();
    await page.mouse.move(0, 0);
    await expect(slide).toHaveAttribute("aria-label", /^1 of/);
    await expect(slide).toHaveAttribute("aria-label", /^2 of/, { timeout: 9000 });
    await show.getByRole("button", { name: "Previous photo" }).click();
    await expect(show.getByRole("button", { name: "Play the slideshow" })).toBeVisible();
    const total = await show.locator("[data-slide]").count();
    for (let n = 1; n <= total; n++) {
      await expect(slide).toHaveAttribute("aria-label", `${n} of ${total}`);
      await expect.poll(() => slide.locator("img").evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0)).toBe(true);
      await show.getByRole("button", { name: "Next photo" }).click();
    }
    await expect(slide).toHaveAttribute("aria-label", /^1 of/);
    await expectNoSidewaysScroll(page);
  });
}

test("the photo slideshow stays still for visitors who asked for less motion", async ({ browser }) => {
  const page = await (await browser.newContext({ reducedMotion: "reduce" })).newPage();
  await page.goto("/about/council");
  await page.waitForTimeout(8000);
  await expect(page.locator("[data-photos] [data-slide]:not([inert])")).toHaveAttribute("aria-label", /^1 of/);
});

test("the festive season message can be read as text in every language", async ({ page }) => {
  for (const [language, words] of [["en", "Together, we are turning Rustenburg around!"], ["tn", "Mmogo, re fetola Rustenburg!"], ["af", "Saam keer ons Rustenburg om!"], ["xh", "Sisonke, siyayiguqula iRustenburg!"]]) {
    await page.goto(`/${language}/news/festive-season-message-from-the-executive-mayor`);
    await expect(page.getByText(words)).toBeVisible();
  }
});
