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

test("the copy buttons copy the exact numbers", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/en/pay-account");
  for (const [name, value] of [["Copy the account number", "033054657"], ["Copy the branch code", "017045"]]) {
    await page.getByRole("button", { name }).click();
    await expect(page.getByRole("status").filter({ hasText: "Copied" })).toHaveCount(1);
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(value);
    await page.getByRole("button", { name }).blur();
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
