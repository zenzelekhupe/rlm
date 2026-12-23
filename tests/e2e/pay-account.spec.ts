import { expect, test } from "@playwright/test";
import { expectNoSidewaysScroll, watchErrors } from "./helpers";

// Written out here on purpose, and not read from src/content/banking.ts: a changed digit has to fail this test.
const numbers = ["033054657", "017045", "014 590 3477"];
const labels = { en: "Banking details", tn: "Dintlha tsa banka", af: "Bankbesonderhede", xh: "Iinkcukacha zebhanki" };

for (const [language, name] of Object.entries(labels)) test(`the bank details are the same everywhere in ${language}`, async ({ page }) => {
  const errors = watchErrors(page);
  for (const path of ["", "/pay-account", "/services/accounts"]) {
    await page.goto(`/${language}${path}`);
    const panel = page.getByRole("region", { name, exact: true });
    for (const n of numbers) await expect(panel.getByText(n, { exact: true })).toBeVisible();
    await expect(panel.getByText("Standard Bank", { exact: true })).toBeVisible();
    await expect(panel.getByText("Rustenburg", { exact: true })).toBeVisible();
    await expect(panel.getByText("Business Current Account")).toBeVisible();
    await expect(panel.getByRole("link", { name: "014 590 3477" })).toHaveAttribute("href", "tel:+27145903477");
    await expectNoSidewaysScroll(page);
  }
  expect(errors).toEqual([]);
});

for (const path of ["", "/pay-account"]) for (const language of Object.keys(labels)) test(`the copy buttons copy the exact numbers one after the other on /${language}${path}`, async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto(`/${language}${path}`);
  const buttons = page.getByRole("region", { name: labels[language as keyof typeof labels], exact: true }).getByRole("button"), place = () => buttons.evaluateAll((all) => all.map((b) => { const r = b.getBoundingClientRect(); return [r.x + scrollX, r.y + scrollY, r.width, r.height].map(Math.round).join(); }));
  const before = await place();
  // No pause between the taps: a button that moves after the first tap would miss the second one.
  for (const [i, value] of ["033054657", "017045", "033054657", "017045"].entries()) {
    await buttons.nth(i % 2).click();
    await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(value);
    expect(await place()).toEqual(before);
  }
});

test("the page is easy to find", async ({ page }) => {
  await page.goto("/en");
  await page.getByRole("region", { name: "Common tasks" }).getByRole("link", { name: "Pay your account" }).click();
  await expect(page).toHaveURL(/\/en\/pay-account$/);
  await page.goto("/en/contact");
  await page.getByRole("link", { name: "See the banking details" }).click();
  await expect(page).toHaveURL(/\/en\/pay-account$/);
  for (const path of ["/en/search?q=bank", "/en/search?q=banking+details", "/af/search?q=betaal", "/tn/search?q=duela", "/xh/search?q=hlawula"]) {
    await page.goto(path);
    await expect(page.locator("main a[href$='/pay-account']"), path).toHaveCount(1);
  }
});
