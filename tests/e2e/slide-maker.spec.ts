import { readFileSync } from "node:fs";
import { test, expect } from "@playwright/test";

test("creates a slide and downloads PNG and versioned deck JSON", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/tools");
  await page.locator('.tool-link-card[href="/tools/slide-maker"]').click();
  await expect(page).toHaveURL(/\/tools\/slide-maker$/);
  await expect(page.getByRole("heading", { name: "স্লাইড মেকার", exact: true })).toBeVisible();
  await expect(page.getByLabel("ডিজাইনের আকার", { exact: true })).toHaveValue("slide");
  await expect(page.getByLabel("ডিজাইনের আকার", { exact: true }).locator("option")).toHaveCount(1);
  const deckButton = page.getByRole("button", { name: "ডেক JSON ডাউনলোড", exact: true });
  const printButton = page.getByRole("button", { name: "প্রিন্ট / PDF সংরক্ষণ", exact: true });
  const printDeckButton = page.getByRole("button", { name: "পুরো ডেক প্রিন্ট / PDF সংরক্ষণ", exact: true });
  await page.getByLabel("নাম বা শিরোনাম", { exact: true }).fill("আমার স্লাইড");
  await expect(deckButton).toBeDisabled();
  await expect(printButton).toBeDisabled();
  await expect(printDeckButton).toBeDisabled();
  await page.getByRole("button", { name: "ডিজাইন তৈরি করুন", exact: true }).click();
  await expect(page.locator('[data-element-id="social-title"]')).toHaveText("আমার স্লাইড");
  await expect(deckButton).toBeEnabled();
  await expect(printButton).toBeEnabled();
  await expect(printDeckButton).toBeEnabled();
  await page.evaluate(() => {
    window.print = () => { document.documentElement.dataset.printInvoked = "true"; };
  });
  await printButton.click();
  expect(await page.evaluate(() => document.documentElement.dataset.printInvoked)).toBe("true");
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "PNG ডাউনলোড", exact: true }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("himel-slide.png");
  const path = await download.path();
  expect(path).not.toBeNull();
  const png = readFileSync(path!);
  expect(png.readUInt32BE(16)).toBe(1920);
  expect(png.readUInt32BE(20)).toBe(1080);

  const deckPromise = page.waitForEvent("download");
  await deckButton.click();
  const deckDownload = await deckPromise;
  expect(deckDownload.suggestedFilename()).toBe("himel-slide-deck.json");
  const deckPath = await deckDownload.path();
  expect(deckPath).not.toBeNull();
  const deck = JSON.parse(readFileSync(deckPath!, "utf8"));
  expect(deck.format).toBe("himel-slide-deck");
  expect(deck.version).toBe(1);
  expect(deck.slides).toHaveLength(1);
  expect(deck.slides[0].width).toBe(1920);
  expect(deck.slides[0].height).toBe(1080);
  expect(deck.slides[0].elements.find((element: { id: string }) => element.id === "social-title").text).toBe("আমার স্লাইড");
  await expect(page.locator(".meme-message[role='status']")).toHaveText("স্লাইড ডেক JSON ডাউনলোড হয়েছে");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Slide maker", exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Download deck JSON", exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Print / Save PDF", exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Print deck / Save PDF", exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Duplicate slide", exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Delete slide", exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Move slide left", exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Move slide right", exact: true })).toBeVisible();
});

