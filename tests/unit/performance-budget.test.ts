import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { collectCssBytes, evaluatePerformanceBudget, PERFORMANCE_BUDGET } from "../../scripts/check-performance-budget.mjs";

const stats = (bytes = 560_629, toolsBytes = 572_845, qrMakerBytes = 580_000, memeMakerBytes = 576_000, faqBytes = 587_257, invoiceMakerBytes = 579_911, brandKitBytes = 579_220, stickerPackBytes = 575_224, eventRemindersBytes = 572_226, quizGameBytes = 572_212, captionGeneratorBytes = 571_951, imageCompressorBytes = 570_328, currencyConverterBytes = 570_242, fontPairingBytes = 570_224, jokesQuotesBytes = 570_146, textToSpeechBytes = 570_028, ageBmiCalculatorBytes = 569_886, colorPaletteBytes = 569_635, passwordGeneratorBytes = 569_066, emiCalculatorBytes = 568_399, zikirCounterBytes = 568_358, ticTacToeBytes = 570_544, achievementsBytes = 569_726, inspirationBytes = 576_863, templatesBytes = 577_490, gamesBytes = 567_294, offlineBytes = 566_261, notFoundBytes = 565_630, loginBytes = 567_532, registerBytes = 567_532, developersBytes = 568_511, editorBytes = 579_897, percentageCalculatorBytes = 570_000) => [
  { route: "/", firstLoadUncompressedJsBytes: bytes },
  { route: "/tools", firstLoadUncompressedJsBytes: toolsBytes },
  { route: "/tools/qr-maker", firstLoadUncompressedJsBytes: qrMakerBytes },
  { route: "/tools/meme-maker", firstLoadUncompressedJsBytes: memeMakerBytes },
  { route: "/tools/faq", firstLoadUncompressedJsBytes: faqBytes },
  { route: "/tools/invoice-maker", firstLoadUncompressedJsBytes: invoiceMakerBytes },
  { route: "/tools/brand-kit", firstLoadUncompressedJsBytes: brandKitBytes },
  { route: "/tools/sticker-pack", firstLoadUncompressedJsBytes: stickerPackBytes },
  { route: "/tools/event-reminders", firstLoadUncompressedJsBytes: eventRemindersBytes },
  { route: "/tools/quiz-game", firstLoadUncompressedJsBytes: quizGameBytes },
  { route: "/tools/caption-generator", firstLoadUncompressedJsBytes: captionGeneratorBytes },
  { route: "/tools/image-compressor", firstLoadUncompressedJsBytes: imageCompressorBytes },
  { route: "/tools/currency-converter", firstLoadUncompressedJsBytes: currencyConverterBytes },
  { route: "/tools/font-pairing", firstLoadUncompressedJsBytes: fontPairingBytes },
  { route: "/tools/jokes-quotes", firstLoadUncompressedJsBytes: jokesQuotesBytes },
  { route: "/tools/text-to-speech", firstLoadUncompressedJsBytes: textToSpeechBytes },
  { route: "/tools/age-bmi-calculator", firstLoadUncompressedJsBytes: ageBmiCalculatorBytes },
  { route: "/tools/color-palette", firstLoadUncompressedJsBytes: colorPaletteBytes },
  { route: "/tools/password-generator", firstLoadUncompressedJsBytes: passwordGeneratorBytes },
  { route: "/tools/emi-calculator", firstLoadUncompressedJsBytes: emiCalculatorBytes },
  { route: "/tools/zikir-counter", firstLoadUncompressedJsBytes: zikirCounterBytes },
  { route: "/games/tic-tac-toe", firstLoadUncompressedJsBytes: ticTacToeBytes },
  { route: "/achievements", firstLoadUncompressedJsBytes: achievementsBytes },
  { route: "/inspiration", firstLoadUncompressedJsBytes: inspirationBytes },
  { route: "/templates", firstLoadUncompressedJsBytes: templatesBytes },
  { route: "/games", firstLoadUncompressedJsBytes: gamesBytes },
  { route: "/offline", firstLoadUncompressedJsBytes: offlineBytes },
  { route: "/_not-found", firstLoadUncompressedJsBytes: notFoundBytes },
  { route: "/login", firstLoadUncompressedJsBytes: loginBytes },
  { route: "/register", firstLoadUncompressedJsBytes: registerBytes },
  { route: "/developers", firstLoadUncompressedJsBytes: developersBytes },
  { route: "/editor/[templateId]", firstLoadUncompressedJsBytes: editorBytes },
  { route: "/tools/percentage-calculator", firstLoadUncompressedJsBytes: percentageCalculatorBytes },
];

