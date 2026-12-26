import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const PERFORMANCE_BUDGET = Object.freeze({
  homeInitialJsBytes: 600_000,
  toolsInitialJsBytes: 600_000,
  qrMakerInitialJsBytes: 600_000,
  memeMakerInitialJsBytes: 600_000,
  faqInitialJsBytes: 600_000,
  invoiceMakerInitialJsBytes: 600_000,
  brandKitInitialJsBytes: 600_000,
  stickerPackInitialJsBytes: 600_000,
  eventRemindersInitialJsBytes: 600_000,
  quizGameInitialJsBytes: 600_000,
  captionGeneratorInitialJsBytes: 600_000,
  imageCompressorInitialJsBytes: 600_000,
  currencyConverterInitialJsBytes: 600_000,
  fontPairingInitialJsBytes: 600_000,
  jokesQuotesInitialJsBytes: 600_000,
  textToSpeechInitialJsBytes: 600_000,
  ageBmiCalculatorInitialJsBytes: 600_000,
  colorPaletteInitialJsBytes: 600_000,
  passwordGeneratorInitialJsBytes: 600_000,
  emiCalculatorInitialJsBytes: 600_000,
  zikirCounterInitialJsBytes: 600_000,
  ticTacToeInitialJsBytes: 600_000,
  achievementsInitialJsBytes: 600_000,
  inspirationInitialJsBytes: 600_000,
  templatesInitialJsBytes: 600_000,
  gamesInitialJsBytes: 600_000,
  offlineInitialJsBytes: 600_000,
  notFoundInitialJsBytes: 600_000,
  loginInitialJsBytes: 600_000,
  registerInitialJsBytes: 600_000,
  developersInitialJsBytes: 600_000,
  editorInitialJsBytes: 600_000,
  percentageCalculatorInitialJsBytes: 600_000,
  totalCssBytes: 65_536,
});

