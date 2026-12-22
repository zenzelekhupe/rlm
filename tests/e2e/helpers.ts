import { execFileSync } from "node:child_process";
import { expect, type Page } from "@playwright/test";

export const staff = ["admin", "manager", "comms", "hr", "scm", "water", "care"] as const;
export type StaffKey = (typeof staff)[number];
export const session = (who: StaffKey) => `tests/.auth/${who}.json`;
export const password = process.env.STAFF_PASSWORD ?? "LocalTest2026pass";
export const unique = () => Date.now().toString(36) + Math.floor(Math.random() * 1000);

/** Runs SQL on the local database. The tests never touch a hosted project. */
export function sql(statement: string) {
  return execFileSync("docker", ["exec", execFileSync("docker", ["ps", "-qf", "name=supabase_db"]).toString().trim(), "psql", "-U", "postgres", "-Atc", statement]).toString().trim();
}

export async function signIn(page: Page, email: string, secret: string) {
  await page.goto("/admin/login");
  await page.getByLabel("Email address").fill(email);
  await page.getByLabel("Password", { exact: true }).fill(secret);
  await page.getByRole("button", { name: "Sign in" }).click();
}

export function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  page.on("pageerror", (e) => errors.push(e.message));
  return errors;
}

export async function expectNoSidewaysScroll(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), "page scrolls sideways").toBeLessThanOrEqual(0);
}

/** A small valid PDF whose text says which version it is. */
export function pdf(text: string) {
  const objects = ["<</Type/Catalog/Pages 2 0 R>>", "<</Type/Pages/Kids[3 0 R]/Count 1>>", "<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Contents 4 0 R/Resources<</Font<</F1 5 0 R>>>>>>"];
  const stream = `BT /F1 24 Tf 72 740 Td (${text}) Tj ET`;
  objects.push(`<</Length ${stream.length}>>stream\n${stream}\nendstream`, "<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>");
  let out = "%PDF-1.4\n";
  const at = objects.map((o, i) => { const start = out.length; out += `${i + 1} 0 obj${o}endobj\n`; return start; });
  const xref = out.length;
  out += `xref\n0 6\n0000000000 65535 f \n${at.map((n) => `${String(n).padStart(10, "0")} 00000 n \n`).join("")}trailer<</Size 6/Root 1 0 R>>\nstartxref\n${xref}\n%%EOF`;
  return Buffer.from(out, "latin1");
}
