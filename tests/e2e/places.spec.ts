import { expect, test } from "@playwright/test";
import { expectNoSidewaysScroll } from "./helpers";

const panel = (page: import("@playwright/test").Page, name: string) => page.locator(".place-panel").filter({ has: page.getByRole("button", { name, exact: true, includeHidden: true }) }).first();
const phone = (project: string) => project.includes("phone");

for (const path of ["/", "/tourism"]) test(`a click or a tap opens a place on ${path}`, async ({ page }) => {
  await page.goto(path);
  const place = panel(page, "Valley of Waves"), first = panel(page, "Sun City");
  await expect(first).toHaveAttribute("data-open", "true");
  const other = path === "/" ? place : panel(page, "Hartbeespoort");
  const name = path === "/" ? "Valley of Waves" : "Hartbeespoort";
  await expect(other).toHaveAttribute("data-open", "false");
  await other.getByRole("button", { name, exact: true }).click();
  await expect(other).toHaveAttribute("data-open", "true");
  await expect(first).toHaveAttribute("data-open", "false");
  await expect(other.getByRole("link", { name: `Directions to ${name}` })).toHaveAttribute("href", /google\.com\/maps\/search/);
  await expectNoSidewaysScroll(page);
  await other.getByRole("link", { name: `About this place: ${name}` }).click();
  await expect(page.locator("h1")).toHaveText(name);
});

test("the opened place stays in view", async ({ page }) => {
  await page.goto("/");
  const last = panel(page, "The Magaliesberg");
  await last.getByRole("button").click();
  await page.waitForTimeout(900);
  await expect(last.getByRole("link", { name: "About this place: The Magaliesberg" })).toBeInViewport();
});

test("pointing at a place opens it", async ({ page }, info) => {
  test.skip(phone(info.project.name), "A phone has no pointer.");
  await page.goto("/");
  await panel(page, "Royal Bafokeng Stadium").hover();
  await expect(panel(page, "Royal Bafokeng Stadium")).toHaveAttribute("data-open", "true");
});

test("the keyboard reaches every place and its links", async ({ page }, info) => {
  test.skip(phone(info.project.name), "Tested once, with a keyboard.");
  await page.goto("/");
  await panel(page, "Sun City").getByRole("link", { name: "Directions to Sun City" }).focus();
  await page.keyboard.press("Tab");
  await expect(panel(page, "Pilanesberg National Park")).toHaveAttribute("data-open", "true");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "About this place: Pilanesberg National Park" })).toBeFocused();
});

test("every kind of place has its own row", async ({ page }) => {
  await page.goto("/tourism");
  for (const [link, place] of [["Golf and sport", "Rustenburg Golf Club"], ["Fun with children", "Ten Flags Theme Park"], ["Malls and shopping", "Waterfall Mall"]]) {
    await page.getByRole("navigation", { name: "Kinds of places" }).getByRole("link", { name: link }).click();
    await expect(page.getByRole("heading", { name: link })).toBeInViewport();
    await expect(page.getByRole("list", { name: link }).getByRole("button", { name: place, includeHidden: true })).toHaveCount(1);
  }
});
