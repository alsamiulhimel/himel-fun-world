import { test, expect, type APIResponse } from "@playwright/test";

async function expectPngDimensions(response: APIResponse, size: string) {
  expect(response.ok()).toBe(true);
  expect(response.headers()["content-type"]).toContain("image/png");
  const body = await response.body();
  expect(body.subarray(1, 4).toString()).toBe("PNG");
  const dimensions = `${body.readUInt32BE(16)}x${body.readUInt32BE(20)}`;
  expect(dimensions).toBe(size);
}

test("serves a Chromium-valid manifest, real PWA icons and an install screenshot", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.locator('link[rel="manifest"]')).toHaveAttribute("href", "/manifest.webmanifest");
  await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute("href", /\/apple-icon/);

  const cdp = await page.context().newCDPSession(page);
  const appManifest = await cdp.send("Page.getAppManifest");
  expect(appManifest.errors).toEqual([]);
  if (!appManifest.data) throw new Error("Chromium returned no manifest data");
  const manifest = JSON.parse(appManifest.data);
  expect(manifest).toMatchObject({
    id: "/",
    short_name: "Fun World",
    start_url: "/?source=pwa",
    scope: "/",
    display: "standalone",
    theme_color: "#c1121f",
  });

  expect(manifest.shortcuts.map((shortcut: { url: string }) => shortcut.url)).toEqual([
    "/tools?source=pwa",
    "/tools/meme-maker?source=pwa",
    "/tools/qr-maker?source=pwa",
    "/tools/tutorials?source=pwa",
    "/tools/slide-maker?source=pwa",
    "/tools/caption-generator?source=pwa",
    "/games?source=pwa",
    "/achievements?source=pwa",
    "/inspiration?source=pwa",
    "/templates?source=pwa",
  ]);
  for (const shortcut of manifest.shortcuts) {
    const response = await request.get(shortcut.url);
    expect(response.ok()).toBe(true);
    expect(response.headers()["content-type"]).toContain("text/html");
  }

  const manifestResponse = await request.get("/manifest.webmanifest");
  expect(manifestResponse.ok()).toBe(true);
  expect(manifestResponse.headers()["content-type"]).toContain("application/manifest+json");

  for (const icon of manifest.icons) {
    const response = await request.get(icon.src);
    await expectPngDimensions(response, icon.sizes);
  }

  expect(manifest.screenshots).toHaveLength(1);
  for (const screenshot of manifest.screenshots) {
    const response = await request.get(screenshot.src);
    await expectPngDimensions(response, screenshot.sizes);
  }

  const appleHref = await page.locator('link[rel="apple-touch-icon"]').getAttribute("href");
  const appleResponse = await request.get(appleHref ?? "/apple-icon.png");
  await expectPngDimensions(appleResponse, "180x180");
});