test("duplicates and selects independent slides and exports the complete deck", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/tools/slide-maker");
  const titleInput = page.getByLabel("নাম বা শিরোনাম", { exact: true });
  const taglineInput = page.getByRole("textbox", { name: "ট্যাগলাইন", exact: true });
  const emojiInput = page.getByRole("combobox", { name: "ইমোজি", exact: true });
  const colorInput = page.getByRole("combobox", { name: "রঙের থিম", exact: true });
  const createButton = page.getByRole("button", { name: "ডিজাইন তৈরি করুন", exact: true });
  const duplicateButton = page.getByRole("button", { name: "স্লাইড ডুপ্লিকেট করুন", exact: true });
  const firstTab = page.getByRole("button", { name: "স্লাইড 1", exact: true });
  const secondTab = page.getByRole("button", { name: "স্লাইড 2", exact: true });
  const thirdTab = page.getByRole("button", { name: "স্লাইড 3", exact: true });

  await titleInput.fill("প্রথম স্লাইড");
  await taglineInput.fill("মূল ট্যাগলাইন");
  await emojiInput.selectOption("🌟");
  await colorInput.selectOption("purple");
  await createButton.click();
  await duplicateButton.click();
  await expect(secondTab).toHaveAttribute("aria-pressed", "true");
  await expect(titleInput).toHaveValue("প্রথম স্লাইড");
  await expect(page.locator(".meme-message[role='status']")).toHaveText("স্লাইড ডুপ্লিকেট হয়ে নির্বাচিত হয়েছে");

  await titleInput.fill("দ্বিতীয় স্লাইড");
  await taglineInput.fill("দ্বিতীয় ট্যাগলাইন");
  await emojiInput.selectOption("😂");
  await colorInput.selectOption("forest");
  await expect(firstTab).toBeDisabled();
  await expect(secondTab).toBeDisabled();
  await expect(duplicateButton).toBeDisabled();
  await createButton.click();
  await firstTab.click();
  await expect(titleInput).toHaveValue("প্রথম স্লাইড");
  await expect(taglineInput).toHaveValue("মূল ট্যাগলাইন");
  await expect(emojiInput).toHaveValue("🌟");
  await expect(colorInput).toHaveValue("purple");
  await expect(page.locator('[data-element-id="social-title"]')).toHaveText("প্রথম স্লাইড");

  await duplicateButton.click();
  await expect(page.locator(".slide-tab[aria-pressed]")).toHaveCount(3);
  await expect(secondTab).toHaveAttribute("aria-pressed", "true");
  await expect(thirdTab).toHaveAttribute("aria-pressed", "false");
  await expect(titleInput).toHaveValue("প্রথম স্লাইড");
  await titleInput.fill("নতুন দ্বিতীয়");
  await createButton.click();
  await thirdTab.click();
  await expect(titleInput).toHaveValue("দ্বিতীয় স্লাইড");
  await expect(taglineInput).toHaveValue("দ্বিতীয় ট্যাগলাইন");
  await expect(emojiInput).toHaveValue("😂");
  await expect(colorInput).toHaveValue("forest");

  const deckPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "ডেক JSON ডাউনলোড", exact: true }).click();
  const deckDownload = await deckPromise;
  const deckPath = await deckDownload.path();
  expect(deckPath).not.toBeNull();
  const deck = JSON.parse(readFileSync(deckPath!, "utf8"));
  expect(deck.slides).toHaveLength(3);
  expect(deck.slides.map((slide: { elements: { id: string; text?: string }[] }) => slide.elements.find((element) => element.id === "social-title")?.text)).toEqual(["প্রথম স্লাইড", "নতুন দ্বিতীয়", "দ্বিতীয় স্লাইড"]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test("deletes the active slide safely and keeps at least one slide", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/tools/slide-maker");
  const titleInput = page.getByLabel("নাম বা শিরোনাম", { exact: true });
  const createButton = page.getByRole("button", { name: "ডিজাইন তৈরি করুন", exact: true });
  const duplicateButton = page.getByRole("button", { name: "স্লাইড ডুপ্লিকেট করুন", exact: true });
  const deleteButton = page.getByRole("button", { name: "স্লাইড মুছে ফেলুন", exact: true });
  const firstTab = page.getByRole("button", { name: "স্লাইড 1", exact: true });
  const secondTab = page.getByRole("button", { name: "স্লাইড 2", exact: true });
  await expect(deleteButton).toBeDisabled();

  await titleInput.fill("First");
  await createButton.click();
  await duplicateButton.click();
  await titleInput.fill("Second");
  await createButton.click();
  await duplicateButton.click();
  await titleInput.fill("Third");
  await createButton.click();
  await deleteButton.click();
  await expect(page.locator(".slide-tab[aria-pressed]")).toHaveCount(2);
  await expect(secondTab).toHaveAttribute("aria-pressed", "true");
  await expect(titleInput).toHaveValue("Second");
  await expect(page.locator(".meme-message[role='status']")).toHaveText("স্লাইড মুছে ফেলা হয়েছে; কাছের বাকি স্লাইডটি নির্বাচিত হয়েছে");

  await firstTab.click();
  await expect(titleInput).toHaveValue("First");
  await titleInput.fill("Unsaved change");
  await expect(deleteButton).toBeDisabled();
  await createButton.click();
  await expect(deleteButton).toBeEnabled();
  await deleteButton.click();
  await expect(page.locator(".slide-tab[aria-pressed]")).toHaveCount(1);
  await expect(firstTab).toHaveAttribute("aria-pressed", "true");
  await expect(titleInput).toHaveValue("Second");
  await expect(page.locator('[data-element-id="social-title"]')).toHaveText("Second");
  await expect(deleteButton).toBeDisabled();

  const deckPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "ডেক JSON ডাউনলোড", exact: true }).click();
  const deckDownload = await deckPromise;
  const deckPath = await deckDownload.path();
  expect(deckPath).not.toBeNull();
  const deck = JSON.parse(readFileSync(deckPath!, "utf8"));
  expect(deck.slides).toHaveLength(1);
  expect(deck.slides[0].elements.find((element: { id: string }) => element.id === "social-title").text).toBe("Second");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test("reorders slides with boundary controls and exports the new order", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/tools/slide-maker");
  const titleInput = page.getByLabel("নাম বা শিরোনাম", { exact: true });
  const createButton = page.getByRole("button", { name: "ডিজাইন তৈরি করুন", exact: true });
  const duplicateButton = page.getByRole("button", { name: "স্লাইড ডুপ্লিকেট করুন", exact: true });
  const moveLeft = page.getByRole("button", { name: "স্লাইড বামে নিন", exact: true });
  const moveRight = page.getByRole("button", { name: "স্লাইড ডানে নিন", exact: true });
  const firstTab = page.getByRole("button", { name: "স্লাইড 1", exact: true });
  const secondTab = page.getByRole("button", { name: "স্লাইড 2", exact: true });
  const thirdTab = page.getByRole("button", { name: "স্লাইড 3", exact: true });

  await titleInput.fill("First");
  await createButton.click();
  await duplicateButton.click();
  await titleInput.fill("Second");
  await createButton.click();
  await duplicateButton.click();
  await titleInput.fill("Third");
  await createButton.click();
  await expect(moveRight).toBeDisabled();
  await moveLeft.click();
  await expect(secondTab).toHaveAttribute("aria-pressed", "true");
  await expect(titleInput).toHaveValue("Third");

  await titleInput.fill("Unsaved");
  await expect(moveLeft).toBeDisabled();
  await expect(moveRight).toBeDisabled();
  await titleInput.fill("Third");
  await createButton.click();
  await moveLeft.click();
  await expect(firstTab).toHaveAttribute("aria-pressed", "true");
  await expect(moveLeft).toBeDisabled();
  await expect(titleInput).toHaveValue("Third");
  await moveRight.click();
  await expect(secondTab).toHaveAttribute("aria-pressed", "true");

  await thirdTab.click();
  await expect(titleInput).toHaveValue("Second");
  await expect(moveRight).toBeDisabled();
  await moveLeft.click();
  await expect(secondTab).toHaveAttribute("aria-pressed", "true");
  await expect(titleInput).toHaveValue("Second");
  await expect(page.locator(".meme-message[role='status']")).toHaveText("স্লাইড সরানো হয়েছে এবং নির্বাচিত রয়েছে");

  const deckPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "ডেক JSON ডাউনলোড", exact: true }).click();
  const deckDownload = await deckPromise;
  const deckPath = await deckDownload.path();
  expect(deckPath).not.toBeNull();
  const deck = JSON.parse(readFileSync(deckPath!, "utf8"));
  expect(deck.slides.map((slide: { elements: { id: string; text?: string }[] }) => slide.elements.find((element) => element.id === "social-title")?.text)).toEqual(["First", "Second", "Third"]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test("saves persistent local snapshots and restores a complete deck after confirmation", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/tools/slide-maker");
  const titleInput = page.getByLabel("নাম বা শিরোনাম", { exact: true });
  const taglineInput = page.getByRole("textbox", { name: "ট্যাগলাইন", exact: true });
  const emojiInput = page.getByRole("combobox", { name: "ইমোজি", exact: true });
  const colorInput = page.getByRole("combobox", { name: "রঙের থিম", exact: true });
  const createButton = page.getByRole("button", { name: "ডিজাইন তৈরি করুন", exact: true });
  const saveButton = page.getByRole("button", { name: "স্ন্যাপশট সংরক্ষণ করুন", exact: true });
  const duplicateButton = page.getByRole("button", { name: "স্লাইড ডুপ্লিকেট করুন", exact: true });
  const firstTab = page.getByRole("button", { name: "স্লাইড 1", exact: true });
  const secondTab = page.getByRole("button", { name: "স্লাইড 2", exact: true });

  await titleInput.fill("First");
  await taglineInput.fill("First tagline");
  await emojiInput.selectOption("🌟");
  await colorInput.selectOption("purple");
  await createButton.click();
  await duplicateButton.click();
  await titleInput.fill("First detail");
  await createButton.click();
  await saveButton.click();
  await expect(page.locator(".meme-message[role='status']")).toHaveText("এই ব্রাউজারে স্ন্যাপশট সংরক্ষিত হয়েছে");

  await firstTab.click();
  await titleInput.fill("Second");
  await taglineInput.fill("Second tagline");
  await emojiInput.selectOption("😂");
  await colorInput.selectOption("forest");
  await expect(saveButton).toBeDisabled();
  await createButton.click();
  await saveButton.click();
  await expect(page.getByRole("button", { name: /স্ন্যাপশট পুনরুদ্ধার \d/ })).toHaveCount(2);

  const olderRestore = page.getByRole("button", { name: "স্ন্যাপশট পুনরুদ্ধার 2", exact: true });
  page.once("dialog", (dialog) => void dialog.dismiss());
  await olderRestore.click();
  await expect(titleInput).toHaveValue("Second");
  page.once("dialog", (dialog) => void dialog.accept());
  await olderRestore.click();
  await expect(titleInput).toHaveValue("First");
  await expect(taglineInput).toHaveValue("First tagline");
  await expect(emojiInput).toHaveValue("🌟");
  await expect(colorInput).toHaveValue("purple");
  await expect(page.locator('[data-element-id="social-title"]')).toHaveText("First");
  await expect(page.locator(".meme-message[role='status']")).toHaveText("স্ন্যাপশট পুনরুদ্ধার হয়েছে");
  await expect(page.locator(".slide-tab[aria-pressed]")).toHaveCount(2);
  await secondTab.click();
  await expect(titleInput).toHaveValue("First detail");

  await page.reload();
  await expect(page.getByRole("button", { name: /স্ন্যাপশট পুনরুদ্ধার \d/ })).toHaveCount(2);
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem("hfw-slide-history-v1") ?? "[]") as { deck: { slides: unknown[] } }[]);
  expect(stored).toHaveLength(2);
  expect(stored[0].deck.slides).toHaveLength(2);
  page.once("dialog", (dialog) => void dialog.accept());
  await page.getByRole("button", { name: "স্ন্যাপশট পুনরুদ্ধার 1", exact: true }).click();
  await expect(titleInput).toHaveValue("Second");
  await expect(taglineInput).toHaveValue("Second tagline");
  await expect(emojiInput).toHaveValue("😂");
  await expect(colorInput).toHaveValue("forest");
  await expect(page.locator(".slide-tab[aria-pressed]")).toHaveCount(2);
  await secondTab.click();
  await expect(titleInput).toHaveValue("First detail");

  const deckPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "ডেক JSON ডাউনলোড", exact: true }).click();
  const deckDownload = await deckPromise;
  const deckPath = await deckDownload.path();
  expect(deckPath).not.toBeNull();
  const deck = JSON.parse(readFileSync(deckPath!, "utf8"));
  expect(deck.slides.map((slide: { elements: { id: string; text?: string }[] }) => slide.elements.find((element) => element.id === "social-title")?.text)).toEqual(["Second", "First detail"]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Local version history", exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Save snapshot", exact: true })).toBeVisible();
});

