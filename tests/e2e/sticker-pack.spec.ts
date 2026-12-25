import { readFileSync } from "node:fs";
import { test, expect } from "@playwright/test";

function gifFrameCount(gif: Buffer): number {
  let offset = 13;
  const packed = gif[10];
  if (packed & 0x80) offset += 3 * (2 ** ((packed & 7) + 1));
  let frames = 0;
  while (offset < gif.length) {
    const marker = gif[offset++];
    if (marker === 0x3b) break;
    if (marker === 0x21) {
      offset += 1;
      while (true) {
        const size = gif[offset++];
        if (size === 0) break;
        offset += size;
      }
      continue;
    }
    if (marker !== 0x2c) throw new Error("invalid_gif_block");
    const localPacked = gif[offset + 8];
    offset += 9;
    if (localPacked & 0x80) offset += 3 * (2 ** ((localPacked & 7) + 1));
    offset += 1;
    while (true) {
      const size = gif[offset++];
      if (size === 0) break;
      offset += size;
    }
    frames += 1;
  }
  return frames;
}

test.beforeEach(async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.emulateMedia({ colorScheme: "light" });
});

test("downloads a real 512×512 RGBA sticker with transparent corners", async ({ page }) => {
  await page.goto("/tools/sticker-pack");
  await expect(page.getByTestId("sticker-card")).toHaveCount(12);
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "স্টিকার ডাউনলোড করুন হাসি", exact: true }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("himel-sticker-lol.png");
  const path = await download.path();
  expect(path).not.toBeNull();
  const png = readFileSync(path!);
  expect(png.readUInt32BE(16)).toBe(512);
  expect(png.readUInt32BE(20)).toBe(512);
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
      corners: [[0, 0], [511, 0], [0, 511], [511, 511]].map(([x, y]) => context.getImageData(x, y, 1, 1).data[3]),
      center: context.getImageData(256, 256, 1, 1).data[3],
    };
  }, png.toString("base64"));
  expect(alpha.corners).toEqual([0, 0, 0, 0]);
  expect(alpha.center).toBe(255);
  await expect(page.locator(".sticker-status[role='status']")).toHaveText("স্টিকার PNG ডাউনলোড হয়েছে");
});

