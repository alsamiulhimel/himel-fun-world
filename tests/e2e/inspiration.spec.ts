import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.emulateMedia({ colorScheme: "light" });
});

test("shows a desktop masonry feed and filters to an editor", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/inspiration");
  await expect(page.locator(".inspiration-card")).toHaveCount(22);
  await expect(page.getByTestId("inspiration-feed")).toHaveCSS("column-count", "4");
  await page.getByRole("button", { name: "মজার", exact: true }).click();
  await expect(page.locator(".inspiration-card")).toHaveCount(5);
  await expect(page.locator('.inspiration-card[data-template-id="friday-feeling"]')).toHaveCount(1);
  await expect(page.locator('.inspiration-card[data-template-id="saturday-chill"]')).toHaveCount(1);
  await expect(page.locator('.inspiration-card[data-template-id="sunday-reset"]')).toHaveCount(1);
  await expect(page.locator('.inspiration-card[data-template-id="monday-recovery"]')).toHaveCount(1);
  await page.getByRole("button", { name: "ঈদ", exact: true }).click();
  await expect(page.locator(".inspiration-card")).toHaveCount(1);
  await expect(page.locator(".inspiration-card")).toHaveAttribute("data-template-id", "eid-mubarak");
  await page.getByRole("link", { name: /টেমপ্লেট ব্যবহার করুন/ }).click();
  await expect(page).toHaveURL(/\/editor\/eid-mubarak$/);
});

test("supports Ramadan filtering", async ({ page }) => {
  await page.goto("/inspiration");
  await page.getByRole("button", { name: "রমজান", exact: true }).click();
  await expect(page.locator(".inspiration-card")).toHaveCount(1);
  await expect(page.locator(".inspiration-card")).toHaveAttribute("data-template-id", "ramadan-night");
});

test("uses one column without horizontal overflow on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/inspiration");
  await expect(page.getByTestId("inspiration-feed")).toHaveCSS("column-count", "1");
  await expect(page.locator("[data-holiday-id]")).toHaveCount(5);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test("shows bilingual annual poster suggestions and opens the selected editor", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/inspiration");
  const calendar = page.locator('section[aria-labelledby="holiday-calendar-title"]');
  await expect(calendar).toBeVisible();
  await expect(calendar.locator("[data-holiday-id]")).toHaveCount(5);
  await expect(calendar.locator('[data-holiday-id="mother-language-day"] h2')).toHaveText("আন্তর্জাতিক মাতৃভাষা দিবস");
  await expect(calendar.locator("time").first()).toHaveAttribute("datetime", "--02-21");
  const bookDay = calendar.locator('[data-holiday-id="world-book-day"]');
  await expect(bookDay.locator("time")).toHaveAttribute("datetime", "--04-23");
  await expect(bookDay.locator("time")).toHaveText("২৩ এপ্রিল");
  await expect(bookDay.locator("h2")).toHaveText("বিশ্ব বই ও কপিরাইট দিবস");
  await expect(bookDay.locator("p")).toHaveText("একটি মৌলিক বই-ভিত্তিক কুইজ পোস্টার দিয়ে পড়ার অভ্যাস উদ্‌যাপন করুন।");
  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(calendar.locator('[data-holiday-id="mother-language-day"] h2')).toHaveText("International Mother Language Day");
  await expect(bookDay.locator("h2")).toHaveText("World Book and Copyright Day");
  const motherEditorLink = page.getByRole("link", { name: "Customize this poster: International Mother Language Day", exact: true });
  await expect(motherEditorLink).toHaveAttribute("href", "/editor/education-quiz");
  const editorLink = page.getByRole("link", { name: "Customize this poster: World Book and Copyright Day", exact: true });
  await expect(editorLink).toHaveAttribute("href", "/editor/education-quiz");
  await editorLink.click();
  await expect(page).toHaveURL(/\/editor\/education-quiz$/);
});
