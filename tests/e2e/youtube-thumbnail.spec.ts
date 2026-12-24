import { readFileSync } from "node:fs";
import { test, expect } from "@playwright/test";

test("creates and downloads an exact 1280×720 YouTube thumbnail", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.goto("/tools/youtube-thumbnail");
  await expect(page.getByRole("heading", { name: "ইউটিউব থাম্বনেইল মেকার", exact: true })).toBeVisible();
  await expect(page.getByLabel("ডিজাইনের আকার", { exact: true })).toHaveValue("youtube-thumbnail");
  await page.getByRole("button", { name: "ডিজাইন তৈরি করুন", exact: true }).click();
  await expect(page.locator('[data-element-id="social-title"]')).toHaveText("I TRIED THIS!");
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "PNG ডাউনলোড", exact: true }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("himel-youtube-thumbnail.png");
  const path = await download.path();
  expect(path).not.toBeNull();
  const png = readFileSync(path!);
  expect(png.readUInt32BE(16)).toBe(1280);
  expect(png.readUInt32BE(20)).toBe(720);
});
