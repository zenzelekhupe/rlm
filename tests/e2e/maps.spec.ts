import { expect, test } from "@playwright/test";
import { expectNoSidewaysScroll, watchErrors } from "./helpers";

test("every library can be chosen and has directions", async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto("/en/libraries");
  const map = page.getByRole("region", { name: "Libraries on the map" }), rows = map.getByRole("listitem").getByRole("button");
  await expect(rows).toHaveCount(14);
  const seen = new Set<string>();
  for (let i = 0; i < 14; i++) {
    await rows.nth(i).click();
    const link = map.getByRole("link", { name: /Get directions/ });
    const href = (await link.getAttribute("href"))!;
    expect(href).toMatch(/^https:\/\/www\.google\.com\/maps\/dir\/\?api=1&destination=-2[56]\.\d+,27\.\d+$/);
    seen.add(href);
    // The chosen library is a pin of its own after the map has moved.
    await expect(map.locator(".place-map-pin.is-on")).toHaveCount(1);
    await expect(map.locator(".place-map-pin.is-on svg")).toHaveCount(1);
  }
  expect(seen.size).toBe(14);
  await expectNoSidewaysScroll(page);
  expect(errors).toEqual([]);
});

test("the libraries light up in turn, and the movement can be stopped", async ({ page }) => {
  await page.goto("/en/libraries");
  const map = page.getByRole("region", { name: "Libraries on the map" });
  await map.locator(".place-map").scrollIntoViewIfNeeded();
  await expect(map.getByRole("heading", { level: 3, name: "Rustenburg Library" })).toBeVisible({ timeout: 8000 });
  await expect(map.getByRole("heading", { level: 3, name: "Karlienpark Library" })).toBeVisible({ timeout: 8000 });
  await map.getByRole("button", { name: "Stop the movement on the map" }).click();
  await expect(map.locator(".place-map")).toHaveAttribute("data-moving", "false");
  const name = await map.getByRole("heading", { level: 3 }).textContent();
  await page.waitForTimeout(3600);
  await expect(map.getByRole("heading", { level: 3 })).toHaveText(name!);
});

test("nothing moves for visitors who asked for less motion", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce" }), page = await context.newPage();
  await page.goto("/en/libraries");
  await page.locator(".place-map").scrollIntoViewIfNeeded();
  await page.waitForTimeout(3800);
  await expect(page.locator(".place-map")).toHaveAttribute("data-moving", "false");
  await expect(page.getByText("Choose a pin or a name")).toBeVisible();
  await context.close();
});

test("a visitor finds the nearest library, and is told when the location is refused", async ({ browser }) => {
  const near = await browser.newContext({ geolocation: { latitude: -25.7, longitude: 27.47 }, permissions: ["geolocation"] }), page = await near.newPage();
  await page.goto("/en/libraries");
  await page.getByRole("button", { name: "Find the library nearest to me" }).click();
  await expect(page.getByRole("heading", { level: 3, name: "Marikana Library" }).first()).toBeVisible();
  await expect(page.getByText(/Nearest to you: Marikana Library/)).toBeVisible();
  await expect(page.getByText("You are here")).toBeAttached();
  await expect(page.getByRole("region", { name: "Libraries on the map" }).getByRole("listitem").getByRole("button").first()).toContainText(/Marikana.*km/);
  await near.close();
  const refused = await browser.newContext({ permissions: [] }), other = await refused.newPage();
  await other.goto("/en/libraries");
  await other.getByRole("button", { name: "Find the library nearest to me" }).click();
  await expect(other.getByText(/We could not get your location/)).toBeVisible({ timeout: 12_000 });
  await refused.close();
});

for (const path of ["/en", "/en/contact"]) test(`${path} shows the public places, by type and by keyboard`, async ({ page }) => {
  await page.goto(path);
  const map = page.getByRole("region", { name: "Find a place in Rustenburg" }), rows = map.locator(".place-map-list li button");
  expect(await rows.count()).toBeGreaterThan(70);
  await map.getByRole("button", { name: /^Police and fire/ }).click();
  await expect(rows).toHaveCount(8);
  await rows.filter({ hasText: "Marikana Police Station" }).focus();
  await page.keyboard.press("Enter");
  await expect(map.getByRole("heading", { level: 3, name: "Marikana Police Station" })).toBeVisible();
  await expect(map.getByRole("link", { name: "10111" })).toHaveAttribute("href", /^tel:/);
  // A pin with a number opens into its places.
  await map.getByRole("button", { name: "Whole municipality" }).click();
  await map.getByRole("button", { name: /^All places/ }).click();
  const joined = map.locator(".place-map-pin").filter({ hasText: /^\d\d$/ }).first(), before = Number(await joined.textContent());
  await joined.click();
  await expect(map.getByRole("button", { name: "Whole municipality" })).toHaveAttribute("aria-pressed", "false");
  expect(before).toBeGreaterThan(10);
  expect(await map.locator(".place-map-pin").count()).toBeGreaterThan(3);
});
