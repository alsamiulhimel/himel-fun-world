import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
});

test("calculates EMI, interest and total payment", async ({ page }) => {
  await page.goto("/tools/emi-calculator");
  await page.getByRole("button", { name: "EMI বের করুন", exact: true }).click();
  await expect(page.getByTestId("monthly-emi")).toHaveText("৳8,884.88");
  await expect(page.getByTestId("emi-result")).toContainText("৳6,618.55");
  await expect(page.getByTestId("emi-result")).toContainText("৳106,618.55");
});

test("handles a zero-interest loan", async ({ page }) => {
  await page.goto("/tools/emi-calculator");
  await page.getByLabel("বার্ষিক সুদের হার (%)", { exact: true }).fill("0");
  await page.getByLabel("লোনের মেয়াদ (মাস)", { exact: true }).fill("12");
  await page.getByLabel("লোনের পরিমাণ", { exact: true }).fill("120000");
  await page.getByRole("button", { name: "EMI বের করুন", exact: true }).click();
  await expect(page.getByTestId("monthly-emi")).toHaveText("৳10,000.00");
  await expect(page.getByTestId("emi-result")).toContainText("৳0.00");
});

test("shows validation for an invalid principal", async ({ page }) => {
  await page.goto("/tools/emi-calculator");
  await page.getByLabel("লোনের পরিমাণ", { exact: true }).fill("0");
  await page.getByRole("button", { name: "EMI বের করুন", exact: true }).click();
  await expect(page.locator(".form-error[role='alert']")).toHaveText("সঠিক লোনের পরিমাণ দিন");
});
