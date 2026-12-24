import { readFileSync } from "node:fs";
import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.emulateMedia({ colorScheme: "light" });
});

test("creates an exact Facebook cover and downloads PNG", async ({ page }) => {
  await page.goto("/tools/profile-cover-maker");
  await page.getByLabel("ডিজাইনের আকার", { exact: true }).selectOption("facebook-cover");
  await page.getByLabel("নাম বা শিরোনাম", { exact: true }).fill("HIMEL STUDIO");
  await page.getByRole("textbox", { name: "ট্যাগলাইন", exact: true }).fill("মজারা ডিজাইন");
  await expect(page.getByRole("button", { name: "PNG ডাউনলোড", exact: true })).toBeDisabled();
  await page.getByRole("button", { name: "ডিজাইন তৈরি করুন", exact: true }).click();
  await expect(page.locator(".meme-message[role='status']")).toHaveText("ডিজাইন প্রস্তুত");
  await expect(page.locator(".social-preview .poster-outer")).toHaveAttribute("style", /1640 \/ 624/);
  await expect(page.locator('[data-element-id="social-title"]')).toHaveText("HIMEL STUDIO");
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "PNG ডাউনলোড", exact: true }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("himel-facebook-cover.png");
  const path = await download.path();
  expect(path).not.toBeNull();
  const png = readFileSync(path!);
  expect(png.readUInt32BE(16)).toBe(1640);
  expect(png.readUInt32BE(20)).toBe(624);
});

test("downloads a profile JPG", async ({ page }) => {
  await page.goto("/tools/profile-cover-maker");
  await page.getByRole("button", { name: "ডিজাইন তৈরি করুন", exact: true }).click();
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "JPG ডাউনলোড", exact: true }).click();
  expect((await downloadPromise).suggestedFilename()).toBe("himel-facebook-profile.jpg");
});

test("validates the title and prevents stale exports", async ({ page }) => {
  await page.goto("/tools/profile-cover-maker");
  await page.getByLabel("নাম বা শিরোনাম", { exact: true }).fill("");
  await page.getByRole("button", { name: "ডিজাইন তৈরি করুন", exact: true }).click();
  await expect(page.locator(".form-error[role='alert']")).toHaveText("শিরোনাম ১–৬০ অক্ষরের মধ্যে দিন");
  await expect(page.getByRole("button", { name: "PNG ডাউনলোড", exact: true })).toBeDisabled();
  await page.getByLabel("নাম বা শিরোনাম", { exact: true }).fill("NEW NAME");
  await page.getByRole("button", { name: "ডিজাইন তৈরি করুন", exact: true }).click();
  await expect(page.getByRole("button", { name: "PNG ডাউনলোড", exact: true })).toBeEnabled();
  await page.getByLabel("ডিজাইনের আকার", { exact: true }).selectOption("youtube-cover");
  await expect(page.getByRole("button", { name: "PNG ডাউনলোড", exact: true })).toBeDisabled();
});
