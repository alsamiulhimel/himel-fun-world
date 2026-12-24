import { test, expect, type Page } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.emulateMedia({ colorScheme: "light" });
});

async function addReminder(page: Page, title: string, date: string, time: string) {
  await page.getByLabel("ইভেন্টের শিরোনাম", { exact: true }).fill(title);
  await page.getByLabel("তারিখ", { exact: true }).fill(date);
  await page.getByLabel("সময়", { exact: true }).fill(time);
  await page.getByRole("button", { name: "রিমাইন্ডার যোগ করুন", exact: true }).click();
}

test("sorts, persists and deletes reminders without mobile overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/tools");
  await page.locator('.tool-link-card[href="/tools/event-reminders"]').click();
  await expect(page).toHaveURL(/\/tools\/event-reminders$/);
  await expect(page.getByTestId("reminder-empty")).toBeVisible();
  await addReminder(page, "পরিবারের অনুষ্ঠান", "2099-12-31", "23:30");
  await addReminder(page, "আগে", "2099-01-01", "08:00");
  await expect(page.getByTestId("reminder-item")).toHaveCount(2);
  await expect(page.getByTestId("reminder-item").first()).toContainText("আগে");
  await expect(page.getByTestId("upcoming-count")).toHaveText("2");
  await expect(page.getByTestId("due-count")).toHaveText("0");
  await page.reload();
  await expect(page.getByTestId("reminder-item")).toHaveCount(2);
  await expect(page.getByTestId("reminder-item").first()).toContainText("আগে");
  await page.getByRole("button", { name: "মুছুন আগে", exact: true }).click();
  await expect(page.getByTestId("reminder-item")).toHaveCount(1);
  await page.reload();
  await expect(page.getByTestId("reminder-item")).toHaveCount(1);
  await expect(page.getByTestId("reminder-item")).toContainText("পরিবারের অনুষ্ঠান");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test("shows bilingual validation for titles, past events and missing dates", async ({ page }) => {
  await page.goto("/tools/event-reminders");
  await addReminder(page, "!!!", "2099-01-01", "08:00");
  await expect(page.locator(".form-error[role='alert']")).toHaveText("১–৮০ অক্ষরের মধ্যে অন্তত একটি অক্ষর বা সংখ্যাসহ ইভেন্টের শিরোনাম দিন");
  await addReminder(page, "অতীত", "2000-01-01", "00:00");
  await expect(page.locator(".form-error[role='alert']")).toHaveText("ভবিষ্যতের তারিখ ও সময় বাছুন");
  await page.getByLabel("ইভেন্টের শিরোনাম", { exact: true }).fill("তারিখ নেই");
  await page.getByLabel("তারিখ", { exact: true }).fill("");
  await page.getByLabel("সময়", { exact: true }).fill("08:00");
  await page.getByRole("button", { name: "রিমাইন্ডার যোগ করুন", exact: true }).click();
  await expect(page.locator(".form-error[role='alert']")).toHaveText("সঠিক ভবিষ্যতের তারিখ ও সময় দিন");
  await expect(page.getByTestId("reminder-item")).toHaveCount(0);
  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Event reminders", exact: true })).toBeVisible();
});

test("requests permission explicitly and fires a local notification at event time", async ({ page }) => {
  await page.clock.install({ time: new Date(2026, 0, 1, 0, 0) });
  await page.addInitScript(() => {
    const records: { title: string; tag?: string }[] = [];
    Object.assign(window, { __reminderNotifications: records });
    class MockNotification {
      static permission = "default";
      static requestPermission() {
        MockNotification.permission = "granted";
        return Promise.resolve("granted");
      }
      constructor(title: string, options?: NotificationOptions) {
        records.push({ title, tag: options?.tag });
      }
    }
    Object.defineProperty(window, "Notification", { configurable: true, value: MockNotification });
  });
  await page.goto("/tools/event-reminders");
  await addReminder(page, "ঘড়ির পরীক্ষা", "2026-01-01", "00:01");
  await expect(page.getByTestId("notification-permission")).toHaveText("অনুমতি চাওয়া হয়নি");
  await page.getByRole("button", { name: "নোটিফিকেশন চালু করুন", exact: true }).click();
  await expect(page.getByTestId("notification-permission")).toHaveText("অনুমতি দেওয়া হয়েছে");
  await page.clock.fastForward(60_000);
  await expect.poll(() => page.evaluate(() => (window as unknown as { __reminderNotifications: unknown[] }).__reminderNotifications.length)).toBe(1);
  const records = await page.evaluate(() => (window as unknown as { __reminderNotifications: { title: string; tag?: string }[] }).__reminderNotifications);
  expect(records[0].title).toBe("ঘড়ির পরীক্ষা");
  expect(records[0].tag).toMatch(/^hfw-reminder-/);
  await expect(page.getByTestId("due-count")).toHaveText("1");
  await expect(page.getByTestId("reminder-item")).toHaveClass(/is-due/);
});
