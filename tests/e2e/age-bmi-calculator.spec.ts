import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
});

test("calculates calendar age", async ({ page }) => {
  await page.goto("/tools/age-bmi-calculator");
  await page.getByLabel("জন্মতারিখ", { exact: true }).fill("2000-02-29");
  await page.getByLabel("যেই তারিখে বয়স", { exact: true }).fill("2026-02-28");
  await page.getByRole("button", { name: "বয়স বের করুন", exact: true }).click();
  await expect(page.getByTestId("age-result")).toContainText("26 বছর · 0 মাস · 0 দিন");
});

test("calculates BMI and category", async ({ page }) => {
  await page.goto("/tools/age-bmi-calculator");
  await page.getByLabel("ওজন (কেজি)", { exact: true }).fill("70");
  await page.getByLabel("উচ্চতা (সেমি)", { exact: true }).fill("175");
  await page.getByRole("button", { name: "BMI বের করুন", exact: true }).click();
  await expect(page.getByTestId("bmi-result")).toContainText("22.9 · স্বাভাবিক");
});

test("shows an error for a future birth date", async ({ page }) => {
  await page.goto("/tools/age-bmi-calculator");
  await page.getByLabel("জন্মতারিখ", { exact: true }).fill("2027-01-01");
  await page.getByLabel("যেই তারিখে বয়স", { exact: true }).fill("2026-01-01");
  await page.getByRole("button", { name: "বয়স বের করুন", exact: true }).click();
  await expect(page.locator(".form-error[role='alert']")).toHaveText("জন্মতারিখ হিসাবের তারিখের পরে হতে পারে না");
});