test("downloads only the selected slide as a local silent WebM", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.goto("/tools/slide-maker");
  const titleInput = page.getByLabel("নাম বা শিরোনাম", { exact: true });
  const createButton = page.getByRole("button", { name: "ডিজাইন তৈরি করুন", exact: true });
  await titleInput.fill("FIRST SLIDE");
  await createButton.click();
  await page.getByRole("button", { name: "স্লাইড ডুপ্লিকেট করুন", exact: true }).click();
  await titleInput.fill("SELECTED SLIDE");
  await createButton.click();
  await expect(page.getByRole("button", { name: "স্লাইড 2", exact: true })).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".tool-note")).toContainText("শুধু নির্বাচিত স্লাইড");
  await expect(page.locator(".tool-note")).toContainText("পুরো ডেকের ভিডিও এক্সপোর্ট নেই");
  const webmButton = page.getByRole("button", { name: "নির্বাচিত স্লাইডের WebM ডাউনলোড", exact: true });
  await expect(webmButton).toBeEnabled();
  const downloadPromise = page.waitForEvent("download");
  await webmButton.click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("himel-slide.webm");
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
  expect(playback.width).toBe(1920);
  expect(playback.height).toBe(1080);
  expect(playback.currentTime).toBeGreaterThan(0);
  expect(playback.paused).toBe(false);
  await expect(page.locator(".meme-message[role='status']")).toHaveText("অ্যানিমেটেড WebM ডাউনলোড হয়েছে");

  const deckPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "ডেক JSON ডাউনলোড", exact: true }).click();
  const deckDownload = await deckPromise;
  const deckPath = await deckDownload.path();
  expect(deckPath).not.toBeNull();
  const deck = JSON.parse(readFileSync(deckPath!, "utf8"));
  expect(deck.slides).toHaveLength(2);
  expect(deck.slides.map((slide: { elements: { id: string; text?: string }[] }) => slide.elements.find((element) => element.id === "social-title")?.text)).toEqual(["FIRST SLIDE", "SELECTED SLIDE"]);
});

