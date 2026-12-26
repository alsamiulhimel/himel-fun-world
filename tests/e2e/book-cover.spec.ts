import { readFileSync } from "node:fs";
import { test, expect } from "@playwright/test";

test("creates and downloads an exact 1600×2560 book cover", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.goto("/tools/book-cover");
  await expect(page.getByRole("heading", { name: "বইয়ের প্রচ্ছদ মেকার", exact: true })).toBeVisible();
  await expect(page.getByLabel("ডিজাইনের আকার", { exact: true })).toHaveValue("book-cover");
  await expect(page.getByLabel("ডিজাইনের আকার", { exact: true }).locator("option")).toHaveCount(1);
  const printButton = page.getByRole("button", { name: "প্রিন্ট / PDF সংরক্ষণ", exact: true });
  await page.getByLabel("নাম বা শিরোনাম", { exact: true }).fill("MY PRINT READY BOOK");
  await expect(printButton).toBeDisabled();
  await page.getByRole("button", { name: "ডিজাইন তৈরি করুন", exact: true }).click();
  await expect(page.locator('[data-element-id="social-title"]')).toHaveText("MY PRINT READY BOOK");
  await expect(page.locator('[data-element-id="social-tagline"]')).toHaveText("A novel by Himel");
  await expect(printButton).toBeEnabled();
  await page.evaluate(() => {
    window.print = () => { document.documentElement.dataset.printInvoked = "true"; };
  });
  await printButton.click();
  expect(await page.evaluate(() => document.documentElement.dataset.printInvoked)).toBe("true");
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "PNG ডাউনলোড", exact: true }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("himel-book-cover.png");
  const path = await download.path();
  expect(path).not.toBeNull();
  const png = readFileSync(path!);
  expect(png.readUInt32BE(16)).toBe(1600);
  expect(png.readUInt32BE(20)).toBe(2560);
  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Book cover maker", exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Print / Save PDF", exact: true })).toBeVisible();
});

test("downloads and plays a local silent WebM animation", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.goto("/tools/book-cover");
  await page.getByLabel("নাম বা শিরোনাম", { exact: true }).fill("ANIMATED BOOK");
  const webmButton = page.getByRole("button", { name: "অ্যানিমেটেড WebM ডাউনলোড", exact: true });
  await expect(webmButton).toBeDisabled();
  await page.getByRole("button", { name: "ডিজাইন তৈরি করুন", exact: true }).click();
  await expect(webmButton).toBeEnabled();
  const downloadPromise = page.waitForEvent("download");
  await webmButton.click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("himel-book-cover.webm");
  const path = await download.path();
  expect(path).not.toBeNull();
  const webm = readFileSync(path!);
  expect(webm.readUInt32BE(0)).toBe(0x1a45dfa3);
  expect(webm.length).toBeGreaterThan(1000);
  const playback = await page.evaluate(async (base64) => {
    const video = document.createElement("video");
    video.muted = true;
    const metadata = new Promise<void>((resolve, reject) => {
      video.addEventListener("loadedmetadata", () => resolve(), { once: true });
      video.addEventListener("error", () => reject(new Error("video_decode_failed")), { once: true });
    });
    video.src = `data:video/webm;base64,${base64}`;
    await metadata;
    await video.play();
    await new Promise((resolve) => setTimeout(resolve, 300));
    const result = { width: video.videoWidth, height: video.videoHeight, currentTime: video.currentTime, paused: video.paused };
    video.pause();
    return result;
  }, webm.toString("base64"));
  expect(playback.width).toBe(1600);
  expect(playback.height).toBe(2560);
  expect(playback.currentTime).toBeGreaterThan(0);
  expect(playback.paused).toBe(false);
  await expect(page.locator(".meme-message[role='status']")).toHaveText("অ্যানিমেটেড WebM ডাউনলোড হয়েছে");
});

test("prints only the book cover as one custom-size PDF", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.goto("/tools/book-cover");
  await page.getByLabel("নাম বা শিরোনাম", { exact: true }).fill("PRINT READY BOOK");
  await page.getByRole("button", { name: "ডিজাইন তৈরি করুন", exact: true }).click();
  await page.emulateMedia({ media: "print" });
  await expect(page.locator(".site-header")).toBeHidden();
  await expect(page.locator(".site-footer")).toBeHidden();
  await expect(page.locator(".page-heading")).toBeHidden();
  await expect(page.locator(".meme-controls")).toBeHidden();
  await expect(page.locator(".meme-downloads")).toBeHidden();
  await expect(page.locator(".social-preview > h2")).toBeHidden();
  await expect(page.locator(".social-preview")).toBeVisible();
  await expect(page.locator('[data-element-id="social-title"]')).toHaveText("PRINT READY BOOK");
  await expect(page.locator('[data-element-id="social-title"]')).toBeVisible();
  await expect(page.locator(".social-preview .poster-outer")).toHaveCSS("width", "1600px");
  await expect(page.locator(".social-preview .poster-outer")).toHaveCSS("height", "2560px");
  await expect(page.locator(".poster-canvas")).toHaveCSS("transform", "matrix(1, 0, 0, 1, 0, 0)");

  const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true });
  expect(pdf.subarray(0, 5).toString()).toBe("%PDF-");
  const source = pdf.toString("latin1");
  expect(source.match(/\/Type\s*\/Page\b/g) ?? []).toHaveLength(1);
  const mediaBoxes = [...source.matchAll(/\/MediaBox\s*\[\s*0\s+0\s+([\d.]+)\s+([\d.]+)\s*\]/g)];
  expect(mediaBoxes).toHaveLength(1);
  const width = Number(mediaBoxes[0][1]);
  const height = Number(mediaBoxes[0][2]);
  expect(Math.abs(width - 1200)).toBeLessThan(2);
  expect(Math.abs(height - 1920)).toBeLessThan(2);
});
