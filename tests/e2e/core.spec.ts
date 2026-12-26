import { test, expect, type Page } from "@playwright/test";
import { templates } from "@/lib/templates";

const user = { id: "user-1", email: "user@example.com", name: "Test User", role: "USER" };
let currentUser: typeof user | null = null;

async function fulfillJson(page: Page, url: string, body: unknown, status = 200, method?: string) {
  await page.route(url, async (route) => {
    if (method && route.request().method() !== method) return route.fallback();
    await route.fulfill({ status, contentType: "application/json", body: JSON.stringify(body) });
  });
}

test.beforeEach(async ({ page }) => {
  currentUser = null;
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: currentUser }) }));
  await fulfillJson(page, "**/api/favorites", { favorites: [] });
});

test("home shows the hero and popular templates", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "কয়েক মিনিটে মজার পোস্টার তৈরি করুন" })).toBeVisible();
  await expect(page.locator(".popular-section .template-card")).toHaveCount(5);
});

test("language toggle switches and persists English", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Create funny posters in minutes" })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("heading", { name: "Create funny posters in minutes" })).toBeVisible();
  await expect(page.getByRole("button", { name: "বাংলা", exact: true })).toBeVisible();
});

test("editor language URLs resolve and toggles preserve other query values", async ({ page }) => {
  await page.goto("/editor/funny-face?lang=en&utm_source=share");
  await expect(page.getByRole("heading", { name: "Poster editor", exact: true })).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  expect(await page.evaluate(() => localStorage.getItem("hfw-language"))).toBe("en");

  await page.getByRole("button", { name: "বাংলা", exact: true }).click();
  await expect(page.getByRole("heading", { name: "পোস্টার এডিটর", exact: true })).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("lang", "bn");
  const url = new URL(page.url());
  expect(url.searchParams.get("lang")).toBe("bn");
  expect(url.searchParams.get("utm_source")).toBe("share");
  expect(await page.evaluate(() => localStorage.getItem("hfw-language"))).toBe("bn");

  await page.reload();
  await expect(page.getByRole("heading", { name: "পোস্টার এডিটর", exact: true })).toBeVisible();
});

test("gallery renders all 22 templates", async ({ page }) => {
  await page.goto("/templates");
  await expect(page.locator(".template-card")).toHaveCount(22);
});

test("opens the original Friday Feeling template", async ({ page }) => {
  await page.goto("/editor/friday-feeling");
  await expect(page).toHaveTitle("FRIDAY FEELING · Himel Fun World");
  await expect(page.locator('[data-element-id="title"]')).toHaveText("শুক্রবারের অনুভূতি");
  await expect(page.locator('[data-element-id="subtitle"]')).toHaveText("উইকএন্ড লোড হচ্ছে...");
  await expect(page.locator('[data-element-id="face"]')).toHaveText("🕺");
});

test("opens the original Saturday Chill template", async ({ page }) => {
  await page.goto("/editor/saturday-chill");
  await expect(page).toHaveTitle("SATURDAY CHILL · Himel Fun World");
  await expect(page.locator('[data-element-id="title"]')).toHaveText("শনিবারের বিশ্রাম");
  await expect(page.locator('[data-element-id="subtitle"]')).toHaveText("অ্যালার্ম নেই। শুধু নাস্তা।");
  await expect(page.locator('[data-element-id="face"]')).toHaveText("🛋️");
});

test("opens the original Sunday Reset template", async ({ page }) => {
  await page.goto("/editor/sunday-reset");
  await expect(page).toHaveTitle("SUNDAY RESET · Himel Fun World");
  await expect(page.locator('[data-element-id="title"]')).toHaveText("রবিবারের রিসেট");
  await expect(page.locator('[data-element-id="subtitle"]')).toHaveText("আজ বিশ্রাম। কাল নতুন শুরু।");
  await expect(page.locator('[data-element-id="face"]')).toHaveText("😌");
});

