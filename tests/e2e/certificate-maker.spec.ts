import { readFileSync } from "node:fs";
import { test, expect } from "@playwright/test";

test("creates and downloads an exact A4-landscape certificate", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/tools");
  await page.locator('.tool-link-card[href="/tools/certificate-maker"]').click();
  await expect(page).toHaveURL(/\/tools\/certificate-maker$/);
  await expect(page.getByRole("heading", { name: "সার্টিফিকেট মেকার", exact: true })).toBeVisible();
  await expect(page.getByLabel("ডিজাইনের আকার", { exact: true })).toHaveValue("certificate");
  await expect(page.getByLabel("ডিজাইনের আকার", { exact: true }).locator("option")).toHaveCount(1);
  await page.getByLabel("নাম বা শিরোনাম", { exact: true }).fill("আমার সার্টিফিকেট");
  await page.getByRole("button", { name: "ডিজাইন তৈরি করুন", exact: true }).click();
  await expect(page.locator('[data-element-id="social-title"]')).toHaveText("আমার সার্টিফিকেট");
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "PNG ডাউনলোড", exact: true }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("himel-certificate.png");
  const path = await download.path();
  expect(path).not.toBeNull();
  const png = readFileSync(path!);
  expect(png.readUInt32BE(16)).toBe(1754);
  expect(png.readUInt32BE(20)).toBe(1240);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Certificate maker", exact: true })).toBeVisible();
});
