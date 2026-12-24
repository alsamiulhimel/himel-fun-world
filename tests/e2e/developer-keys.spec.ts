import { test, expect } from "@playwright/test";

const fakeKey = `hfw_sk_${"a".repeat(43)}`;
const revokedAt = "2026-01-02T00:00:00.000Z";

test("links from the docs and requires login for key management", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.route("**/api/developer-keys", (route) => route.fulfill({ status: 401, contentType: "application/json", body: JSON.stringify({ error: "unauthorized" }) }));
  await page.goto("/developers");
  await page.getByRole("link", { name: /ডেভেলপার কী ব্যবস্থাপনা/ }).click();
  await expect(page).toHaveURL(/\/developers\/keys$/);
  await expect(page.getByText("ডেভেলপার কী ব্যবস্থাপনা করতে লগইন করুন।", { exact: true })).toBeVisible();
  await expect(page.getByRole("main").getByRole("link", { name: "লগইন", exact: true })).toHaveAttribute("href", "/login");
});

test("shows plaintext once, keeps it out of storage and revokes the key", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.setViewportSize({ width: 390, height: 844 });
  let keys: unknown[] = [];
  let postedName = "";
  let deleteCalled = false;
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: { id: "user-1", name: "Test", email: "user@example.com", role: "USER" } }) }));
  await page.route("**/api/developer-keys", async (route) => {
    if (route.request().method() === "GET") {
      await route.fulfill({ contentType: "application/json", body: JSON.stringify({ developerKeys: keys }) });
      return;
    }
    postedName = route.request().postDataJSON().name;
    const created = { id: "key-1", name: postedName, prefix: fakeKey.slice(0, 15), createdAt: "2026-01-01T00:00:00.000Z", lastUsedAt: null, revokedAt: null };
    keys = [created, ...keys];
    await route.fulfill({ status: 201, contentType: "application/json", body: JSON.stringify({ developerKey: created, key: fakeKey }) });
  });
  await page.route("**/api/developer-keys/*", async (route) => {
    deleteCalled = true;
    expect(route.request().method()).toBe("DELETE");
    await route.fulfill({ contentType: "application/json", body: JSON.stringify({ success: true, revokedAt }) });
  });
  await page.goto("/developers/keys");
  await expect(page.getByText("এখনো কোনো ডেভেলপার কী নেই।", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "কী তৈরি করুন", exact: true }).click();
  await expect(page.locator(".form-error[role='alert']")).toHaveText("১–৮০ অক্ষরের মধ্যে কী-এর নাম দিন");
  await page.getByLabel("কী-এর নাম", { exact: true }).fill("CI");
  await page.getByRole("button", { name: "কী তৈরি করুন", exact: true }).click();
  await expect(page.getByTestId("developer-key-plaintext")).toHaveText(fakeKey);
  await expect(page.getByTestId("developer-key-item")).toHaveCount(1);
  await expect(page.getByTestId("developer-key-item")).toContainText("CI");
  expect(postedName).toBe("CI");
  expect(await page.evaluate(() => Object.keys(localStorage).map((key) => localStorage.getItem(key)).join("\n"))).not.toContain(fakeKey);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await page.getByRole("button", { name: "কী কপি করুন", exact: true }).click();
  await expect(page.locator(".brand-kit-status[role='status']")).toHaveText("ডেভেলপার কী কপি হয়েছে। নিরাপদে সংরক্ষণ করুন।");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(fakeKey);
  await page.reload();
  await expect(page.getByTestId("developer-key-plaintext")).toHaveCount(0);
  await expect(page.getByTestId("developer-key-item")).toHaveCount(1);
  await page.getByRole("button", { name: "কী বাতিল করুন", exact: true }).click();
  await expect(page.getByTestId("developer-key-item")).toHaveClass(/is-revoked/);
  await expect(page.getByTestId("developer-key-item")).toContainText("বাতিল হয়েছে");
  await expect(page.getByRole("button", { name: "কী বাতিল করুন", exact: true })).toBeDisabled();
  await expect(page.locator(".brand-kit-status[role='status']")).toHaveText("ডেভেলপার কী বাতিল হয়েছে। এটি আর API অ্যাক্সেস করতে পারবে না।");
  expect(deleteCalled).toBe(true);
});

test("shows the active-key limit returned by the API", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: { id: "user-1" } }) }));
  await page.route("**/api/developer-keys", async (route) => {
    if (route.request().method() === "GET") {
      await route.fulfill({ contentType: "application/json", body: JSON.stringify({ developerKeys: [] }) });
      return;
    }
    await route.fulfill({ status: 400, contentType: "application/json", body: JSON.stringify({ error: "developer_key_limit" }) });
  });
  await page.goto("/developers/keys");
  await page.getByLabel("কী-এর নাম", { exact: true }).fill("Another key");
  await page.getByRole("button", { name: "কী তৈরি করুন", exact: true }).click();
  await expect(page.locator(".form-error[role='alert']")).toHaveText("সর্বোচ্চ ১০টি সক্রিয় কী রাখা যায়। নতুন কী তৈরির আগে একটি বাতিল করুন।");
  await expect(page.getByTestId("developer-key-plaintext")).toHaveCount(0);
});
