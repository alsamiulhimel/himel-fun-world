import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
});

test("generates three Bangla captions and copies platform hashtags", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/tools/caption-generator");
  await page.getByLabel("ক্যাপশনের বিষয়", { exact: true }).fill("ঈদ মোবারক");
  await page.getByRole("button", { name: "ক্যাপশন তৈরি করুন", exact: true }).click();
  await expect(page.getByTestId("caption-option")).toHaveCount(3);
  await expect(page.getByTestId("caption-option").first()).toContainText("ঈদ মোবারক");
  const hashtags = page.getByTestId("hashtag-result");
  await expect(hashtags).toHaveText("#ঈদমোবারক #HimelFunWorld #BanglaCaption #FacebookBangla #CreativePost");
  await page.getByRole("button", { name: "হ্যাশট্যাগ কপি করুন", exact: true }).click();
  await expect(page.getByRole("button", { name: "কপি হয়েছে", exact: true })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(await hashtags.textContent());
});

test("generates English captions for a selected tone and platform", async ({ page }) => {
  await page.goto("/tools/caption-generator");
  await page.getByRole("button", { name: "English", exact: true }).click();
  await page.getByLabel("Caption topic", { exact: true }).fill("Monday fun");
  await page.getByLabel("Tone", { exact: true }).selectOption("inspirational");
  await page.getByLabel("Platform", { exact: true }).selectOption("instagram");
  await page.getByLabel("Caption language", { exact: true }).selectOption("en");
  await page.getByRole("button", { name: "Generate captions", exact: true }).click();
  await expect(page.getByTestId("caption-option").first()).toContainText("Let Monday fun be your small, positive start today.");
  await expect(page.getByTestId("hashtag-result")).toContainText("#Mondayfun");
  await expect(page.getByTestId("hashtag-result")).toContainText("#InstaBangla");
});

test("shows validation for a topic that is too short", async ({ page }) => {
  await page.goto("/tools/caption-generator");
  await page.getByLabel("ক্যাপশনের বিষয়", { exact: true }).fill("ক");
  await page.getByRole("button", { name: "ক্যাপশন তৈরি করুন", exact: true }).click();
  await expect(page.locator(".form-error[role='alert']")).toHaveText("বিষয়টি ২–৮০ অক্ষরের মধ্যে দিন এবং অন্তত একটি অক্ষর বা সংখ্যা রাখুন");
  await expect(page.getByTestId("caption-option")).toHaveCount(0);
});
