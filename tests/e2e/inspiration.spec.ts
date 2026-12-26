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
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});
