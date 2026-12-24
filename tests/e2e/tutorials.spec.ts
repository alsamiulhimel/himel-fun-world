import { test, expect } from "@playwright/test";

test("shows an original bilingual editor tutorial from the tools index", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/tools");
  await page.locator('.tool-link-card[href="/tools/tutorials"]').click();
  await expect(page).toHaveURL(/\/tools\/tutorials$/);
  await expect(page.getByRole("heading", { name: "কোর্স ও টিউটোরিয়াল", exact: true })).toBeVisible();
  await expect(page.locator(".tutorial-card")).toHaveCount(1);
  await expect(page.locator(".tutorial-steps li")).toHaveCount(4);
  await expect(page.locator(".tutorial-steps h3").first()).toHaveText("funny-face টেমপ্লেটটি খুলুন");
  await expect(page.locator(".tutorial-meta")).toContainText("5 মিনিট");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "http://127.0.0.1:3000/tools/tutorials");

  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Courses and tutorials", exact: true })).toBeVisible();
  await expect(page.locator(".tutorial-steps h3").first()).toHaveText("Open the funny-face template");
  await expect(page.locator(".tutorial-steps h3").last()).toHaveText("Download the poster");
  await expect(page.getByRole("link", { name: /Start creating/ })).toHaveAttribute("href", "/editor/funny-face");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});
