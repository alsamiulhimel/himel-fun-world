import { readFileSync } from "node:fs";
import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.emulateMedia({ colorScheme: "light" });
});

test("creates a custom meme and downloads PNG and versioned backup JSON", async ({ page }) => {
  await page.goto("/tools/meme-maker");
  const printButton = page.getByRole("button", { name: "প্রিন্ট / PDF সংরক্ষণ", exact: true });
  const backupButton = page.getByRole("button", { name: "ব্যাকআপ JSON ডাউনলোড", exact: true });
  await page.getByRole("textbox", { name: "উপরের লেখা", exact: true }).fill("পরীক্ষার আগে");
  await page.getByRole("textbox", { name: "নিচের লেখা", exact: true }).fill("আমার ব্রেইন: ঘুমাও");
  await page.getByLabel("ইমোজি", { exact: true }).selectOption("😂");
  await page.getByLabel("রঙের থিম", { exact: true }).selectOption("midnight");
  await expect(page.getByRole("button", { name: "PNG ডাউনলোড", exact: true })).toBeDisabled();
  await expect(backupButton).toBeDisabled();
  await expect(printButton).toBeDisabled();
  await page.getByRole("button", { name: "মিম তৈরি করুন", exact: true }).click();
  await expect(page.locator(".meme-message[role='status']")).toHaveText("মিম প্রস্তুত");
  await expect(page.locator('[data-element-id="meme-top"]')).toHaveText("পরীক্ষার আগে");
  await expect(page.locator('[data-element-id="meme-bottom"]')).toHaveText("আমার ব্রেইন: ঘুমাও");
  await expect(page.locator('[data-element-id="meme-emoji"]')).toHaveText("😂");
  await expect(backupButton).toBeEnabled();
  await expect(printButton).toBeEnabled();
  await page.evaluate(() => {
    window.print = () => { document.documentElement.dataset.printInvoked = "true"; };
  });
  await printButton.click();
  expect(await page.evaluate(() => document.documentElement.dataset.printInvoked)).toBe("true");
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "PNG ডাউনলোড", exact: true }).click();
  expect((await downloadPromise).suggestedFilename()).toBe("himel-meme.png");

  const backupPromise = page.waitForEvent("download");
  await backupButton.click();
  const backupDownload = await backupPromise;
  expect(backupDownload.suggestedFilename()).toBe("himel-meme-backup.json");
  const backupPath = await backupDownload.path();
  expect(backupPath).not.toBeNull();
  const backup = JSON.parse(readFileSync(backupPath!, "utf8"));
  expect(backup).toEqual({
    format: "himel-meme-backup",
    version: 1,
    input: { topText: "পরীক্ষার আগে", bottomText: "আমার ব্রেইন: ঘুমাও", emoji: "😂", colorId: "midnight" },
  });
  await expect(page.locator(".meme-message[role='status']")).toHaveText("মিম ব্যাকআপ JSON ডাউনলোড হয়েছে");

  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Meme maker", exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Download backup JSON", exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Print / Save PDF", exact: true })).toBeVisible();
});

test("downloads JPG from the generated preview", async ({ page }) => {
  await page.goto("/tools/meme-maker");
  await page.getByRole("button", { name: "মিম তৈরি করুন", exact: true }).click();
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "JPG ডাউনলোড", exact: true }).click();
  expect((await downloadPromise).suggestedFilename()).toBe("himel-meme.jpg");
});

