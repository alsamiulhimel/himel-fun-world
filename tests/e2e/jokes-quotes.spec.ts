import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
});

test("shows the next joke and wraps after the last one", async ({ page }) => {
  await page.goto("/tools/jokes-quotes");
  const first = "পোস্টারটি মই কেন আনল? আরও বেশি মানুষের কাছে পৌঁছাতে চেয়েছিল!";
  await expect(page.getByTestId("content-text")).toHaveText(first);
  await page.getByRole("button", { name: "আরেকটি দেখুন", exact: true }).click();
  await expect(page.getByTestId("content-text")).toHaveText("আমার ক্যালেন্ডার ভর্তি—প্রতিটি দিনে লেখা ‘হয়তো’।");
  await expect(page.getByTestId("content-count")).toHaveText("2 / 6");
  for (let index = 0; index < 5; index += 1) await page.getByRole("button", { name: "আরেকটি দেখুন", exact: true }).click();
  await expect(page.getByTestId("content-text")).toHaveText(first);
  await expect(page.getByTestId("content-count")).toHaveText("1 / 6");
});

test("switches to quotes and translates the current content", async ({ page }) => {
  await page.goto("/tools/jokes-quotes");
  await page.getByRole("button", { name: "💬 উক্তি", exact: true }).click();
  await expect(page.getByTestId("content-text")).toHaveText("“সময় ও যত্ন পেলে ছোট ধারণাও বেড়ে ওঠে।”");
  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.getByTestId("content-text")).toHaveText("“Small ideas grow when you give them time and care.”");
  await page.getByRole("button", { name: "Show another", exact: true }).click();
  await expect(page.getByTestId("content-text")).toHaveText("“Creativity begins where perfectionism takes a break.”");
});

test("copies the current bilingual content", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/tools/jokes-quotes");
  const text = (await page.getByTestId("content-text").textContent()) ?? "";
  await page.getByRole("button", { name: "লেখা কপি করুন", exact: true }).click();
  await expect(page.getByRole("status")).toHaveText("লেখা কপি হয়েছে");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(text);
});
