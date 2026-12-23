import { expect, test } from "@playwright/test";
import { password, pdf, session, signIn, sql, unique } from "./helpers";

test.use({ storageState: session("admin") });
const jpeg = Buffer.from("/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCAAQABgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDxyiiivROMKKKKAP/Z", "base64");
const signedOut = { storageState: { cookies: [], origins: [] } };

test("a news story goes from draft to published to archived to deleted", async ({ page, browser }) => {
  const title = `Test story ${unique()}`;
  await page.goto("/admin/content/news/new");
  await page.getByRole("button", { name: "Create story" }).click();
  await expect(page.getByText(/answers need attention/)).toBeVisible();
  await page.getByLabel("Title").fill(title);
  await page.getByLabel("Summary").fill("A short summary.");
  await page.getByLabel(/^Story/).fill("First paragraph.\n\n## A heading\n\n- One\n- Two");
  await page.locator("#image_path").setInputFiles({ name: "photo.jpg", mimeType: "image/jpeg", buffer: jpeg });
  await expect(page.getByRole("button", { name: "Remove" })).toBeVisible();
  await page.getByRole("button", { name: "Create story" }).click();
  await expect(page.getByText("The story has been created.")).toBeVisible();

  const visitor = await (await browser.newContext(signedOut)).newPage();
  const address = `/news/${sql(`select slug from news where title = '${title}'`)}`;
  expect((await visitor.goto(address))?.status()).toBe(404);

  await page.getByLabel("Visibility").selectOption("published");
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(page.getByRole("link", { name: "View on website" })).toBeVisible();
  expect((await visitor.goto(address))?.status()).toBe(200);
  await expect(visitor.getByRole("heading", { name: "A heading" })).toBeVisible();
  await visitor.goto("/news");
  await expect(visitor.getByText(title)).toBeVisible();

  await page.goto(`/admin/content/news?q=${encodeURIComponent(title)}`);
  await page.getByRole("button", { name: `Archive: ${title}` }).click();
  await expect(page.getByRole("cell", { name: "Archived" })).toBeVisible();
  expect((await visitor.goto(address))?.status()).toBe(404);

  await page.getByRole("link", { name: title }).click();
  await page.getByRole("button", { name: "Delete", exact: true }).click();
  await page.getByRole("button", { name: "Delete story" }).click();
  await expect(page.getByText("The story has been deleted.")).toBeVisible();
  expect(sql(`select count(*) from news where title = '${title}'`)).toBe("0");
});

test("a document gets a file, a second version, a preview and a restore", async ({ page, browser, request }) => {
  const title = `Test policy ${unique()}`;
  await page.goto("/admin/content/documents/new");
  await page.getByLabel("Title", { exact: true }).fill(title);
  await page.getByLabel(/^Financial year/).fill("2026/2027");
  await page.getByLabel("Visibility").selectOption("published");
  await page.getByRole("button", { name: "Create document" }).click();
  await expect(page.getByRole("alert").filter({ hasText: /financial year|at most 7/i })).toBeVisible();
  await page.getByLabel(/^Financial year/).fill("2026/27");
  await page.getByRole("button", { name: "Create document" }).click();
  await expect(page.getByText("This document is published but has no file yet.")).toBeVisible();

  // A file that only pretends to be a PDF is refused.
  await page.getByLabel("File", { exact: true }).setInputFiles({ name: "fake.pdf", mimeType: "application/pdf", buffer: Buffer.from("<script>alert(1)</script>") });
  await page.getByRole("button", { name: "Add file" }).click();
  await expect(page.getByText(/do not match its type/)).toBeVisible();

  await page.getByLabel("File", { exact: true }).setInputFiles({ name: "one.pdf", mimeType: "application/pdf", buffer: pdf("Version one") });
  await page.getByRole("button", { name: "Add file" }).click();
  await expect(page.getByRole("link", { name: "Version 1" })).toBeVisible();
  await page.getByLabel("File", { exact: true }).setInputFiles({ name: "two.pdf", mimeType: "application/pdf", buffer: pdf("Version two") });
  await page.getByLabel(/^What changed/).fill("Corrected a date");
  await page.getByRole("button", { name: "Add new version" }).click();
  await expect(page.getByRole("link", { name: "Version 2" })).toBeVisible();

  const visitor = await (await browser.newContext(signedOut)).newPage();
  const address = `/documents/${sql(`select slug from documents where title = '${title}'`)}`;
  await visitor.goto(address);
  await expect(visitor.getByText("Corrected a date")).toBeVisible();
  await visitor.getByRole("button", { name: "Show preview" }).click();
  const frame = visitor.locator("iframe");
  await expect(frame).toBeVisible();
  const preview = await request.get((await frame.getAttribute("src"))!);
  expect(preview.headers()["content-type"]).toContain("application/pdf");
  expect((await preview.body()).toString("latin1")).toContain("Version two");
  const download = await request.get((await visitor.getByRole("link", { name: /Download this document/ }).getAttribute("href"))!);
  expect(download.headers()["content-disposition"]).toContain("attachment");

  await page.getByRole("button", { name: "Make current" }).click();
  await expect(page.getByRole("listitem").filter({ hasText: "Version 1" }).getByText("Current")).toBeVisible();
  await page.getByRole("button", { name: "Delete", exact: true }).click();
  await page.getByRole("button", { name: "Delete document" }).click();
  await expect(page.getByText("The document has been deleted.")).toBeVisible();
});

