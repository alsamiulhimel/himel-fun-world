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

test("creates an exact Facebook post and exports PNG and playable WebM", async ({ page }) => {
  await page.goto("/tools/profile-cover-maker");
  const preset = page.getByLabel("ডিজাইনের আকার", { exact: true });
  await expect(preset.locator("option")).toHaveCount(5);
  await expect(preset).toContainText("ফেসবুক পোস্ট · 1200×630");
  await preset.selectOption("facebook-post");
  await page.getByLabel("নাম বা শিরোনাম", { exact: true }).fill("FACEBOOK POST");
  await expect(page.getByRole("button", { name: "PNG ডাউনলোড", exact: true })).toBeDisabled();
  await page.getByRole("button", { name: "ডিজাইন তৈরি করুন", exact: true }).click();
  await expect(page.locator(".social-preview .poster-outer")).toHaveAttribute("style", /1200 \/ 630/);
  await expect(page.locator('[data-element-id="social-title"]')).toHaveText("FACEBOOK POST");

  const pngPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "PNG ডাউনলোড", exact: true }).click();
  const pngDownload = await pngPromise;
  expect(pngDownload.suggestedFilename()).toBe("himel-facebook-post.png");
  const pngPath = await pngDownload.path();
  expect(pngPath).not.toBeNull();
  const png = readFileSync(pngPath!);
  expect(png.readUInt32BE(16)).toBe(1200);
  expect(png.readUInt32BE(20)).toBe(630);

  const webmPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "অ্যানিমেটেড WebM ডাউনলোড", exact: true }).click();
  const webmDownload = await webmPromise;
  expect(webmDownload.suggestedFilename()).toBe("himel-facebook-post.webm");
  const webmPath = await webmDownload.path();
  expect(webmPath).not.toBeNull();
  const webm = readFileSync(webmPath!);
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
  expect(playback.width).toBe(1200);
  expect(playback.height).toBe(630);
  expect(playback.currentTime).toBeGreaterThan(0);
  expect(playback.paused).toBe(false);
});

test("downloads a profile JPG", async ({ page }) => {
  await page.goto("/tools/profile-cover-maker");
  await page.getByRole("button", { name: "ডিজাইন তৈরি করুন", exact: true }).click();
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "JPG ডাউনলোড", exact: true }).click();
  expect((await downloadPromise).suggestedFilename()).toBe("himel-facebook-profile.jpg");
});

test("downloads and plays a local silent WebM animation", async ({ page }) => {
  await page.goto("/tools/profile-cover-maker");
  await page.getByLabel("নাম বা শিরোনাম", { exact: true }).fill("ANIMATED PROFILE");
  const webmButton = page.getByRole("button", { name: "অ্যানিমেটেড WebM ডাউনলোড", exact: true });
  await expect(webmButton).toBeDisabled();
  await page.getByRole("button", { name: "ডিজাইন তৈরি করুন", exact: true }).click();
  await expect(webmButton).toBeEnabled();
  const downloadPromise = page.waitForEvent("download");
  await webmButton.click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("himel-facebook-profile.webm");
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
  expect(playback.width).toBe(1080);
  expect(playback.height).toBe(1080);
  expect(playback.currentTime).toBeGreaterThan(0);
  expect(playback.paused).toBe(false);
  await expect(page.locator(".meme-message[role='status']")).toHaveText("অ্যানিমেটেড WebM ডাউনলোড হয়েছে");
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
