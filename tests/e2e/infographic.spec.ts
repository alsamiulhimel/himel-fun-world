import { readFileSync } from "node:fs";
import { test, expect } from "@playwright/test";

test("creates and downloads an exact 1080×1920 infographic poster", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/tools");
  await page.locator('.tool-link-card[href="/tools/infographic"]').click();
  await expect(page).toHaveURL(/\/tools\/infographic$/);
  await expect(page.getByRole("heading", { name: "ইনফোগ্রাফিক মেকার", exact: true })).toBeVisible();
  await expect(page.getByLabel("ডিজাইনের আকার", { exact: true })).toHaveValue("infographic");
  await expect(page.getByLabel("ডিজাইনের আকার", { exact: true }).locator("option")).toHaveCount(1);
  const printButton = page.getByRole("button", { name: "প্রিন্ট / PDF সংরক্ষণ", exact: true });
  await page.getByLabel("নাম বা শিরোনাম", { exact: true }).fill("আমার ইনফোগ্রাফিক");
  await expect(printButton).toBeDisabled();
  await page.getByRole("button", { name: "ডিজাইন তৈরি করুন", exact: true }).click();
  await expect(page.locator('[data-element-id="social-title"]')).toHaveText("আমার ইনফোগ্রাফিক");
  await expect(printButton).toBeEnabled();
  await page.evaluate(() => {
    window.print = () => { document.documentElement.dataset.printInvoked = "true"; };
  });
  await printButton.click();
  expect(await page.evaluate(() => document.documentElement.dataset.printInvoked)).toBe("true");
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "PNG ডাউনলোড", exact: true }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("himel-infographic.png");
  const path = await download.path();
  expect(path).not.toBeNull();
  const png = readFileSync(path!);
  expect(png.readUInt32BE(16)).toBe(1080);
  expect(png.readUInt32BE(20)).toBe(1920);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Infographic maker", exact: true })).toBeVisible();
  await expect(page.getByRole("textbox", { name: "Chart label 1", exact: true })).toBeVisible();
  await expect(page.getByRole("textbox", { name: "CSV data (three label,value rows)", exact: true })).toBeVisible();
  await expect(page.getByRole("combobox", { name: "Chart type", exact: true })).toHaveValue("bar");
  await expect(page.getByRole("button", { name: "Print / Save PDF", exact: true })).toBeVisible();
});

test("validates and exports a custom three-bar chart", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.goto("/tools/infographic");
  await expect(page.locator('[data-element-id^="social-chart-bar-"]')).toHaveCount(3);
  await page.getByRole("textbox", { name: "চার্ট লেবেল 1", exact: true }).fill("  Alpha  one");
  await page.getByRole("spinbutton", { name: "চার্ট মান 1", exact: true }).fill("0");
  await page.getByRole("spinbutton", { name: "চার্ট মান 2", exact: true }).fill("100");
  await page.getByRole("spinbutton", { name: "চার্ট মান 3", exact: true }).fill("50");
  await page.getByRole("button", { name: "ডিজাইন তৈরি করুন", exact: true }).click();
  await expect(page.locator('[data-element-id="social-chart-label-0"]')).toHaveText("Alpha one");
  await expect(page.locator('[data-element-id="social-chart-bar-0"]')).toHaveCSS("height", "0px");
  await expect(page.locator('[data-element-id="social-chart-bar-1"]')).toHaveCSS("height", "260px");
  await expect(page.locator('[data-element-id="social-chart-bar-2"]')).toHaveCSS("height", "130px");

  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "PNG ডাউনলোড", exact: true }).click();
  const download = await downloadPromise;
  const path = await download.path();
  expect(path).not.toBeNull();
  const png = readFileSync(path!);
  expect(png.readUInt32BE(16)).toBe(1080);
  expect(png.readUInt32BE(20)).toBe(1920);

  await page.getByRole("spinbutton", { name: "চার্ট মান 1", exact: true }).fill("101");
  await page.getByRole("button", { name: "ডিজাইন তৈরি করুন", exact: true }).click();
  await expect(page.locator(".form-error[role='alert']")).toHaveText("তিনটি চার্ট লেবেল (১–১২ অক্ষর) এবং ০–১০০ এর মধ্যে মান দিন");
  await expect(page.getByRole("button", { name: "PNG ডাউনলোড", exact: true })).toBeDisabled();
});

