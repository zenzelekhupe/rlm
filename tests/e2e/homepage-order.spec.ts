import { expect, test } from "@playwright/test";

const order = ["Municipal services", "Your municipal leaders", "Latest News", "Public notices", "A platinum city at the foot of the Magaliesberg", "Latest tenders"];

test("the homepage sections follow the order the municipality chose", async ({ page }) => {
  await page.goto("/en");
  const tops: number[] = [];
  for (const name of order) {
    const box = await page.getByRole("heading", { level: 2, name, exact: true }).boundingBox();
    expect(box, name).not.toBeNull();
    tops.push(box!.y);
  }
  expect(tops).toEqual([...tops].sort((a, b) => a - b));

  // Nothing else may come between them. The two cards belong to Municipal services.
  const headings = (await page.getByRole("main").getByRole("heading", { level: 2 }).allInnerTexts()).map((x) => x.trim());
  const between = headings.slice(headings.indexOf(order[0]), headings.indexOf(order[5]) + 1).filter((x) => !order.includes(x));
  expect(between).toEqual(["Something not working?", "Banking details"]);
});