export function evaluatePerformanceBudget(routeStats, totalCssBytes, budget = PERFORMANCE_BUDGET) {
  const home = Array.isArray(routeStats) ? routeStats.find((entry) => entry?.route === "/") : undefined;
  const tools = Array.isArray(routeStats) ? routeStats.find((entry) => entry?.route === "/tools") : undefined;
  const qrMaker = Array.isArray(routeStats) ? routeStats.find((entry) => entry?.route === "/tools/qr-maker") : undefined;
  const memeMaker = Array.isArray(routeStats) ? routeStats.find((entry) => entry?.route === "/tools/meme-maker") : undefined;
  const faq = Array.isArray(routeStats) ? routeStats.find((entry) => entry?.route === "/tools/faq") : undefined;
  const invoiceMaker = Array.isArray(routeStats) ? routeStats.find((entry) => entry?.route === "/tools/invoice-maker") : undefined;
  const brandKit = Array.isArray(routeStats) ? routeStats.find((entry) => entry?.route === "/tools/brand-kit") : undefined;
  const stickerPack = Array.isArray(routeStats) ? routeStats.find((entry) => entry?.route === "/tools/sticker-pack") : undefined;
  const eventReminders = Array.isArray(routeStats) ? routeStats.find((entry) => entry?.route === "/tools/event-reminders") : undefined;
  const quizGame = Array.isArray(routeStats) ? routeStats.find((entry) => entry?.route === "/tools/quiz-game") : undefined;
  const captionGenerator = Array.isArray(routeStats) ? routeStats.find((entry) => entry?.route === "/tools/caption-generator") : undefined;
  const imageCompressor = Array.isArray(routeStats) ? routeStats.find((entry) => entry?.route === "/tools/image-compressor") : undefined;
  const currencyConverter = Array.isArray(routeStats) ? routeStats.find((entry) => entry?.route === "/tools/currency-converter") : undefined;
  const fontPairing = Array.isArray(routeStats) ? routeStats.find((entry) => entry?.route === "/tools/font-pairing") : undefined;
  const jokesQuotes = Array.isArray(routeStats) ? routeStats.find((entry) => entry?.route === "/tools/jokes-quotes") : undefined;
  const textToSpeech = Array.isArray(routeStats) ? routeStats.find((entry) => entry?.route === "/tools/text-to-speech") : undefined;
  const ageBmiCalculator = Array.isArray(routeStats) ? routeStats.find((entry) => entry?.route === "/tools/age-bmi-calculator") : undefined;
  const colorPalette = Array.isArray(routeStats) ? routeStats.find((entry) => entry?.route === "/tools/color-palette") : undefined;
  const passwordGenerator = Array.isArray(routeStats) ? routeStats.find((entry) => entry?.route === "/tools/password-generator") : undefined;
  const emiCalculator = Array.isArray(routeStats) ? routeStats.find((entry) => entry?.route === "/tools/emi-calculator") : undefined;
  const zikirCounter = Array.isArray(routeStats) ? routeStats.find((entry) => entry?.route === "/tools/zikir-counter") : undefined;
  const ticTacToe = Array.isArray(routeStats) ? routeStats.find((entry) => entry?.route === "/games/tic-tac-toe") : undefined;
  const achievements = Array.isArray(routeStats) ? routeStats.find((entry) => entry?.route === "/achievements") : undefined;
  const inspiration = Array.isArray(routeStats) ? routeStats.find((entry) => entry?.route === "/inspiration") : undefined;
  const templates = Array.isArray(routeStats) ? routeStats.find((entry) => entry?.route === "/templates") : undefined;
  const games = Array.isArray(routeStats) ? routeStats.find((entry) => entry?.route === "/games") : undefined;
  const offline = Array.isArray(routeStats) ? routeStats.find((entry) => entry?.route === "/offline") : undefined;
  const notFound = Array.isArray(routeStats) ? routeStats.find((entry) => entry?.route === "/_not-found") : undefined;
  const login = Array.isArray(routeStats) ? routeStats.find((entry) => entry?.route === "/login") : undefined;
  const register = Array.isArray(routeStats) ? routeStats.find((entry) => entry?.route === "/register") : undefined;
  const developers = Array.isArray(routeStats) ? routeStats.find((entry) => entry?.route === "/developers") : undefined;
  const editor = Array.isArray(routeStats) ? routeStats.find((entry) => entry?.route === "/editor/[templateId]") : undefined;
  const percentageCalculator = Array.isArray(routeStats) ? routeStats.find((entry) => entry?.route === "/tools/percentage-calculator") : undefined;
  const homeInitialJsBytes = home?.firstLoadUncompressedJsBytes;
  const toolsInitialJsBytes = tools?.firstLoadUncompressedJsBytes;
  const qrMakerInitialJsBytes = qrMaker?.firstLoadUncompressedJsBytes;
  const memeMakerInitialJsBytes = memeMaker?.firstLoadUncompressedJsBytes;
  const faqInitialJsBytes = faq?.firstLoadUncompressedJsBytes;
  const invoiceMakerInitialJsBytes = invoiceMaker?.firstLoadUncompressedJsBytes;
  const brandKitInitialJsBytes = brandKit?.firstLoadUncompressedJsBytes;
  const stickerPackInitialJsBytes = stickerPack?.firstLoadUncompressedJsBytes;
  const eventRemindersInitialJsBytes = eventReminders?.firstLoadUncompressedJsBytes;
  const quizGameInitialJsBytes = quizGame?.firstLoadUncompressedJsBytes;
  const captionGeneratorInitialJsBytes = captionGenerator?.firstLoadUncompressedJsBytes;
  const imageCompressorInitialJsBytes = imageCompressor?.firstLoadUncompressedJsBytes;
  const currencyConverterInitialJsBytes = currencyConverter?.firstLoadUncompressedJsBytes;
  const fontPairingInitialJsBytes = fontPairing?.firstLoadUncompressedJsBytes;
  const jokesQuotesInitialJsBytes = jokesQuotes?.firstLoadUncompressedJsBytes;
  const textToSpeechInitialJsBytes = textToSpeech?.firstLoadUncompressedJsBytes;
  const ageBmiCalculatorInitialJsBytes = ageBmiCalculator?.firstLoadUncompressedJsBytes;
  const colorPaletteInitialJsBytes = colorPalette?.firstLoadUncompressedJsBytes;
  const passwordGeneratorInitialJsBytes = passwordGenerator?.firstLoadUncompressedJsBytes;
  const emiCalculatorInitialJsBytes = emiCalculator?.firstLoadUncompressedJsBytes;
  const zikirCounterInitialJsBytes = zikirCounter?.firstLoadUncompressedJsBytes;
  const ticTacToeInitialJsBytes = ticTacToe?.firstLoadUncompressedJsBytes;
  const achievementsInitialJsBytes = achievements?.firstLoadUncompressedJsBytes;
  const inspirationInitialJsBytes = inspiration?.firstLoadUncompressedJsBytes;
  const templatesInitialJsBytes = templates?.firstLoadUncompressedJsBytes;
  const gamesInitialJsBytes = games?.firstLoadUncompressedJsBytes;
  const offlineInitialJsBytes = offline?.firstLoadUncompressedJsBytes;
  const notFoundInitialJsBytes = notFound?.firstLoadUncompressedJsBytes;
  const loginInitialJsBytes = login?.firstLoadUncompressedJsBytes;
  const registerInitialJsBytes = register?.firstLoadUncompressedJsBytes;
  const developersInitialJsBytes = developers?.firstLoadUncompressedJsBytes;
  const editorInitialJsBytes = editor?.firstLoadUncompressedJsBytes;
  const percentageCalculatorInitialJsBytes = percentageCalculator?.firstLoadUncompressedJsBytes;
  if (!Number.isFinite(homeInitialJsBytes) || homeInitialJsBytes < 0) {
    throw new Error("Home route first-load JavaScript statistics are missing or invalid");
  }
  if (!Number.isFinite(toolsInitialJsBytes) || toolsInitialJsBytes < 0) {
    throw new Error("Tools index route first-load JavaScript statistics are missing or invalid");
  }
  if (!Number.isFinite(qrMakerInitialJsBytes) || qrMakerInitialJsBytes < 0) {
    throw new Error("QR maker route first-load JavaScript statistics are missing or invalid");
  }
  if (!Number.isFinite(memeMakerInitialJsBytes) || memeMakerInitialJsBytes < 0) {
    throw new Error("Meme maker route first-load JavaScript statistics are missing or invalid");
  }
  if (!Number.isFinite(faqInitialJsBytes) || faqInitialJsBytes < 0) {
    throw new Error("FAQ route first-load JavaScript statistics are missing or invalid");
  }
  if (!Number.isFinite(invoiceMakerInitialJsBytes) || invoiceMakerInitialJsBytes < 0) {
    throw new Error("Invoice maker route first-load JavaScript statistics are missing or invalid");
  }
  if (!Number.isFinite(brandKitInitialJsBytes) || brandKitInitialJsBytes < 0) {
    throw new Error("Brand kit route first-load JavaScript statistics are missing or invalid");
  }
  if (!Number.isFinite(stickerPackInitialJsBytes) || stickerPackInitialJsBytes < 0) {
    throw new Error("Sticker pack route first-load JavaScript statistics are missing or invalid");
  }
  if (!Number.isFinite(eventRemindersInitialJsBytes) || eventRemindersInitialJsBytes < 0) {
    throw new Error("Event reminders route first-load JavaScript statistics are missing or invalid");
  }
  if (!Number.isFinite(quizGameInitialJsBytes) || quizGameInitialJsBytes < 0) {
    throw new Error("Quiz game route first-load JavaScript statistics are missing or invalid");
  }
  if (!Number.isFinite(captionGeneratorInitialJsBytes) || captionGeneratorInitialJsBytes < 0) {
    throw new Error("Caption generator route first-load JavaScript statistics are missing or invalid");
  }
  if (!Number.isFinite(imageCompressorInitialJsBytes) || imageCompressorInitialJsBytes < 0) {
    throw new Error("Image compressor route first-load JavaScript statistics are missing or invalid");
  }
  if (!Number.isFinite(currencyConverterInitialJsBytes) || currencyConverterInitialJsBytes < 0) {
    throw new Error("Currency converter route first-load JavaScript statistics are missing or invalid");
  }
  if (!Number.isFinite(fontPairingInitialJsBytes) || fontPairingInitialJsBytes < 0) {
    throw new Error("Font pairing route first-load JavaScript statistics are missing or invalid");
  }
  if (!Number.isFinite(jokesQuotesInitialJsBytes) || jokesQuotesInitialJsBytes < 0) {
    throw new Error("Jokes and quotes route first-load JavaScript statistics are missing or invalid");
  }
  if (!Number.isFinite(textToSpeechInitialJsBytes) || textToSpeechInitialJsBytes < 0) {
    throw new Error("Text to speech route first-load JavaScript statistics are missing or invalid");
  }
  if (!Number.isFinite(ageBmiCalculatorInitialJsBytes) || ageBmiCalculatorInitialJsBytes < 0) {
    throw new Error("Age and BMI calculator route first-load JavaScript statistics are missing or invalid");
  }
  if (!Number.isFinite(colorPaletteInitialJsBytes) || colorPaletteInitialJsBytes < 0) {
    throw new Error("Color palette route first-load JavaScript statistics are missing or invalid");
  }
  if (!Number.isFinite(passwordGeneratorInitialJsBytes) || passwordGeneratorInitialJsBytes < 0) {
    throw new Error("Password generator route first-load JavaScript statistics are missing or invalid");
  }
  if (!Number.isFinite(emiCalculatorInitialJsBytes) || emiCalculatorInitialJsBytes < 0) {
    throw new Error("EMI calculator route first-load JavaScript statistics are missing or invalid");
  }
  if (!Number.isFinite(zikirCounterInitialJsBytes) || zikirCounterInitialJsBytes < 0) {
    throw new Error("Zikir counter route first-load JavaScript statistics are missing or invalid");
  }
  if (!Number.isFinite(ticTacToeInitialJsBytes) || ticTacToeInitialJsBytes < 0) {
    throw new Error("Tic-tac-toe route first-load JavaScript statistics are missing or invalid");
  }
  if (!Number.isFinite(achievementsInitialJsBytes) || achievementsInitialJsBytes < 0) {
    throw new Error("Achievements route first-load JavaScript statistics are missing or invalid");
  }
  if (!Number.isFinite(inspirationInitialJsBytes) || inspirationInitialJsBytes < 0) {
    throw new Error("Inspiration route first-load JavaScript statistics are missing or invalid");
  }
  if (!Number.isFinite(templatesInitialJsBytes) || templatesInitialJsBytes < 0) {
    throw new Error("Templates route first-load JavaScript statistics are missing or invalid");
  }
  if (!Number.isFinite(gamesInitialJsBytes) || gamesInitialJsBytes < 0) {
    throw new Error("Games route first-load JavaScript statistics are missing or invalid");
  }
  if (!Number.isFinite(offlineInitialJsBytes) || offlineInitialJsBytes < 0) {
    throw new Error("Offline route first-load JavaScript statistics are missing or invalid");
  }
  if (!Number.isFinite(notFoundInitialJsBytes) || notFoundInitialJsBytes < 0) {
    throw new Error("Not-found route first-load JavaScript statistics are missing or invalid");
  }
  if (!Number.isFinite(loginInitialJsBytes) || loginInitialJsBytes < 0) {
    throw new Error("Login route first-load JavaScript statistics are missing or invalid");
  }
  if (!Number.isFinite(registerInitialJsBytes) || registerInitialJsBytes < 0) {
    throw new Error("Register route first-load JavaScript statistics are missing or invalid");
  }
  if (!Number.isFinite(developersInitialJsBytes) || developersInitialJsBytes < 0) {
    throw new Error("Developers route first-load JavaScript statistics are missing or invalid");
  }
  if (!Number.isFinite(editorInitialJsBytes) || editorInitialJsBytes < 0) {
    throw new Error("Editor route first-load JavaScript statistics are missing or invalid");
  }
  if (!Number.isFinite(percentageCalculatorInitialJsBytes) || percentageCalculatorInitialJsBytes < 0) {
    throw new Error("Percentage calculator route first-load JavaScript statistics are missing or invalid");
  }
  if (!Number.isFinite(totalCssBytes) || totalCssBytes < 0) {
    throw new Error("Total CSS bytes are invalid");
  }
  const failures = [];
  if (homeInitialJsBytes > budget.homeInitialJsBytes) {
    failures.push(`Home initial JavaScript is ${homeInitialJsBytes} bytes; limit is ${budget.homeInitialJsBytes} bytes`);
  }
  if (toolsInitialJsBytes > budget.toolsInitialJsBytes) {
    failures.push(`Tools index initial JavaScript is ${toolsInitialJsBytes} bytes; limit is ${budget.toolsInitialJsBytes} bytes`);
  }
  if (qrMakerInitialJsBytes > budget.qrMakerInitialJsBytes) {
    failures.push(`QR maker initial JavaScript is ${qrMakerInitialJsBytes} bytes; limit is ${budget.qrMakerInitialJsBytes} bytes`);
  }
  if (memeMakerInitialJsBytes > budget.memeMakerInitialJsBytes) {
    failures.push(`Meme maker initial JavaScript is ${memeMakerInitialJsBytes} bytes; limit is ${budget.memeMakerInitialJsBytes} bytes`);
  }
  if (faqInitialJsBytes > budget.faqInitialJsBytes) {
    failures.push(`FAQ initial JavaScript is ${faqInitialJsBytes} bytes; limit is ${budget.faqInitialJsBytes} bytes`);
  }
  if (invoiceMakerInitialJsBytes > budget.invoiceMakerInitialJsBytes) {
    failures.push(`Invoice maker initial JavaScript is ${invoiceMakerInitialJsBytes} bytes; limit is ${budget.invoiceMakerInitialJsBytes} bytes`);
  }
  if (brandKitInitialJsBytes > budget.brandKitInitialJsBytes) {
    failures.push(`Brand kit initial JavaScript is ${brandKitInitialJsBytes} bytes; limit is ${budget.brandKitInitialJsBytes} bytes`);
  }
  if (stickerPackInitialJsBytes > budget.stickerPackInitialJsBytes) {
    failures.push(`Sticker pack initial JavaScript is ${stickerPackInitialJsBytes} bytes; limit is ${budget.stickerPackInitialJsBytes} bytes`);
  }
  if (eventRemindersInitialJsBytes > budget.eventRemindersInitialJsBytes) {
    failures.push(`Event reminders initial JavaScript is ${eventRemindersInitialJsBytes} bytes; limit is ${budget.eventRemindersInitialJsBytes} bytes`);
  }
  if (quizGameInitialJsBytes > budget.quizGameInitialJsBytes) {
    failures.push(`Quiz game initial JavaScript is ${quizGameInitialJsBytes} bytes; limit is ${budget.quizGameInitialJsBytes} bytes`);
  }
  if (captionGeneratorInitialJsBytes > budget.captionGeneratorInitialJsBytes) {
    failures.push(`Caption generator initial JavaScript is ${captionGeneratorInitialJsBytes} bytes; limit is ${budget.captionGeneratorInitialJsBytes} bytes`);
  }
  if (imageCompressorInitialJsBytes > budget.imageCompressorInitialJsBytes) {
    failures.push(`Image compressor initial JavaScript is ${imageCompressorInitialJsBytes} bytes; limit is ${budget.imageCompressorInitialJsBytes} bytes`);
  }
  if (currencyConverterInitialJsBytes > budget.currencyConverterInitialJsBytes) {
    failures.push(`Currency converter initial JavaScript is ${currencyConverterInitialJsBytes} bytes; limit is ${budget.currencyConverterInitialJsBytes} bytes`);
  }
  if (fontPairingInitialJsBytes > budget.fontPairingInitialJsBytes) {
    failures.push(`Font pairing initial JavaScript is ${fontPairingInitialJsBytes} bytes; limit is ${budget.fontPairingInitialJsBytes} bytes`);
  }
  if (jokesQuotesInitialJsBytes > budget.jokesQuotesInitialJsBytes) {
    failures.push(`Jokes and quotes initial JavaScript is ${jokesQuotesInitialJsBytes} bytes; limit is ${budget.jokesQuotesInitialJsBytes} bytes`);
  }
  if (textToSpeechInitialJsBytes > budget.textToSpeechInitialJsBytes) {
    failures.push(`Text to speech initial JavaScript is ${textToSpeechInitialJsBytes} bytes; limit is ${budget.textToSpeechInitialJsBytes} bytes`);
  }
  if (ageBmiCalculatorInitialJsBytes > budget.ageBmiCalculatorInitialJsBytes) {
    failures.push(`Age and BMI calculator initial JavaScript is ${ageBmiCalculatorInitialJsBytes} bytes; limit is ${budget.ageBmiCalculatorInitialJsBytes} bytes`);
  }
  if (colorPaletteInitialJsBytes > budget.colorPaletteInitialJsBytes) {
    failures.push(`Color palette initial JavaScript is ${colorPaletteInitialJsBytes} bytes; limit is ${budget.colorPaletteInitialJsBytes} bytes`);
  }
  if (passwordGeneratorInitialJsBytes > budget.passwordGeneratorInitialJsBytes) {
    failures.push(`Password generator initial JavaScript is ${passwordGeneratorInitialJsBytes} bytes; limit is ${budget.passwordGeneratorInitialJsBytes} bytes`);
  }
  if (emiCalculatorInitialJsBytes > budget.emiCalculatorInitialJsBytes) {
    failures.push(`EMI calculator initial JavaScript is ${emiCalculatorInitialJsBytes} bytes; limit is ${budget.emiCalculatorInitialJsBytes} bytes`);
  }
  if (zikirCounterInitialJsBytes > budget.zikirCounterInitialJsBytes) {
    failures.push(`Zikir counter initial JavaScript is ${zikirCounterInitialJsBytes} bytes; limit is ${budget.zikirCounterInitialJsBytes} bytes`);
  }
  if (ticTacToeInitialJsBytes > budget.ticTacToeInitialJsBytes) {
    failures.push(`Tic-tac-toe initial JavaScript is ${ticTacToeInitialJsBytes} bytes; limit is ${budget.ticTacToeInitialJsBytes} bytes`);
  }
  if (achievementsInitialJsBytes > budget.achievementsInitialJsBytes) {
    failures.push(`Achievements initial JavaScript is ${achievementsInitialJsBytes} bytes; limit is ${budget.achievementsInitialJsBytes} bytes`);
  }
  if (inspirationInitialJsBytes > budget.inspirationInitialJsBytes) {
    failures.push(`Inspiration initial JavaScript is ${inspirationInitialJsBytes} bytes; limit is ${budget.inspirationInitialJsBytes} bytes`);
  }
  if (templatesInitialJsBytes > budget.templatesInitialJsBytes) {
    failures.push(`Templates initial JavaScript is ${templatesInitialJsBytes} bytes; limit is ${budget.templatesInitialJsBytes} bytes`);
  }
  if (gamesInitialJsBytes > budget.gamesInitialJsBytes) {
    failures.push(`Games initial JavaScript is ${gamesInitialJsBytes} bytes; limit is ${budget.gamesInitialJsBytes} bytes`);
  }
  if (offlineInitialJsBytes > budget.offlineInitialJsBytes) {
    failures.push(`Offline initial JavaScript is ${offlineInitialJsBytes} bytes; limit is ${budget.offlineInitialJsBytes} bytes`);
  }
  if (notFoundInitialJsBytes > budget.notFoundInitialJsBytes) {
    failures.push(`Not-found initial JavaScript is ${notFoundInitialJsBytes} bytes; limit is ${budget.notFoundInitialJsBytes} bytes`);
  }
  if (loginInitialJsBytes > budget.loginInitialJsBytes) {
    failures.push(`Login initial JavaScript is ${loginInitialJsBytes} bytes; limit is ${budget.loginInitialJsBytes} bytes`);
  }
  if (registerInitialJsBytes > budget.registerInitialJsBytes) {
    failures.push(`Register initial JavaScript is ${registerInitialJsBytes} bytes; limit is ${budget.registerInitialJsBytes} bytes`);
  }
  if (developersInitialJsBytes > budget.developersInitialJsBytes) {
    failures.push(`Developers initial JavaScript is ${developersInitialJsBytes} bytes; limit is ${budget.developersInitialJsBytes} bytes`);
  }
  if (editorInitialJsBytes > budget.editorInitialJsBytes) {
    failures.push(`Editor initial JavaScript is ${editorInitialJsBytes} bytes; limit is ${budget.editorInitialJsBytes} bytes`);
  }
  if (percentageCalculatorInitialJsBytes > budget.percentageCalculatorInitialJsBytes) {
    failures.push(`Percentage calculator initial JavaScript is ${percentageCalculatorInitialJsBytes} bytes; limit is ${budget.percentageCalculatorInitialJsBytes} bytes`);
  }
  if (totalCssBytes > budget.totalCssBytes) {
    failures.push(`Total CSS is ${totalCssBytes} bytes; limit is ${budget.totalCssBytes} bytes`);
  }
  return { homeInitialJsBytes, toolsInitialJsBytes, qrMakerInitialJsBytes, memeMakerInitialJsBytes, faqInitialJsBytes, invoiceMakerInitialJsBytes, brandKitInitialJsBytes, stickerPackInitialJsBytes, eventRemindersInitialJsBytes, quizGameInitialJsBytes, captionGeneratorInitialJsBytes, imageCompressorInitialJsBytes, currencyConverterInitialJsBytes, fontPairingInitialJsBytes, jokesQuotesInitialJsBytes, textToSpeechInitialJsBytes, ageBmiCalculatorInitialJsBytes, colorPaletteInitialJsBytes, passwordGeneratorInitialJsBytes, emiCalculatorInitialJsBytes, zikirCounterInitialJsBytes, ticTacToeInitialJsBytes, achievementsInitialJsBytes, inspirationInitialJsBytes, templatesInitialJsBytes, gamesInitialJsBytes, offlineInitialJsBytes, notFoundInitialJsBytes, loginInitialJsBytes, registerInitialJsBytes, developersInitialJsBytes, editorInitialJsBytes, percentageCalculatorInitialJsBytes, totalCssBytes, failures };
}