test("loads CSV into the form and preserves the last valid chart on errors", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.goto("/tools/infographic");
  const csv = page.getByRole("textbox", { name: "CSV ডেটা (তিনটি label,value সারি)", exact: true });
  const apply = page.getByRole("button", { name: "CSV ফর্মে বসান", exact: true });
  await csv.fill("Alpha,0\nBeta,100\nGamma,50");
  await apply.click();
  await expect(page.locator(".meme-message[role='status']")).toHaveText("CSV ফর্মে বসানো হয়েছে; প্রিভিউ আপডেট করতে ডিজাইন তৈরি করুন");
  await expect(page.getByRole("textbox", { name: "চার্ট লেবেল 1", exact: true })).toHaveValue("Alpha");
  await expect(page.getByRole("spinbutton", { name: "চার্ট মান 1", exact: true })).toHaveValue("0");
  await expect(page.getByRole("button", { name: "PNG ডাউনলোড", exact: true })).toBeDisabled();
  await page.getByRole("button", { name: "ডিজাইন তৈরি করুন", exact: true }).click();
  await expect(page.locator('[data-element-id="social-chart-bar-0"]')).toHaveCSS("height", "0px");
  await expect(page.locator('[data-element-id="social-chart-bar-1"]')).toHaveCSS("height", "260px");
  await expect(page.locator('[data-element-id="social-chart-bar-2"]')).toHaveCSS("height", "130px");
  await expect(page.getByRole("button", { name: "PNG ডাউনলোড", exact: true })).toBeEnabled();

  await csv.fill("Only,20");
  await apply.click();
  await expect(page.locator(".form-error[role='alert']")).toHaveText("তিনটি চার্ট লেবেল (১–১২ অক্ষর) এবং ০–১০০ এর মধ্যে মান দিন");
  await expect(page.getByRole("textbox", { name: "চার্ট লেবেল 1", exact: true })).toHaveValue("Alpha");
  await expect(page.locator('[data-element-id="social-chart-bar-0"]')).toHaveCSS("height", "0px");
  await expect(page.getByRole("button", { name: "PNG ডাউনলোড", exact: true })).toBeEnabled();
});

