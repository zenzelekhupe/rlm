import { readFileSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";
import { expectNoSidewaysScroll, session, sql } from "./helpers";

type Entry = Record<"en" | "tn" | "af" | "xh", string>;
const read = (name: string): Entry[] => JSON.parse(readFileSync(`src/i18n/messages/${name}.json`, "utf8"));
const catalogue = [...read("interface"), ...read("pages"), ...read("content")];
const languages = [["tn", "Setswana"], ["af", "Afrikaans"], ["xh", "isiXhosa"]] as const;
const say = (code: string, en: string) => catalogue.find((e) => e.en === en)![code as keyof Entry];

test.beforeEach(() => { sql("delete from private.rate_limits"); });

/** Opens the language menu that this screen size shows. */
async function choose(page: Page, name: string) {
  const button = page.locator("button[aria-controls^=language]").filter({ visible: true });
  await button.click();
  await page.locator(`#${await button.getAttribute("aria-controls")}`).getByRole("link", { name }).click();
}

test("the menu changes the language, keeps the page and its filters, and remembers the choice", async ({ page }) => {
  await page.goto("/en/documents?category=policy");
  for (const [code, name] of [...languages, ["en", "English"]] as const) {
    await choose(page, name);
    await expect(page).toHaveURL(new RegExp(`/${code}/documents\\?category=policy$`));
    await expect(page.locator("html")).toHaveAttribute("lang", `${code}-ZA`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(code === "en" ? "Policies" : say(code, "Policies"));
    await expect(page.locator("button[aria-controls^=language]").filter({ visible: true })).toBeFocused();
  }
  await choose(page, "isiXhosa");
  await expect(page).toHaveURL(/\/xh\//);
  // Old addresses and later visits open in the chosen language.
  await page.goto("/");
  await expect(page).toHaveURL(/\/xh$/);
  await page.goto("/tenders?page=1");
  await expect(page).toHaveURL(/\/xh\/tenders\?page=1$/);
  // Following links keeps it.
  await page.locator("footer a[href='/xh/contact']").first().click();
  await expect(page).toHaveURL(/\/xh\/contact$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(say("xh", "Contact us"));
});

test("display choices survive a change of language", async ({ page }) => {
  await page.goto("/en/about");
  await page.evaluate(() => { localStorage.setItem("rlm-text", "large"); localStorage.setItem("rlm-contrast", "high"); });
  await page.reload();
  await choose(page, "Afrikaans");
  await expect(page).toHaveURL(/\/af\/about$/);
  await expect(page.locator("html")).toHaveAttribute("data-text", "large");
  await expect(page.locator("html")).toHaveAttribute("data-contrast", "high");
  await expectNoSidewaysScroll(page);
});

test("the header fits in every language at every width", async ({ page, isMobile }) => {
  test.skip(isMobile, "This test sets its own sizes.");
  for (const code of ["en", "tn", "af", "xh"]) for (const width of [340, 412, 768, 1100, 1245, 1366, 1440, 1600, 1920]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto(`/${code}/contact`);
    const where = `${code} at ${width}`;
    expect(await page.evaluate(() => [...document.querySelectorAll("header a, header button")].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 1 && !e.closest("dialog, .t-dropdown") && r.right > innerWidth - 8; }).map((e) => e.textContent)), where).toEqual([]);
    expect(await page.evaluate(() => [...document.querySelectorAll("header .nav\\:block a, header .nav\\:block button")].filter((e) => !e.closest(".t-dropdown") && e.getBoundingClientRect().height > 40).map((e) => e.textContent)), where).toEqual([]);
    await expectNoSidewaysScroll(page);
  }
});

test("a first visit opens in English, and search engines find every language", async ({ page }) => {
  await page.goto("/about");
  await expect(page).toHaveURL(/\/en\/about$/);
  for (const code of ["en", "tn", "af", "xh"]) await expect(page.locator(`link[rel=alternate][hreflang=${code}-ZA]`)).toHaveAttribute("href", new RegExp(`/${code}/about$`));
  await expect(page.locator("link[rel=canonical]")).toHaveAttribute("href", /\/en\/about$/);
});

for (const [code, name] of languages) {
  test(`${name}: no English is left where a translation exists`, async ({ page }) => {
    test.setTimeout(90_000);
    const translated = Object.fromEntries(catalogue.filter((e) => e[code] !== e.en && e.en !== "Rustenburg Local Municipality").map((e) => [e.en, e[code]]));
    await page.goto(`/${code}`);
    const left = await page.evaluate(async ({ code, translated }) => {
      const xml = await (await fetch("/sitemap.xml")).text(), found: string[] = [];
      const paths = [...xml.matchAll(/<loc>https?:\/\/[^/]+(\/[a-z]{2}(?:\/[^<]*)?)<\/loc>/g)].map((m) => m[1]).filter((p) => p.split("/")[1] === code)
        .concat(["/news?topic=all", "/facilities", "/contact/directory", "/gallery", "/libraries", "/tenders/archive", "/documents?category=policy", "/search?q=zzzz", "/no-such-page"].map((p) => `/${code}${p}`));
      const visit = async (path: string) => {
        const page = new DOMParser().parseFromString(await (await fetch(path)).text(), "text/html");
        page.querySelectorAll("script, style, [lang='en-ZA'], [lang='en-ZA'] *").forEach((e) => e.remove());
        const words: string[] = [page.title.split(" | ")[0]], walk = page.createTreeWalker(page.body, NodeFilter.SHOW_TEXT);
        while (walk.nextNode()) words.push(walk.currentNode.textContent!.trim());
        page.body.querySelectorAll("[aria-label], [alt], [placeholder]").forEach((e) => words.push(e.getAttribute("aria-label") ?? "", e.getAttribute("alt") ?? "", e.getAttribute("placeholder") ?? ""));
        for (const w of new Set(words)) if (Object.hasOwn(translated, w)) found.push(`${path}: ${w}`);
      };
      const queue = [...paths];
      await Promise.all(Array.from({ length: 6 }, async () => { for (let p = queue.shift(); p; p = queue.shift()) await visit(p); }));
      return { found, pages: paths.length };
    }, { code, translated });
    expect(left.pages).toBeGreaterThan(100);
    // The title of this notice is official text; the same words are also the name of a meeting. Page titles carry no language.
    expect(left.found.filter((f) => !f.includes("/notices/idp-representative-forum"))).toEqual([]);
  });

  test(`${name}: forms explain mistakes and accept a message`, async ({ page }) => {
    await page.goto(`/${code}/customer-care/report`);
    await page.waitForTimeout(2600);
    await page.locator("main form button[type=submit], main form button:not([type])").last().click();
    const main = page.getByRole("main");
    await expect(main).toContainText(say(code, "Enter the street address or the nearest landmark."));
    await expect(main).toContainText(say(code, "Enter your name."));
    for (const e of read("interface")) if (e.en.length > 14 && e[code] !== e.en) expect(await main.innerText(), e.en).not.toContain(e.en);
    await expectNoSidewaysScroll(page);

    await page.goto(`/${code}/customer-care/track`);
    await page.locator("#reference").fill("RLM-2026-ABC2345");
    await page.locator("#contact").fill("0825559999");
    await page.locator("main form button").last().click();
    await expect(page.getByRole("main").getByRole("alert")).toContainText(say(code, "No complaint matches this reference and contact detail. Check both and try again."));

    await page.goto(`/${code}/contact`);
    await page.locator("main form input[name=full_name]").fill("Language Test");
    await page.locator("#email").fill("language@example.org");
    await page.locator("main form input[name=subject]").fill(`Test ${code}`);
    await page.locator("main form textarea").fill("A message to test the form in every language.");
    await page.waitForTimeout(2600);
    await page.locator("main form button").last().click();
    await expect(page.locator("main form textarea")).toBeHidden();
    sql("delete from contact_messages where email = 'language@example.org'");
  });

  test(`${name}: official text stays in English and says so`, async ({ page }) => {
    for (const path of ["/tenders", "/vacancies"]) {
      await page.goto(`/${code}${path}`);
      await page.locator(`main a[href^='/${code}${path}/']:not([href$=archive])`).first().click();
      await expect(page.locator("h1")).toHaveAttribute("lang", "en-ZA");
      await expect(page.getByRole("main")).toContainText(say(code, "This is an official text, so it is shown in English, as the municipality published it. If you need help to understand it, phone 014 590 3111."));
    }
    await page.goto(`/${code}/notices/idp-representative-forum-and-multi-stakeholder-meeting`);
    await expect(page.locator("h1")).toHaveAttribute("lang", "en-ZA");
    await page.goto(`/${code}/notices/scam-alert-false-requests-for-payment`);
    await expect(page.locator("h1")).toHaveText(say(code, "Scam alert: false requests for payment"));
  });
}

test.describe("staff", () => {
  test.use({ storageState: session("comms") });
  test("approve an official translation, which then replaces the English, and withdraw it", async ({ page, browser, isMobile }) => {
    test.skip(isMobile, "Both sizes share the database.");
    const slug = "special-meeting-of-council-27-november-2026", title = "Special meeting of council: 27 November 2026", text = "Buitengewone raadsvergadering: 27 November 2026";
    const visitor = await (await browser.newContext({ storageState: { cookies: [], origins: [] } })).newPage();
    try {
      await visitor.goto(`/af/notices/${slug}`);
      await expect(visitor.locator("h1")).toHaveText(title);
      await page.goto(`/admin/translations?language=af&group=official&q=${encodeURIComponent(title)}`);
      const form = page.locator("form").filter({ has: page.getByText(title, { exact: true }) });
      await form.getByRole("textbox").fill(text);
      await form.getByRole("button", { name: "Approve and publish" }).click();
      await expect(form.getByText("Confirm that a fluent speaker has checked this translation.")).toBeVisible();
      await form.getByRole("checkbox").check();
      await form.getByRole("button", { name: "Approve and publish" }).click();
      await expect(form.getByText("Approved", { exact: true })).toBeVisible();
      await visitor.reload();
      await expect(visitor.locator("h1")).toHaveText(text);
      await visitor.goto(`/tn/notices/${slug}`);
      await expect(visitor.locator("h1")).toHaveText(title);
      await form.getByRole("button", { name: "Withdraw approval" }).click();
      await expect(form.getByText("Shown in English", { exact: true })).toBeVisible();
      await visitor.goto(`/af/notices/${slug}`);
      await expect(visitor.locator("h1")).toHaveText(title);
    } finally { sql(`delete from translations where source = '${title}'`); }
  });

  test("a translation has to keep the parts that the website fills in", async ({ page }) => {
    await page.goto(`/admin/translations?language=tn&q=${encodeURIComponent("Closes {date}")}`);
    const form = page.locator("form").filter({ has: page.getByText("Closes {date}", { exact: true }) }).first();
    await form.getByRole("textbox").fill("E tswala ka moso");
    await form.getByRole("checkbox").check();
    await form.getByRole("button", { name: "Approve and publish" }).click();
    await expect(form.getByText(/Keep the parts in/)).toBeVisible();
  });
});

test("long words do not widen the page on a small phone", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  for (const path of ["projects/phatsima-bulk-water-supply", "services/land-use", "departments/community-development", "business", "about/leadership", "facilities", "participation"]) {
    const response = await page.goto(`/af/${path}`);
    expect(response?.status(), path).toBe(200);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), path).toBeLessThanOrEqual(0);
  }
});
