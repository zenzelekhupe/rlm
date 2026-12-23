import { expect, test } from "@playwright/test";
import { session, signIn, sql, unique } from "./helpers";

test.beforeEach(() => { sql("delete from private.rate_limits"); });
const png = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAABgAAAAQCAIAAACDRijCAAAAHElEQVR4nGPklrdnoAZgooopowaNGjRq0Ag2CAAruACJnoPkVQAAAABJRU5ErkJggg==", "base64");

test("desktop menus open with the mouse and the keyboard", async ({ page }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main" });
  const toggle = nav.getByRole("button").first();
  await toggle.focus();
  await page.keyboard.press("Enter");
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await nav.getByRole("link", { name: "About", exact: false }).first().hover();
  await nav.getByRole("link", { name: "Council", exact: false }).first().click();
  await expect(page).toHaveURL(/\/about\//);
});

test.describe("on a phone", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  test("the menu opens, expands, navigates and closes", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Menu" }).tap();
    const menu = page.getByRole("dialog", { name: "Menu" });
    await expect(menu).toBeVisible();
    await menu.getByRole("navigation").getByRole("button").first().tap();
    await menu.getByRole("navigation").getByRole("link").filter({ visible: true }).nth(1).tap();
    await expect(menu).toBeHidden();
    await expect(page).not.toHaveURL(/3100\/en$/);
  });
});

test("search finds services and documents, and explains when nothing matches", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Search", exact: true }).first().click();
  await page.locator("#header-search").fill("integrated development");
  await page.locator("#header-search").press("Enter");
  await expect(page).toHaveURL(/\/search\?q=/);
  await expect(page.getByRole("main").getByRole("link", { name: /Integrated Development Plan/ }).first()).toBeVisible();
  await page.goto("/search?q=zzzzqqq");
  await expect(page.getByRole("main")).toContainText(/nothing|no results/i);
});

test("the document library filters, previews and downloads", async ({ page, request }) => {
  await page.goto("/documents");
  await page.getByLabel("Search", { exact: true }).last().fill("budget");
  await page.locator("main select").first().selectOption("budget");
  await page.locator("main").getByRole("button", { name: "Search" }).click();
  await expect(page).toHaveURL(/category=budget/);
  await page.locator("main a[href^='/en/documents/']").first().click();
  await expect(page.getByText("Financial year").first()).toBeVisible();
  const href = await page.getByRole("link", { name: /Download this document/ }).getAttribute("href");
  const response = await request.get(href!, { maxRedirects: 0 });
  expect(response.status()).toBe(302);
  expect(response.headers().location).toContain("rustenburg.gov.za");
});

