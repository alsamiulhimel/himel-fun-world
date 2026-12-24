import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.emulateMedia({ colorScheme: "light" });
});

async function playPerfectQuiz(page: import("@playwright/test").Page) {
  await page.goto("/tools/quiz-game");
  const answers = ["মঙ্গল", "৩৬৬", "ঢাকা", "কার্বন ডাই-অক্সাইড", "৫৬"];
  for (const [index, answer] of answers.entries()) {
    await page.getByRole("button", { name: answer, exact: true }).click();
    await page.getByRole("button", { name: index === answers.length - 1 ? "ফলাফল দেখুন" : "পরের প্রশ্ন", exact: true }).click();
  }
  await expect(page.getByTestId("quiz-final-score")).toHaveText("5 / 5");
}

async function winTicRound(page: import("@playwright/test").Page) {
  for (const index of [0, 3, 1, 4, 2]) await page.getByTestId(`tic-cell-${index}`).click();
  await expect(page.getByTestId("tic-status")).toHaveText("বিজয়ী: X!");
}

test("opens from the game index with five locked badges and no mobile overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/games");
  await page.locator(".achievements-entry").click();
  await expect(page).toHaveURL(/\/achievements$/);
  await expect(page.getByTestId("achievement-summary")).toHaveText("0 / 5 আনলক হয়েছে");
  await expect(page.getByTestId("achievement-card")).toHaveCount(5);
  await expect(page.locator(".achievement-card.is-unlocked")).toHaveCount(0);
  await expect(page.getByTestId("achievement-points")).toHaveText("0 পয়েন্ট");
  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.getByTestId("achievement-points")).toHaveText("0 points");
  await expect(page.locator(".achievement-points small")).toContainText("no online leaderboard");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test("unlocks quiz badges after a perfect quiz and persists them after reload", async ({ page }) => {
  await playPerfectQuiz(page);
  await page.goto("/achievements");
  await expect(page.getByTestId("achievement-summary")).toHaveText("2 / 5 আনলক হয়েছে");
  await expect(page.locator('[data-achievement-id="quiz-first"]')).toHaveClass(/is-unlocked/);
  await expect(page.locator('[data-achievement-id="quiz-perfect"]')).toHaveClass(/is-unlocked/);
  await expect(page.getByTestId("achievement-points")).toHaveText("30 পয়েন্ট");
  await page.reload();
  await expect(page.getByTestId("achievement-summary")).toHaveText("2 / 5 আনলক হয়েছে");
  await expect(page.getByTestId("achievement-points")).toHaveText("30 পয়েন্ট");
});

test("tracks tic-tac-toe wins through the three-win hat trick", async ({ page }) => {
  await page.goto("/games/tic-tac-toe");
  await winTicRound(page);
  await page.getByRole("button", { name: "পরের রাউন্ড", exact: true }).click();
  await winTicRound(page);
  await page.goto("/achievements");
  await expect(page.getByTestId("achievement-progress-tic-hat-trick")).toHaveText("2 / 3");
  await expect(page.locator('[data-achievement-id="tic-first"]')).toHaveClass(/is-unlocked/);
  await expect(page.locator('[data-achievement-id="tic-hat-trick"]')).not.toHaveClass(/is-unlocked/);
  await expect(page.getByTestId("achievement-points")).toHaveText("10 পয়েন্ট");
  await page.goto("/games/tic-tac-toe");
  await winTicRound(page);
  await page.goto("/achievements");
  await expect(page.getByTestId("achievement-progress-tic-hat-trick")).toHaveText("3 / 3");
  await expect(page.locator('[data-achievement-id="tic-hat-trick"]')).toHaveClass(/is-unlocked/);
  await expect(page.getByTestId("achievement-summary")).toHaveText("2 / 5 আনলক হয়েছে");
  await expect(page.getByTestId("achievement-points")).toHaveText("15 পয়েন্ট");
});

test("unlocks the meme badge only after a successful export", async ({ page }) => {
  await page.goto("/tools/meme-maker");
  await page.getByRole("button", { name: "মিম তৈরি করুন", exact: true }).click();
  await page.goto("/achievements");
  await expect(page.locator('[data-achievement-id="meme-first"]')).not.toHaveClass(/is-unlocked/);
  await expect(page.getByTestId("achievement-points")).toHaveText("0 পয়েন্ট");
  await page.goto("/tools/meme-maker");
  await page.getByRole("button", { name: "মিম তৈরি করুন", exact: true }).click();
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "PNG ডাউনলোড", exact: true }).click();
  expect((await downloadPromise).suggestedFilename()).toBe("himel-meme.png");
  await page.goto("/achievements");
  await expect(page.locator('[data-achievement-id="meme-first"]')).toHaveClass(/is-unlocked/);
  await expect(page.getByTestId("achievement-summary")).toHaveText("1 / 5 আনলক হয়েছে");
  await expect(page.getByTestId("achievement-points")).toHaveText("5 পয়েন্ট");
});