test("a tender is advertised with an attachment", async ({ page, browser, request }) => {
  const reference = `TEST/${unique()}`;
  await page.goto("/admin/content/tenders/new");
  await page.getByLabel("Bid number").fill(reference);
  await page.getByLabel("Title").fill("Test tender for automated checks");
  await page.getByLabel("Closing date and time").fill("2020-01-01T11:00");
  await page.getByLabel("Visibility").selectOption("published");
  await page.getByLabel("Label as a demonstration").check();
  await page.getByRole("button", { name: "Create tender" }).click();
  await expect(page.getByText("The closing date must be on or after the publication date.")).toBeVisible();
  await page.getByLabel("Closing date and time").fill("2030-01-01T11:00");
  await page.getByRole("button", { name: "Create tender" }).click();
  await expect(page.getByText("The tender has been created.")).toBeVisible();
  await page.getByLabel("File", { exact: true }).setInputFiles({ name: "bid.pdf", mimeType: "application/pdf", buffer: pdf("Bid document") });
  await page.getByLabel("Title shown to the public").fill("Bid document");
  await page.getByRole("button", { name: "Add attachment" }).click();
  await expect(page.getByRole("link", { name: "Bid document" })).toBeVisible();

  const visitor = await (await browser.newContext(signedOut)).newPage();
  await visitor.goto(`/tenders?q=${encodeURIComponent(reference)}`);
  await visitor.getByRole("link", { name: /Test tender for automated checks/ }).first().click();
  await expect(visitor.getByRole("main")).toContainText("1 January 2030, 11h00");
  const file = await request.get((await visitor.locator("a[href^='/files/attachment/']").first().getAttribute("href"))!);
  expect((await file.body()).toString("latin1")).toContain("Bid document");

  await page.getByRole("button", { name: "Delete", exact: true }).click();
  await page.getByRole("button", { name: "Delete tender" }).click();
  await expect(page.getByText("The tender has been deleted.")).toBeVisible();
});

test("a service alert appears on the homepage and website settings update the site", async ({ page, browser }) => {
  const title = `Test alert ${unique()}`;
  await page.goto("/admin/content/alerts/new");
  await page.getByLabel("Title").fill(title);
  await page.getByLabel("Message").fill("Water is off for tests.");
  await page.getByLabel("Type of alert").selectOption("disruption");
  await page.getByLabel("Visibility").selectOption("published");
  await page.getByRole("button", { name: "Create alert" }).click();
  await expect(page.getByText("The alert has been created.")).toBeVisible();
  const visitor = await (await browser.newContext(signedOut)).newPage();
  await visitor.goto("/");
  await expect(visitor.getByText(title).first()).toBeVisible();
  await visitor.goto("/service-alerts");
  await expect(visitor.getByText(title).first()).toBeVisible();
  await page.getByRole("button", { name: "Delete", exact: true }).click();
  await page.getByRole("button", { name: "Delete alert" }).click();
  await expect(page.getByText("The alert has been deleted.")).toBeVisible();

  await page.goto("/admin/settings");
  const notice = `Announcement ${unique()}`;
  await page.getByLabel(/^Announcement/).fill(notice);
  await page.getByRole("button", { name: "Save settings" }).click();
  await expect(page.getByText(/settings have been saved/)).toBeVisible();
  await visitor.goto("/");
  await expect(visitor.getByText(notice)).toBeVisible();
  await page.getByLabel(/^Announcement/).fill("");
  await page.getByRole("button", { name: "Save settings" }).click();
  await expect(page.getByText(/settings have been saved/)).toBeVisible();
});

