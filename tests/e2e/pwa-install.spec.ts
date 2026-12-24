import { test, expect, type Page } from "@playwright/test";

type InstallOutcome = "accepted" | "dismissed";
type InstallTestWindow = {
  __promptCalls: number;
  __outcome: InstallOutcome;
  __failPrompt: boolean;
  __dispatchInstallPrompt: () => void;
};

async function mockInstallPrompt(page: Page, outcome: InstallOutcome) {
  await page.addInitScript((initialOutcome: InstallOutcome) => {
    const testWindow = window as unknown as InstallTestWindow;
    testWindow.__promptCalls = 0;
    testWindow.__outcome = initialOutcome;
    testWindow.__failPrompt = false;
    testWindow.__dispatchInstallPrompt = () => {
      const event = new Event("beforeinstallprompt", { cancelable: true });
      Object.assign(event, {
        prompt: async () => {
          testWindow.__promptCalls += 1;
          if (testWindow.__failPrompt) throw new Error("prompt_failed");
        },
        userChoice: Promise.resolve({ outcome: testWindow.__outcome, platform: "web" }),
      });
      window.dispatchEvent(event);
    };
  }, outcome);
}

async function dispatchPrompt(page: Page) {
  await expect.poll(async () => {
    await page.evaluate(() => (window as unknown as InstallTestWindow).__dispatchInstallPrompt());
    return page.locator(".pwa-install-banner button").count();
  }).toBe(1);
}

test("handles accepted and installed events with translated status", async ({ page }) => {
  await mockInstallPrompt(page, "accepted");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator(".pwa-install-banner")).toHaveCount(0);
  await dispatchPrompt(page);
  const installButton = page.getByRole("button", { name: "অ্যাপ ইনস্টল করুন", exact: true });
  await expect(installButton).toBeVisible();
  await installButton.click();
  await expect(page.locator(".pwa-install-status[role='status']")).toHaveText("ইনস্টল গৃহীত হয়েছে; ব্রাউজারের নির্দেশ অনুসরণ করুন।");
  await expect(installButton).toHaveCount(0);
  expect(await page.evaluate(() => (window as unknown as InstallTestWindow).__promptCalls)).toBe(1);

  await page.evaluate(() => window.dispatchEvent(new Event("appinstalled")));
  await expect(page.locator(".pwa-install-status[role='status']")).toHaveText("হিমেল ফান ওয়ার্ল্ড ইনস্টল হয়েছে।");
  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.locator(".pwa-install-status[role='status']")).toHaveText("Himel Fun World installed.");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test("handles dismissed and failed install prompts", async ({ page }) => {
  await mockInstallPrompt(page, "dismissed");
  await page.goto("/");
  await dispatchPrompt(page);
  await page.getByRole("button", { name: "অ্যাপ ইনস্টল করুন", exact: true }).click();
  await expect(page.locator(".pwa-install-status[role='status']")).toHaveText("ইনস্টল বাতিল করা হয়েছে। পরে ব্রাউজার মেনু থেকে ইনস্টল করতে পারেন।");

  await page.evaluate(() => { (window as unknown as InstallTestWindow).__failPrompt = true; });
  await dispatchPrompt(page);
  await page.getByRole("button", { name: "অ্যাপ ইনস্টল করুন", exact: true }).click();
  await expect(page.locator(".pwa-install-banner .form-error[role='alert']")).toHaveText("ইনস্টল প্রম্পট খোলা যায়নি। ব্রাউজার মেনু ব্যবহার করুন।");
  await expect(page.locator(".pwa-install-status")).toHaveCount(0);
  expect(await page.evaluate(() => (window as unknown as InstallTestWindow).__promptCalls)).toBe(2);
});
