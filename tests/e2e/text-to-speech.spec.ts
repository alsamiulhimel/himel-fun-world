import { test, expect } from "@playwright/test";

type SpokenCall = { text: string; lang: string; rate: number; voice: string };

test("speaks normalized text with the selected voice and stops cleanly", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
  await page.addInitScript(() => {
    const testWindow = window as unknown as { __spoken: SpokenCall[]; __cancelCount: number };
    testWindow.__spoken = [];
    testWindow.__cancelCount = 0;
    class MockUtterance {
      lang = "";
      rate = 1;
      voice: { name: string; lang: string } | null = null;
      onend: (() => void) | null = null;
      onerror: (() => void) | null = null;
      constructor(public text: string) {}
    }
    const voices = [
      { name: "Bangla Test", lang: "bn-BD" },
      { name: "English Test", lang: "en-US" },
      { name: "English UK", lang: "en-GB" },
    ];
    const synthesis = {
      getVoices: () => voices,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
      cancel: () => { testWindow.__cancelCount += 1; },
      speak: (utterance: MockUtterance) => {
        testWindow.__spoken.push({ text: utterance.text, lang: utterance.lang, rate: utterance.rate, voice: utterance.voice?.name ?? "" });
      },
    };
    Object.defineProperty(window, "speechSynthesis", { configurable: true, value: synthesis });
    Object.defineProperty(window, "SpeechSynthesisUtterance", { configurable: true, value: MockUtterance });
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/tools");
  await page.locator('.tool-link-card[href="/tools/text-to-speech"]').click();
  await expect(page).toHaveURL(/\/tools\/text-to-speech$/);
  await expect(page.getByRole("heading", { name: "টেক্সট টু স্পিচ", exact: true })).toBeVisible();
  const textBox = page.getByRole("textbox", { name: "স্পিচের লেখা", exact: true });
  await textBox.fill("  Hello   world  ");
  await page.getByRole("combobox", { name: "স্পিচের ভাষা", exact: true }).selectOption("en-US");
  await page.getByRole("combobox", { name: "কণ্ঠ", exact: true }).selectOption("English Test");
  const rate = page.getByRole("slider", { name: "স্পিচের গতি", exact: true });
  await rate.focus();
  await rate.press("End");
  await expect(page.locator("output[for='speech-rate']")).toHaveText("2.0×");
  await page.getByRole("button", { name: "শোনান", exact: true }).click();
  await expect(page.getByRole("button", { name: "শোনান", exact: true })).toBeDisabled();
  await expect(page.getByRole("button", { name: "থামান", exact: true })).toBeEnabled();
  const spoken = await page.evaluate(() => (window as unknown as { __spoken: SpokenCall[] }).__spoken);
  expect(spoken).toEqual([{ text: "Hello world", lang: "en-US", rate: 2, voice: "English Test" }]);

  const beforeStop = await page.evaluate(() => (window as unknown as { __cancelCount: number }).__cancelCount);
  await page.getByRole("button", { name: "থামান", exact: true }).click();
  const afterStop = await page.evaluate(() => (window as unknown as { __cancelCount: number }).__cancelCount);
  expect(afterStop).toBe(beforeStop + 1);
  await expect(page.locator(".content-status[role='status']")).toHaveText("স্পিচ থামানো হয়েছে");
  await expect(page.getByRole("button", { name: "শোনান", exact: true })).toBeEnabled();

  await textBox.fill("   ");
  await page.getByRole("button", { name: "শোনান", exact: true }).click();
  await expect(page.locator(".form-error[role='alert']")).toHaveText("১–৫০০ অক্ষরের মধ্যে লেখা দিন");
  expect(await page.evaluate(() => (window as unknown as { __spoken: SpokenCall[] }).__spoken)).toHaveLength(1);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Text to speech", exact: true })).toBeVisible();
  await expect(page.getByRole("textbox", { name: "Text to speak", exact: true })).toBeVisible();
});

test("shows a useful message when speech synthesis is unavailable", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "speechSynthesis", { configurable: true, value: undefined });
    Object.defineProperty(window, "SpeechSynthesisUtterance", { configurable: true, value: undefined });
  });
  await page.goto("/tools/text-to-speech");
  await page.getByRole("button", { name: "শোনান", exact: true }).click();
  await expect(page.locator(".form-error[role='alert']")).toHaveText("এই ব্রাউজারে স্পিচ সিন্থেসিস সমর্থিত নয়");
});
