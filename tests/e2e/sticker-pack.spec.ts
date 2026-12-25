import { readFileSync } from "node:fs";
import { test, expect } from "@playwright/test";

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

test("animates only the LOL preview and respects reduced motion", async ({ page }) => {
  await page.goto("/tools/sticker-pack");
  const lolEmoji = page.locator('[data-sticker-id="lol"] .sticker-preview span');
  const wowEmoji = page.locator('[data-sticker-id="wow"] .sticker-preview span');
  await expect(lolEmoji).toHaveCSS("animation-name", "sticker-preview-bob");
  await expect(lolEmoji).toHaveCSS("animation-duration", "1.6s");
  await expect(wowEmoji).toHaveCSS("animation-name", "none");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(lolEmoji).toHaveCSS("animation-name", "none");
  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.locator(".sticker-page > .tool-note")).toContainText("animated GIF export is not included yet");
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
});