test("opens the original Monday Recovery template", async ({ page }) => {
  await page.goto("/editor/monday-recovery");
  await expect(page).toHaveTitle("MONDAY RECOVERY · Himel Fun World");
  await expect(page.locator('[data-element-id="title"]')).toHaveText("সোমবারের রিকভারি");
  await expect(page.locator('[data-element-id="subtitle"]')).toHaveText("ধীর শুরু। শক্তিশালী সমাপ্তি।");
  await expect(page.locator('[data-element-id="face"]')).toHaveText("☕");
});

test("category filter shows only Eid templates", async ({ page }) => {
  await page.goto("/templates");
  await page.getByRole("button", { name: "ঈদ", exact: true }).click();
  await expect(page.locator(".template-card")).toHaveCount(1);
  await expect(page.locator(".template-card")).toHaveAttribute("data-template-id", "eid-mubarak");
});

test("search filters templates and shows an empty state", async ({ page }) => {
  await page.goto("/templates");
  const search = page.getByRole("searchbox", { name: "টেমপ্লেট খুঁজুন" });
  await search.fill("birthday");
  await expect(page.locator(".template-card")).toHaveCount(1);
  await search.fill("no-such-poster");
  await expect(page.getByText("কোনো টেমপ্লেট পাওয়া যায়নি")).toBeVisible();
});

test("editor adds a text element", async ({ page }) => {
  await page.goto("/editor/funny-face");
  const elements = page.locator(".editor-stage .poster-element");
  await expect(elements).toHaveCount(6);
  await page.getByRole("button", { name: /টেক্সট যোগ করুন/ }).click();
  await expect(elements).toHaveCount(7);
});

test("editor selects and updates the clicked title text", async ({ page }) => {
  await page.goto("/editor/funny-face");
  await page.locator('[data-element-id="subtitle"]').click();
  await expect(page.getByRole("heading", { name: "টেক্সট · subtitle" })).toBeVisible();
  await page.locator('[data-element-id="title"]').click();
  const input = page.getByRole("textbox", { name: "টেক্সট", exact: true });
  await input.fill("নতুন শিরোনাম");
  await expect(page.locator('[data-element-id="title"]')).toHaveText("নতুন শিরোনাম");
});

test("anonymous save asks for login", async ({ page }) => {
  await page.goto("/editor/funny-face");
  await page.getByRole("button", { name: "ডিজাইন সেভ করুন", exact: true }).click();
  await expect(page.getByRole("status")).toContainText("ডিজাইন সেভ করতে লগইন করুন");
  await expect(page.getByRole("status").getByRole("link", { name: "লগইন" })).toBeVisible();
});

test("authenticated save posts the design", async ({ page }) => {
  currentUser = user;
  let savedTemplate = "";
  await page.route("**/api/projects", async (route) => {
    if (route.request().method() !== "POST") return route.fallback();
    savedTemplate = route.request().postDataJSON().templateId;
    await route.fulfill({ status: 201, contentType: "application/json", body: JSON.stringify({ project: { id: "project-1" } }) });
  });
  await page.goto("/editor/funny-face");
  await page.getByRole("button", { name: "ডিজাইন সেভ করুন", exact: true }).click();
  await expect(page.getByRole("status")).toHaveText("ডিজাইন সেভ হয়েছে");
  expect(savedTemplate).toBe("funny-face");
});