test("prints only the selected slide as one custom-size PDF", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.goto("/tools/slide-maker");
  const titleInput = page.getByLabel("নাম বা শিরোনাম", { exact: true });
  const createButton = page.getByRole("button", { name: "ডিজাইন তৈরি করুন", exact: true });
  await titleInput.fill("FIRST SLIDE");
  await createButton.click();
  await page.getByRole("button", { name: "স্লাইড ডুপ্লিকেট করুন", exact: true }).click();
  await titleInput.fill("SELECTED SLIDE");
  await createButton.click();
  await expect(page.getByRole("button", { name: "স্লাইড 2", exact: true })).toHaveAttribute("aria-pressed", "true");
  await page.emulateMedia({ media: "print" });
  await expect(page.locator(".site-header")).toBeHidden();
  await expect(page.locator(".site-footer")).toBeHidden();
  await expect(page.locator(".page-heading")).toBeHidden();
  await expect(page.locator(".meme-controls")).toBeHidden();
  await expect(page.locator(".meme-downloads")).toBeHidden();
  await expect(page.locator(".social-preview > h2")).toBeHidden();
  await expect(page.locator(".social-preview")).toBeVisible();
  await expect(page.locator(".social-preview .poster-outer")).toHaveCount(1);
  await expect(page.locator('[data-element-id="social-title"]')).toHaveText("SELECTED SLIDE");
  await expect(page.locator('[data-element-id="social-title"]')).toBeVisible();
  await expect(page.locator(".social-preview .poster-outer")).toHaveCSS("width", "1920px");
  await expect(page.locator(".social-preview .poster-outer")).toHaveCSS("height", "1080px");
  await expect(page.locator(".poster-canvas")).toHaveCSS("transform", "matrix(1, 0, 0, 1, 0, 0)");

  const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true });
  expect(pdf.subarray(0, 5).toString()).toBe("%PDF-");
  const source = pdf.toString("latin1");
  expect(source.match(/\/Type\s*\/Page\b/g) ?? []).toHaveLength(1);
  const mediaBoxes = [...source.matchAll(/\/MediaBox\s*\[\s*0\s+0\s+([\d.]+)\s+([\d.]+)\s*\]/g)];
  expect(mediaBoxes).toHaveLength(1);
  const width = Number(mediaBoxes[0][1]);
  const height = Number(mediaBoxes[0][2]);
  expect(Math.abs(width - 1440)).toBeLessThan(2);
  expect(Math.abs(height - 810)).toBeLessThan(2);
});

