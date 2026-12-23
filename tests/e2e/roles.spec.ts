import { expect, test } from "@playwright/test";
import { session, sql, staff, type StaffKey } from "./helpers";

// What each role finds in the menu. Every other section must refuse a typed address.
const sections: Record<string, StaffKey[]> = {
  "/admin/complaints": ["admin", "manager", "water", "care"], "/admin/messages": ["admin", "manager", "comms", "care"], "/admin/reports": ["admin", "manager", "water", "care"],
  "/admin/content/news": ["admin", "manager", "comms"], "/admin/content/tenders": ["admin", "manager", "scm"], "/admin/content/vacancies": ["admin", "manager", "hr"], "/admin/content/documents": ["admin", "manager", "comms"],
  "/admin/translations": ["admin", "comms"],
  "/admin/content/services": ["admin", "manager", "comms"], "/admin/content/photos": ["admin", "manager", "comms"], "/admin/content/departments": ["admin", "manager", "water"], "/admin/users": ["admin", "manager"], "/admin/audit": ["admin", "manager"], "/admin/settings": ["admin"],
};
for (const who of staff) {
  test.describe(who, () => {
    test.use({ storageState: session(who) });
    test("sees its own sections and is refused the others", async ({ page }) => {
      await page.goto("/admin");
      for (const [path, allowed] of Object.entries(sections)) {
        await expect(page.getByRole("navigation", { name: "Administration" }).locator(`a[href="${path}"]`), path).toHaveCount(allowed.includes(who) ? 1 : 0);
        const response = await page.request.get(path);
        expect(response.url().includes("denied=1"), path).toBe(!allowed.includes(who));
      }
    });
  });
}

test.describe("Municipal Manager", () => {
  test.use({ storageState: session("manager") });
  test("reads news but gets no editing controls", async ({ page }) => {
    await page.goto("/admin/content/news");
    await expect(page.getByRole("link", { name: "Add story" })).toHaveCount(0);
    await page.locator("tbody a").first().click();
    await expect(page.getByText("Your role can read this story but cannot change it.")).toBeVisible();
    await expect(page.getByRole("button", { name: "Save changes" })).toHaveCount(0);
  });
});

test.describe("Department Manager", () => {
  test.use({ storageState: session("water") });
  test("cannot open another department's complaint or export it", async ({ page }) => {
    const [id, reference] = sql("select c.id, c.reference from complaints c join departments d on d.id = c.department_id where d.code = 'DRT' limit 1").split("|");
    expect((await page.goto(`/admin/complaints/${id}`))?.status()).toBe(404);
    expect(await (await page.request.get("/admin/complaints/export?view=all")).text()).not.toContain(reference);
  });
});

test("visitors cannot reach admin pages or exports", async ({ browser }) => {
  const page = await (await browser.newContext()).newPage();
  for (const path of ["/admin", "/admin/complaints", "/admin/complaints/export", "/admin/users", "/admin/content/news/new"]) {
    await page.goto(path);
    await expect(page).toHaveURL(/\/admin\/login/);
  }
});
