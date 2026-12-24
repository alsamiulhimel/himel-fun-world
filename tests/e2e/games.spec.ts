import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.emulateMedia({ colorScheme: "light" });
});

test("game index links to both playable games", async ({ page }) => {
  await page.goto("/games");
  await expect(page.locator(".games-grid .tool-link-card")).toHaveCount(2);
  await page.getByRole("link", { name: /টিক-ট্যাক-টো/ }).click();
  await expect(page).toHaveURL(/\/games\/tic-tac-toe$/);
  await expect(page.getByRole("grid", { name: "টিক-ট্যাক-টো বোর্ড", exact: true })).toBeVisible();
});

test("detects an X win, highlights the line and preserves score next round", async ({ page }) => {
  await page.goto("/games/tic-tac-toe");
  for (const index of [0, 3, 1, 4, 2]) await page.getByTestId(`tic-cell-${index}`).click();
  await expect(page.getByTestId("tic-status")).toHaveText("বিজয়ী: X!");
  await expect(page.getByTestId("tic-score-x")).toHaveText("1");
  for (const index of [0, 1, 2]) await expect(page.getByTestId(`tic-cell-${index}`)).toHaveClass(/is-winning/);
  await expect(page.getByTestId("tic-cell-8")).toBeDisabled();
  await page.getByRole("button", { name: "পরের রাউন্ড", exact: true }).click();
  await expect(page.getByTestId("tic-cell-0")).toHaveText("");
  await expect(page.getByTestId("tic-cell-0")).toBeEnabled();
  await expect(page.getByTestId("tic-score-x")).toHaveText("1");
  await page.getByRole("button", { name: "স্কোর রিসেট", exact: true }).click();
  await expect(page.getByTestId("tic-score-x")).toHaveText("0");
});

test("fits the board on mobile without horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/games/tic-tac-toe");
  await expect(page.getByRole("grid", { name: "টিক-ট্যাক-টো বোর্ড", exact: true })).toBeVisible();
  await page.getByTestId("tic-cell-0").click();
  await expect(page.getByTestId("tic-cell-0")).toHaveText("X");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test("detects a draw and increments only the draw score", async ({ page }) => {
  await page.goto("/games/tic-tac-toe");
  for (const index of [0, 1, 2, 4, 3, 5, 7, 6, 8]) await page.getByTestId(`tic-cell-${index}`).click();
  await expect(page.getByTestId("tic-status")).toHaveText("ড্র হয়েছে!");
  await expect(page.getByTestId("tic-score-draws")).toHaveText("1");
  await expect(page.getByTestId("tic-score-x")).toHaveText("0");
  await expect(page.getByTestId("tic-score-o")).toHaveText("0");
});
