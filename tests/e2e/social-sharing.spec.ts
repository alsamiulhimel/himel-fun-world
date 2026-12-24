import { test, expect, type Locator } from "@playwright/test";

async function linkHref(link: Locator): Promise<string> {
  const href = await link.getAttribute("href");
  if (!href) throw new Error("share_href_missing");
  return href;
}

test.beforeEach(async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.route("**/api/favorites", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ favorites: [] }) }));
});

test("shares only the canonical template URL on all three networks", async ({ page }) => {
  await page.route("**/api/projects/private-project", (route) => route.fulfill({ status: 404, contentType: "application/json", body: JSON.stringify({ error: "not_found" }) }));
  await page.goto("/editor/funny-face?project=private-project&utm_source=test");
  const canonical = "http://127.0.0.1:3000/editor/funny-face";
  const facebook = page.getByRole("link", { name: "Facebook", exact: true });
  const whatsapp = page.getByRole("link", { name: "WhatsApp", exact: true });
  const telegram = page.getByRole("link", { name: "Telegram", exact: true });
  await expect(facebook).toHaveAttribute("href", /facebook\.com/);
  expect(new URL(await linkHref(facebook)).searchParams.get("u")).toBe(canonical);
  expect(new URL(await linkHref(whatsapp)).searchParams.get("text")).toBe(`সোমবার? Really? ${canonical}`);
  const telegramUrl = new URL(await linkHref(telegram));
  expect(telegramUrl.searchParams.get("url")).toBe(canonical);
  expect(telegramUrl.searchParams.get("text")).toBe("সোমবার? Really?");
  for (const link of [facebook, whatsapp, telegram]) {
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
  }
});

test("uses the active language in shared text", async ({ page }) => {
  await page.goto("/editor/funny-face");
  await page.getByRole("button", { name: "English", exact: true }).click();
  const whatsapp = page.getByRole("link", { name: "WhatsApp", exact: true });
  await expect(whatsapp).toHaveAttribute("href", /MONDay/);
  expect(new URL(await linkHref(whatsapp)).searchParams.get("text")).toContain("MONDay? REALLY?");
});