test("uses the same CSV data for line and bar chart exports", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/tools/infographic");
  const chartType = page.getByRole("combobox", { name: "চার্টের ধরন", exact: true });
  const pngButton = page.getByRole("button", { name: "PNG ডাউনলোড", exact: true });
  const createButton = page.getByRole("button", { name: "ডিজাইন তৈরি করুন", exact: true });
  await expect(chartType).toHaveValue("bar");
  await chartType.selectOption("line");
  await page.getByRole("textbox", { name: "CSV ডেটা (তিনটি label,value সারি)", exact: true }).fill("Alpha,0\nBeta,100\nGamma,50");
  await page.getByRole("button", { name: "CSV ফর্মে বসান", exact: true }).click();
  await expect(pngButton).toBeDisabled();
  await createButton.click();
  await expect(page.locator('[data-element-id^="social-chart-line-"]')).toHaveCount(2);
  await expect(page.locator('[data-element-id^="social-chart-point-"]')).toHaveCount(3);
  await expect(page.locator('[data-element-id^="social-chart-bar-"]')).toHaveCount(0);
  await expect(page.locator('[data-element-id="social-chart-label-0"]')).toHaveText("Alpha");
  await expect(page.locator('[data-element-id="social-chart-value-1"]')).toHaveText("100%");
  await expect(page.locator('[data-element-id="social-chart-line-0"]')).toHaveCSS("height", "8px");

  const lineDownloadPromise = page.waitForEvent("download");
  await pngButton.click();
  const lineDownload = await lineDownloadPromise;
  const linePath = await lineDownload.path();
  expect(linePath).not.toBeNull();
  const linePng = readFileSync(linePath!);
  expect(linePng.readUInt32BE(16)).toBe(1080);
  expect(linePng.readUInt32BE(20)).toBe(1920);

  await chartType.selectOption("bar");
  await expect(pngButton).toBeDisabled();
  await createButton.click();
  await expect(page.locator('[data-element-id^="social-chart-bar-"]')).toHaveCount(3);
  await expect(page.locator('[data-element-id^="social-chart-line-"]')).toHaveCount(0);
  await expect(page.locator('[data-element-id="social-chart-bar-0"]')).toHaveCSS("height", "0px");
  await expect(page.locator('[data-element-id="social-chart-bar-1"]')).toHaveCSS("height", "260px");
  await expect(page.locator('[data-element-id="social-chart-bar-2"]')).toHaveCSS("height", "130px");
  const barDownloadPromise = page.waitForEvent("download");
  await pngButton.click();
  const barDownload = await barDownloadPromise;
  const barPath = await barDownload.path();
  expect(barPath).not.toBeNull();
  const barPng = readFileSync(barPath!);
  expect(linePng.equals(barPng)).toBe(false);

  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.getByRole("combobox", { name: "Chart type", exact: true })).toHaveValue("bar");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test("uses the same CSV data for horizontal bar chart export", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/tools/infographic");
  const chartType = page.getByRole("combobox", { name: "চার্টের ধরন", exact: true });
  const pngButton = page.getByRole("button", { name: "PNG ডাউনলোড", exact: true });
  await chartType.selectOption("horizontal-bar");
  await page.getByRole("textbox", { name: "CSV ডেটা (তিনটি label,value সারি)", exact: true }).fill("Alpha,0\nBeta,100\nGamma,50");
  await page.getByRole("button", { name: "CSV ফর্মে বসান", exact: true }).click();
  await expect(pngButton).toBeDisabled();
  await page.getByRole("button", { name: "ডিজাইন তৈরি করুন", exact: true }).click();
  await expect(page.locator('[data-element-id^="social-chart-horizontal-track-"]')).toHaveCount(3);
  await expect(page.locator('[data-element-id^="social-chart-horizontal-bar-"]')).toHaveCount(3);
  await expect(page.locator('[data-element-id^="social-chart-bar-"]')).toHaveCount(0);
  await expect(page.locator('[data-element-id^="social-chart-line-"]')).toHaveCount(0);
  await expect(page.locator('[data-element-id="social-chart-label-0"]')).toHaveText("Alpha");
  await expect(page.locator('[data-element-id="social-chart-value-1"]')).toHaveText("100%");
  const widths = await page.locator('[data-element-id^="social-chart-horizontal-bar-"]').evaluateAll((elements) => elements.map((element) => Number.parseFloat(getComputedStyle(element).width)));
  expect(widths[0]).toBe(0);
  expect(Math.abs(widths[1] - 1080 * 0.44)).toBeLessThan(0.02);
  expect(Math.abs(widths[2] - 1080 * 0.44 / 2)).toBeLessThan(0.02);

  const downloadPromise = page.waitForEvent("download");
  await pngButton.click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("himel-infographic.png");
  const path = await download.path();
  expect(path).not.toBeNull();
  const png = readFileSync(path!);
  expect(png.readUInt32BE(16)).toBe(1080);
  expect(png.readUInt32BE(20)).toBe(1920);

  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.getByRole("combobox", { name: "Chart type", exact: true })).toHaveValue("horizontal-bar");
  await expect(page.locator('option[value="horizontal-bar"]')).toHaveText("Horizontal bar chart");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test("uses the same CSV data for lollipop chart export", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/tools/infographic");
  const chartType = page.getByRole("combobox", { name: "চার্টের ধরন", exact: true });
  const pngButton = page.getByRole("button", { name: "PNG ডাউনলোড", exact: true });
  await chartType.selectOption("lollipop");
  await page.getByRole("textbox", { name: "CSV ডেটা (তিনটি label,value সারি)", exact: true }).fill("Alpha,0\nBeta,100\nGamma,50");
  await page.getByRole("button", { name: "CSV ফর্মে বসান", exact: true }).click();
  await expect(pngButton).toBeDisabled();
  await page.getByRole("button", { name: "ডিজাইন তৈরি করুন", exact: true }).click();
  await expect(page.locator('[data-element-id^="social-chart-lollipop-stem-"]')).toHaveCount(3);
  await expect(page.locator('[data-element-id^="social-chart-lollipop-dot-"]')).toHaveCount(3);
  await expect(page.locator('[data-element-id^="social-chart-bar-"]')).toHaveCount(0);
  await expect(page.locator('[data-element-id^="social-chart-line-"]')).toHaveCount(0);
  await expect(page.locator('[data-element-id^="social-chart-horizontal-bar-"]')).toHaveCount(0);
  await expect(page.locator('[data-element-id="social-chart-lollipop-stem-0"]')).toHaveCSS("height", "0px");
  await expect(page.locator('[data-element-id="social-chart-lollipop-stem-1"]')).toHaveCSS("height", "260px");
  await expect(page.locator('[data-element-id="social-chart-lollipop-stem-2"]')).toHaveCSS("height", "130px");
  await expect(page.locator('[data-element-id="social-chart-lollipop-dot-1"]')).toHaveCSS("width", "36px");
  await expect(page.locator('[data-element-id="social-chart-lollipop-dot-1"]')).toHaveCSS("height", "36px");
  await expect(page.locator('[data-element-id="social-chart-label-0"]')).toHaveText("Alpha");
  await expect(page.locator('[data-element-id="social-chart-value-1"]')).toHaveText("100%");

  const downloadPromise = page.waitForEvent("download");
  await pngButton.click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("himel-infographic.png");
  const path = await download.path();
  expect(path).not.toBeNull();
  const png = readFileSync(path!);
  expect(png.readUInt32BE(16)).toBe(1080);
  expect(png.readUInt32BE(20)).toBe(1920);

  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.getByRole("combobox", { name: "Chart type", exact: true })).toHaveValue("lollipop");
  await expect(page.locator('option[value="lollipop"]')).toHaveText("Lollipop chart");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test("uses the same CSV data for dot-plot export", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/tools/infographic");
  const chartType = page.getByRole("combobox", { name: "চার্টের ধরন", exact: true });
  const pngButton = page.getByRole("button", { name: "PNG ডাউনলোড", exact: true });
  await chartType.selectOption("dot");
  await page.getByRole("textbox", { name: "CSV ডেটা (তিনটি label,value সারি)", exact: true }).fill("Alpha,0\nBeta,100\nGamma,50");
  await page.getByRole("button", { name: "CSV ফর্মে বসান", exact: true }).click();
  await expect(pngButton).toBeDisabled();
  await page.getByRole("button", { name: "ডিজাইন তৈরি করুন", exact: true }).click();
  await expect(page.locator('[data-element-id^="social-chart-dot-"]')).toHaveCount(3);
  await expect(page.locator('[data-element-id^="social-chart-bar-"]')).toHaveCount(0);
  await expect(page.locator('[data-element-id^="social-chart-line-"]')).toHaveCount(0);
  await expect(page.locator('[data-element-id^="social-chart-horizontal-bar-"]')).toHaveCount(0);
  await expect(page.locator('[data-element-id^="social-chart-lollipop-"]')).toHaveCount(0);
  await expect(page.locator('[data-element-id^="social-chart-point-"]')).toHaveCount(0);
  await expect(page.locator('[data-element-id="social-chart-dot-0"]')).toHaveCSS("width", "40px");
  await expect(page.locator('[data-element-id="social-chart-dot-0"]')).toHaveCSS("height", "40px");
  await expect(page.locator('[data-element-id="social-chart-dot-1"]')).toHaveCSS("top", "1490px");
  await expect(page.locator('[data-element-id="social-chart-dot-2"]')).toHaveCSS("top", "1620px");
  await expect(page.locator('[data-element-id="social-chart-label-0"]')).toHaveText("Alpha");
  await expect(page.locator('[data-element-id="social-chart-value-1"]')).toHaveText("100%");

  const downloadPromise = page.waitForEvent("download");
  await pngButton.click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("himel-infographic.png");
  const path = await download.path();
  expect(path).not.toBeNull();
  const png = readFileSync(path!);
  expect(png.readUInt32BE(16)).toBe(1080);
  expect(png.readUInt32BE(20)).toBe(1920);

  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.getByRole("combobox", { name: "Chart type", exact: true })).toHaveValue("dot");
  await expect(page.locator('option[value="dot"]')).toHaveText("Dot plot");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test("uses the same CSV data for step-chart export", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/tools/infographic");
  const chartType = page.getByRole("combobox", { name: "চার্টের ধরন", exact: true });
  const pngButton = page.getByRole("button", { name: "PNG ডাউনলোড", exact: true });
  await chartType.selectOption("step");
  await page.getByRole("textbox", { name: "CSV ডেটা (তিনটি label,value সারি)", exact: true }).fill("Alpha,0\nBeta,100\nGamma,50");
  await page.getByRole("button", { name: "CSV ফর্মে বসান", exact: true }).click();
  await expect(pngButton).toBeDisabled();
  await page.getByRole("button", { name: "ডিজাইন তৈরি করুন", exact: true }).click();
  await expect(page.locator('[data-element-id^="social-chart-step-horizontal-"]')).toHaveCount(2);
  await expect(page.locator('[data-element-id^="social-chart-step-vertical-"]')).toHaveCount(2);
  await expect(page.locator('[data-element-id^="social-chart-step-point-"]')).toHaveCount(3);
  await expect(page.locator('[data-element-id^="social-chart-bar-"]')).toHaveCount(0);
  await expect(page.locator('[data-element-id^="social-chart-line-"]')).toHaveCount(0);
  await expect(page.locator('[data-element-id^="social-chart-dot-"]')).toHaveCount(0);
  await expect(page.locator('[data-element-id^="social-chart-lollipop-"]')).toHaveCount(0);
  await expect(page.locator('[data-element-id="social-chart-step-horizontal-0"]')).toHaveCSS("width", "270px");
  await expect(page.locator('[data-element-id="social-chart-step-horizontal-0"]')).toHaveCSS("height", "8px");
  await expect(page.locator('[data-element-id="social-chart-step-horizontal-0"]')).toHaveCSS("top", "1750px");
  await expect(page.locator('[data-element-id="social-chart-step-vertical-0"]')).toHaveCSS("height", "260px");
  await expect(page.locator('[data-element-id="social-chart-step-vertical-0"]')).toHaveCSS("top", "1620px");
  await expect(page.locator('[data-element-id="social-chart-step-vertical-1"]')).toHaveCSS("height", "130px");
  await expect(page.locator('[data-element-id="social-chart-step-vertical-1"]')).toHaveCSS("top", "1555px");
  await expect(page.locator('[data-element-id="social-chart-label-0"]')).toHaveText("Alpha");
  await expect(page.locator('[data-element-id="social-chart-value-1"]')).toHaveText("100%");

  const downloadPromise = page.waitForEvent("download");
  await pngButton.click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("himel-infographic.png");
  const path = await download.path();
  expect(path).not.toBeNull();
  const png = readFileSync(path!);
  expect(png.readUInt32BE(16)).toBe(1080);
  expect(png.readUInt32BE(20)).toBe(1920);

  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.getByRole("combobox", { name: "Chart type", exact: true })).toHaveValue("step");
  await expect(page.locator('option[value="step"]')).toHaveText("Step chart");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test("uses the same CSV data for combo-chart export", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/tools/infographic");
  const chartType = page.getByRole("combobox", { name: "চার্টের ধরন", exact: true });
  const pngButton = page.getByRole("button", { name: "PNG ডাউনলোড", exact: true });
  await chartType.selectOption("combo");
  await page.getByRole("textbox", { name: "CSV ডেটা (তিনটি label,value সারি)", exact: true }).fill("Alpha,0\nBeta,100\nGamma,50");
  await page.getByRole("button", { name: "CSV ফর্মে বসান", exact: true }).click();
  await expect(pngButton).toBeDisabled();
  await page.getByRole("button", { name: "ডিজাইন তৈরি করুন", exact: true }).click();
  await expect(page.locator('[data-element-id^="social-chart-bar-"]')).toHaveCount(3);
  await expect(page.locator('[data-element-id^="social-chart-line-"]')).toHaveCount(2);
  await expect(page.locator('[data-element-id^="social-chart-point-"]')).toHaveCount(3);
  await expect(page.locator('[data-element-id="social-chart-bar-0"]')).toHaveCSS("height", "0px");
  await expect(page.locator('[data-element-id="social-chart-bar-1"]')).toHaveCSS("height", "260px");
  await expect(page.locator('[data-element-id="social-chart-bar-2"]')).toHaveCSS("height", "130px");
  await expect(page.locator('[data-element-id="social-chart-line-0"]')).toHaveCSS("height", "8px");
  await expect(page.locator('[data-element-id="social-chart-point-1"]')).toHaveCSS("top", "1490px");
  await expect(page.locator('[data-element-id="social-chart-label-0"]')).toHaveText("Alpha");
  await expect(page.locator('[data-element-id="social-chart-value-1"]')).toHaveText("100%");

  const downloadPromise = page.waitForEvent("download");
  await pngButton.click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("himel-infographic.png");
  const path = await download.path();
  expect(path).not.toBeNull();
  const png = readFileSync(path!);
  expect(png.readUInt32BE(16)).toBe(1080);
  expect(png.readUInt32BE(20)).toBe(1920);

  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.getByRole("combobox", { name: "Chart type", exact: true })).toHaveValue("combo");
  await expect(page.locator('option[value="combo"]')).toHaveText("Combo chart");
  await expect(page.getByText(/validated three-point.*combo or funnel chart/)).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test("uses the same CSV data for centered funnel chart export", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/tools/infographic");
  const chartType = page.getByRole("combobox", { name: "চার্টের ধরন", exact: true });
  const pngButton = page.getByRole("button", { name: "PNG ডাউনলোড", exact: true });
  await chartType.selectOption("funnel");
  await page.getByRole("textbox", { name: "CSV ডেটা (তিনটি label,value সারি)", exact: true }).fill("Alpha,0\nBeta,100\nGamma,50");
  await page.getByRole("button", { name: "CSV ফর্মে বসান", exact: true }).click();
  await expect(pngButton).toBeDisabled();
  await page.getByRole("button", { name: "ডিজাইন তৈরি করুন", exact: true }).click();
  await expect(page.locator('[data-element-id^="social-chart-funnel-track-"]')).toHaveCount(3);
  await expect(page.locator('[data-element-id^="social-chart-funnel-bar-"]')).toHaveCount(3);
  await expect(page.locator('[data-element-id^="social-chart-bar-"]')).toHaveCount(0);
  await expect(page.locator('[data-element-id^="social-chart-horizontal-bar-"]')).toHaveCount(0);
  const bars = page.locator('[data-element-id^="social-chart-funnel-bar-"]');
  const widths = await bars.evaluateAll((elements) => elements.map((element) => Number.parseFloat(getComputedStyle(element).width)));
  expect(widths[0]).toBe(0);
  expect(Math.abs(widths[1] - 1080 * 0.76)).toBeLessThan(0.02);
  expect(Math.abs(widths[2] - 1080 * 0.76 / 2)).toBeLessThan(0.02);
  const centers = await bars.evaluateAll((elements) => elements.map((element) => Number.parseFloat(getComputedStyle(element).left)));
  expect(centers).toEqual([540, 540, 540]);
  await expect(page.locator('[data-element-id="social-chart-label-0"]')).toHaveText("Alpha");
  await expect(page.locator('[data-element-id="social-chart-label-0"]')).toHaveCSS("top", "1618px");
  await expect(page.locator('[data-element-id="social-chart-value-1"]')).toHaveText("100%");

  const downloadPromise = page.waitForEvent("download");
  await pngButton.click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("himel-infographic.png");
  const path = await download.path();
  expect(path).not.toBeNull();
  const png = readFileSync(path!);
  expect(png.readUInt32BE(16)).toBe(1080);
  expect(png.readUInt32BE(20)).toBe(1920);

  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.getByRole("combobox", { name: "Chart type", exact: true })).toHaveValue("funnel");
  await expect(page.locator('option[value="funnel"]')).toHaveText("Funnel chart");
  await expect(page.getByText(/validated three-point.*funnel chart/)).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test("downloads and plays a local silent WebM animation without changing the chart", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.goto("/tools/infographic");
  await page.getByLabel("নাম বা শিরোনাম", { exact: true }).fill("ANIMATED INFOGRAPHIC");
  const webmButton = page.getByRole("button", { name: "অ্যানিমেটেড WebM ডাউনলোড", exact: true });
  await expect(webmButton).toBeDisabled();
  await page.getByRole("button", { name: "ডিজাইন তৈরি করুন", exact: true }).click();
  await expect(webmButton).toBeEnabled();
  await expect(page.locator('[data-element-id^="social-chart-bar-"]')).toHaveCount(3);
  const downloadPromise = page.waitForEvent("download");
  await webmButton.click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("himel-infographic.webm");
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
  expect(playback.height).toBe(1920);
  expect(playback.currentTime).toBeGreaterThan(0);
  expect(playback.paused).toBe(false);
  await expect(page.locator(".meme-message[role='status']")).toHaveText("অ্যানিমেটেড WebM ডাউনলোড হয়েছে");
  await expect(page.locator('[data-element-id^="social-chart-bar-"]')).toHaveCount(3);
});

