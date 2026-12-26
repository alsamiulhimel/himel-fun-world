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