test("restores valid local backup JSON and rejects invalid files without replacing the meme", async ({ page }) => {
  await page.goto("/tools/meme-maker");
  await page.setViewportSize({ width: 390, height: 844 });
  const topInput = page.getByRole("textbox", { name: "উপরের লেখা", exact: true });
  const bottomInput = page.getByRole("textbox", { name: "নিচের লেখা", exact: true });
  const emojiInput = page.getByLabel("ইমোজি", { exact: true });
  const colorInput = page.getByLabel("রঙের থিম", { exact: true });
  const fileInput = page.getByTestId("meme-backup-input");
  await topInput.fill("Current");
  await bottomInput.fill("Current bottom");
  await emojiInput.selectOption("😂");
  await colorInput.selectOption("purple");
  await page.getByRole("button", { name: "মিম তৈরি করুন", exact: true }).click();
  await topInput.fill("Unsaved");
  await expect(page.locator(".meme-dirty[role='status']")).toBeVisible();
  await expect(fileInput).toBeEnabled();
  await expect(fileInput).toHaveAttribute("accept", "application/json,.json");

  const validFile = {
    name: "meme-backup.json",
    mimeType: "application/json",
    buffer: Buffer.from(JSON.stringify({
      format: "himel-meme-backup",
      version: 1,
      input: { topText: "  Restored   title  ", bottomText: "Restored bottom", emoji: "😎", colorId: "forest" },
    })),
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
  expect(cancelMessage).toBe("এই ব্যাকআপ দিয়ে বর্তমান মিমটি প্রতিস্থাপন করবেন?");
  await expect(topInput).toHaveValue("Unsaved");
  await expect(page.locator(".meme-dirty[role='status']")).toBeVisible();

  const accepted = new Promise<void>((resolve) => {
    page.once("dialog", (dialog) => void dialog.accept().then(resolve));
  });
  await fileInput.setInputFiles(validFile);
  await accepted;
  await expect(topInput).toHaveValue("Restored title");
  await expect(bottomInput).toHaveValue("Restored bottom");
  await expect(emojiInput).toHaveValue("😎");
  await expect(colorInput).toHaveValue("forest");
  await expect(page.locator('[data-element-id="meme-top"]')).toHaveText("Restored title");
  await expect(page.locator('[data-element-id="meme-bottom"]')).toHaveText("Restored bottom");
  await expect(page.locator('[data-element-id="meme-emoji"]')).toHaveText("😎");
  await expect(page.locator(".meme-dirty[role='status']")).toHaveCount(0);
  await expect(page.locator(".meme-message[role='status']")).toHaveText("মিম ব্যাকআপ পুনরুদ্ধার হয়েছে");
  await expect(fileInput).toHaveValue("");

  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "ব্যাকআপ JSON ডাউনলোড", exact: true }).click();
  const download = await downloadPromise;
  const path = await download.path();
  expect(path).not.toBeNull();
  expect(JSON.parse(readFileSync(path!, "utf8"))).toEqual({
    format: "himel-meme-backup",
    version: 1,
    input: { topText: "Restored title", bottomText: "Restored bottom", emoji: "😎", colorId: "forest" },
  });

  const invalidFiles = [
    { name: "version.json", mimeType: "application/json", buffer: Buffer.from(JSON.stringify({ format: "himel-meme-backup", version: 2, input: {} })) },
    { name: "broken.json", mimeType: "application/json", buffer: Buffer.from("not-json") },
    { name: "large.json", mimeType: "application/json", buffer: Buffer.alloc(64 * 1024 + 1) },
  ];
  for (const file of invalidFiles) {
    await fileInput.setInputFiles(file);
    await expect(page.locator(".form-error[role='alert']")).toHaveText("৬৪ KB পর্যন্ত একটি বৈধ Himel মিম ব্যাকআপ JSON ফাইল বাছুন।");
    await expect(fileInput).toHaveValue("");
    await expect(topInput).toHaveValue("Restored title");
    await expect(page.locator('[data-element-id="meme-top"]')).toHaveText("Restored title");
  }

  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.getByLabel("Restore backup JSON", { exact: true })).toBeVisible();
  await expect(page.locator(".slide-history-note").last()).toContainText("never uploaded");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test("reopens, creates and exports backup offline after an online revisit", async ({ page, context }) => {
  await page.goto("/tools/meme-maker");
  test.skip(await page.locator('script[src*="_browser_dev_hmr-client_"]').count() > 0, "Offline reload requires the production server");
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
  await page.reload();
  await expect(page.getByRole("heading", { name: "মিম মেকার", exact: true })).toBeVisible();

  await context.setOffline(true);
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: "মিম মেকার", exact: true })).toBeVisible();
  await expect(page.locator(".slide-history-note").last()).toContainText("অফলাইনে কাজ করে");
  await page.getByRole("textbox", { name: "উপরের লেখা", exact: true }).fill("OFFLINE TOP");
  await page.getByRole("textbox", { name: "নিচের লেখা", exact: true }).fill("OFFLINE BOTTOM");
  await page.getByLabel("ইমোজি", { exact: true }).selectOption("😂");
  await page.getByLabel("রঙের থিম", { exact: true }).selectOption("midnight");
  await page.getByRole("button", { name: "মিম তৈরি করুন", exact: true }).click();
  await expect(page.locator('[data-element-id="meme-top"]')).toHaveText("OFFLINE TOP");
  await expect(page.locator('[data-element-id="meme-bottom"]')).toHaveText("OFFLINE BOTTOM");
  await expect(page.locator('[data-element-id="meme-emoji"]')).toHaveText("😂");

  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "ব্যাকআপ JSON ডাউনলোড", exact: true }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("himel-meme-backup.json");
  const path = await download.path();
  expect(path).not.toBeNull();
  expect(JSON.parse(readFileSync(path!, "utf8"))).toEqual({
    format: "himel-meme-backup",
    version: 1,
    input: { topText: "OFFLINE TOP", bottomText: "OFFLINE BOTTOM", emoji: "😂", colorId: "midnight" },
  });
  await expect(page.locator(".meme-message[role='status']")).toHaveText("মিম ব্যাকআপ JSON ডাউনলোড হয়েছে");
  await context.setOffline(false);
});

