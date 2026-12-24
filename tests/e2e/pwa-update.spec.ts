import { test, expect, type Page } from "@playwright/test";

type UpdateTestWindow = {
  __registerCalls: number;
  __updateListenerReady: boolean;
  __workerListenerReady: boolean;
  __emitUpdate: () => void;
};

async function mockServiceWorker(page: Page, hadController: boolean) {
  await page.addInitScript((controllerExists: boolean) => {
    const testWindow = window as unknown as UpdateTestWindow;
    testWindow.__registerCalls = 0;
    testWindow.__updateListenerReady = false;
    testWindow.__workerListenerReady = false;
    const workerListeners = new Map<string, () => void>();
    const registrationListeners = new Map<string, () => void>();
    const worker = {
      state: "installing",
      addEventListener: (type: string, listener: () => void) => {
        if (type === "statechange") {
          workerListeners.set(type, listener);
          testWindow.__workerListenerReady = true;
        }
      },
      removeEventListener: (type: string) => { workerListeners.delete(type); },
    };
    const registration = {
      installing: worker,
      waiting: null,
      addEventListener: (type: string, listener: () => void) => {
        if (type === "updatefound") {
          registrationListeners.set(type, listener);
          testWindow.__updateListenerReady = true;
        }
      },
      removeEventListener: (type: string) => { registrationListeners.delete(type); },
    };
    Object.defineProperty(navigator, "serviceWorker", {
      configurable: true,
      value: {
        controller: controllerExists ? {} : null,
        register: async () => {
          testWindow.__registerCalls += 1;
          return registration;
        },
      },
    });
    testWindow.__emitUpdate = () => {
      worker.state = "installed";
      registrationListeners.get("updatefound")?.();
      workerListeners.get("statechange")?.();
    };
  }, hadController);
}

async function waitForListeners(page: Page) {
  await page.waitForFunction(() => {
    const testWindow = window as unknown as UpdateTestWindow;
    return testWindow.__updateListenerReady && testWindow.__workerListenerReady;
  });
}

test("shows an update refresh banner only with an existing controller and reloads", async ({ page }) => {
  await mockServiceWorker(page, true);
  await page.goto("/");
  await waitForListeners(page);
  await expect(page.locator(".pwa-update-banner")).toHaveCount(0);
  await page.evaluate(() => (window as unknown as UpdateTestWindow).__emitUpdate());
  await expect(page.locator(".pwa-update-banner")).toBeVisible();
  await expect(page.locator(".pwa-update-banner")).toContainText("নতুন সংস্করণ প্রস্তুত। এটি ব্যবহার করতে রিফ্রেশ করুন।");
  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.locator(".pwa-update-banner")).toContainText("A new version is ready. Refresh to use it.");

  const navigation = page.waitForNavigation({ waitUntil: "domcontentloaded" });
  await page.getByRole("button", { name: "Refresh update", exact: true }).click();
  await navigation;
  await waitForListeners(page);
  await expect(page.locator(".pwa-update-banner")).toHaveCount(0);
  expect(await page.evaluate(() => (window as unknown as UpdateTestWindow).__registerCalls)).toBeGreaterThanOrEqual(1);
});

test("does not show an update banner for a first install", async ({ page }) => {
  await mockServiceWorker(page, false);
  await page.goto("/");
  await waitForListeners(page);
  await page.evaluate(() => (window as unknown as UpdateTestWindow).__emitUpdate());
  await page.evaluate(() => new Promise((resolve) => setTimeout(resolve, 0)));
  await expect(page.locator(".pwa-update-banner")).toHaveCount(0);
  expect(await page.evaluate(() => (window as unknown as UpdateTestWindow).__registerCalls)).toBeGreaterThanOrEqual(1);
});
