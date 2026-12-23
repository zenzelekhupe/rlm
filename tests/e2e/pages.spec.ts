import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { expectNoSidewaysScroll, session, watchErrors } from "./helpers";

const main = ["/", "/about", "/about/leadership", "/about/municipal-manager", "/about/council", "/departments", "/services", "/pay-account", "/services/accounts", "/customer-care", "/customer-care/report", "/customer-care/track", "/tenders", "/vacancies", "/news", "/news?topic=all", "/news?topic=projects", "/news?topic=events", "/news?topic=community", "/news?topic=tenders", "/news?topic=vacancies", "/news?topic=notices", "/news/thabang-rampou-elected-executive-mayor-of-rustenburg", "/news/festive-season-message-from-the-executive-mayor", "/news/led-connect-brings-business-licensing-online", "/projects/phatsima-bulk-water-supply", "/notices", "/documents", "/idp", "/budgets-and-reports", "/participation", "/tourism", "/business", "/projects", "/service-alerts", "/contact", "/privacy-and-paia", "/accessibility", "/image-credits", "/search?q=water", "/contact/directory", "/contact/directory?topic=Emergencies", "/facilities", "/facilities?kind=cemetery", "/libraries", "/gallery", "/tenders/archive", "/tenders/archive?category=bid_award", "/tourism/plan-your-visit", "/documents?category=policy", "/services/waste-disposal", "/departments/community-development"];
// Every other language is opened on the same pages.
const languages = ["tn", "af", "xh"];
const admin = ["/admin", "/admin/translations", "/admin/translations?language=xh&group=official", "/admin/complaints", "/admin/messages", "/admin/reports", "/admin/users", "/admin/audit", "/admin/settings", ...["news", "notices", "alerts", "tenders", "vacancies", "documents", "departments", "leaders", "councillors", "projects", "participation", "tourism", "services", "facilities", "contacts", "sections", "statistics", "photos", "listings"].flatMap((r) => [`/admin/content/${r}`, `/admin/content/${r}/new`])];

async function check(page: import("@playwright/test").Page, path: string, axe: boolean) {
  const errors = watchErrors(page);
  const response = await page.goto(path, { waitUntil: "load" });
  expect(response?.status(), path).toBe(200);
  await expect(page.locator("h1")).toHaveCount(1);
  await expectNoSidewaysScroll(page);
  if (axe) {
    const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`), path).toEqual([]);
  }
  expect(errors, path).toEqual([]);
}

test.describe("public pages", () => {
  for (const path of main) test(`${path} loads, fits and passes the accessibility rules`, async ({ page }) => check(page, path, true));

  for (const language of languages) test.describe(`in ${language}`, () => {
    for (const path of main) test(`/${language}${path} loads, fits and passes the accessibility rules`, async ({ page }, info) => {
      await check(page, `/${language}${path === "/" ? "" : path}`, info.project.name !== "tablet");
      await expect(page.locator("html")).toHaveAttribute("lang", `${language}-ZA`);
    });
  });

  test("every address in the sitemap opens", async ({ request, page }, info) => {
    test.skip(info.project.name !== "desktop", "One screen size is enough for status codes.");
    const xml = await (await request.get("/sitemap.xml")).text();
    const paths = [...xml.matchAll(/<loc>https?:\/\/[^/]+([^<]*)<\/loc>/g)].map((m) => m[1] || "/");
    expect(paths.length).toBeGreaterThan(2000);
    test.setTimeout(240_000);
    for (let i = 0; i < paths.length; i += 12) {
      const results = await Promise.all(paths.slice(i, i + 12).map(async (p) => [p, (await request.get(p)).status()]));
      expect(results.filter(([, s]) => s !== 200)).toEqual([]);
    }
    // One detail page of every kind is also opened in the browser.
    for (const kind of ["departments", "services", "tenders", "vacancies", "news", "notices", "documents", "tourism", "projects", "participation"]) {
      const path = paths.find((p) => p.startsWith(`/en/${kind}/`))!;
      await page.goto(path);
      await expect(page.locator("h1")).toHaveCount(1);
      await expectNoSidewaysScroll(page);
    }
  });

  test("every internal link on the main pages works", async ({ request }, info) => {
    test.skip(info.project.name !== "desktop", "Links are the same on every screen.");
    const links = new Set<string>();
    for (const path of main) for (const [, href] of (await (await request.get(path)).text()).matchAll(/href="(\/[^"#]*)/g)) if (!href.startsWith("/_next") && !href.startsWith("/files")) links.add(href.replace(/&amp;/g, "&"));
    const list = [...links], broken: string[] = [];
    for (let i = 0; i < list.length; i += 6) await Promise.all(list.slice(i, i + 6).map(async (h) => { const s = (await request.get(h)).status(); if (s >= 400) broken.push(`${s} ${h}`); }));
    expect(broken).toEqual([]);
  });
});

test.describe("admin pages", () => {
  test.use({ storageState: session("admin") });
  for (const path of admin) test(`${path} loads, fits and passes the accessibility rules`, async ({ page }) => check(page, path, true));
});