test("downloads and plays a local silent WebM animation", async ({ page }) => {
  await page.goto("/tools/meme-maker");
  await page.getByRole("button", { name: "মিম তৈরি করুন", exact: true }).click();
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "অ্যানিমেটেড WebM ডাউনলোড", exact: true }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("himel-meme.webm");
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

test("validates empty text and prevents stale exports after edits", async ({ page }) => {
  await page.goto("/tools/meme-maker");
  await page.getByRole("textbox", { name: "উপরের লেখা", exact: true }).fill("");
  await page.getByRole("button", { name: "মিম তৈরি করুন", exact: true }).click();
  await expect(page.locator(".form-error[role='alert']")).toHaveText("উপরের ও নিচের লেখা ১–১২০ অক্ষরের মধ্যে দিন");
  await expect(page.getByRole("button", { name: "PNG ডাউনলোড", exact: true })).toBeDisabled();
  await page.getByRole("textbox", { name: "উপরের লেখা", exact: true }).fill("নতুন শিরোনাম");
  await page.getByRole("button", { name: "মিম তৈরি করুন", exact: true }).click();
  await expect(page.getByRole("button", { name: "PNG ডাউনলোড", exact: true })).toBeEnabled();
  await page.getByRole("textbox", { name: "নিচের লেখা", exact: true }).fill("পরিবর্তিত লেখা");
  await expect(page.getByRole("button", { name: "PNG ডাউনলোড", exact: true })).toBeDisabled();
  await expect(page.locator(".meme-dirty[role='status']")).toHaveText("প্রিভিউ আপডেট করতে আবার মিম তৈরি করুন");
});

test("saves persistent local snapshots and restores the complete meme after confirmation", async ({ page }) => {
  await page.goto("/tools/meme-maker");
  await page.setViewportSize({ width: 390, height: 844 });
  const topInput = page.getByRole("textbox", { name: "উপরের লেখা", exact: true });
  const bottomInput = page.getByRole("textbox", { name: "নিচের লেখা", exact: true });
  const emojiInput = page.getByLabel("ইমোজি", { exact: true });
  const colorInput = page.getByLabel("রঙের থিম", { exact: true });
  const createButton = page.getByRole("button", { name: "মিম তৈরি করুন", exact: true });
  const saveButton = page.getByRole("button", { name: "স্ন্যাপশট সংরক্ষণ করুন", exact: true });

  await topInput.fill("First");
  await bottomInput.fill("First bottom");
  await emojiInput.selectOption("😂");
  await colorInput.selectOption("purple");
  await createButton.click();
  await saveButton.click();
  await expect(page.locator(".meme-message[role='status']")).toHaveText("এই ব্রাউজারে স্ন্যাপশট সংরক্ষিত হয়েছে");

  await topInput.fill("Second");
  await bottomInput.fill("Second bottom");
  await emojiInput.selectOption("🙃");
  await colorInput.selectOption("forest");
  await expect(saveButton).toBeDisabled();
  await expect(page.getByRole("button", { name: "স্ন্যাপশট পুনরুদ্ধার 1", exact: true })).toBeDisabled();
  await createButton.click();
  await saveButton.click();
  await expect(page.getByRole("button", { name: /স্ন্যাপশট পুনরুদ্ধার \d/ })).toHaveCount(2);

  const olderRestore = page.getByRole("button", { name: "স্ন্যাপশট পুনরুদ্ধার 2", exact: true });
  page.once("dialog", (dialog) => void dialog.dismiss());
  await olderRestore.click();
  await expect(topInput).toHaveValue("Second");
  page.once("dialog", (dialog) => void dialog.accept());
  await olderRestore.click();
  await expect(topInput).toHaveValue("First");
  await expect(bottomInput).toHaveValue("First bottom");
  await expect(emojiInput).toHaveValue("😂");
  await expect(colorInput).toHaveValue("purple");
  await expect(page.locator('[data-element-id="meme-top"]')).toHaveText("First");
  await expect(page.locator(".meme-message[role='status']")).toHaveText("স্ন্যাপশট পুনরুদ্ধার হয়েছে");

  await page.reload();
  await expect(page.getByRole("button", { name: /স্ন্যাপশট পুনরুদ্ধার \d/ })).toHaveCount(2);
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem("hfw-meme-history-v1") ?? "[]") as { format: string; version: number; input: { topText: string } }[]);
  expect(stored).toHaveLength(2);
  expect(stored[0].format).toBe("himel-meme");
  expect(stored[0].version).toBe(1);
  expect(stored[0].input.topText).toBe("Second");
  page.once("dialog", (dialog) => void dialog.accept());
  await page.getByRole("button", { name: "স্ন্যাপশট পুনরুদ্ধার 1", exact: true }).click();
  await expect(topInput).toHaveValue("Second");
  await expect(bottomInput).toHaveValue("Second bottom");
  await expect(emojiInput).toHaveValue("🙃");
  await expect(colorInput).toHaveValue("forest");
  await expect(page.locator('[data-element-id="meme-top"]')).toHaveText("Second");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Local version history", exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Save snapshot", exact: true })).toBeVisible();
});

