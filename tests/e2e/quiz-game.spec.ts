import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
});

test("plays all questions, shows the score and restarts", async ({ page }) => {
  await page.goto("/tools/quiz-game");
  const answers = ["মঙ্গল", "৩৬৬", "ঢাকা", "কার্বন ডাই-অক্সাইড", "৫৬"];
  for (const [index, answer] of answers.entries()) {
    await expect(page.getByTestId("quiz-progress")).toHaveText(`প্রশ্ন ${index + 1} / 5`);
    await page.getByRole("button", { name: answer, exact: true }).click();
    await expect(page.getByText("সঠিক উত্তর!", { exact: true })).toBeVisible();
    await page.getByRole("button", { name: index === answers.length - 1 ? "ফলাফল দেখুন" : "পরের প্রশ্ন", exact: true }).click();
  }
  await expect(page.getByTestId("quiz-final-score")).toHaveText("5 / 5");
  await expect(page.getByText("আপনার স্কোর: 100%", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "আবার খেলুন", exact: true }).click();
  await expect(page.getByTestId("quiz-progress")).toHaveText("প্রশ্ন 1 / 5");
  await expect(page.getByTestId("quiz-score")).toHaveText("স্কোর: 0");
});

test("locks a wrong answer and reveals the correct one", async ({ page }) => {
  await page.goto("/tools/quiz-game");
  const wrong = page.getByRole("button", { name: "পৃথিবী", exact: true });
  await wrong.click();
  await expect(page.getByText("আবার চেষ্টা করুন!", { exact: true })).toBeVisible();
  await expect(page.getByText("সঠিক উত্তর: মঙ্গল", { exact: true })).toBeVisible();
  await expect(wrong).toBeDisabled();
  await expect(page.getByRole("button", { name: "মঙ্গল", exact: true })).toBeDisabled();
  await expect(page.getByTestId("quiz-score")).toHaveText("স্কোর: 0");
});

test("shows quiz content in English after switching language", async ({ page }) => {
  await page.goto("/tools/quiz-game");
  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Which planet is known as the Red Planet?", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Mars", exact: true }).click();
  await expect(page.getByText("Correct answer!", { exact: true })).toBeVisible();
  await expect(page.getByTestId("quiz-score")).toHaveText("Score: 1");
});
