import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
});

test("generates a complementary palette", async ({ page }) => {
  await page.goto("/tools/color-palette");
  await page.getByLabel("বেস রঙ (HEX)", { exact: true }).fill("#ff0000");
  await page.getByLabel("হারমনি", { exact: true }).selectOption("complementary");
  await page.getByRole("button", { name: "প্যালেট তৈরি করুন", exact: true }).click();
  const swatches = page.getByTestId("palette-swatch");
  await expect(swatches).toHaveCount(5);
  await expect(swatches.nth(0)).toContainText("#ff0000");
  await expect(swatches.nth(2)).toContainText("#00ffff");
});

test("copies a selected color", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/tools/color-palette");
  const first = page.getByTestId("palette-swatch").first();
  const color = (await first.locator("span").textContent()) ?? "";
  await first.click();
  await expect(page.getByRole("status")).toContainText(`${color} কপি হয়েছে`);
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(color);
});

test("reopens and generates a palette offline after an online revisit", async ({ page, context }) => {
  await page.goto("/tools/color-palette");
  test.skip(await page.locator('script[src*="_browser_dev_hmr-client_"]').count() > 0, "Offline reload requires the production server");
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
  await page.reload();
  await expect(page.getByRole("heading", { name: "কালার প্যালেট টুল", exact: true })).toBeVisible();

  await context.setOffline(true);
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: "কালার প্যালেট টুল", exact: true })).toBeVisible();
  await expect(page.locator(".tool-note")).toContainText("অফলাইনে খোলে");
  await page.getByLabel("বেস রঙ (HEX)", { exact: true }).fill("#ff0000");
  await page.getByLabel("হারমনি", { exact: true }).selectOption("complementary");
  await page.getByRole("button", { name: "প্যালেট তৈরি করুন", exact: true }).click();
  const swatches = page.getByTestId("palette-swatch");
  await expect(swatches).toHaveCount(5);
  await expect(swatches.nth(0)).toContainText("#ff0000");
  await expect(swatches.nth(2)).toContainText("#00ffff");
  await context.setOffline(false);
});

test("shows validation for invalid HEX", async ({ page }) => {
  await page.goto("/tools/color-palette");
  await page.getByLabel("বেস রঙ (HEX)", { exact: true }).fill("invalid");
  await page.getByRole("button", { name: "প্যালেট তৈরি করুন", exact: true }).click();
  await expect(page.locator(".form-error[role='alert']")).toHaveText("সঠিক HEX রঙ দিন (যেমন #c1121f)");
});
