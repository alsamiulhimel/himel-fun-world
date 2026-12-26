import { readFileSync } from "node:fs";
import { test, expect } from "@playwright/test";

test("creates and downloads an exact A4-portrait invoice with calculated totals and versioned backup JSON", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/tools");
  await page.locator('.tool-link-card[href="/tools/invoice-maker"]').click();
  await expect(page).toHaveURL(/\/tools\/invoice-maker$/);
  await expect(page.getByRole("heading", { name: "ইনভয়েস মেকার", exact: true })).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "http://127.0.0.1:3000/tools/invoice-maker");
  const printButton = page.getByRole("button", { name: "প্রিন্ট / PDF সংরক্ষণ", exact: true });
  const backupButton = page.getByRole("button", { name: "ব্যাকআপ JSON ডাউনলোড", exact: true });

  await page.getByLabel("ইনভয়েস নম্বর", { exact: true }).fill("INV-42");
  await page.getByLabel("ইনভয়েসের তারিখ", { exact: true }).fill("2026-02-28");
  await page.getByRole("textbox", { name: "আপনার ব্যবসা ও ঠিকানা", exact: true }).fill("আমার ব্যবসা\nঢাকা");
  await page.getByRole("textbox", { name: "গ্রাহক ও ঠিকানা", exact: true }).fill("আমার গ্রাহক\nচট্টগ্রাম");
  await page.getByRole("textbox", { name: "পণ্যের বিবরণ 1", exact: true }).fill("লোগো ডিজাইন");
  await page.getByRole("textbox", { name: "পরিমাণ 1", exact: true }).fill("2");
  await page.getByRole("textbox", { name: "একক মূল্য (BDT) 1", exact: true }).fill("1500.50");
  await page.getByRole("textbox", { name: "পণ্যের বিবরণ 2", exact: true }).fill("ব্যানার");
  await page.getByRole("textbox", { name: "পরিমাণ 2", exact: true }).fill("1");
  await page.getByRole("textbox", { name: "একক মূল্য (BDT) 2", exact: true }).fill("499.50");
  await expect(printButton).toBeDisabled();
  await expect(backupButton).toBeDisabled();
  await page.getByRole("button", { name: "ইনভয়েস তৈরি করুন", exact: true }).click();
  await expect(printButton).toBeEnabled();
  await expect(backupButton).toBeEnabled();
  await expect(page.locator('[data-element-id="invoice-number"]')).toHaveText("INV-42");
  await expect(page.locator('[data-element-id="invoice-date"]')).toHaveText("তারিখ: 2026-02-28");
  await expect(page.locator('[data-element-id="invoice-seller"]')).toHaveText("আমার ব্যবসা\nঢাকা");
  await expect(page.locator('[data-element-id="invoice-customer"]')).toHaveText("আমার গ্রাহক\nচট্টগ্রাম");
  await expect(page.locator('[data-element-id="invoice-item-total-0"]')).toHaveText("BDT 3001.00");
  await expect(page.locator('[data-element-id="invoice-item-total-1"]')).toHaveText("BDT 499.50");
  await expect(page.locator('[data-element-id="invoice-subtotal"]')).toHaveText("BDT 3500.50");
  await expect(page.locator('[data-element-id="invoice-total"]')).toHaveText("BDT 3500.50");
  await expect(page.locator('[data-element-id="invoice-item-description-2"]')).toHaveCount(0);

  await page.evaluate(() => {
    window.print = () => { document.documentElement.dataset.printInvoked = "true"; };
  });
  await printButton.click();
  expect(await page.evaluate(() => document.documentElement.dataset.printInvoked)).toBe("true");

  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "PNG ডাউনলোড", exact: true }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("himel-invoice.png");
  const path = await download.path();
  expect(path).not.toBeNull();
  const png = readFileSync(path!);
  expect(png.readUInt32BE(16)).toBe(1240);
  expect(png.readUInt32BE(20)).toBe(1754);

  const backupPromise = page.waitForEvent("download");
  await backupButton.click();
  const backupDownload = await backupPromise;
  expect(backupDownload.suggestedFilename()).toBe("himel-invoice-backup.json");
  const backupPath = await backupDownload.path();
  expect(backupPath).not.toBeNull();
  expect(JSON.parse(readFileSync(backupPath!, "utf8"))).toEqual({
    format: "himel-invoice-backup",
    version: 1,
    input: {
      invoiceNumber: "INV-42",
      invoiceDate: "2026-02-28",
      seller: "আমার ব্যবসা\nঢাকা",
      customer: "আমার গ্রাহক\nচট্টগ্রাম",
      items: [
        { description: "লোগো ডিজাইন", quantity: "2", unitPrice: "1500.50" },
        { description: "ব্যানার", quantity: "1", unitPrice: "499.50" },
        { description: "", quantity: "", unitPrice: "" },
      ],
    },
  });
  await expect(page.locator(".meme-message[role='status']")).toHaveText("ইনভয়েস ব্যাকআপ JSON ডাউনলোড হয়েছে");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Invoice maker", exact: true })).toBeVisible();
  await expect(page.getByLabel("Invoice number", { exact: true })).toHaveValue("INV-42");
  await expect(page.getByRole("textbox", { name: "Item description 1", exact: true })).toHaveValue("লোগো ডিজাইন");
  await expect(page.getByRole("button", { name: "Print / Save PDF", exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Download backup JSON", exact: true })).toBeVisible();
});

test("restores valid local backup JSON and rejects invalid files without replacing the invoice", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.goto("/tools/invoice-maker");
  await page.setViewportSize({ width: 390, height: 844 });
  const numberInput = page.getByLabel("ইনভয়েস নম্বর", { exact: true });
  const fileInput = page.getByTestId("invoice-backup-input");
  await numberInput.fill("Current");
  await page.getByRole("button", { name: "ইনভয়েস তৈরি করুন", exact: true }).click();
  await numberInput.fill("Unsaved");
  await expect(page.locator(".meme-dirty[role='status']")).toBeVisible();
  await expect(fileInput).toBeEnabled();
  await expect(fileInput).toHaveAttribute("accept", "application/json,.json");

  const restoredInput = {
    invoiceNumber: "  INV-RESTORED  ",
    invoiceDate: "2026-03-01",
    seller: "Restored Seller\nDhaka",
    customer: "Restored Client\nChattogram",
    items: [
      { description: "  Restored   design  ", quantity: "2", unitPrice: "1250.50" },
      { description: "Second item", quantity: "1", unitPrice: "100.00" },
    ],
  };
  const validFile = {
    name: "invoice-backup.json",
    mimeType: "application/json",
    buffer: Buffer.from(JSON.stringify({ format: "himel-invoice-backup", version: 1, input: restoredInput })),
  };
  let cancelMessage = "";
  const cancelled = new Promise<void>((resolve) => {
    page.once("dialog", (dialog) => {
      cancelMessage = dialog.message();
      void dialog.dismiss().then(resolve);
    });
  });
  await fileInput.setInputFiles(validFile);
  await cancelled;
  await expect(fileInput).toHaveValue("");
  expect(cancelMessage).toBe("এই ব্যাকআপ দিয়ে বর্তমান ইনভয়েসটি প্রতিস্থাপন করবেন?");
  await expect(numberInput).toHaveValue("Unsaved");
  await expect(page.locator(".meme-dirty[role='status']")).toBeVisible();

  const accepted = new Promise<void>((resolve) => {
    page.once("dialog", (dialog) => void dialog.accept().then(resolve));
  });
  await fileInput.setInputFiles(validFile);
  await accepted;
  await expect(numberInput).toHaveValue("  INV-RESTORED  ");
  await expect(page.getByLabel("ইনভয়েসের তারিখ", { exact: true })).toHaveValue("2026-03-01");
  await expect(page.getByRole("textbox", { name: "আপনার ব্যবসা ও ঠিকানা", exact: true })).toHaveValue("Restored Seller\nDhaka");
  await expect(page.getByRole("textbox", { name: "গ্রাহক ও ঠিকানা", exact: true })).toHaveValue("Restored Client\nChattogram");
  await expect(page.getByRole("textbox", { name: "পণ্যের বিবরণ 1", exact: true })).toHaveValue("  Restored   design  ");
  await expect(page.locator(".invoice-item-row")).toHaveCount(3);
  await expect(page.getByRole("textbox", { name: "পণ্যের বিবরণ 3", exact: true })).toHaveValue("");
  await expect(page.getByRole("textbox", { name: "পরিমাণ 3", exact: true })).toHaveValue("");
  await expect(page.getByRole("textbox", { name: "একক মূল্য (BDT) 3", exact: true })).toHaveValue("");
  await expect(page.locator('[data-element-id="invoice-number"]')).toHaveText("INV-RESTORED");
  await expect(page.locator('[data-element-id="invoice-item-description-0"]')).toHaveText("Restored design");
  await expect(page.locator('[data-element-id="invoice-item-total-0"]')).toHaveText("BDT 2501.00");
  await expect(page.locator('[data-element-id="invoice-item-total-1"]')).toHaveText("BDT 100.00");
  await expect(page.locator('[data-element-id="invoice-total"]')).toHaveText("BDT 2601.00");
  await expect(page.locator(".meme-dirty[role='status']")).toHaveCount(0);
  await expect(page.locator(".meme-message[role='status']")).toHaveText("ইনভয়েস ব্যাকআপ পুনরুদ্ধার হয়েছে");
  await expect(fileInput).toHaveValue("");

  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "ব্যাকআপ JSON ডাউনলোড", exact: true }).click();
  const download = await downloadPromise;
  const path = await download.path();
  expect(path).not.toBeNull();
  expect(JSON.parse(readFileSync(path!, "utf8"))).toEqual({
    format: "himel-invoice-backup",
    version: 1,
    input: { ...restoredInput, items: [...restoredInput.items, { description: "", quantity: "", unitPrice: "" }] },
  });

  const invalidFiles = [
    { name: "version.json", mimeType: "application/json", buffer: Buffer.from(JSON.stringify({ format: "himel-invoice-backup", version: 2, input: restoredInput })) },
    { name: "broken.json", mimeType: "application/json", buffer: Buffer.from("not-json") },
    { name: "invalid-item.json", mimeType: "application/json", buffer: Buffer.from(JSON.stringify({ format: "himel-invoice-backup", version: 1, input: { ...restoredInput, items: [{ description: "Bad", quantity: "0", unitPrice: "100" }] } })) },
    { name: "large.json", mimeType: "application/json", buffer: Buffer.alloc(64 * 1024 + 1) },
  ];
  for (const file of invalidFiles) {
    await fileInput.setInputFiles(file);
    await expect(page.locator(".form-error[role='alert']")).toHaveText("৬৪ KB পর্যন্ত একটি বৈধ Himel ইনভয়েস ব্যাকআপ JSON ফাইল বাছুন।");
    await expect(fileInput).toHaveValue("");
    await expect(numberInput).toHaveValue("  INV-RESTORED  ");
    await expect(page.locator('[data-element-id="invoice-total"]')).toHaveText("BDT 2601.00");
  }

  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.getByLabel("Restore backup JSON", { exact: true })).toBeVisible();
  await expect(page.locator(".slide-history-note").last()).toContainText("never uploaded");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test("reopens, creates and exports backup offline after an online revisit", async ({ page, context }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.goto("/tools/invoice-maker");
  test.skip(await page.locator('script[src*="_browser_dev_hmr-client_"]').count() > 0, "Offline reload requires the production server");
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
  await page.reload();
  await expect(page.getByRole("heading", { name: "ইনভয়েস মেকার", exact: true })).toBeVisible();

  await context.setOffline(true);
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: "ইনভয়েস মেকার", exact: true })).toBeVisible();
  await expect(page.locator(".slide-history-note").last()).toContainText("অফলাইনে কাজ করে");
  await page.getByLabel("ইনভয়েস নম্বর", { exact: true }).fill("OFFLINE-42");
  await page.getByRole("button", { name: "ইনভয়েস তৈরি করুন", exact: true }).click();
  await expect(page.locator('[data-element-id="invoice-number"]')).toHaveText("OFFLINE-42");
  await expect(page.locator('[data-element-id="invoice-total"]')).toHaveText("BDT 5000.00");

  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "ব্যাকআপ JSON ডাউনলোড", exact: true }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("himel-invoice-backup.json");
  const path = await download.path();
  expect(path).not.toBeNull();
  const backup = JSON.parse(readFileSync(path!, "utf8"));
  expect(backup.format).toBe("himel-invoice-backup");
  expect(backup.version).toBe(1);
  expect(backup.input.invoiceNumber).toBe("OFFLINE-42");
  expect(backup.input.items).toHaveLength(3);
  await expect(page.locator(".meme-message[role='status']")).toHaveText("ইনভয়েস ব্যাকআপ JSON ডাউনলোড হয়েছে");
  await context.setOffline(false);
});

