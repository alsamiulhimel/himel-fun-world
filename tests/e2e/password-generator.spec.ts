import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
});

test("generates a default password and copies it", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/tools/password-generator");
  await expect(page.getByRole("heading", { name: "সিকিউর পাসওয়ার্ড জেনারেটর" })).toBeVisible();
  const output = page.getByTestId("password-output");
  await expect(output).toHaveValue(/^.{16}$/);
  await page.getByRole("button", { name: "কপি করুন", exact: true }).click();
  await expect(page.getByRole("button", { name: "কপি হয়েছে", exact: true })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(await output.inputValue());
});

test("honors length and character options", async ({ page }) => {
  await page.goto("/tools/password-generator");
  await page.getByLabel("পাসওয়ার্ডের দৈর্ঘ্য").fill("24");
  await page.getByLabel("বড় হাতের অক্ষর").uncheck();
  await page.getByLabel("প্রতীক").uncheck();
  await page.getByRole("button", { name: "পাসওয়ার্ড তৈরি করুন", exact: true }).click();
  const value = await page.getByTestId("password-output").inputValue();
  expect(value).toMatch(/^[a-z0-9]{24}$/);
  expect(value).toMatch(/[a-z]/);
  expect(value).toMatch(/[0-9]/);
});

test("shows validation when no character set is selected", async ({ page }) => {
  await page.goto("/tools/password-generator");
  await page.getByLabel("বড় হাতের অক্ষর").uncheck();
  await page.getByLabel("ছোট হাতের অক্ষর").uncheck();
  await page.getByLabel("সংখ্যা", { exact: true }).uncheck();
  await page.getByLabel("প্রতীক").uncheck();
  await page.getByRole("button", { name: "পাসওয়ার্ড তৈরি করুন", exact: true }).click();
  await expect(page.locator(".form-error[role='alert']")).toHaveText("কমপক্ষে একটি অক্ষরের সেট বাছুন");
  await expect(page.getByTestId("password-output")).toHaveValue("");
});
