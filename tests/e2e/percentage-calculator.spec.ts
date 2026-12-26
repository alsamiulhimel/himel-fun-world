import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
});

test("opens from the tools index and calculates a percentage in Bangla", async ({ page }) => {
  await page.goto("/tools");
  const card = page.locator('.tool-link-card[href="/tools/percentage-calculator"]');
  await expect(card).toContainText("শতাংশ ক্যালকুলেটর");
  await card.click();
  await expect(page).toHaveURL(/\/tools\/percentage-calculator$/);
  await expect(page.getByRole("heading", { name: "শতাংশ ক্যালকুলেটর", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "শতাংশ বের করুন", exact: true }).click();
  await expect(page.getByTestId("percentage-value")).toHaveText("30");
  await expect(page.getByTestId("percentage-result")).toContainText("200 × 15%");
});

test("calculates custom values in English and clears stale results after edits", async ({ page }) => {
  await page.goto("/tools/percentage-calculator");
  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.locator(".tool-note")).toContainText("After an online revisit");
  await page.getByLabel("Number", { exact: true }).fill("80");
  await page.getByLabel("Percentage (%)", { exact: true }).fill("25");
  await page.getByRole("button", { name: "Calculate percentage", exact: true }).click();
  await expect(page.getByTestId("percentage-value")).toHaveText("20");
  await expect(page.getByTestId("percentage-result")).toContainText("80 × 25%");
  await page.getByLabel("Percentage (%)", { exact: true }).fill("10");
  await expect(page.getByTestId("percentage-result")).toHaveCount(0);
  await page.getByRole("button", { name: "Calculate percentage", exact: true }).click();
  await expect(page.getByTestId("percentage-value")).toHaveText("8");
});

test("accepts a zero amount without hiding the result", async ({ page }) => {
  await page.goto("/tools/percentage-calculator");
  await page.getByLabel("সংখ্যা", { exact: true }).fill("0");
  await page.getByLabel("শতাংশ (%)", { exact: true }).fill("50");
  await page.getByRole("button", { name: "শতাংশ বের করুন", exact: true }).click();
  await expect(page.getByTestId("percentage-result")).toBeVisible();
  await expect(page.getByTestId("percentage-value")).toHaveText("0");
});

test("reopens and calculates offline after an online revisit", async ({ page, context }) => {
  await page.goto("/tools/percentage-calculator");
  test.skip(await page.locator('script[src*="_browser_dev_hmr-client_"]').count() > 0, "Offline reload requires the production server");
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
  await page.reload();
  await expect(page.getByRole("heading", { name: "শতাংশ ক্যালকুলেটর", exact: true })).toBeVisible();

  await context.setOffline(true);
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: "শতাংশ ক্যালকুলেটর", exact: true })).toBeVisible();
  await expect(page.locator(".tool-note")).toContainText("অফলাইনে খুলে হিসাব");
  await page.getByRole("button", { name: "শতাংশ বের করুন", exact: true }).click();
  await expect(page.getByTestId("percentage-value")).toHaveText("30");
  await context.setOffline(false);
});

test("shows localized validation for invalid percentages and empty amounts", async ({ page }) => {
  await page.goto("/tools/percentage-calculator");
  await page.getByLabel("শতাংশ (%)", { exact: true }).fill("101");
  await page.getByRole("button", { name: "শতাংশ বের করুন", exact: true }).click();
  await expect(page.locator(".form-error[role='alert']")).toHaveText("০ থেকে ১০০-এর মধ্যে শতাংশ দিন।");
  await expect(page.getByTestId("percentage-result")).toHaveCount(0);
  await page.getByLabel("শতাংশ (%)", { exact: true }).fill("15");
  await page.getByLabel("সংখ্যা", { exact: true }).fill("");
  await page.getByRole("button", { name: "শতাংশ বের করুন", exact: true }).click();
  await expect(page.locator(".form-error[role='alert']")).toHaveText("০ থেকে 1,000,000,000,000-এর মধ্যে একটি সংখ্যা দিন।");
});
