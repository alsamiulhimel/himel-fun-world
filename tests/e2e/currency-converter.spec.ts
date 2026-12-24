import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
});

test("converts an amount and swaps currencies", async ({ page }) => {
  let requestedUrl = "";
  await page.route("**/api/currency/convert**", (route) => {
    requestedUrl = route.request().url();
    return route.fulfill({ contentType: "application/json", body: JSON.stringify({ conversion: { amount: 100, from: "USD", to: "BDT", result: 12000, rate: 120, updatedAt: "Fri, 02 Apr 2027 00:06:37 +0000" } }) });
  });
  await page.goto("/tools/currency-converter");
  await page.getByLabel("পরিমাণ", { exact: true }).fill("100");
  await page.getByRole("button", { name: "টাকা রূপান্তর করুন", exact: true }).click();
  await expect(page.getByTestId("conversion-value")).toHaveText("১২,০০০ BDT");
  expect(new URL(requestedUrl).searchParams.get("amount")).toBe("100");
  expect(new URL(requestedUrl).searchParams.get("from")).toBe("USD");
  expect(new URL(requestedUrl).searchParams.get("to")).toBe("BDT");
  await page.getByRole("link", { name: "Rates By Exchange Rate API", exact: true }).waitFor();
  await page.getByRole("button", { name: "মুদ্রা অদলবদল করুন", exact: true }).click();
  await expect(page.getByLabel("থেকে", { exact: true })).toHaveValue("BDT");
  await expect(page.getByLabel("তে", { exact: true })).toHaveValue("USD");
  await expect(page.getByTestId("currency-result")).toHaveCount(0);
});

test("validates the amount before requesting rates", async ({ page }) => {
  await page.goto("/tools/currency-converter");
  await page.getByLabel("পরিমাণ", { exact: true }).fill("0");
  await page.getByRole("button", { name: "টাকা রূপান্তর করুন", exact: true }).click();
  await expect(page.locator(".form-error[role='alert']")).toHaveText("০-এর বেশি এবং ১০০ কোটির মধ্যে বৈধ পরিমাণ দিন");
});

test("shows a useful error when rates are unavailable", async ({ page }) => {
  await page.route("**/api/currency/convert**", (route) => route.fulfill({ status: 502, contentType: "application/json", body: JSON.stringify({ error: "rates_unavailable" }) }));
  await page.goto("/tools/currency-converter");
  await page.getByRole("button", { name: "টাকা রূপান্তর করুন", exact: true }).click();
  await expect(page.locator(".form-error[role='alert']")).toHaveText("এই মুহূর্তে মুদ্রার রেট পাওয়া যাচ্ছে না। একটু পরে আবার চেষ্টা করুন।");
});