for (const [id, label] of [["lol", "হাসি"], ["wow", "বিস্ময়"], ["cool", "কুল"], ["love", "ভালোবাসা"], ["think", "ভেবে দেখি"], ["sleepy", "ঘুম পাচ্ছে"], ["party", "পার্টি"], ["win", "জয়"], ["funny", "মজার"], ["heart", "হৃদয়"], ["star", "স্টার"], ["thumbs", "লাইক"]] as const) {
  test(`downloads a looping four-frame transparent ${id.toUpperCase()} GIF`, async ({ page }) => {
    await page.goto("/tools/sticker-pack");
    const downloadPromise = page.waitForEvent("download");
    await page.getByRole("button", { name: `অ্যানিমেটেড GIF ডাউনলোড করুন ${label}`, exact: true }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe(`himel-sticker-${id}.gif`);
    const path = await download.path();
    expect(path).not.toBeNull();
    const gif = readFileSync(path!);
    expect(gif.subarray(0, 6).toString("ascii")).toBe("GIF89a");
    expect(gif.readUInt16LE(6)).toBe(256);
    expect(gif.readUInt16LE(8)).toBe(256);
    expect(gif.includes(Buffer.from("NETSCAPE2.0"))).toBe(true);
    expect(gifFrameCount(gif)).toBe(4);
    expect(gif[gif.length - 1]).toBe(0x3b);
    const decoded = await page.evaluate(async (base64) => {
      const image = new Image();
      image.src = `data:image/gif;base64,${base64}`;
      await image.decode();
      const canvas = document.createElement("canvas");
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      const context = canvas.getContext("2d");
      if (!context) throw new Error("canvas_unavailable");
      context.drawImage(image, 0, 0);
      return {
        width: image.naturalWidth,
        height: image.naturalHeight,
        corners: [[0, 0], [255, 0], [0, 255], [255, 255]].map(([x, y]) => context.getImageData(x, y, 1, 1).data[3]),
        center: context.getImageData(128, 128, 1, 1).data[3],
      };
    }, gif.toString("base64"));
    expect(decoded.width).toBe(256);
    expect(decoded.height).toBe(256);
    expect(decoded.corners).toEqual([0, 0, 0, 0]);
    expect(decoded.center).toBe(255);
    await expect(page.locator(".sticker-status[role='status']")).toHaveText("অ্যানিমেটেড GIF ডাউনলোড হয়েছে");
    await expect(page.getByRole("button", { name: /অ্যানিমেটেড GIF ডাউনলোড করুন/ })).toHaveCount(12);
  });
}

test("animates only the LOL, WOW, COOL, LOVE, THINK, SLEEPY, PARTY, WIN, FUNNY, HEART, STAR and LIKE previews and respects reduced motion", async ({ page }) => {
  await page.goto("/tools/sticker-pack");
  const lolEmoji = page.locator('[data-sticker-id="lol"] .sticker-preview span');
  const wowEmoji = page.locator('[data-sticker-id="wow"] .sticker-preview span');
  const coolEmoji = page.locator('[data-sticker-id="cool"] .sticker-preview span');
  const loveEmoji = page.locator('[data-sticker-id="love"] .sticker-preview span');
  const thinkEmoji = page.locator('[data-sticker-id="think"] .sticker-preview span');
  const sleepyEmoji = page.locator('[data-sticker-id="sleepy"] .sticker-preview span');
  const partyEmoji = page.locator('[data-sticker-id="party"] .sticker-preview span');
  const winEmoji = page.locator('[data-sticker-id="win"] .sticker-preview span');
  const funnyEmoji = page.locator('[data-sticker-id="funny"] .sticker-preview span');
  const heartEmoji = page.locator('[data-sticker-id="heart"] .sticker-preview span');
  const starEmoji = page.locator('[data-sticker-id="star"] .sticker-preview span');
  const thumbsEmoji = page.locator('[data-sticker-id="thumbs"] .sticker-preview span');
  await expect(lolEmoji).toHaveCSS("animation-name", "sticker-preview-bob");
  await expect(lolEmoji).toHaveCSS("animation-duration", "1.6s");
  await expect(wowEmoji).toHaveCSS("animation-name", "sticker-preview-bob");
  await expect(wowEmoji).toHaveCSS("animation-duration", "1.6s");
  await expect(coolEmoji).toHaveCSS("animation-name", "sticker-preview-bob");
  await expect(coolEmoji).toHaveCSS("animation-duration", "1.6s");
  await expect(loveEmoji).toHaveCSS("animation-name", "sticker-preview-bob");
  await expect(loveEmoji).toHaveCSS("animation-duration", "1.6s");
  await expect(thinkEmoji).toHaveCSS("animation-name", "sticker-preview-bob");
  await expect(thinkEmoji).toHaveCSS("animation-duration", "1.6s");
  await expect(sleepyEmoji).toHaveCSS("animation-name", "sticker-preview-bob");
  await expect(sleepyEmoji).toHaveCSS("animation-duration", "1.6s");
  await expect(partyEmoji).toHaveCSS("animation-name", "sticker-preview-bob");
  await expect(partyEmoji).toHaveCSS("animation-duration", "1.6s");
  await expect(winEmoji).toHaveCSS("animation-name", "sticker-preview-bob");
  await expect(winEmoji).toHaveCSS("animation-duration", "1.6s");
  await expect(funnyEmoji).toHaveCSS("animation-name", "sticker-preview-bob");
  await expect(funnyEmoji).toHaveCSS("animation-duration", "1.6s");
  await expect(heartEmoji).toHaveCSS("animation-name", "sticker-preview-bob");
  await expect(heartEmoji).toHaveCSS("animation-duration", "1.6s");
  await expect(starEmoji).toHaveCSS("animation-name", "sticker-preview-bob");
  await expect(starEmoji).toHaveCSS("animation-duration", "1.6s");
  await expect(thumbsEmoji).toHaveCSS("animation-name", "sticker-preview-bob");
  await expect(thumbsEmoji).toHaveCSS("animation-duration", "1.6s");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(lolEmoji).toHaveCSS("animation-name", "none");
  await expect(wowEmoji).toHaveCSS("animation-name", "none");
  await expect(coolEmoji).toHaveCSS("animation-name", "none");
  await expect(loveEmoji).toHaveCSS("animation-name", "none");
  await expect(thinkEmoji).toHaveCSS("animation-name", "none");
  await expect(sleepyEmoji).toHaveCSS("animation-name", "none");
  await expect(partyEmoji).toHaveCSS("animation-name", "none");
  await expect(winEmoji).toHaveCSS("animation-name", "none");
  await expect(funnyEmoji).toHaveCSS("animation-name", "none");
  await expect(heartEmoji).toHaveCSS("animation-name", "none");
  await expect(starEmoji).toHaveCSS("animation-name", "none");
  await expect(thumbsEmoji).toHaveCSS("animation-name", "none");
  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.locator(".sticker-page > .tool-note")).not.toContainText("Other animated GIF exports are not included yet");
});

test("opens from the tools index and fits the bilingual grid on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/tools");
  await page.locator('.tool-link-card[href="/tools/sticker-pack"]').click();
  await expect(page).toHaveURL(/\/tools\/sticker-pack$/);
  await expect(page.getByTestId("sticker-card")).toHaveCount(12);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Emoji sticker pack", exact: true })).toBeVisible();
  await expect(page.locator('[data-sticker-id="wow"] h2')).toHaveText("WOW");
  await expect(page.getByRole("button", { name: "Download sticker WOW", exact: true })).toBeEnabled();
  await expect(page.getByRole("button", { name: "Download animated GIF WOW", exact: true })).toBeEnabled();
  await expect(page.getByRole("button", { name: "Download animated GIF COOL", exact: true })).toBeEnabled();
  await expect(page.getByRole("button", { name: "Download animated GIF LOVE", exact: true })).toBeEnabled();
  await expect(page.getByRole("button", { name: "Download animated GIF HMM", exact: true })).toBeEnabled();
  await expect(page.getByRole("button", { name: "Download animated GIF SLEEPY", exact: true })).toBeEnabled();
  await expect(page.getByRole("button", { name: "Download animated GIF PARTY", exact: true })).toBeEnabled();
  await expect(page.getByRole("button", { name: "Download animated GIF WIN", exact: true })).toBeEnabled();
  await expect(page.getByRole("button", { name: "Download animated GIF FUNNY", exact: true })).toBeEnabled();
  await expect(page.getByRole("button", { name: "Download animated GIF HEART", exact: true })).toBeEnabled();
  await expect(page.getByRole("button", { name: "Download animated GIF STAR", exact: true })).toBeEnabled();
  await expect(page.getByRole("button", { name: "Download animated GIF LIKE", exact: true })).toBeEnabled();
});
