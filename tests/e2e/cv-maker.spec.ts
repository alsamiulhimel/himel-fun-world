import { readFileSync } from "node:fs";
import { test, expect } from "@playwright/test";

test("creates and downloads an exact A4-portrait CV from the tools index", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/tools");
  await page.locator('.tool-link-card[href="/tools/cv-maker"]').click();
  await expect(page).toHaveURL(/\/tools\/cv-maker$/);
  await expect(page.getByRole("heading", { name: "সিভি মেকার", exact: true })).toBeVisible();
  await expect(page.getByLabel("ডিজাইনের আকার", { exact: true })).toHaveValue("cv");
  await expect(page.getByLabel("ডিজাইনের আকার", { exact: true }).locator("option")).toHaveCount(1);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "http://127.0.0.1:3000/tools/cv-maker");

  await page.getByLabel("পুরো নাম", { exact: true }).fill("আমার নাম");
  await page.getByRole("textbox", { name: "পদবি ও যোগাযোগ", exact: true }).fill("ডিজাইনার · ঢাকা");
  await page.getByRole("textbox", { name: "পেশাদার সারসংক্ষেপ", exact: true }).fill("আমি মজার ও কার্যকর ডিজাইন তৈরি করি।");
  await page.getByRole("button", { name: "ডিজাইন তৈরি করুন", exact: true }).click();
  await expect(page.locator('[data-element-id="social-title"]')).toHaveText("আমার নাম");
  await expect(page.locator('[data-element-id="social-tagline"]')).toHaveText("ডিজাইনার · ঢাকা");
  await expect(page.locator('[data-element-id="social-details"]')).toHaveText("আমি মজার ও কার্যকর ডিজাইন তৈরি করি।");

  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "PNG ডাউনলোড", exact: true }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("himel-cv.png");
  const path = await download.path();
  expect(path).not.toBeNull();
  const png = readFileSync(path!);
  expect(png.readUInt32BE(16)).toBe(1240);
  expect(png.readUInt32BE(20)).toBe(1754);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.getByRole("heading", { name: "CV maker", exact: true })).toBeVisible();
  await expect(page.getByLabel("Full name", { exact: true })).toHaveValue("আমার নাম");
  await expect(page.getByRole("textbox", { name: "Role and contact", exact: true })).toBeVisible();
  await expect(page.getByRole("textbox", { name: "Professional summary", exact: true })).toBeVisible();
});
