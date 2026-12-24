import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.emulateMedia({ colorScheme: "light" });
});

test("previews four pairings with editable Bangla and English sample text", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/tools/font-pairing");
  await expect(page.getByTestId("font-pairing-option")).toHaveCount(4);
  await expect(page.getByTestId("font-preview")).toHaveAttribute("data-pairing-id", "bold-social");
  await page.getByLabel("নমুনা লেখা", { exact: true }).fill("ঈদ মোবারক · Eid Mubarak");
  await expect(page.locator(".font-preview-bangla")).toHaveText("ঈদ মোবারক · Eid Mubarak");
  await page.locator('.font-pairing-option[data-pairing-id="editorial"]').click();
  await expect(page.getByTestId("font-preview")).toHaveAttribute("data-pairing-id", "editorial");
  await expect(page.locator('.font-pairing-option[data-pairing-id="editorial"]')).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator('.font-pairing-option[data-pairing-id="bold-social"]')).toHaveAttribute("aria-pressed", "false");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test("copies CSS for the selected font pairing", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/tools/font-pairing");
  await page.locator('.font-pairing-option[data-pairing-id="editorial"]').click();
  await page.getByRole("button", { name: "CSS কপি করুন", exact: true }).click();
  await expect(page.locator(".font-copy-status[role='status']")).toHaveText("ফন্ট CSS কপি হয়েছে");
  const css = await page.evaluate(() => navigator.clipboard.readText());
  expect(css).toContain("Georgia, 'Times New Roman', serif");
  expect(css).toContain(".poster-bangla");
  expect(css).toContain("Noto Serif Bengali");
});

test("shows the system-font availability note in English", async ({ page }) => {
  await page.goto("/tools/font-pairing");
  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Font pairing and Bangla fonts", exact: true })).toBeVisible();
  await expect(page.locator(".tool-note")).toContainText("No font files are downloaded");
  await page.locator('.font-pairing-option[data-pairing-id="monospace-tech"]').click();
  await expect(page.locator(".font-preview-heading")).toHaveCSS("font-family", /Courier New/);
});