test("prints only the invoice as one A4-portrait PDF", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.goto("/tools/invoice-maker");
  await page.getByLabel("ইনভয়েস নম্বর", { exact: true }).fill("PRINT-READY-42");
  await page.getByRole("button", { name: "ইনভয়েস তৈরি করুন", exact: true }).click();
  await page.emulateMedia({ media: "print" });
  await expect(page.locator(".site-header")).toBeHidden();
  await expect(page.locator(".site-footer")).toBeHidden();
  await expect(page.locator(".meme-controls")).toBeHidden();
  await expect(page.locator(".meme-downloads")).toBeHidden();
  await expect(page.locator(".social-preview > h2")).toBeHidden();
  await expect(page.locator(".social-preview")).toBeVisible();
  await expect(page.locator('[data-element-id="invoice-number"]')).toHaveText("PRINT-READY-42");
  await expect(page.locator('[data-element-id="invoice-seller"]')).toBeVisible();
  await expect(page.locator('[data-element-id="invoice-customer"]')).toBeVisible();
  await expect(page.locator('[data-element-id="invoice-item-description-0"]')).toBeVisible();
  await expect(page.locator('[data-element-id="invoice-total"]')).toHaveText("BDT 5000.00");

  const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true });
  expect(pdf.subarray(0, 5).toString()).toBe("%PDF-");
  const source = pdf.toString("latin1");
  expect(source.match(/\/Type\s*\/Page\b/g) ?? []).toHaveLength(1);
  const mediaBoxes = [...source.matchAll(/\/MediaBox\s*\[\s*0\s+0\s+([\d.]+)\s+([\d.]+)\s*\]/g)];
  expect(mediaBoxes).toHaveLength(1);
  const width = Number(mediaBoxes[0][1]);
  const height = Number(mediaBoxes[0][2]);
  expect(width).toBeLessThan(height);
  expect(Math.abs(width - 595.28)).toBeLessThan(2);
  expect(Math.abs(height - 841.89)).toBeLessThan(2);
});

