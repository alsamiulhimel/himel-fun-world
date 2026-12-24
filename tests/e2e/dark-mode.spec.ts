import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.emulateMedia({ colorScheme: "light" });
});

test("toggles dark mode and persists the choice after reload", async ({ page }) => {
  await page.goto("/");
  const darkToggle = page.getByRole("button", { name: "ডার্ক মোড", exact: true });
  await expect(darkToggle).toBeEnabled();
  await darkToggle.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  const lightToggle = page.getByRole("button", { name: "লাইট মোড", exact: true });
  await expect(lightToggle).toHaveAttribute("aria-pressed", "true");
  expect(await page.evaluate(() => localStorage.getItem("hfw-theme"))).toBe("dark");
  expect(await page.locator("body").evaluate((element) => getComputedStyle(element).backgroundColor)).toBe("rgb(17, 18, 23)");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.getByRole("button", { name: "লাইট মোড", exact: true })).toBeEnabled();
  await page.getByRole("button", { name: "লাইট মোড", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  expect(await page.evaluate(() => localStorage.getItem("hfw-theme"))).toBe("light");
});

test("uses a dark system preference when no choice is saved", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/tools");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.getByRole("button", { name: "লাইট মোড", exact: true })).toBeEnabled();
});

test("a saved choice wins over the system preference", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("hfw-theme", "light"));
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.getByRole("button", { name: "ডার্ক মোড", exact: true })).toBeEnabled();
});
