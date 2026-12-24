import { test, expect } from "@playwright/test";

test("shows an original bilingual editor tutorial from the tools index", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/tools");
  await page.locator('.tool-link-card[href="/tools/tutorials"]').click();
  await expect(page).toHaveURL(/\/tools\/tutorials$/);
  await expect(page.getByRole("heading", { name: "কোর্স ও টিউটোরিয়াল", exact: true })).toBeVisible();
  await expect(page.locator(".tutorial-card")).toHaveCount(3);
  const firstTutorial = page.locator(".tutorial-card").first();
  const secondTutorial = page.locator(".tutorial-card").nth(1);
  const thirdTutorial = page.locator(".tutorial-card").nth(2);
  await expect(firstTutorial.locator(".tutorial-steps li")).toHaveCount(4);
  await expect(firstTutorial.locator(".tutorial-steps h3").first()).toHaveText("funny-face টেমপ্লেটটি খুলুন");
  await expect(firstTutorial.locator(".tutorial-meta")).toContainText("5 মিনিট");
  await expect(secondTutorial.locator("h2")).toHaveText("ফেসবুকের জন্য প্রোফাইল পোস্টার বানান");
  await expect(secondTutorial.locator(".tutorial-steps li")).toHaveCount(3);
  await expect(thirdTutorial.locator("h2")).toHaveText("ছবি আপলোড ছাড়াই মিম বানান");
  await expect(thirdTutorial.locator(".tutorial-steps li")).toHaveCount(3);
  await expect(thirdTutorial.locator(".tutorial-meta")).toContainText("3 মিনিট");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "http://127.0.0.1:3000/tools/tutorials");

  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Courses and tutorials", exact: true })).toBeVisible();
  await expect(firstTutorial.locator(".tutorial-steps h3").first()).toHaveText("Open the funny-face template");
  await expect(firstTutorial.locator(".tutorial-steps h3").last()).toHaveText("Download the poster");
  await expect(firstTutorial.getByRole("link", { name: /Start creating/ })).toHaveAttribute("href", "/editor/funny-face");
  await expect(secondTutorial.locator("h2")).toHaveText("Make a Facebook-ready profile poster");
  await expect(secondTutorial.locator(".tutorial-steps h3").first()).toHaveText("Open the profile maker");
  await expect(secondTutorial.getByRole("link", { name: /Start creating/ })).toHaveAttribute("href", "/tools/profile-cover-maker");
  await expect(thirdTutorial.locator("h2")).toHaveText("Make a meme without uploading an image");
  await expect(thirdTutorial.locator(".tutorial-steps h3").first()).toHaveText("Open the meme maker");
  await expect(thirdTutorial.locator(".tutorial-steps h3").last()).toHaveText("Download the finished meme");
  await expect(thirdTutorial.getByRole("link", { name: /Start creating/ })).toHaveAttribute("href", "/tools/meme-maker");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});