test("PNG export downloads a file and records the download", async ({ page }) => {
  currentUser = user;
  await fulfillJson(page, "**/api/downloads", { download: { id: "download-1" } }, 201, "POST");
  await page.goto("/editor/funny-face");
  const downloadPromise = page.waitForEvent("download");
  const requestPromise = page.waitForRequest((request) => request.url().endsWith("/api/downloads") && request.method() === "POST");
  await page.getByRole("button", { name: "PNG ডাউনলোড", exact: true }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("funny-face.png");
  expect((await requestPromise).postDataJSON()).toEqual({ templateId: "funny-face", format: "png" });
});

test("prints only the edited poster as one custom-size PDF without selection controls", async ({ page }) => {
  await page.goto("/editor/funny-face");
  const title = page.locator('[data-element-id="title"]');
  await page.getByRole("textbox", { name: "টেক্সট", exact: true }).fill("PRINT READY POSTER");
  await expect(title).toHaveText("PRINT READY POSTER");
  await expect(title).toHaveCSS("outline-style", "solid");
  const printButton = page.getByRole("button", { name: "প্রিন্ট / PDF সংরক্ষণ", exact: true });
  await page.evaluate(() => {
    window.print = () => { document.documentElement.dataset.printInvoked = "true"; };
  });
  await printButton.click();
  expect(await page.evaluate(() => document.documentElement.dataset.printInvoked)).toBe("true");

  await page.emulateMedia({ media: "print" });
  await expect(page.locator(".site-header")).toBeHidden();
  await expect(page.locator(".site-footer")).toBeHidden();
  await expect(page.locator(".editor-heading")).toBeHidden();
  await expect(page.locator(".editor-panel")).toBeHidden();
  await expect(page.locator(".editor-actions-panel")).toBeHidden();
  await expect(page.locator(".editor-hint")).toBeHidden();
  await expect(page.locator(".editor-stage")).toBeVisible();
  await expect(title).toHaveText("PRINT READY POSTER");
  await expect(title).toBeVisible();
  await expect(title).toHaveCSS("outline-style", "none");
  expect(await title.evaluate((element) => getComputedStyle(element, "::after").display)).toBe("none");
  await expect(page.locator(".editor-stage .poster-outer")).toHaveCSS("width", "1080px");
  await expect(page.locator(".editor-stage .poster-outer")).toHaveCSS("height", "1080px");
  await expect(page.locator(".poster-canvas")).toHaveCSS("transform", "matrix(1, 0, 0, 1, 0, 0)");

  const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true });
  expect(pdf.subarray(0, 5).toString()).toBe("%PDF-");
  const source = pdf.toString("latin1");
  expect(source.match(/\/Type\s*\/Page\b/g) ?? []).toHaveLength(1);
  const mediaBoxes = [...source.matchAll(/\/MediaBox\s*\[\s*0\s+0\s+([\d.]+)\s+([\d.]+)\s*\]/g)];
  expect(mediaBoxes).toHaveLength(1);
  expect(Math.abs(Number(mediaBoxes[0][1]) - 810)).toBeLessThan(2);
  expect(Math.abs(Number(mediaBoxes[0][2]) - 810)).toBeLessThan(2);

  await page.emulateMedia({ media: "screen" });
  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.getByRole("button", { name: "Print / Save PDF", exact: true })).toBeVisible();
});

test("login shows invalid credentials", async ({ page }) => {
  await fulfillJson(page, "**/api/auth/login", { error: "invalid_credentials" }, 401, "POST");
  await page.goto("/login");
  await page.getByLabel("ইমেইল", { exact: true }).fill("user@example.com");
  await page.getByLabel("পাসওয়ার্ড", { exact: true }).fill("wrongpass1");
  await page.getByRole("button", { name: "লগইন", exact: true }).click();
  await expect(page.locator(".form-error[role='alert']")).toHaveText("ইমেইল বা পাসওয়ার্ড ভুল");
});

test("registration opens an empty dashboard", async ({ page }) => {
  await page.route("**/api/auth/register", async (route) => {
    currentUser = user;
    await route.fulfill({ status: 201, contentType: "application/json", body: JSON.stringify({ user }) });
  });
  await fulfillJson(page, "**/api/projects", { projects: [] }, 200, "GET");
  await page.goto("/register");
  await page.getByLabel("নাম", { exact: true }).fill("Test User");
  await page.getByLabel("ইমেইল", { exact: true }).fill("user@example.com");
  await page.getByLabel("পাসওয়ার্ড", { exact: true }).fill("funworld1");
  await page.getByRole("button", { name: "অ্যাকাউন্ট খুলুন", exact: true }).click();
  await expect(page).toHaveURL(/\/dashboard$/);
  await expect(page.getByRole("heading", { name: "আমার সেভ করা ডিজাইন" })).toBeVisible();
  await expect(page.getByText("এখনও কোনো ডিজাইন সেভ করা নেই")).toBeVisible();
  expect(templates).toHaveLength(22);
});
