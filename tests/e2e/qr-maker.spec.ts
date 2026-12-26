import { readFileSync } from "node:fs";
import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
});

test("generates and downloads a QR PNG with selected options", async ({ page }) => {
  await page.goto("/tools/qr-maker");
  await page.getByRole("textbox", { name: "QR-এ যা রাখবেন", exact: true }).fill("https://example.com/hello");
  await page.getByLabel("ছবির আকার (px)", { exact: true }).fill("320");
  await page.getByLabel("মার্জিন", { exact: true }).fill("2");
  await page.getByLabel("এরর কারেকশন", { exact: true }).selectOption("Q");
  await page.getByRole("button", { name: "QR তৈরি করুন", exact: true }).click();
  const image = page.getByTestId("qr-image");
  await expect(image).toBeVisible();
  await expect(image).toHaveJSProperty("naturalWidth", 320);
  await expect(image).toHaveJSProperty("naturalHeight", 320);
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("link", { name: "QR ডাউনলোড করুন", exact: true }).click();
  expect((await downloadPromise).suggestedFilename()).toBe("himel-qr.png");
});

test("reopens, generates and downloads a PNG offline after an online revisit", async ({ page, context }) => {
  await page.goto("/tools/qr-maker");
  test.skip(await page.locator('script[src*="_browser_dev_hmr-client_"]').count() > 0, "Offline reload requires the production server");
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
  await page.reload();
  await expect(page.getByRole("heading", { name: "QR কোড মেকার", exact: true })).toBeVisible();

  await context.setOffline(true);
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: "QR কোড মেকার", exact: true })).toBeVisible();
  await expect(page.locator(".tool-note")).toContainText("অফলাইনে কাজ করে");
  await page.getByRole("textbox", { name: "QR-এ যা রাখবেন", exact: true }).fill("https://example.com/offline");
  await page.getByLabel("ছবির আকার (px)", { exact: true }).fill("320");
  await page.getByRole("button", { name: "QR তৈরি করুন", exact: true }).click();
  const image = page.getByTestId("qr-image");
  await expect(image).toBeVisible();
  await expect(image).toHaveJSProperty("naturalWidth", 320);
  await expect(image).toHaveJSProperty("naturalHeight", 320);

  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("link", { name: "QR ডাউনলোড করুন", exact: true }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("himel-qr.png");
  const path = await download.path();
  expect(path).not.toBeNull();
  const png = readFileSync(path!);
  expect(png.subarray(0, 8).toString("hex")).toBe("89504e470d0a1a0a");
  expect(png.readUInt32BE(16)).toBe(320);
  expect(png.readUInt32BE(20)).toBe(320);
  await context.setOffline(false);
});

test("prints only the generated QR as one A4 portrait PDF", async ({ page }) => {
  await page.goto("/tools/qr-maker");
  await page.getByLabel("ছবির আকার (px)", { exact: true }).fill("320");
  await page.getByLabel("মার্জিন", { exact: true }).fill("2");
  await page.getByLabel("এরর কারেকশন", { exact: true }).selectOption("Q");
  await page.getByRole("button", { name: "QR তৈরি করুন", exact: true }).click();
  const image = page.getByTestId("qr-image");
  await expect(image).toBeVisible();
  await expect(image).toHaveJSProperty("naturalWidth", 320);
  await expect(image).toHaveJSProperty("naturalHeight", 320);
  const printButton = page.getByRole("button", { name: "প্রিন্ট / PDF সংরক্ষণ", exact: true });
  await page.evaluate(() => {
    window.print = () => { document.documentElement.dataset.printInvoked = "true"; };
  });
  await printButton.click();
  expect(await page.evaluate(() => document.documentElement.dataset.printInvoked)).toBe("true");

  await page.emulateMedia({ media: "print" });
  await expect(page.locator(".site-header")).toBeHidden();
  await expect(page.locator(".site-footer")).toBeHidden();
  await expect(page.locator(".qr-form")).toBeHidden();
  await expect(page.locator(".qr-card > .tool-note")).toBeHidden();
  await expect(page.getByRole("link", { name: "QR ডাউনলোড করুন", exact: true })).toBeHidden();
  await expect(printButton).toBeHidden();
  await expect(page.getByTestId("qr-result")).toBeVisible();
  await expect(image).toBeVisible();
  await expect(image).toHaveCSS("width", "320px");
  await expect(image).toHaveCSS("height", "320px");

  const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true });
  expect(pdf.subarray(0, 5).toString()).toBe("%PDF-");
  const source = pdf.toString("latin1");
  expect(source.match(/\/Type\s*\/Page\b/g) ?? []).toHaveLength(1);
  const mediaBoxes = [...source.matchAll(/\/MediaBox\s*\[\s*0\s+0\s+([\d.]+)\s+([\d.]+)\s*\]/g)];
  expect(mediaBoxes).toHaveLength(1);
  expect(Math.abs(Number(mediaBoxes[0][1]) - 595.28)).toBeLessThan(2);
  expect(Math.abs(Number(mediaBoxes[0][2]) - 841.89)).toBeLessThan(2);

  await page.emulateMedia({ media: "screen" });
  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.getByRole("button", { name: "Print / Save PDF", exact: true })).toBeVisible();
});

test("requires QR content", async ({ page }) => {
  await page.goto("/tools/qr-maker");
  await page.getByRole("textbox", { name: "QR-এ যা রাখবেন", exact: true }).fill("   ");
  await page.getByRole("button", { name: "QR তৈরি করুন", exact: true }).click();
  await expect(page.locator(".form-error[role='alert']")).toHaveText("QR-এর জন্য কিছু লিখুন");
  await expect(page.getByTestId("qr-result")).toHaveCount(0);
});

test("validates image size and clears a stale result after edits", async ({ page }) => {
  await page.goto("/tools/qr-maker");
  await page.getByRole("button", { name: "QR তৈরি করুন", exact: true }).click();
  await expect(page.getByTestId("qr-image")).toBeVisible();
  await page.getByLabel("ছবির আকার (px)", { exact: true }).fill("100");
  await expect(page.getByTestId("qr-result")).toHaveCount(0);
  await page.getByRole("button", { name: "QR তৈরি করুন", exact: true }).click();
  await expect(page.locator(".form-error[role='alert']")).toHaveText("QR-এর আকার 128–1024 px-এর মধ্যে পূর্ণ সংখ্যা দিন");
});
