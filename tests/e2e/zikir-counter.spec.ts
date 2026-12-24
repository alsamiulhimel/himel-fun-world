import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
});

test("increments and persists the count after reload", async ({ page }) => {
  await page.goto("/tools/zikir-counter");
  const increment = page.getByRole("button", { name: "এক যোগ করুন", exact: true });
  await increment.click();
  await increment.click();
  await expect(page.getByTestId("counter-count")).toHaveText("2");
  await page.reload();
  await expect(page.getByTestId("counter-count")).toHaveText("2");
});

test("tracks target completion and resets only the count", async ({ page }) => {
  await page.goto("/tools/zikir-counter");
  await page.getByLabel("লক্ষ্য (সংখ্যা)", { exact: true }).fill("2");
  await page.getByRole("button", { name: "লক্ষ্য সেট করুন", exact: true }).click();
  const increment = page.getByRole("button", { name: "এক যোগ করুন", exact: true });
  await increment.click();
  await increment.click();
  await expect(page.getByText("লক্ষ্য সম্পন্ন হয়েছে", { exact: true })).toBeVisible();
  await expect(page.getByRole("progressbar")).toHaveAttribute("value", "100");
  await page.getByRole("button", { name: "রিসেট", exact: true }).click();
  await expect(page.getByTestId("counter-count")).toHaveText("0");
  await expect(page.getByLabel("লক্ষ্য (সংখ্যা)", { exact: true })).toHaveValue("2");
});

test("shows validation for an invalid target", async ({ page }) => {
  await page.goto("/tools/zikir-counter");
  await page.getByLabel("লক্ষ্য (সংখ্যা)", { exact: true }).fill("0");
  await page.getByRole("button", { name: "লক্ষ্য সেট করুন", exact: true }).click();
  await expect(page.locator(".form-error[role='alert']")).toHaveText("১ থেকে ১০,০০,০০০-এর মধ্যে পূর্ণ সংখ্যা দিন");
});
