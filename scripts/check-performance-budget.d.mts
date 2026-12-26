export type RouteBundleStat = {
  route: string;
  firstLoadUncompressedJsBytes: number;
};

export type PerformanceBudget = {
  homeInitialJsBytes: number;
  toolsInitialJsBytes: number;
  qrMakerInitialJsBytes: number;
  memeMakerInitialJsBytes: number;
  faqInitialJsBytes: number;
  invoiceMakerInitialJsBytes: number;
  brandKitInitialJsBytes: number;
  stickerPackInitialJsBytes: number;
  eventRemindersInitialJsBytes: number;
  quizGameInitialJsBytes: number;
  captionGeneratorInitialJsBytes: number;
  imageCompressorInitialJsBytes: number;
  currencyConverterInitialJsBytes: number;
  fontPairingInitialJsBytes: number;
  jokesQuotesInitialJsBytes: number;
  textToSpeechInitialJsBytes: number;
  ageBmiCalculatorInitialJsBytes: number;
  colorPaletteInitialJsBytes: number;
  passwordGeneratorInitialJsBytes: number;
  emiCalculatorInitialJsBytes: number;
  zikirCounterInitialJsBytes: number;
  ticTacToeInitialJsBytes: number;
  achievementsInitialJsBytes: number;
  inspirationInitialJsBytes: number;
  templatesInitialJsBytes: number;
  gamesInitialJsBytes: number;
  offlineInitialJsBytes: number;
  notFoundInitialJsBytes: number;
  loginInitialJsBytes: number;
  registerInitialJsBytes: number;
  developersInitialJsBytes: number;
  editorInitialJsBytes: number;
  percentageCalculatorInitialJsBytes: number;
  totalCssBytes: number;
};

export type PerformanceBudgetResult = {
  homeInitialJsBytes: number;
  toolsInitialJsBytes: number;
  qrMakerInitialJsBytes: number;
  memeMakerInitialJsBytes: number;
  faqInitialJsBytes: number;
  invoiceMakerInitialJsBytes: number;
  brandKitInitialJsBytes: number;
  stickerPackInitialJsBytes: number;
  eventRemindersInitialJsBytes: number;
  quizGameInitialJsBytes: number;
  captionGeneratorInitialJsBytes: number;
  imageCompressorInitialJsBytes: number;
  currencyConverterInitialJsBytes: number;
  fontPairingInitialJsBytes: number;
  jokesQuotesInitialJsBytes: number;
  textToSpeechInitialJsBytes: number;
  ageBmiCalculatorInitialJsBytes: number;
  colorPaletteInitialJsBytes: number;
  passwordGeneratorInitialJsBytes: number;
  emiCalculatorInitialJsBytes: number;
  zikirCounterInitialJsBytes: number;
  ticTacToeInitialJsBytes: number;
  achievementsInitialJsBytes: number;
  inspirationInitialJsBytes: number;
  templatesInitialJsBytes: number;
  gamesInitialJsBytes: number;
  offlineInitialJsBytes: number;
  notFoundInitialJsBytes: number;
  loginInitialJsBytes: number;
  registerInitialJsBytes: number;
  developersInitialJsBytes: number;
  editorInitialJsBytes: number;
  percentageCalculatorInitialJsBytes: number;
  totalCssBytes: number;
  failures: string[];
};

export const PERFORMANCE_BUDGET: Readonly<PerformanceBudget>;

export function evaluatePerformanceBudget(
  routeStats: readonly RouteBundleStat[],
  totalCssBytes: number,
  budget?: PerformanceBudget,
): PerformanceBudgetResult;

export function collectCssBytes(directory: string): number;
