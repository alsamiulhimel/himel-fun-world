import { readFileSync } from "node:fs";
import { test, expect } from "@playwright/test";

test("creates and downloads an exact A4-portrait CV from the tools index", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/tools");
  await page.locator('.tool-link-card[href="/tools/cv-maker"]').click();
  await expect(page).toHaveURL(/\/tools\/cv-maker$/);
  await expect(page.getByRole("heading", { name: "সিভি মেকার", exact: true })).toBeVisible();
  await expect(page.getByLabel("ডিজাইনের আকার", { exact: true })).toHaveValue("cv");
  await expect(page.getByLabel("ডিজাইনের আকার", { exact: true }).locator("option")).toHaveCount(1);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "http://127.0.0.1:3000/tools/cv-maker");
  const printButton = page.getByRole("button", { name: "প্রিন্ট / PDF সংরক্ষণ", exact: true });

  await page.getByLabel("পুরো নাম", { exact: true }).fill("আমার নাম");
  await page.getByRole("textbox", { name: "পদবি ও যোগাযোগ", exact: true }).fill("ডিজাইনার · ঢাকা");
  await page.getByRole("textbox", { name: "পেশাদার সারসংক্ষেপ", exact: true }).fill("আমি মজার ও কার্যকর ডিজাইন তৈরি করি।");
  await page.getByRole("textbox", { name: /^দক্ষতা/ }).fill("React, Node.js\nUI design");
  await page.getByRole("textbox", { name: /^অভিজ্ঞতা/ }).fill("Senior designer · Acme\n2022–2024 · Studio");
  await expect(printButton).toBeDisabled();
  await page.getByRole("button", { name: "ডিজাইন তৈরি করুন", exact: true }).click();
  await expect(printButton).toBeEnabled();
  await expect(page.locator('[data-element-id="social-title"]')).toHaveText("আমার নাম");
  await expect(page.locator('[data-element-id="social-tagline"]')).toHaveText("ডিজাইনার · ঢাকা");
  await expect(page.locator('[data-element-id="social-details"]')).toHaveText("আমি মজার ও কার্যকর ডিজাইন তৈরি করি।");
  await expect(page.locator('[data-element-id="social-cv-skills-heading"]')).toHaveText("দক্ষতা");
  expect(await page.locator('[data-element-id="social-cv-skills"]').textContent()).toBe("• React\n• Node.js\n• UI design");
  await expect(page.locator('[data-element-id="social-cv-experience-heading"]')).toHaveText("অভিজ্ঞতা");
  expect(await page.locator('[data-element-id="social-cv-experience"]').textContent()).toBe("• Senior designer · Acme\n• 2022–2024 · Studio");
  await page.evaluate(() => {
    window.print = () => { document.documentElement.dataset.printInvoked = "true"; };
  });
  await printButton.click();
  expect(await page.evaluate(() => document.documentElement.dataset.printInvoked)).toBe("true");

  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "PNG ডাউনলোড", exact: true }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("himel-cv.png");
  const path = await download.path();
  expect(path).not.toBeNull();
  const png = readFileSync(path!);
  expect(png.readUInt32BE(16)).toBe(1240);
  expect(png.readUInt32BE(20)).toBe(1754);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.getByRole("heading", { name: "CV maker", exact: true })).toBeVisible();
  await expect(page.getByLabel("Full name", { exact: true })).toHaveValue("আমার নাম");
  await expect(page.getByRole("textbox", { name: "Role and contact", exact: true })).toBeVisible();
  await expect(page.getByRole("textbox", { name: "Professional summary", exact: true })).toBeVisible();
  await expect(page.getByRole("textbox", { name: /^Skills/ })).toHaveValue("React, Node.js, UI design");
  await expect(page.getByRole("textbox", { name: /^Experience/ })).toHaveValue("Senior designer · Acme\n2022–2024 · Studio");
  await expect(page.getByRole("button", { name: "Print / Save PDF", exact: true })).toBeVisible();
});

test("downloads and plays a local silent WebM without changing document content", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.goto("/tools/cv-maker");
  await page.getByLabel("পুরো নাম", { exact: true }).fill("ANIMATED CV");
  const skills = page.locator('[data-element-id="social-cv-skills"]');
  const originalSkills = await skills.textContent();
  const webmButton = page.getByRole("button", { name: "অ্যানিমেটেড WebM ডাউনলোড", exact: true });
  await expect(webmButton).toBeDisabled();
  await page.getByRole("button", { name: "ডিজাইন তৈরি করুন", exact: true }).click();
  await expect(webmButton).toBeEnabled();
  const downloadPromise = page.waitForEvent("download");
  await webmButton.click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("himel-cv.webm");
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
  expect(playback.width).toBe(1240);
  expect(playback.height).toBe(1754);
  expect(playback.currentTime).toBeGreaterThan(0);
  expect(playback.paused).toBe(false);
  await expect(page.locator(".meme-message[role='status']")).toHaveText("অ্যানিমেটেড WebM ডাউনলোড হয়েছে");
  expect(await skills.textContent()).toBe(originalSkills);
});

