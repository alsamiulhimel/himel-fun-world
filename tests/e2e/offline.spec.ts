import { test, expect } from "@playwright/test";

test("serves a noindex bilingual offline page and scoped worker", async ({ page, request }) => {
  await page.goto("/offline");
  await expect(page.getByRole("heading", { name: "আপনি এখন অফলাইনে", exact: true })).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex, nofollow");
  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.getByRole("heading", { name: "You are offline", exact: true })).toBeVisible();

  const response = await request.get("/sw.js");
  expect(response.ok()).toBe(true);
  expect(response.headers()["content-type"]).toContain("text/javascript");
  expect(response.headers()["service-worker-allowed"]).toBe("/");
  const source = await response.text();
  expect(source).toContain("const PUBLIC_PATHS = new Set(");
  expect(source).toContain("const cachedImmutable = isImmutableAsset ? await caches.match(request) : undefined;");
});

test("falls back offline without caching dashboard or API responses", async ({ page, context }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.route("**/api/projects", (route) => route.fulfill({ status: 401, contentType: "application/json", body: JSON.stringify({ error: "auth_required" }) }));
  await page.goto("/");
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
  await page.goto("/dashboard");
  await expect(page.getByRole("heading", { name: "আমার সেভ করা ডিজাইন", exact: true })).toBeVisible();

  const cachedPaths = await page.evaluate(async () => {
    const names = await caches.keys();
    const entries = await Promise.all(names.map(async (name) => (await (await caches.open(name)).keys()).map((request) => new URL(request.url).pathname)));
    return entries.flat();
  });
  expect(cachedPaths).not.toContain("/dashboard");
  expect(cachedPaths.some((path) => path.startsWith("/api/"))).toBe(false);

  await context.setOffline(true);
  await page.goto("/tools/qr-maker?offline-test=1", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: "আপনি এখন অফলাইনে", exact: true })).toBeVisible();
});