test("a resident reports a problem with a photo and tracks it", async ({ page, browser }) => {
  await page.goto("/customer-care/report");
  await page.getByRole("button", { name: "Send report" }).click();
  // Too fast for a person: the spam check answers first.
  await expect(page.getByRole("main").getByRole("alert")).toBeVisible();
  await page.waitForTimeout(2600);
  await page.getByRole("button", { name: "Send report" }).click();
  await expect(page.getByText(/answers need attention/)).toBeVisible();

  const street = `Test street ${unique()}`;
  await page.getByText("Streetlights", { exact: true }).click();
  await page.getByLabel("Street address or landmark").fill(street);
  await page.getByLabel(/^Ward/).selectOption("12");
  await page.getByLabel("What is wrong?").fill("Three streetlights have been off since Monday.");
  await page.locator("input[type=file]").setInputFiles({ name: "light.png", mimeType: "image/png", buffer: png });
  await expect(page.getByAltText("light.png")).toBeVisible();
  await page.getByLabel("Name and surname").fill("Test Resident");
  await page.getByLabel("Phone number").fill("082 555 0101");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Send report" }).click();
  const reference = (await page.getByTestId("reference").textContent())!;
  expect(reference).toMatch(/^RLM-\d{4}-[2-9A-HJ-NP-Z]{7}$/);

  // Wrong phone number: no information. Right one: the status.
  await page.getByRole("link", { name: "Track this report" }).click();
  await expect(page.getByLabel("Reference number")).toHaveValue(reference);
  await page.getByLabel("Phone number or email").fill("082 555 9999");
  await page.getByRole("button", { name: "Check progress" }).click();
  await expect(page.getByText(/No complaint matches/)).toBeVisible();
  await page.getByLabel("Phone number or email").fill("+27 82 555 0101");
  await page.getByRole("button", { name: "Check progress" }).click();
  await expect(page.getByRole("heading", { name: reference })).toBeVisible();
  await expect(page.getByRole("main")).not.toContainText("Test Resident");

  // Customer care works on it.
  const care = await (await browser.newContext({ storageState: session("care") })).newPage();
  await care.goto(`/admin/complaints?q=${reference}`);
  await care.getByRole("link", { name: reference }).click();
  await expect(care.getByRole("main")).toContainText(street);
  await expect(care.getByAltText("Photo 1 from the resident")).toBeVisible();
  expect(await care.getByAltText("Photo 1 from the resident").evaluate((i: HTMLImageElement) => i.naturalWidth)).toBeGreaterThan(0);
  await care.getByLabel("Add an internal note").fill("Secret internal remark");
  await care.getByRole("button", { name: "Add note" }).click();
  await expect(care.getByText("Secret internal remark")).toBeVisible();
  await care.getByLabel("Status", { exact: true }).selectOption("assigned");
  await care.getByRole("button", { name: "Save update" }).click();
  await expect(care.getByText("Choose a department first.").first()).toBeVisible();
  await care.getByLabel(/^Department/).selectOption({ label: "Technical and Infrastructure Services" });
  await care.getByLabel(/^Responsible person/).selectOption({ label: "Test Technical Manager" });
  await care.getByLabel(/^Message to the resident/).fill("A team has been booked for Thursday.");
  await care.getByRole("button", { name: "Save update" }).click();
  await expect(care.getByText("Message to the resident: “A team has been booked for Thursday.”")).toBeVisible();

  // The department manager resolves it.
  const water = await (await browser.newContext({ storageState: session("water") })).newPage();
  await water.goto("/admin/complaints?view=mine");
  await water.getByRole("link", { name: reference }).click();
  await expect(water.getByLabel(/^Department/)).toBeDisabled();
  await water.getByLabel("Status", { exact: true }).selectOption("resolved");
  await water.getByRole("button", { name: "Save update" }).click();
  await expect(water.getByText("Describe how the complaint was resolved.").first()).toBeVisible();
  await water.getByLabel("How it was resolved").fill("The lamps were replaced.");
  await water.getByRole("button", { name: "Save update" }).click();
  await expect(water.getByRole("banner").or(water.getByRole("main")).getByText("Resolved").first()).toBeVisible();
  await expect(water.getByText("Resolution", { exact: true })).toBeVisible();

  // The resident sees the public side only.
  await page.getByRole("button", { name: "Check progress" }).or(page.getByRole("button", { name: /another/i })).first().click();
  await page.goto(`/customer-care/track?reference=${reference}`);
  await page.getByLabel("Phone number or email").fill("0825550101");
  await page.getByRole("button", { name: "Check progress" }).click();
  await expect(page.getByRole("main")).toContainText("The lamps were replaced.");
  await expect(page.getByRole("main")).toContainText("A team has been booked for Thursday.");
  await expect(page.getByRole("main")).not.toContainText("Secret internal remark");
  await expect(page.getByRole("main")).not.toContainText("Test Technical Manager");
});

