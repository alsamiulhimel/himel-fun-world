import { test, expect, type Page } from "@playwright/test";
import { templates } from "../../lib/templates";

const ORIGIN = "http://127.0.0.1:3000";

async function expectLanguageAlternates(page: Page, path: string) {
  const canonical = path === "/" ? ORIGIN : `${ORIGIN}${path}`;
  const languagePath = path === "/" ? "/" : path;
  await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(3);
  await expect(page.locator('link[rel="alternate"][hreflang="bn"]')).toHaveAttribute("href", `${ORIGIN}${languagePath}?lang=bn`);
  await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute("href", `${ORIGIN}${languagePath}?lang=en`);
  await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute("href", canonical);
}

test("serves a public sitemap and restrictive robots file", async ({ request }) => {
  const sitemapResponse = await request.get("/sitemap.xml");
  expect(sitemapResponse.ok()).toBe(true);
  const sitemap = await sitemapResponse.text();
  expect(sitemap).toContain("<loc>http://127.0.0.1:3000/tools/meme-maker</loc>");
  expect(sitemap).toContain("<loc>http://127.0.0.1:3000/achievements</loc>");
  expect(sitemap).toContain("<loc>http://127.0.0.1:3000/developers</loc>");
  expect(sitemap).toContain("<loc>http://127.0.0.1:3000/tools/font-pairing</loc>");
  expect(sitemap).toContain("<loc>http://127.0.0.1:3000/tools/brand-kit</loc>");
  expect(sitemap).toContain("<loc>http://127.0.0.1:3000/tools/sticker-pack</loc>");
  expect(sitemap).toContain("<loc>http://127.0.0.1:3000/tools/t-shirt-design</loc>");
  expect(sitemap).toContain("<loc>http://127.0.0.1:3000/tools/text-to-speech</loc>");
  expect(sitemap).toContain("<loc>http://127.0.0.1:3000/tools/tutorials</loc>");
  expect(sitemap).toContain("<loc>http://127.0.0.1:3000/tools/slide-maker</loc>");
  expect(sitemap).toContain("<loc>http://127.0.0.1:3000/tools/infographic</loc>");
  expect(sitemap).toContain("<loc>http://127.0.0.1:3000/tools/stream-overlay</loc>");
  expect(sitemap).toContain("<loc>http://127.0.0.1:3000/tools/certificate-maker</loc>");
  expect(sitemap).toContain("<loc>http://127.0.0.1:3000/tools/cv-maker</loc>");
  expect(sitemap).toContain("<loc>http://127.0.0.1:3000/tools/invoice-maker</loc>");
  expect(sitemap).toContain("<loc>http://127.0.0.1:3000/tools/event-reminders</loc>");
  expect(sitemap).toContain("<loc>http://127.0.0.1:3000/tools/faq</loc>");
  expect(sitemap).toContain("<loc>http://127.0.0.1:3000/editor/funny-face</loc>");
  expect(sitemap).not.toContain("/dashboard");
  expect(sitemap).not.toContain("/offline");
  expect(sitemap).not.toContain("/api/");
  const robotsResponse = await request.get("/robots.txt");
  expect(robotsResponse.ok()).toBe(true);
  const robots = await robotsResponse.text();
  expect(robots).toContain("Sitemap: http://127.0.0.1:3000/sitemap.xml");
  expect(robots).toContain("Disallow: /api/");
  expect(robots).toContain("Disallow: /dashboard");
  expect(robots).toContain("Disallow: /developers/keys");
});

test("home page exposes valid WebApplication JSON-LD", async ({ page }) => {
  await page.goto("/");
  const script = page.locator('script[type="application/ld+json"]');
  await expect(script).toHaveCount(1);
  const data = JSON.parse(await script.textContent() ?? "");
  expect(data["@context"]).toBe("https://schema.org");
  expect(data["@type"]).toBe("WebApplication");
  expect(data.name).toBe("Himel Fun World");
  expect(data.url).toBe("http://127.0.0.1:3000/");
});

test("home and tools index expose stable self-referencing canonical links", async ({ page }) => {
  for (const [requestPath, canonicalPath] of [["/", "/"], ["/tools", "/tools"], ["/tools?utm_source=share", "/tools"]]) {
    await page.goto(requestPath);
    const canonical = page.locator('link[rel="canonical"]');
    await expect(canonical).toHaveCount(1);
    const expectedHref = canonicalPath === "/" ? "http://127.0.0.1:3000" : `http://127.0.0.1:3000${canonicalPath}`;
    await expect(canonical).toHaveAttribute("href", expectedHref);
    await expectLanguageAlternates(page, canonicalPath);
  }
});

