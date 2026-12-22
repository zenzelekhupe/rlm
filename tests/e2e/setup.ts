import { expect, test } from "@playwright/test";
import { password, session, signIn, sql, staff } from "./helpers";

test("sign in every role", async ({ browser }) => {
  sql("delete from private.rate_limits");
  await Promise.all(staff.map(async (who) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await signIn(page, `${who}@rlm.test`, password);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Welcome");
    await context.storageState({ path: session(who) });
    await context.close();
  }));
});
