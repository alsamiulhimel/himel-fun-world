import { test, expect } from "@playwright/test";

test("opens, closes and translates current-product FAQ answers", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/tools");
  await page.locator('.tool-link-card[href="/tools/faq"]').click();
  await expect(page).toHaveURL(/\/tools\/faq$/);
  await expect(page.getByRole("heading", { name: "সচরাচর জিজ্ঞাসিত প্রশ্ন", exact: true })).toBeVisible();
  await expect(page.locator(".faq-item")).toHaveCount(6);
  await expect(page.locator(".faq-item[open]")).toHaveCount(0);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "http://127.0.0.1:3000/tools/faq");

  const first = page.locator(".faq-item").first();
  const sixth = page.locator(".faq-item").nth(5);
  await expect(first.locator("summary")).toContainText("টুলগুলো ব্যবহার করতে কি অ্যাকাউন্ট লাগবে?");
  await first.locator("summary").click();
  await expect(first).toHaveJSProperty("open", true);
  await expect(first.locator(".faq-answer")).toBeVisible();
  await expect(first.locator(".faq-answer")).toContainText("পাবলিক টুল");
  await first.locator("summary").click();
  await expect(first).toHaveJSProperty("open", false);
  await expect(first.locator(".faq-answer")).toBeHidden();
  await expect(sixth.locator("summary")).toContainText("ইনফোগ্রাফিকের CSV ইমপোর্ট কীভাবে কাজ করে?");
  await sixth.locator("summary").click();
  await expect(sixth).toHaveJSProperty("open", true);
  await expect(sixth.locator(".faq-answer")).toContainText("সাত ধরনের চার্ট");
  await sixth.locator("summary").click();
  await expect(sixth).toHaveJSProperty("open", false);

  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Frequently asked questions", exact: true })).toBeVisible();
  await expect(first.locator("summary")).toContainText("Do I need an account to use the tools?");
  await first.locator("summary").click();
  await expect(first.locator(".faq-answer")).toContainText("Public tools and PNG/JPG downloads work without an account");
  await expect(sixth.locator("summary")).toContainText("How does infographic CSV import work?");
  await sixth.locator("summary").click();
  await expect(sixth.locator(".faq-answer")).toContainText("No file is uploaded");
  await expect(sixth.locator(".faq-answer")).toContainText("Seven chart types");
  await expect(page.locator(".faq-note")).toContainText("not a privacy policy or terms of service");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});