test("a contact message reaches the staff inbox", async ({ page, browser }) => {
  const subject = `Question ${unique()}`;
  await page.goto("/contact");
  await page.getByLabel("Name and surname").fill("Test Visitor");
  await page.locator("#email").fill("visitor@example.org");
  await page.getByLabel("Subject").fill(subject);
  await page.getByLabel("Message").fill("What are the library opening hours?");
  await page.waitForTimeout(2600);
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByRole("button", { name: "Send message" })).toBeHidden();

  const comms = await (await browser.newContext({ storageState: session("comms") })).newPage();
  await comms.goto("/admin/messages");
  const item = comms.getByRole("listitem").filter({ has: comms.getByRole("heading", { name: subject }) });
  await item.getByRole("button", { name: "Mark as handled" }).click();
  await expect(comms.getByRole("heading", { name: subject })).toBeHidden();
  await comms.goto("/admin/messages?view=handled");
  await comms.getByRole("listitem").filter({ hasText: subject }).getByRole("button", { name: "Delete" }).click();
  await comms.getByRole("button", { name: "Delete message" }).click();
  await expect(comms.getByRole("heading", { name: subject })).toBeHidden();
});

test("sign-in refuses wrong passwords and slows down guessing", async ({ page }) => {
  await signIn(page, "nobody@rlm.test", "wrong-password-1A");
  await expect(page.getByText("The email address or password is not correct.")).toBeVisible();
  sql("insert into private.rate_limits (bucket, window_start, hits) select 'login-account:nobody@rlm.test', to_timestamp(floor(extract(epoch from now()) / 900) * 900), 8 on conflict (bucket, window_start) do update set hits = 8");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByText(/Too many attempts/)).toBeVisible();
});

test("the contact directory, facilities and tender archive can be searched", async ({ page }) => {
  await page.goto("/contact/directory");
  await page.locator("main input[name=q]").fill("prepaid");
  await page.locator("main").getByRole("button", { name: "Search" }).click();
  await expect(page.getByRole("heading", { name: "Prepaid electricity call centre" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Legal Services" })).toHaveCount(0);

  await page.goto("/facilities");
  await page.locator("main select[name=kind]").selectOption("library");
  await page.locator("main input[name=q]").fill("Phatsima");
  await page.locator("main").getByRole("button", { name: "Search" }).click();
  await expect(page.getByRole("status")).toHaveText("1 facility");

  await page.goto("/tenders/archive?year=2024&category=quotation");
  await expect(page.locator("main select[name=year]")).toHaveValue("2024");
  await expect(page.locator("main a[href^='/en/documents/']").first()).toBeVisible();
  await page.goto("/documents?category=quotation");
  await expect(page).toHaveURL(/\/en\/tenders\/archive\?category=quotation/);
});

test("the council page finds a councillor by name, area or ward", async ({ page }) => {
  await page.goto("/about/council?q=Rampou");
  await expect(page.getByRole("main")).toContainText("Cllr Thabang David Rampou");
  await expect(page.getByRole("heading", { name: "Proportional representation councillors" })).toHaveCount(0);
  await page.goto("/about/council?q=Phatsima");
  await expect(page.getByRole("main").getByText("Phatsima, Boshoek", { exact: false })).toBeVisible();
});

for (const [language, words] of [["en", "Design by"], ["tn", "E dirilwe ke"], ["af", "Ontwerp deur"], ["xh", "Iyilwe ngu-"]]) {
  test(`the footer credits the web designer in ${language}`, async ({ page }) => {
    await page.goto(`/${language}`);
    const footer = page.getByRole("contentinfo"), website = footer.getByRole("link", { name: /^Top Service/ }), chat = footer.locator('a[href="https://wa.me/27820873938"]'), number = footer.getByText("082 087 3938");
    await expect(footer.getByText(words)).toBeVisible();
    await expect(website).toHaveAttribute("href", "https://www.topss.co.za/");
    await expect(chat).toHaveAccessibleName(/WhatsApp/);
    // The number stays out of sight until someone points at the credit or reaches it with the keyboard.
    await expect(number).toBeHidden();
    await website.hover();
    await expect(number).toBeVisible();
    await number.hover();
    await expect(number).toBeVisible();
    expect(await number.evaluate((e) => e.closest("a")?.href)).toBe("https://wa.me/27820873938");
    await page.mouse.move(0, 0);
    await expect(number).toBeHidden();
    await website.focus();
    await page.keyboard.press("Tab");
    await expect(chat).toBeFocused();
    await expect(number).toBeVisible();
  });
}