test("a new staff member must choose a password and can be switched off", async ({ page, browser }) => {
  const email = `new-${unique()}@rlm.test`;
  await page.goto("/admin/users");
  await page.locator("#full_name").fill("New Person");
  await page.locator("#email").fill(email);
  await page.locator("#role").selectOption("department_manager");
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page.getByText("Choose a department for a Department Manager.").first()).toBeVisible();
  await page.locator("#role").selectOption("hr_officer");
  await page.getByRole("button", { name: "Create account" }).click();
  const temporary = (await page.getByTestId("temporary-password").textContent())!;

  const person = await (await browser.newContext(signedOut)).newPage();
  await signIn(person, email, temporary);
  await expect(person).toHaveURL(/\/admin\/password/);
  await person.goto("/admin/content/vacancies");
  await expect(person).toHaveURL(/\/admin\/password/);
  await person.getByLabel("Current password").fill(temporary);
  await person.getByLabel("New password", { exact: true }).fill("short");
  await person.getByLabel("New password again").fill("short");
  await person.getByRole("button", { name: "Change password" }).click();
  await expect(person.getByText(/at least 12 characters/i).first()).toBeVisible();
  await person.getByLabel("New password", { exact: true }).fill("Brand7newSecretWord");
  await person.getByLabel("New password again").fill("Brand7newSecretWord");
  await person.getByRole("button", { name: "Change password" }).click();
  await expect(person.getByText("Your password has been changed.")).toBeVisible();

  await page.reload();
  const row = page.getByRole("listitem").filter({ hasText: email });
  await row.getByRole("button", { name: /^Edit/ }).click();
  await row.getByLabel("This person may sign in").uncheck();
  await row.getByRole("button", { name: "Save changes" }).click();
  await expect(row.getByText("Switched off")).toBeVisible();
  await person.goto("/admin");
  await expect(person).toHaveURL(/\/admin\/login/);
  await signIn(person, email, "Brand7newSecretWord");
  await expect(person.getByText("The email address or password is not correct.")).toBeVisible();
});

test("exports download, are logged and hold no contact details", async ({ page, request }) => {
  const csv = await request.get("/admin/complaints/export?view=all");
  expect(csv.headers()["content-type"]).toContain("text/csv");
  const text = await csv.text();
  expect(text).toContain("RLM-DEMO-0001");
  expect(text).not.toContain("Demo Resident");
  expect(text).not.toContain("0000000001");
  expect((await request.get("/admin/reports/export?from=2026-01-01&to=2026-12-31")).status()).toBe(200);
  expect((await request.get("/admin/reports/export?from=x&to=y")).status()).toBe(400);
  await page.goto("/admin/audit?action=export");
  await expect(page.getByText(/Exported \d+ complaints/).first()).toBeVisible();
});

test("signing out ends the session", async ({ browser }) => {
  const page = await (await browser.newContext(signedOut)).newPage();
  await signIn(page, "care@rlm.test", password);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Welcome");
  await page.getByRole("button", { name: "Sign out" }).click();
  await expect(page.getByText("You have signed out.")).toBeVisible();
  await page.goto("/admin/complaints");
  await expect(page).toHaveURL(/\/admin\/login\?next=/);
});

test("a service and a contact are managed by staff and appear on the website", async ({ page, browser }) => {
  const name = `Test service ${unique()}`;
  await page.goto("/admin/content/services/new");
  await page.getByLabel("Name", { exact: true }).fill(name);
  await page.getByLabel("Summary").fill("A service for automated checks.");
  await page.getByLabel("Visibility").selectOption("published");
  await page.getByRole("button", { name: "Create service" }).click();
  await expect(page.getByText("The service has been created.")).toBeVisible();
  const visitor = await (await browser.newContext(signedOut)).newPage();
  await visitor.goto("/services");
  await visitor.getByRole("link", { name }).click();
  await expect(visitor.getByRole("heading", { level: 1, name })).toBeVisible();
  await page.getByRole("button", { name: "Delete", exact: true }).click();
  await page.getByRole("button", { name: "Delete service" }).click();
  await expect(page.getByText("The service has been deleted.")).toBeVisible();

  const office = `Test office ${unique()}`;
  await page.goto("/admin/content/contacts/new");
  await page.getByLabel("Name of the office or line").fill(office);
  await page.getByLabel(/^Phone/).fill("014 590 0000");
  await page.getByLabel("Visibility").selectOption("published");
  await page.getByRole("button", { name: "Create contact" }).click();
  await expect(page.getByText("The contact has been created.")).toBeVisible();
  await visitor.goto(`/contact/directory?q=${encodeURIComponent(office)}`);
  await expect(visitor.getByRole("heading", { name: office })).toBeVisible();
  await page.getByRole("button", { name: "Delete", exact: true }).click();
  await page.getByRole("button", { name: "Delete contact" }).click();
  await expect(page.getByText("The contact has been deleted.")).toBeVisible();
});
