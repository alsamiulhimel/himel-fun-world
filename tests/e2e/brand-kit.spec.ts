import { readFileSync } from "node:fs";
import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.emulateMedia({ colorScheme: "light" });
});

test("saves a custom kit, blocks dirty exports and restores it after reload", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/tools");
  await page.locator('.tool-link-card[href="/tools/brand-kit"]').click();
  await expect(page).toHaveURL(/\/tools\/brand-kit$/);
  await page.getByLabel("ব্র্যান্ডের নাম", { exact: true }).fill("আমার ব্র্যান্ড");
  await page.getByLabel("ট্যাগলাইন (ঐচ্ছিক)", { exact: true }).fill("হাসি দিয়ে তৈরি");
  await page.getByLabel("বেস রঙ (HEX)", { exact: true }).fill("#ff0000");
  await page.getByLabel("হারমনি", { exact: true }).selectOption("complementary");
  await page.getByLabel("ফন্ট পেয়ারিং", { exact: true }).selectOption("editorial");
  await expect(page.getByRole("button", { name: "ব্র্যান্ড CSS কপি করুন", exact: true })).toBeDisabled();
  await expect(page.getByRole("button", { name: "JSON ডাউনলোড", exact: true })).toBeDisabled();
  await expect(page.locator(".brand-kit-dirty[role='status']")).toBeVisible();
  await page.getByRole("button", { name: "ব্র্যান্ড কিট সংরক্ষণ করুন", exact: true }).click();
  await expect(page.locator(".brand-kit-status[role='status']")).toHaveText("এই ব্রাউজারে ব্র্যান্ড কিট সংরক্ষিত হয়েছে");
  await expect(page.getByTestId("brand-kit-name")).toHaveText("আমার ব্র্যান্ড");
  await expect(page.getByTestId("brand-kit-preview")).toHaveAttribute("data-font-pairing", "editorial");
  await expect(page.getByTestId("brand-color")).toHaveCount(5);
  await expect(page.getByTestId("brand-color").first()).toHaveText("#ff0000");
  await page.reload();
  await expect(page.getByTestId("brand-kit-name")).toHaveText("আমার ব্র্যান্ড");
  await expect(page.getByLabel("ব্র্যান্ডের নাম", { exact: true })).toHaveValue("আমার ব্র্যান্ড");
  await expect(page.getByLabel("হারমনি", { exact: true })).toHaveValue("complementary");
  await expect(page.getByRole("button", { name: "ব্র্যান্ড CSS কপি করুন", exact: true })).toBeEnabled();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test("copies brand CSS and downloads the actual versioned JSON kit", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/tools/brand-kit");
  await page.getByLabel("ব্র্যান্ডের নাম", { exact: true }).fill("Export Brand");
  await page.getByLabel("বেস রঙ (HEX)", { exact: true }).fill("#ff0000");
  await page.getByLabel("হারমনি", { exact: true }).selectOption("complementary");
  await page.getByLabel("ফন্ট পেয়ারিং", { exact: true }).selectOption("editorial");
  await page.getByRole("button", { name: "ব্র্যান্ড কিট সংরক্ষণ করুন", exact: true }).click();
  await page.getByRole("button", { name: "ব্র্যান্ড CSS কপি করুন", exact: true }).click();
  await expect(page.locator(".brand-kit-status[role='status']")).toHaveText("ব্র্যান্ড CSS কপি হয়েছে");
  const css = await page.evaluate(() => navigator.clipboard.readText());
  expect(css).toContain("--brand-color-1: #ff0000;");
  expect(css).toContain("--brand-font-heading: Georgia, 'Times New Roman', serif;");
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "JSON ডাউনলোড", exact: true }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("himel-brand-kit.json");
  const path = await download.path();
  expect(path).not.toBeNull();
  const exported = JSON.parse(readFileSync(path!, "utf8"));
  expect(exported).toMatchObject({ version: 1, name: "Export Brand", baseColor: "#ff0000", harmony: "complementary", fontPairing: "editorial" });
  expect(exported.colors).toHaveLength(5);
  expect(exported.colors[0]).toBe("#ff0000");
  expect(exported.fonts.heading).toContain("Georgia");
  expect(exported.fonts.bangla).toContain("Bengali");
});

test("validates invalid input without replacing the last valid preview", async ({ page }) => {
  await page.goto("/tools/brand-kit");
  await page.getByLabel("ব্র্যান্ডের নাম", { exact: true }).fill("!!!");
  await page.getByRole("button", { name: "ব্র্যান্ড কিট সংরক্ষণ করুন", exact: true }).click();
  await expect(page.locator(".form-error[role='alert']")).toHaveText("১–৬০ অক্ষরের মধ্যে অন্তত একটি অক্ষর বা সংখ্যাসহ ব্র্যান্ডের নাম দিন");
  await expect(page.getByTestId("brand-kit-name")).toHaveText("Himel Fun World");
  await page.getByLabel("ব্র্যান্ডের নাম", { exact: true }).fill("Valid Brand");
  await page.getByLabel("বেস রঙ (HEX)", { exact: true }).fill("red");
  await page.getByRole("button", { name: "ব্র্যান্ড কিট সংরক্ষণ করুন", exact: true }).click();
  await expect(page.locator(".form-error[role='alert']")).toHaveText("সঠিক HEX রঙ দিন (যেমন #c1121f)");
  await expect(page.getByTestId("brand-kit-name")).toHaveText("Himel Fun World");
  await page.getByLabel("বেস রঙ (HEX)", { exact: true }).fill("#ff0000");
  await expect(page.getByRole("button", { name: "JSON ডাউনলোড", exact: true })).toBeDisabled();
  await page.getByRole("button", { name: "ব্র্যান্ড কিট সংরক্ষণ করুন", exact: true }).click();
  await expect(page.getByTestId("brand-kit-name")).toHaveText("Valid Brand");
  await expect(page.getByRole("button", { name: "JSON ডাউনলোড", exact: true })).toBeEnabled();
  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Brand kit", exact: true })).toBeVisible();
});
