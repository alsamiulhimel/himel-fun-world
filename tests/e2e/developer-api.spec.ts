import { test, expect } from "@playwright/test";

test("serves a public versioned template catalog with cache and safety headers", async ({ request }) => {
  const response = await request.get("/api/v1/templates");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("application/json");
  expect(response.headers()["cache-control"]).toContain("public");
  expect(response.headers()["x-content-type-options"]).toBe("nosniff");
  const body = await response.json();
  expect(body.meta.count).toBe(22);
  expect(body.data).toHaveLength(22);
  expect(body.data[0]).toMatchObject({ id: "funny-face", width: 1080, height: 1080 });
  expect(body.data.at(-1)).toMatchObject({ id: "monday-recovery", width: 1080, height: 1080 });
  expect(body.data[0]).not.toHaveProperty("design");
});

test("filters categories and returns stable API errors", async ({ request }) => {
  const filtered = await request.get("/api/v1/templates?category=eid");
  expect(filtered.status()).toBe(200);
  expect((await filtered.json()).data.map((item: { id: string }) => item.id)).toEqual(["eid-mubarak"]);
  const invalid = await request.get("/api/v1/templates?category=unknown");
  expect(invalid.status()).toBe(400);
  expect((await invalid.json()).error.code).toBe("invalid_category");
  const missing = await request.get("/api/v1/templates/not-a-template");
  expect(missing.status()).toBe(404);
  expect((await missing.json()).error.code).toBe("template_not_found");
});

test("serves design JSON only from the detail endpoint and rejects writes", async ({ request }) => {
  const response = await request.get("/api/v1/templates/funny-face");
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.data.design.width).toBe(1080);
  expect(body.data.design.elements.length).toBeGreaterThan(0);
  const write = await request.post("/api/v1/templates", { data: { id: "new-template" } });
  expect(write.status()).toBe(405);
});

test("documents public and developer-key APIs in Bangla and English without mobile overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/developers");
  await expect(page.getByRole("heading", { name: "ডেভেলপার API", exact: true })).toBeVisible();
  await expect(page.locator(".developer-endpoint")).toHaveCount(6);
  await expect(page.locator(".developer-readonly-note")).toContainText("developer key");
  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Developer API", exact: true })).toBeVisible();
  await expect(page.locator(".developer-readonly-note")).toContainText("developer key");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});
