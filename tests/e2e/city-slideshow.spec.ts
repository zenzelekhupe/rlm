import { expect, test, type Page } from "@playwright/test";
import { expectNoSidewaysScroll, watchErrors } from "./helpers";

const show = (page: Page) => page.getByRole("region", { name: "Pictures of Rustenburg" });
const current = (page: Page) => show(page).locator("[data-current]").getAttribute("data-photo");

test("the pictures change by themselves and can be paused", async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto("/en");
  await show(page).scrollIntoViewIfNeeded();
  await page.mouse.move(2, 2);
  const first = await current(page);
  await expect.poll(() => current(page), { timeout: 15_000 }).not.toBe(first);
  await show(page).getByRole("button", { name: "Pause the slideshow" }).click();
  const paused = await current(page);
  await page.waitForTimeout(7500);
  expect(await current(page)).toBe(paused);
  await expectNoSidewaysScroll(page);
  expect(errors).toEqual([]);
});

test("next brings other pictures and previous goes back", async ({ page }) => {
  await page.goto("/en");
  const next = show(page).getByRole("button", { name: "Next picture" }), seen = [await current(page)];
  await expect(show(page).getByRole("button", { name: "Previous picture" })).toBeDisabled();
  for (let i = 0; i < 7; i++) { await next.click(); seen.push(await current(page)); }
  expect(new Set(seen).size).toBe(8);
  await show(page).getByRole("button", { name: "Previous picture" }).click();
  expect(await current(page)).toBe(seen[6]);
});

test("the pictures stand still for visitors who asked for less motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en");
  await show(page).scrollIntoViewIfNeeded();
  const first = await current(page);
  await page.waitForTimeout(8000);
  expect(await current(page)).toBe(first);
  await expect(show(page).getByRole("button", { name: "Play the slideshow" })).toBeVisible();
});
