import { readFileSync } from "node:fs";
import { test, expect } from "@playwright/test";

test("keeps safe-zone guides preview-only in transparent PNG export", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/tools");
  await page.locator('.tool-link-card[href="/tools/stream-overlay"]').click();
  await expect(page).toHaveURL(/\/tools\/stream-overlay$/);
  await expect(page.getByRole("heading", { name: "লাইভ স্ট্রিম ওভারলে মেকার", exact: true })).toBeVisible();
  await expect(page.getByLabel("ডিজাইনের আকার", { exact: true })).toHaveValue("stream-overlay");
  await expect(page.getByLabel("ডিজাইনের আকার", { exact: true }).locator("option")).toHaveCount(1);
  await expect(page.locator(".poster-outer")).toHaveClass(/poster-transparent/);
  await expect(page.locator(".poster-canvas")).toHaveCSS("background-image", "none");
  await expect(page.getByRole("button", { name: "JPG ডাউনলোড", exact: true })).toHaveCount(0);
  const guidesToggle = page.getByRole("checkbox", { name: "সেফ-জোন গাইড দেখান (শুধু প্রিভিউ)", exact: true });
  await expect(guidesToggle).toBeChecked();
  await expect(page.locator(".stream-guides")).toBeVisible();
  await guidesToggle.uncheck();
  await expect(page.locator(".stream-guides")).toHaveCount(0);
  await guidesToggle.check();
  await expect(page.locator(".stream-guides")).toBeVisible();
  await page.getByLabel("নাম বা শিরোনাম", { exact: true }).fill("আমার লাইভ শো");
  await page.getByRole("button", { name: "ডিজাইন তৈরি করুন", exact: true }).click();
  await expect(page.locator('[data-element-id="social-title"]')).toHaveText("আমার লাইভ শো");
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "PNG ডাউনলোড", exact: true }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("himel-stream-overlay.png");
  const path = await download.path();
  expect(path).not.toBeNull();
  const png = readFileSync(path!);
  expect(png.readUInt32BE(16)).toBe(1920);
  expect(png.readUInt32BE(20)).toBe(1080);
  expect(png[25]).toBe(6);
  const alpha = await page.evaluate(async (base64) => {
    const image = new Image();
    image.src = `data:image/png;base64,${base64}`;
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = image.width;
    canvas.height = image.height;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("canvas_unavailable");
    context.drawImage(image, 0, 0);
    return {
      corners: [[0, 0], [1919, 0], [0, 1079], [1919, 1079]].map(([x, y]) => context.getImageData(x, y, 1, 1).data[3]),
      halo: context.getImageData(1536, 540, 1, 1).data[3],
    };
  }, png.toString("base64"));
  expect(alpha.corners).toEqual([0, 0, 0, 0]);
  expect(alpha.halo).toBeGreaterThan(0);

  await guidesToggle.uncheck();
  await expect(page.locator(".stream-guides")).toHaveCount(0);
  const withoutGuidesPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "PNG ডাউনলোড", exact: true }).click();
  const withoutGuidesDownload = await withoutGuidesPromise;
  const withoutGuidesPath = await withoutGuidesDownload.path();
  expect(withoutGuidesPath).not.toBeNull();
  expect(readFileSync(withoutGuidesPath!).equals(png)).toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Live-stream overlay maker", exact: true })).toBeVisible();
  await expect(page.getByRole("checkbox", { name: "Show safe-zone guides (preview only)", exact: true })).not.toBeChecked();
});

test("animates only the preview, respects reduced motion and keeps PNG bytes identical", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/tools/stream-overlay");
  const animationToggle = page.getByRole("checkbox", { name: "প্রিভিউ অ্যানিমেট করুন (শুধু প্রিভিউ)", exact: true });
  const canvas = page.locator(".stream-preview-wrap .poster-canvas");
  const pngButton = page.getByRole("button", { name: "PNG ডাউনলোড", exact: true });
  async function downloadPng() {
    const downloadPromise = page.waitForEvent("download");
    await pngButton.click();
    const download = await downloadPromise;
    const path = await download.path();
    expect(path).not.toBeNull();
    return readFileSync(path!);
  }

  await expect(animationToggle).not.toBeChecked();
  await expect(canvas).toHaveCSS("animation-name", "none");
  await expect(pngButton).toBeEnabled();
  const baseline = await downloadPng();
  expect(baseline.readUInt32BE(16)).toBe(1920);
  expect(baseline.readUInt32BE(20)).toBe(1080);

  await animationToggle.check();
  await expect(page.locator(".stream-preview-wrap")).toHaveClass(/stream-preview-animated/);
  await expect(canvas).toHaveCSS("animation-name", "stream-preview-pulse");
  await expect(pngButton).toBeEnabled();
  const animatedPreview = await downloadPng();
  expect(animatedPreview.equals(baseline)).toBe(true);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(canvas).toHaveCSS("animation-name", "none");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(canvas).toHaveCSS("animation-name", "stream-preview-pulse");
  await animationToggle.uncheck();
  await expect(canvas).toHaveCSS("animation-name", "none");
  await expect(page.locator(".stream-preview-wrap")).not.toHaveClass(/stream-preview-animated/);

  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.getByRole("checkbox", { name: "Animate preview (preview only)", exact: true })).not.toBeChecked();
  await expect(page.getByText("Adds a gentle brightness pulse to the preview only. PNG export is unchanged; reduced-motion preferences disable the animation.", { exact: true })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});