test("prints the whole deck in order as custom-size PDF pages", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.goto("/tools/slide-maker");
  const titleInput = page.getByLabel("নাম বা শিরোনাম", { exact: true });
  const createButton = page.getByRole("button", { name: "ডিজাইন তৈরি করুন", exact: true });
  const duplicateButton = page.getByRole("button", { name: "স্লাইড ডুপ্লিকেট করুন", exact: true });
  await titleInput.fill("FIRST SLIDE");
  await createButton.click();
  await duplicateButton.click();
  await titleInput.fill("SECOND SLIDE");
  await createButton.click();
  await duplicateButton.click();
  await titleInput.fill("THIRD SLIDE");
  await createButton.click();
  await expect(page.getByRole("button", { name: "স্লাইড 3", exact: true })).toHaveAttribute("aria-pressed", "true");

  const printDeckButton = page.getByRole("button", { name: "পুরো ডেক প্রিন্ট / PDF সংরক্ষণ", exact: true });
  await page.evaluate(() => {
    window.print = () => { document.documentElement.dataset.deckPrintInvoked = "true"; };
  });
  await printDeckButton.click();
  await expect(page.locator("html")).toHaveAttribute("data-deck-print-invoked", "true");
  await expect(printDeckButton).toBeDisabled();
  await page.emulateMedia({ media: "print" });
  await expect(page.locator(".slide-print-deck")).toBeVisible();
  await expect(page.locator(".social-preview > .poster-outer")).toBeHidden();
  const printPages = page.locator(".slide-print-page");
  await expect(printPages).toHaveCount(3);
  await expect(printPages.locator('[data-element-id="social-title"]')).toHaveText(["FIRST SLIDE", "SECOND SLIDE", "THIRD SLIDE"]);
  for (let index = 0; index < 3; index += 1) {
    const poster = printPages.nth(index).locator(".poster-outer");
    await expect(poster).toHaveCSS("width", "1920px");
    await expect(poster).toHaveCSS("height", "1080px");
    await expect(poster.locator(".poster-canvas")).toHaveCSS("transform", "matrix(1, 0, 0, 1, 0, 0)");
  }

  const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true });
  expect(pdf.subarray(0, 5).toString()).toBe("%PDF-");
  const source = pdf.toString("latin1");
  expect(source.match(/\/Type\s*\/Page\b/g) ?? []).toHaveLength(3);
  const mediaBoxes = [...source.matchAll(/\/MediaBox\s*\[\s*0\s+0\s+([\d.]+)\s+([\d.]+)\s*\]/g)];
  expect(mediaBoxes).toHaveLength(3);
  for (const mediaBox of mediaBoxes) {
    expect(Math.abs(Number(mediaBox[1]) - 1440)).toBeLessThan(2);
    expect(Math.abs(Number(mediaBox[2]) - 810)).toBeLessThan(2);
  }

  await page.emulateMedia({ media: "screen" });
  await page.evaluate(() => window.dispatchEvent(new Event("afterprint")));
  await expect(page.locator(".slide-print-deck")).toHaveCount(0);
  await expect(printDeckButton).toBeEnabled();
  await expect(page.locator(".social-preview > .poster-outer [data-element-id='social-title']")).toHaveText("THIRD SLIDE");
});