test("rejects invalid line items without replacing the last valid preview", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.goto("/tools/invoice-maker");
  const quantity = page.getByRole("textbox", { name: "পরিমাণ 1", exact: true });
  const price = page.getByRole("textbox", { name: "একক মূল্য (BDT) 1", exact: true });
  await expect(page.locator('[data-element-id="invoice-total"]')).toHaveText("BDT 5000.00");
  await quantity.fill("0");
  await page.getByRole("button", { name: "ইনভয়েস তৈরি করুন", exact: true }).click();
  await expect(page.locator(".form-error[role='alert']")).toHaveText("সঠিক পরিমাণ ও দশমিকের পর সর্বোচ্চ দুই ঘরসহ এক থেকে তিনটি সম্পূর্ণ পণ্য যোগ করুন");
  await expect(page.getByRole("button", { name: "PNG ডাউনলোড", exact: true })).toBeDisabled();
  await expect(page.locator('[data-element-id="invoice-total"]')).toHaveText("BDT 5000.00");

  await quantity.fill("2");
  await price.fill("0.001");
  await page.getByRole("button", { name: "ইনভয়েস তৈরি করুন", exact: true }).click();
  await expect(page.locator(".form-error[role='alert']")).toBeVisible();
  await expect(page.locator('[data-element-id="invoice-total"]')).toHaveText("BDT 5000.00");
  await expect(page.getByRole("button", { name: "PNG ডাউনলোড", exact: true })).toBeDisabled();
});