test("prints only the meme as one custom-size PDF", async ({ page }) => {
  await page.goto("/tools/meme-maker");
  await page.getByRole("textbox", { name: "উপরের লেখা", exact: true }).fill("PRINT READY MEME");
  await page.getByRole("button", { name: "মিম তৈরি করুন", exact: true }).click();
  await page.emulateMedia({ media: "print" });
  await expect(page.locator(".site-header")).toBeHidden();
  await expect(page.locator(".site-footer")).toBeHidden();
  await expect(page.locator(".page-heading")).toBeHidden();
  await expect(page.locator(".meme-controls")).toBeHidden();
  await expect(page.locator(".meme-downloads")).toBeHidden();
  await expect(page.locator(".meme-preview-card > h2")).toBeHidden();
  await expect(page.locator(".meme-preview-card")).toBeVisible();
  await expect(page.locator('[data-element-id="meme-top"]')).toHaveText("PRINT READY MEME");
  await expect(page.locator('[data-element-id="meme-top"]')).toBeVisible();
  await expect(page.locator(".meme-preview-card .poster-outer")).toHaveCSS("width", "1080px");
  await expect(page.locator(".meme-preview-card .poster-outer")).toHaveCSS("height", "1080px");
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
  expect(Math.abs(height - 810)).toBeLessThan(2);
});