test("core static pages expose self-referencing canonical links", async ({ page }) => {
  for (const path of ["/templates", "/inspiration", "/games", "/games/tic-tac-toe", "/achievements", "/developers"]) {
    await page.goto(path);
    const canonical = page.locator('link[rel="canonical"]');
    await expect(canonical).toHaveCount(1);
    await expect(canonical).toHaveAttribute("href", `http://127.0.0.1:3000${path}`);
    await expectLanguageAlternates(page, path);
  }
});

test("local utility tools expose self-referencing canonical links", async ({ page }) => {
  for (const path of ["/tools/qr-maker", "/tools/password-generator", "/tools/color-palette"]) {
    await page.goto(`${path}?utm_source=share`);
    const canonical = page.locator('link[rel="canonical"]');
    await expect(canonical).toHaveCount(1);
    await expect(canonical).toHaveAttribute("href", `http://127.0.0.1:3000${path}`);
    await expectLanguageAlternates(page, path);
  }
});

test("calculator tools expose self-referencing canonical links", async ({ page }) => {
  for (const path of ["/tools/age-bmi-calculator", "/tools/emi-calculator", "/tools/percentage-calculator", "/tools/currency-converter"]) {
    await page.goto(`${path}?utm_source=share`);
    const canonical = page.locator('link[rel="canonical"]');
    await expect(canonical).toHaveCount(1);
    await expect(canonical).toHaveAttribute("href", `http://127.0.0.1:3000${path}`);
    await expectLanguageAlternates(page, path);
  }
});

test("social design tools expose self-referencing canonical links", async ({ page }) => {
  for (const path of ["/tools/meme-maker", "/tools/profile-cover-maker", "/tools/youtube-thumbnail"]) {
    await page.goto(`${path}?utm_source=share`);
    const canonical = page.locator('link[rel="canonical"]');
    await expect(canonical).toHaveCount(1);
    await expect(canonical).toHaveAttribute("href", `http://127.0.0.1:3000${path}`);
    await expectLanguageAlternates(page, path);
  }
});

test("document design tools expose self-referencing canonical links", async ({ page }) => {
  for (const path of ["/tools/book-cover", "/tools/certificate-maker", "/tools/cv-maker", "/tools/invoice-maker", "/tools/invitation-maker", "/tools/slide-maker", "/tools/t-shirt-design"]) {
    await page.goto(`${path}?utm_source=share`);
    const canonical = page.locator('link[rel="canonical"]');
    await expect(canonical).toHaveCount(1);
    await expect(canonical).toHaveAttribute("href", `http://127.0.0.1:3000${path}`);
    await expectLanguageAlternates(page, path);
  }
});

test("social card and sticker tools expose self-referencing canonical links", async ({ page }) => {
  for (const path of ["/tools/eid-card", "/tools/ramadan-card", "/tools/infographic", "/tools/stream-overlay", "/tools/sticker-pack"]) {
    await page.goto(`${path}?utm_source=share`);
    const canonical = page.locator('link[rel="canonical"]');
    await expect(canonical).toHaveCount(1);
    await expect(canonical).toHaveAttribute("href", `http://127.0.0.1:3000${path}`);
    await expectLanguageAlternates(page, path);
  }
});

test("local productivity tools expose self-referencing canonical links", async ({ page }) => {
  for (const path of ["/tools/brand-kit", "/tools/caption-generator", "/tools/event-reminders", "/tools/font-pairing", "/tools/image-compressor"]) {
    await page.goto(`${path}?utm_source=share`);
    const canonical = page.locator('link[rel="canonical"]');
    await expect(canonical).toHaveCount(1);
    await expect(canonical).toHaveAttribute("href", `http://127.0.0.1:3000${path}`);
    await expectLanguageAlternates(page, path);
  }
});

test("remaining public tools expose self-referencing canonical links", async ({ page }) => {
  for (const path of ["/tools/jokes-quotes", "/tools/quiz-game", "/tools/text-to-speech", "/tools/zikir-counter", "/tools/faq", "/tools/tutorials"]) {
    await page.goto(`${path}?utm_source=share`);
    const canonical = page.locator('link[rel="canonical"]');
    await expect(canonical).toHaveCount(1);
    await expect(canonical).toHaveAttribute("href", `http://127.0.0.1:3000${path}`);
    await expectLanguageAlternates(page, path);
  }
});

test("template editors expose clean canonical links and language alternates", async ({ page }) => {
  for (const template of templates) {
    const path = `/editor/${template.id}`;
    await page.goto(`${path}?project=private-project&utm_source=share`);
    const canonical = page.locator('link[rel="canonical"]');
    await expect(canonical).toHaveCount(1);
    await expect(canonical).toHaveAttribute("href", `http://127.0.0.1:3000${path}`);
    await expectLanguageAlternates(page, path);
  }
  const response = await page.goto("/editor/not-a-template?project=private-project");
  expect(response?.status()).toBe(404);
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
  await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(0);
});