test("prints only the CV as one A4-portrait PDF", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.goto("/tools/cv-maker");
  await page.getByLabel("পুরো নাম", { exact: true }).fill("PRINT READY CV");
  await page.getByRole("textbox", { name: /^শিক্ষা/ }).fill("BSc · University\n2020–2024 · Dhaka");
  await page.getByRole("button", { name: "ডিজাইন তৈরি করুন", exact: true }).click();
  await page.emulateMedia({ media: "print" });
  await expect(page.locator(".site-header")).toBeHidden();
  await expect(page.locator(".site-footer")).toBeHidden();
  await expect(page.locator(".meme-controls")).toBeHidden();
  await expect(page.locator(".meme-downloads")).toBeHidden();
  await expect(page.locator(".social-preview > h2")).toBeHidden();
  await expect(page.locator(".social-preview")).toBeVisible();
  await expect(page.locator('[data-element-id="social-title"]')).toHaveText("PRINT READY CV");
  await expect(page.locator('[data-element-id="social-title"]')).toBeVisible();
  await expect(page.locator('[data-element-id="social-details"]')).toBeVisible();
  await expect(page.locator('[data-element-id="social-cv-skills"]')).toBeVisible();
  await expect(page.locator('[data-element-id="social-cv-experience"]')).toBeVisible();
  await expect(page.locator('[data-element-id="social-cv-education-heading"]')).toHaveText("শিক্ষা");
  await expect(page.locator('[data-element-id="social-cv-education"]')).toBeVisible();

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

test("rejects more than five skills without replacing the last valid preview", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.goto("/tools/cv-maker");
  await page.getByRole("textbox", { name: /^দক্ষতা/ }).fill("One, Two, Three, Four, Five, Six");
  await page.getByRole("button", { name: "ডিজাইন তৈরি করুন", exact: true }).click();
  await expect(page.locator(".form-error[role='alert']")).toHaveText("সর্বোচ্চ পাঁচটি দক্ষতা দিন, প্রতিটি ৪০ অক্ষরের মধ্যে");
  await expect(page.getByRole("button", { name: "PNG ডাউনলোড", exact: true })).toBeDisabled();
  expect(await page.locator('[data-element-id="social-cv-skills"]').textContent()).toBe("• React\n• Node.js\n• UI design");
});

test("rejects more than three experience entries without replacing the last valid preview", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.goto("/tools/cv-maker");
  await page.getByRole("textbox", { name: /^অভিজ্ঞতা/ }).fill("One\nTwo\nThree\nFour");
  await page.getByRole("button", { name: "ডিজাইন তৈরি করুন", exact: true }).click();
  await expect(page.locator(".form-error[role='alert']")).toHaveText("সর্বোচ্চ তিনটি অভিজ্ঞতার তথ্য দিন, প্রতিটি ৬০ অক্ষরের মধ্যে");
  await expect(page.getByRole("button", { name: "PNG ডাউনলোড", exact: true })).toBeDisabled();
  expect(await page.locator('[data-element-id="social-cv-experience"]').textContent()).toBe("• 2024–Present · Freelance designer");
});

test("adds validated education with compact PNG and print-safe geometry", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/tools/cv-maker");
  const educationInput = page.getByRole("textbox", { name: /^শিক্ষা/ });
  const printButton = page.getByRole("button", { name: "প্রিন্ট / PDF সংরক্ষণ", exact: true });
  await educationInput.fill("BSc · University\n2020–2024 · Dhaka");
  await expect(printButton).toBeDisabled();
  await page.getByRole("button", { name: "ডিজাইন তৈরি করুন", exact: true }).click();
  await expect(printButton).toBeEnabled();
  await expect(page.locator('[data-element-id="social-cv-education-heading"]')).toHaveText("শিক্ষা");
  expect(await page.locator('[data-element-id="social-cv-education"]').textContent()).toBe("• BSc · University\n• 2020–2024 · Dhaka");
  await expect(page.locator('[data-element-id="social-details"]')).toHaveCSS("height", "200px");
  await expect(page.locator('[data-element-id="social-cv-skills"]')).toHaveCSS("height", "180px");
  await expect(page.locator('[data-element-id="social-cv-experience"]')).toHaveCSS("height", "140px");
  await expect(page.locator('[data-element-id="social-cv-education"]')).toHaveCSS("height", "110px");

  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "PNG ডাউনলোড", exact: true }).click();
  const download = await downloadPromise;
  const path = await download.path();
  expect(path).not.toBeNull();
  const png = readFileSync(path!);
  expect(png.readUInt32BE(16)).toBe(1240);
  expect(png.readUInt32BE(20)).toBe(1754);

  await page.getByRole("button", { name: "English", exact: true }).click();
  const englishEducation = page.getByRole("textbox", { name: /^Education/ });
  await expect(englishEducation).toHaveValue("BSc · University\n2020–2024 · Dhaka");
  await englishEducation.fill("One\nTwo\nThree");
  await page.getByRole("button", { name: "Create design", exact: true }).click();
  await expect(page.locator(".form-error[role='alert']")).toHaveText("Add up to two education entries, each no more than 60 characters and 120 characters total");
  await expect(page.getByRole("button", { name: "Download PNG", exact: true })).toBeDisabled();
  expect(await page.locator('[data-element-id="social-cv-education"]').textContent()).toBe("• BSc · University\n• 2020–2024 · Dhaka");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});