export function collectCssBytes(directory) {
  if (!existsSync(directory)) return 0;
  return readdirSync(directory, { withFileTypes: true }).reduce((total, entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return total + collectCssBytes(path);
    return entry.isFile() && entry.name.endsWith(".css") ? total + statSync(path).size : total;
  }, 0);
}

function main() {
  try {
    const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
    const statsPath = join(root, ".next", "diagnostics", "route-bundle-stats.json");
    const routeStats = JSON.parse(readFileSync(statsPath, "utf8"));
    const result = evaluatePerformanceBudget(routeStats, collectCssBytes(join(root, ".next", "static")));
    if (result.failures.length) {
      for (const failure of result.failures) console.error(`Performance budget failed: ${failure}`);
      process.exitCode = 1;
      return;
    }
    console.log(`Performance budget passed: home initial JS ${result.homeInitialJsBytes}/${PERFORMANCE_BUDGET.homeInitialJsBytes} bytes; tools index initial JS ${result.toolsInitialJsBytes}/${PERFORMANCE_BUDGET.toolsInitialJsBytes} bytes; QR maker initial JS ${result.qrMakerInitialJsBytes}/${PERFORMANCE_BUDGET.qrMakerInitialJsBytes} bytes; meme maker initial JS ${result.memeMakerInitialJsBytes}/${PERFORMANCE_BUDGET.memeMakerInitialJsBytes} bytes; FAQ initial JS ${result.faqInitialJsBytes}/${PERFORMANCE_BUDGET.faqInitialJsBytes} bytes; invoice maker initial JS ${result.invoiceMakerInitialJsBytes}/${PERFORMANCE_BUDGET.invoiceMakerInitialJsBytes} bytes; brand kit initial JS ${result.brandKitInitialJsBytes}/${PERFORMANCE_BUDGET.brandKitInitialJsBytes} bytes; sticker pack initial JS ${result.stickerPackInitialJsBytes}/${PERFORMANCE_BUDGET.stickerPackInitialJsBytes} bytes; event reminders initial JS ${result.eventRemindersInitialJsBytes}/${PERFORMANCE_BUDGET.eventRemindersInitialJsBytes} bytes; quiz game initial JS ${result.quizGameInitialJsBytes}/${PERFORMANCE_BUDGET.quizGameInitialJsBytes} bytes; caption generator initial JS ${result.captionGeneratorInitialJsBytes}/${PERFORMANCE_BUDGET.captionGeneratorInitialJsBytes} bytes; image compressor initial JS ${result.imageCompressorInitialJsBytes}/${PERFORMANCE_BUDGET.imageCompressorInitialJsBytes} bytes; currency converter initial JS ${result.currencyConverterInitialJsBytes}/${PERFORMANCE_BUDGET.currencyConverterInitialJsBytes} bytes; font pairing initial JS ${result.fontPairingInitialJsBytes}/${PERFORMANCE_BUDGET.fontPairingInitialJsBytes} bytes; jokes and quotes initial JS ${result.jokesQuotesInitialJsBytes}/${PERFORMANCE_BUDGET.jokesQuotesInitialJsBytes} bytes; text to speech initial JS ${result.textToSpeechInitialJsBytes}/${PERFORMANCE_BUDGET.textToSpeechInitialJsBytes} bytes; age and BMI calculator initial JS ${result.ageBmiCalculatorInitialJsBytes}/${PERFORMANCE_BUDGET.ageBmiCalculatorInitialJsBytes} bytes; color palette initial JS ${result.colorPaletteInitialJsBytes}/${PERFORMANCE_BUDGET.colorPaletteInitialJsBytes} bytes; password generator initial JS ${result.passwordGeneratorInitialJsBytes}/${PERFORMANCE_BUDGET.passwordGeneratorInitialJsBytes} bytes; EMI calculator initial JS ${result.emiCalculatorInitialJsBytes}/${PERFORMANCE_BUDGET.emiCalculatorInitialJsBytes} bytes; zikir counter initial JS ${result.zikirCounterInitialJsBytes}/${PERFORMANCE_BUDGET.zikirCounterInitialJsBytes} bytes; tic-tac-toe initial JS ${result.ticTacToeInitialJsBytes}/${PERFORMANCE_BUDGET.ticTacToeInitialJsBytes} bytes; achievements initial JS ${result.achievementsInitialJsBytes}/${PERFORMANCE_BUDGET.achievementsInitialJsBytes} bytes; inspiration initial JS ${result.inspirationInitialJsBytes}/${PERFORMANCE_BUDGET.inspirationInitialJsBytes} bytes; templates initial JS ${result.templatesInitialJsBytes}/${PERFORMANCE_BUDGET.templatesInitialJsBytes} bytes; games initial JS ${result.gamesInitialJsBytes}/${PERFORMANCE_BUDGET.gamesInitialJsBytes} bytes; offline initial JS ${result.offlineInitialJsBytes}/${PERFORMANCE_BUDGET.offlineInitialJsBytes} bytes; not-found initial JS ${result.notFoundInitialJsBytes}/${PERFORMANCE_BUDGET.notFoundInitialJsBytes} bytes; login initial JS ${result.loginInitialJsBytes}/${PERFORMANCE_BUDGET.loginInitialJsBytes} bytes; register initial JS ${result.registerInitialJsBytes}/${PERFORMANCE_BUDGET.registerInitialJsBytes} bytes; developers initial JS ${result.developersInitialJsBytes}/${PERFORMANCE_BUDGET.developersInitialJsBytes} bytes; editor initial JS ${result.editorInitialJsBytes}/${PERFORMANCE_BUDGET.editorInitialJsBytes} bytes; percentage calculator initial JS ${result.percentageCalculatorInitialJsBytes}/${PERFORMANCE_BUDGET.percentageCalculatorInitialJsBytes} bytes; total CSS ${result.totalCssBytes}/${PERFORMANCE_BUDGET.totalCssBytes} bytes (uncompressed)`);
  } catch (cause) {
    console.error(`Performance budget could not run: ${cause instanceof Error ? cause.message : String(cause)}`);
    process.exitCode = 1;
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) main();