describe("performance budget", () => {
  it("accepts measurements exactly at all thirty-four limits", () => {
    const result = evaluatePerformanceBudget(
      stats(
        PERFORMANCE_BUDGET.homeInitialJsBytes,
        PERFORMANCE_BUDGET.toolsInitialJsBytes,
        PERFORMANCE_BUDGET.qrMakerInitialJsBytes,
        PERFORMANCE_BUDGET.memeMakerInitialJsBytes,
        PERFORMANCE_BUDGET.faqInitialJsBytes,
        PERFORMANCE_BUDGET.invoiceMakerInitialJsBytes,
        PERFORMANCE_BUDGET.brandKitInitialJsBytes,
        PERFORMANCE_BUDGET.stickerPackInitialJsBytes,
        PERFORMANCE_BUDGET.eventRemindersInitialJsBytes,
        PERFORMANCE_BUDGET.quizGameInitialJsBytes,
        PERFORMANCE_BUDGET.captionGeneratorInitialJsBytes,
        PERFORMANCE_BUDGET.imageCompressorInitialJsBytes,
        PERFORMANCE_BUDGET.currencyConverterInitialJsBytes,
        PERFORMANCE_BUDGET.fontPairingInitialJsBytes,
        PERFORMANCE_BUDGET.jokesQuotesInitialJsBytes,
        PERFORMANCE_BUDGET.textToSpeechInitialJsBytes,
        PERFORMANCE_BUDGET.ageBmiCalculatorInitialJsBytes,
        PERFORMANCE_BUDGET.colorPaletteInitialJsBytes,
        PERFORMANCE_BUDGET.passwordGeneratorInitialJsBytes,
        PERFORMANCE_BUDGET.emiCalculatorInitialJsBytes,
        PERFORMANCE_BUDGET.zikirCounterInitialJsBytes,
        PERFORMANCE_BUDGET.ticTacToeInitialJsBytes,
        PERFORMANCE_BUDGET.achievementsInitialJsBytes,
        PERFORMANCE_BUDGET.inspirationInitialJsBytes,
        PERFORMANCE_BUDGET.templatesInitialJsBytes,
        PERFORMANCE_BUDGET.gamesInitialJsBytes,
        PERFORMANCE_BUDGET.offlineInitialJsBytes,
        PERFORMANCE_BUDGET.notFoundInitialJsBytes,
        PERFORMANCE_BUDGET.loginInitialJsBytes,
        PERFORMANCE_BUDGET.registerInitialJsBytes,
        PERFORMANCE_BUDGET.developersInitialJsBytes,
        PERFORMANCE_BUDGET.editorInitialJsBytes,
        PERFORMANCE_BUDGET.percentageCalculatorInitialJsBytes,
      ),
      PERFORMANCE_BUDGET.totalCssBytes,
    );
    expect(result.failures).toEqual([]);
    expect(result.homeInitialJsBytes).toBe(PERFORMANCE_BUDGET.homeInitialJsBytes);
    expect(result.toolsInitialJsBytes).toBe(PERFORMANCE_BUDGET.toolsInitialJsBytes);
    expect(result.qrMakerInitialJsBytes).toBe(PERFORMANCE_BUDGET.qrMakerInitialJsBytes);
    expect(result.memeMakerInitialJsBytes).toBe(PERFORMANCE_BUDGET.memeMakerInitialJsBytes);
    expect(result.faqInitialJsBytes).toBe(PERFORMANCE_BUDGET.faqInitialJsBytes);
    expect(result.invoiceMakerInitialJsBytes).toBe(PERFORMANCE_BUDGET.invoiceMakerInitialJsBytes);
    expect(result.brandKitInitialJsBytes).toBe(PERFORMANCE_BUDGET.brandKitInitialJsBytes);
    expect(result.stickerPackInitialJsBytes).toBe(PERFORMANCE_BUDGET.stickerPackInitialJsBytes);
    expect(result.eventRemindersInitialJsBytes).toBe(PERFORMANCE_BUDGET.eventRemindersInitialJsBytes);
    expect(result.quizGameInitialJsBytes).toBe(PERFORMANCE_BUDGET.quizGameInitialJsBytes);
    expect(result.captionGeneratorInitialJsBytes).toBe(PERFORMANCE_BUDGET.captionGeneratorInitialJsBytes);
    expect(result.imageCompressorInitialJsBytes).toBe(PERFORMANCE_BUDGET.imageCompressorInitialJsBytes);
    expect(result.currencyConverterInitialJsBytes).toBe(PERFORMANCE_BUDGET.currencyConverterInitialJsBytes);
    expect(result.fontPairingInitialJsBytes).toBe(PERFORMANCE_BUDGET.fontPairingInitialJsBytes);
    expect(result.jokesQuotesInitialJsBytes).toBe(PERFORMANCE_BUDGET.jokesQuotesInitialJsBytes);
    expect(result.textToSpeechInitialJsBytes).toBe(PERFORMANCE_BUDGET.textToSpeechInitialJsBytes);
    expect(result.ageBmiCalculatorInitialJsBytes).toBe(PERFORMANCE_BUDGET.ageBmiCalculatorInitialJsBytes);
    expect(result.colorPaletteInitialJsBytes).toBe(PERFORMANCE_BUDGET.colorPaletteInitialJsBytes);
    expect(result.passwordGeneratorInitialJsBytes).toBe(PERFORMANCE_BUDGET.passwordGeneratorInitialJsBytes);
    expect(result.emiCalculatorInitialJsBytes).toBe(PERFORMANCE_BUDGET.emiCalculatorInitialJsBytes);
    expect(result.zikirCounterInitialJsBytes).toBe(PERFORMANCE_BUDGET.zikirCounterInitialJsBytes);
    expect(result.ticTacToeInitialJsBytes).toBe(PERFORMANCE_BUDGET.ticTacToeInitialJsBytes);
    expect(result.achievementsInitialJsBytes).toBe(PERFORMANCE_BUDGET.achievementsInitialJsBytes);
    expect(result.inspirationInitialJsBytes).toBe(PERFORMANCE_BUDGET.inspirationInitialJsBytes);
    expect(result.templatesInitialJsBytes).toBe(PERFORMANCE_BUDGET.templatesInitialJsBytes);
    expect(result.gamesInitialJsBytes).toBe(PERFORMANCE_BUDGET.gamesInitialJsBytes);
    expect(result.offlineInitialJsBytes).toBe(PERFORMANCE_BUDGET.offlineInitialJsBytes);
    expect(result.notFoundInitialJsBytes).toBe(PERFORMANCE_BUDGET.notFoundInitialJsBytes);
    expect(result.loginInitialJsBytes).toBe(PERFORMANCE_BUDGET.loginInitialJsBytes);
    expect(result.registerInitialJsBytes).toBe(PERFORMANCE_BUDGET.registerInitialJsBytes);
    expect(result.developersInitialJsBytes).toBe(PERFORMANCE_BUDGET.developersInitialJsBytes);
    expect(result.editorInitialJsBytes).toBe(PERFORMANCE_BUDGET.editorInitialJsBytes);
    expect(result.percentageCalculatorInitialJsBytes).toBe(PERFORMANCE_BUDGET.percentageCalculatorInitialJsBytes);
    expect(result.totalCssBytes).toBe(PERFORMANCE_BUDGET.totalCssBytes);
  });

  it("reports excessive home JavaScript", () => {
    const result = evaluatePerformanceBudget(stats(PERFORMANCE_BUDGET.homeInitialJsBytes + 1), 1);
    expect(result.failures).toHaveLength(1);
    expect(result.failures[0]).toContain("Home initial JavaScript");
  });

  it("reports excessive tools-index JavaScript", () => {
    const result = evaluatePerformanceBudget(stats(1, PERFORMANCE_BUDGET.toolsInitialJsBytes + 1), 1);
    expect(result.failures).toHaveLength(1);
    expect(result.failures[0]).toContain("Tools index initial JavaScript");
  });

  it("reports excessive QR maker JavaScript", () => {
    const result = evaluatePerformanceBudget(stats(1, 1, PERFORMANCE_BUDGET.qrMakerInitialJsBytes + 1), 1);
    expect(result.failures).toHaveLength(1);
    expect(result.failures[0]).toContain("QR maker initial JavaScript");
  });

  it("reports excessive meme maker JavaScript", () => {
    const result = evaluatePerformanceBudget(stats(1, 1, 1, PERFORMANCE_BUDGET.memeMakerInitialJsBytes + 1), 1);
    expect(result.failures).toHaveLength(1);
    expect(result.failures[0]).toContain("Meme maker initial JavaScript");
  });

  it("reports excessive FAQ JavaScript", () => {
    const result = evaluatePerformanceBudget(stats(1, 1, 1, 1, PERFORMANCE_BUDGET.faqInitialJsBytes + 1), 1);
    expect(result.failures).toHaveLength(1);
    expect(result.failures[0]).toContain("FAQ initial JavaScript");
  });

  it("reports excessive invoice maker JavaScript", () => {
    const result = evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, PERFORMANCE_BUDGET.invoiceMakerInitialJsBytes + 1), 1);
    expect(result.failures).toHaveLength(1);
    expect(result.failures[0]).toContain("Invoice maker initial JavaScript");
  });

  it("reports excessive brand kit JavaScript", () => {
    const result = evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, PERFORMANCE_BUDGET.brandKitInitialJsBytes + 1), 1);
    expect(result.failures).toHaveLength(1);
    expect(result.failures[0]).toContain("Brand kit initial JavaScript");
  });

  it("reports excessive sticker pack JavaScript", () => {
    const result = evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, PERFORMANCE_BUDGET.stickerPackInitialJsBytes + 1), 1);
    expect(result.failures).toHaveLength(1);
    expect(result.failures[0]).toContain("Sticker pack initial JavaScript");
  });

  it("reports excessive event reminders JavaScript", () => {
    const result = evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, PERFORMANCE_BUDGET.eventRemindersInitialJsBytes + 1), 1);
    expect(result.failures).toHaveLength(1);
    expect(result.failures[0]).toContain("Event reminders initial JavaScript");
  });

  it("reports excessive quiz game JavaScript", () => {
    const result = evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, PERFORMANCE_BUDGET.quizGameInitialJsBytes + 1), 1);
    expect(result.failures).toHaveLength(1);
    expect(result.failures[0]).toContain("Quiz game initial JavaScript");
  });

  it("reports excessive caption generator JavaScript", () => {
    const result = evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, PERFORMANCE_BUDGET.captionGeneratorInitialJsBytes + 1), 1);
    expect(result.failures).toHaveLength(1);
    expect(result.failures[0]).toContain("Caption generator initial JavaScript");
  });

  it("reports excessive image compressor JavaScript", () => {
    const result = evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, PERFORMANCE_BUDGET.imageCompressorInitialJsBytes + 1), 1);
    expect(result.failures).toHaveLength(1);
    expect(result.failures[0]).toContain("Image compressor initial JavaScript");
  });

  it("reports excessive currency converter JavaScript", () => {
    const result = evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, PERFORMANCE_BUDGET.currencyConverterInitialJsBytes + 1), 1);
    expect(result.failures).toHaveLength(1);
    expect(result.failures[0]).toContain("Currency converter initial JavaScript");
  });

  it("reports excessive font pairing JavaScript", () => {
    const result = evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, PERFORMANCE_BUDGET.fontPairingInitialJsBytes + 1), 1);
    expect(result.failures).toHaveLength(1);
    expect(result.failures[0]).toContain("Font pairing initial JavaScript");
  });

  it("reports excessive jokes and quotes JavaScript", () => {
    const result = evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, PERFORMANCE_BUDGET.jokesQuotesInitialJsBytes + 1), 1);
    expect(result.failures).toHaveLength(1);
    expect(result.failures[0]).toContain("Jokes and quotes initial JavaScript");
  });

  it("reports excessive text to speech JavaScript", () => {
    const result = evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, PERFORMANCE_BUDGET.textToSpeechInitialJsBytes + 1), 1);
    expect(result.failures).toHaveLength(1);
    expect(result.failures[0]).toContain("Text to speech initial JavaScript");
  });

  it("reports excessive age and BMI calculator JavaScript", () => {
    const result = evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, PERFORMANCE_BUDGET.ageBmiCalculatorInitialJsBytes + 1), 1);
    expect(result.failures).toHaveLength(1);
    expect(result.failures[0]).toContain("Age and BMI calculator initial JavaScript");
  });

  it("reports excessive color palette JavaScript", () => {
    const result = evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, PERFORMANCE_BUDGET.colorPaletteInitialJsBytes + 1), 1);
    expect(result.failures).toHaveLength(1);
    expect(result.failures[0]).toContain("Color palette initial JavaScript");
  });

  it("reports excessive password generator JavaScript", () => {
    const result = evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, PERFORMANCE_BUDGET.passwordGeneratorInitialJsBytes + 1), 1);
    expect(result.failures).toHaveLength(1);
    expect(result.failures[0]).toContain("Password generator initial JavaScript");
  });

  it("reports excessive EMI calculator JavaScript", () => {
    const result = evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, PERFORMANCE_BUDGET.emiCalculatorInitialJsBytes + 1), 1);
    expect(result.failures).toHaveLength(1);
    expect(result.failures[0]).toContain("EMI calculator initial JavaScript");
  });

  it("reports excessive zikir counter JavaScript", () => {
    const result = evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, PERFORMANCE_BUDGET.zikirCounterInitialJsBytes + 1), 1);
    expect(result.failures).toHaveLength(1);
    expect(result.failures[0]).toContain("Zikir counter initial JavaScript");
  });

  it("reports excessive tic-tac-toe JavaScript", () => {
    const result = evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, PERFORMANCE_BUDGET.ticTacToeInitialJsBytes + 1), 1);
    expect(result.failures).toHaveLength(1);
    expect(result.failures[0]).toContain("Tic-tac-toe initial JavaScript");
  });

  it("reports excessive achievements JavaScript", () => {
    const result = evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, PERFORMANCE_BUDGET.achievementsInitialJsBytes + 1), 1);
    expect(result.failures).toHaveLength(1);
    expect(result.failures[0]).toContain("Achievements initial JavaScript");
  });

  it("reports excessive inspiration JavaScript", () => {
    const result = evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, PERFORMANCE_BUDGET.inspirationInitialJsBytes + 1), 1);
    expect(result.failures).toHaveLength(1);
    expect(result.failures[0]).toContain("Inspiration initial JavaScript");
  });

  it("reports excessive templates JavaScript", () => {
    const result = evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, PERFORMANCE_BUDGET.templatesInitialJsBytes + 1), 1);
    expect(result.failures).toHaveLength(1);
    expect(result.failures[0]).toContain("Templates initial JavaScript");
  });

  it("reports excessive games JavaScript", () => {
    const result = evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, PERFORMANCE_BUDGET.gamesInitialJsBytes + 1), 1);
    expect(result.failures).toHaveLength(1);
    expect(result.failures[0]).toContain("Games initial JavaScript");
  });

  it("reports excessive offline JavaScript", () => {
    const routeStats = stats();
    routeStats[26] = { route: "/offline", firstLoadUncompressedJsBytes: PERFORMANCE_BUDGET.offlineInitialJsBytes + 1 };
    const result = evaluatePerformanceBudget(routeStats, 1);
    expect(result.failures).toHaveLength(1);
    expect(result.failures[0]).toContain("Offline initial JavaScript");
  });

  it("reports excessive not-found JavaScript", () => {
    const routeStats = stats();
    routeStats[27] = { route: "/_not-found", firstLoadUncompressedJsBytes: PERFORMANCE_BUDGET.notFoundInitialJsBytes + 1 };
    const result = evaluatePerformanceBudget(routeStats, 1);
    expect(result.failures).toHaveLength(1);
    expect(result.failures[0]).toContain("Not-found initial JavaScript");
  });

  it("reports excessive login JavaScript", () => {
    const routeStats = stats();
    routeStats[28] = { route: "/login", firstLoadUncompressedJsBytes: PERFORMANCE_BUDGET.loginInitialJsBytes + 1 };
    const result = evaluatePerformanceBudget(routeStats, 1);
    expect(result.failures).toHaveLength(1);
    expect(result.failures[0]).toContain("Login initial JavaScript");
  });

  it("reports excessive register JavaScript", () => {
    const routeStats = stats();
    routeStats[29] = { route: "/register", firstLoadUncompressedJsBytes: PERFORMANCE_BUDGET.registerInitialJsBytes + 1 };
    const result = evaluatePerformanceBudget(routeStats, 1);
    expect(result.failures).toHaveLength(1);
    expect(result.failures[0]).toContain("Register initial JavaScript");
  });

  it("reports excessive developers JavaScript", () => {
    const routeStats = stats();
    routeStats[30] = { route: "/developers", firstLoadUncompressedJsBytes: PERFORMANCE_BUDGET.developersInitialJsBytes + 1 };
    const result = evaluatePerformanceBudget(routeStats, 1);
    expect(result.failures).toHaveLength(1);
    expect(result.failures[0]).toContain("Developers initial JavaScript");
  });

  it("reports excessive editor JavaScript", () => {
    const routeStats = stats();
    routeStats[31] = { route: "/editor/[templateId]", firstLoadUncompressedJsBytes: PERFORMANCE_BUDGET.editorInitialJsBytes + 1 };
    const result = evaluatePerformanceBudget(routeStats, 1);
    expect(result.failures).toHaveLength(1);
    expect(result.failures[0]).toContain("Editor initial JavaScript");
  });

  it("reports excessive percentage calculator JavaScript", () => {
    const routeStats = stats();
    routeStats[32] = { route: "/tools/percentage-calculator", firstLoadUncompressedJsBytes: PERFORMANCE_BUDGET.percentageCalculatorInitialJsBytes + 1 };
    const result = evaluatePerformanceBudget(routeStats, 1);
    expect(result.failures).toHaveLength(1);
    expect(result.failures[0]).toContain("Percentage calculator initial JavaScript");
  });

  it("reports excessive CSS", () => {
    const result = evaluatePerformanceBudget(stats(1), PERFORMANCE_BUDGET.totalCssBytes + 1);
    expect(result.failures).toHaveLength(1);
    expect(result.failures[0]).toContain("Total CSS");
  });

  it("reports all failures together", () => {
    const result = evaluatePerformanceBudget(
      stats(
        PERFORMANCE_BUDGET.homeInitialJsBytes + 1,
        PERFORMANCE_BUDGET.toolsInitialJsBytes + 1,
        PERFORMANCE_BUDGET.qrMakerInitialJsBytes + 1,
        PERFORMANCE_BUDGET.memeMakerInitialJsBytes + 1,
        PERFORMANCE_BUDGET.faqInitialJsBytes + 1,
        PERFORMANCE_BUDGET.invoiceMakerInitialJsBytes + 1,
        PERFORMANCE_BUDGET.brandKitInitialJsBytes + 1,
        PERFORMANCE_BUDGET.stickerPackInitialJsBytes + 1,
        PERFORMANCE_BUDGET.eventRemindersInitialJsBytes + 1,
        PERFORMANCE_BUDGET.quizGameInitialJsBytes + 1,
        PERFORMANCE_BUDGET.captionGeneratorInitialJsBytes + 1,
        PERFORMANCE_BUDGET.imageCompressorInitialJsBytes + 1,
        PERFORMANCE_BUDGET.currencyConverterInitialJsBytes + 1,
        PERFORMANCE_BUDGET.fontPairingInitialJsBytes + 1,
        PERFORMANCE_BUDGET.jokesQuotesInitialJsBytes + 1,
        PERFORMANCE_BUDGET.textToSpeechInitialJsBytes + 1,
        PERFORMANCE_BUDGET.ageBmiCalculatorInitialJsBytes + 1,
        PERFORMANCE_BUDGET.colorPaletteInitialJsBytes + 1,
        PERFORMANCE_BUDGET.passwordGeneratorInitialJsBytes + 1,
        PERFORMANCE_BUDGET.emiCalculatorInitialJsBytes + 1,
        PERFORMANCE_BUDGET.zikirCounterInitialJsBytes + 1,
        PERFORMANCE_BUDGET.ticTacToeInitialJsBytes + 1,
        PERFORMANCE_BUDGET.achievementsInitialJsBytes + 1,
        PERFORMANCE_BUDGET.inspirationInitialJsBytes + 1,
        PERFORMANCE_BUDGET.templatesInitialJsBytes + 1,
        PERFORMANCE_BUDGET.gamesInitialJsBytes + 1,
        PERFORMANCE_BUDGET.offlineInitialJsBytes + 1,
        PERFORMANCE_BUDGET.notFoundInitialJsBytes + 1,
        PERFORMANCE_BUDGET.loginInitialJsBytes + 1,
        PERFORMANCE_BUDGET.registerInitialJsBytes + 1,
        PERFORMANCE_BUDGET.developersInitialJsBytes + 1,
        PERFORMANCE_BUDGET.editorInitialJsBytes + 1,
        PERFORMANCE_BUDGET.percentageCalculatorInitialJsBytes + 1,
      ),
      PERFORMANCE_BUDGET.totalCssBytes + 1,
    );
    expect(result.failures).toHaveLength(34);
    expect(result.failures.join("\n")).toContain("Home initial JavaScript");
    expect(result.failures.join("\n")).toContain("Tools index initial JavaScript");
    expect(result.failures.join("\n")).toContain("QR maker initial JavaScript");
    expect(result.failures.join("\n")).toContain("Meme maker initial JavaScript");
    expect(result.failures.join("\n")).toContain("FAQ initial JavaScript");
    expect(result.failures.join("\n")).toContain("Invoice maker initial JavaScript");
    expect(result.failures.join("\n")).toContain("Brand kit initial JavaScript");
    expect(result.failures.join("\n")).toContain("Sticker pack initial JavaScript");
    expect(result.failures.join("\n")).toContain("Event reminders initial JavaScript");
    expect(result.failures.join("\n")).toContain("Quiz game initial JavaScript");
    expect(result.failures.join("\n")).toContain("Caption generator initial JavaScript");
    expect(result.failures.join("\n")).toContain("Image compressor initial JavaScript");
    expect(result.failures.join("\n")).toContain("Currency converter initial JavaScript");
    expect(result.failures.join("\n")).toContain("Font pairing initial JavaScript");
    expect(result.failures.join("\n")).toContain("Jokes and quotes initial JavaScript");
    expect(result.failures.join("\n")).toContain("Text to speech initial JavaScript");
    expect(result.failures.join("\n")).toContain("Age and BMI calculator initial JavaScript");
    expect(result.failures.join("\n")).toContain("Color palette initial JavaScript");
    expect(result.failures.join("\n")).toContain("Password generator initial JavaScript");
    expect(result.failures.join("\n")).toContain("EMI calculator initial JavaScript");
    expect(result.failures.join("\n")).toContain("Zikir counter initial JavaScript");
    expect(result.failures.join("\n")).toContain("Tic-tac-toe initial JavaScript");
    expect(result.failures.join("\n")).toContain("Achievements initial JavaScript");
    expect(result.failures.join("\n")).toContain("Inspiration initial JavaScript");
    expect(result.failures.join("\n")).toContain("Templates initial JavaScript");
    expect(result.failures.join("\n")).toContain("Games initial JavaScript");
    expect(result.failures.join("\n")).toContain("Offline initial JavaScript");
    expect(result.failures.join("\n")).toContain("Not-found initial JavaScript");
    expect(result.failures.join("\n")).toContain("Login initial JavaScript");
    expect(result.failures.join("\n")).toContain("Register initial JavaScript");
    expect(result.failures.join("\n")).toContain("Developers initial JavaScript");
    expect(result.failures.join("\n")).toContain("Editor initial JavaScript");
    expect(result.failures.join("\n")).toContain("Percentage calculator initial JavaScript");
    expect(result.failures.join("\n")).toContain("Total CSS");
  });

  it("rejects missing or invalid route statistics", () => {
    expect(() => evaluatePerformanceBudget([], 0)).toThrow("Home route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(Number.NaN), 0)).toThrow("Home route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget([{ route: "/", firstLoadUncompressedJsBytes: 1 }], 0)).toThrow("Tools index route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, Number.NaN), 0)).toThrow("Tools index route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1).slice(0, 2), 0)).toThrow("QR maker route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, Number.NaN), 0)).toThrow("QR maker route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1).slice(0, 3), 0)).toThrow("Meme maker route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, Number.NaN), 0)).toThrow("Meme maker route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, 1).slice(0, 4), 0)).toThrow("FAQ route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, 1, Number.NaN), 0)).toThrow("FAQ route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, 1, 1).slice(0, 5), 0)).toThrow("Invoice maker route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, Number.NaN), 0)).toThrow("Invoice maker route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1).slice(0, 6), 0)).toThrow("Brand kit route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, Number.NaN), 0)).toThrow("Brand kit route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1).slice(0, 7), 0)).toThrow("Sticker pack route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, Number.NaN), 0)).toThrow("Sticker pack route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1).slice(0, 8), 0)).toThrow("Event reminders route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, Number.NaN), 0)).toThrow("Event reminders route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1).slice(0, 9), 0)).toThrow("Quiz game route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, Number.NaN), 0)).toThrow("Quiz game route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1).slice(0, 10), 0)).toThrow("Caption generator route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, Number.NaN), 0)).toThrow("Caption generator route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1).slice(0, 11), 0)).toThrow("Image compressor route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, Number.NaN), 0)).toThrow("Image compressor route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1).slice(0, 12), 0)).toThrow("Currency converter route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, Number.NaN), 0)).toThrow("Currency converter route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1).slice(0, 13), 0)).toThrow("Font pairing route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, Number.NaN), 0)).toThrow("Font pairing route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1).slice(0, 14), 0)).toThrow("Jokes and quotes route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, Number.NaN), 0)).toThrow("Jokes and quotes route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1).slice(0, 15), 0)).toThrow("Text to speech route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, Number.NaN), 0)).toThrow("Text to speech route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1).slice(0, 16), 0)).toThrow("Age and BMI calculator route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, Number.NaN), 0)).toThrow("Age and BMI calculator route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1).slice(0, 17), 0)).toThrow("Color palette route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, Number.NaN), 0)).toThrow("Color palette route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1).slice(0, 18), 0)).toThrow("Password generator route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, Number.NaN), 0)).toThrow("Password generator route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1).slice(0, 19), 0)).toThrow("EMI calculator route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, Number.NaN), 0)).toThrow("EMI calculator route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1).slice(0, 20), 0)).toThrow("Zikir counter route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, Number.NaN), 0)).toThrow("Zikir counter route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1).slice(0, 21), 0)).toThrow("Tic-tac-toe route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, Number.NaN), 0)).toThrow("Tic-tac-toe route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1).slice(0, 22), 0)).toThrow("Achievements route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, Number.NaN), 0)).toThrow("Achievements route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1).slice(0, 23), 0)).toThrow("Inspiration route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, Number.NaN), 0)).toThrow("Inspiration route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1).slice(0, 24), 0)).toThrow("Templates route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, Number.NaN), 0)).toThrow("Templates route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1).slice(0, 25), 0)).toThrow("Games route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, Number.NaN), 0)).toThrow("Games route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats().slice(0, 26), 0)).toThrow("Offline route first-load JavaScript statistics are missing or invalid");
    const invalidOfflineStats = stats();
    invalidOfflineStats[26] = { route: "/offline", firstLoadUncompressedJsBytes: Number.NaN };
    expect(() => evaluatePerformanceBudget(invalidOfflineStats, 0)).toThrow("Offline route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats().slice(0, 27), 0)).toThrow("Not-found route first-load JavaScript statistics are missing or invalid");
    const invalidNotFoundStats = stats();
    invalidNotFoundStats[27] = { route: "/_not-found", firstLoadUncompressedJsBytes: Number.NaN };
    expect(() => evaluatePerformanceBudget(invalidNotFoundStats, 0)).toThrow("Not-found route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats().slice(0, 28), 0)).toThrow("Login route first-load JavaScript statistics are missing or invalid");
    const invalidLoginStats = stats();
    invalidLoginStats[28] = { route: "/login", firstLoadUncompressedJsBytes: Number.NaN };
    expect(() => evaluatePerformanceBudget(invalidLoginStats, 0)).toThrow("Login route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats().slice(0, 29), 0)).toThrow("Register route first-load JavaScript statistics are missing or invalid");
    const invalidRegisterStats = stats();
    invalidRegisterStats[29] = { route: "/register", firstLoadUncompressedJsBytes: Number.NaN };
    expect(() => evaluatePerformanceBudget(invalidRegisterStats, 0)).toThrow("Register route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats().slice(0, 30), 0)).toThrow("Developers route first-load JavaScript statistics are missing or invalid");
    const invalidDevelopersStats = stats();
    invalidDevelopersStats[30] = { route: "/developers", firstLoadUncompressedJsBytes: Number.NaN };
    expect(() => evaluatePerformanceBudget(invalidDevelopersStats, 0)).toThrow("Developers route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats().slice(0, 31), 0)).toThrow("Editor route first-load JavaScript statistics are missing or invalid");
    const invalidEditorStats = stats();
    invalidEditorStats[31] = { route: "/editor/[templateId]", firstLoadUncompressedJsBytes: Number.NaN };
    expect(() => evaluatePerformanceBudget(invalidEditorStats, 0)).toThrow("Editor route first-load JavaScript statistics are missing or invalid");
    expect(() => evaluatePerformanceBudget(stats().slice(0, 32), 0)).toThrow("Percentage calculator route first-load JavaScript statistics are missing or invalid");
    const invalidPercentageCalculatorStats = stats();
    invalidPercentageCalculatorStats[32] = { route: "/tools/percentage-calculator", firstLoadUncompressedJsBytes: Number.NaN };
    expect(() => evaluatePerformanceBudget(invalidPercentageCalculatorStats, 0)).toThrow("Percentage calculator route first-load JavaScript statistics are missing or invalid");
  });

  it("rejects invalid CSS measurements", () => {
    expect(() => evaluatePerformanceBudget(stats(), -1)).toThrow("Total CSS bytes are invalid");
  });

  it("counts nested CSS files and ignores other assets", () => {
    const directory = mkdtempSync(join(tmpdir(), "hfw-performance-"));
    try {
      mkdirSync(join(directory, "nested"));
      writeFileSync(join(directory, "app.css"), "12345");
      writeFileSync(join(directory, "nested", "tool.css"), "1234567");
      writeFileSync(join(directory, "nested", "app.js"), "ignored");
      expect(collectCssBytes(directory)).toBe(12);
    } finally {
      rmSync(directory, { recursive: true, force: true });
    }
  });
});