test("prints only the infographic as one custom-size PDF", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.goto("/tools/infographic");
  await page.getByLabel("নাম বা শিরোনাম", { exact: true }).fill("PRINT READY INFOGRAPHIC");
  await page.getByRole("button", { name: "ডিজাইন তৈরি করুন", exact: true }).click();
  await page.emulateMedia({ media: "print" });
  await expect(page.locator(".site-header")).toBeHidden();
  await expect(page.locator(".site-footer")).toBeHidden();
  await expect(page.locator(".page-heading")).toBeHidden();
  await expect(page.locator(".meme-controls")).toBeHidden();
  await expect(page.locator(".meme-downloads")).toBeHidden();
  await expect(page.locator(".social-preview > h2")).toBeHidden();
  await expect(page.locator(".social-preview")).toBeVisible();
  await expect(page.locator('[data-element-id="social-title"]')).toHaveText("PRINT READY INFOGRAPHIC");
  await expect(page.locator('[data-element-id="social-title"]')).toBeVisible();
  await expect(page.locator(".social-preview .poster-outer")).toHaveCSS("width", "1080px");
  await expect(page.locator(".social-preview .poster-outer")).toHaveCSS("height", "1920px");
  await expect(page.locator(".poster-canvas")).toHaveCSS("transform", "matrix(1, 0, 0, 1, 0, 0)");

  const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true });
  expect(pdf.subarray(0, 5).toString()).toBe("%PDF-");
  const source = pdf.toString("latin1");
  expect(source.match(/\/Type\s*\/Page\b/g) ?? []).toHaveLength(1);
  const mediaBoxes = [...source.matchAll(/\/MediaBox\s*\[\s*0\s+0\s+([\d.]+)\s+([\d.]+)\s*\]/g)];
  expect(mediaBoxes).toHaveLength(1);
  const width = Number(mediaBoxes[0][1]);
  const height = Number(mediaBoxes[0][2]);
  expect(Math.abs(width - 810)).toBeLessThan(2);
  expect(Math.abs(height - 1440)).toBeLessThan(2);
});
