import type { MessageKey } from "@/lib/i18n/dictionaries";

export const ACHIEVEMENT_STORAGE_KEY = "hfw-achievements-v1";
export const ACHIEVEMENT_CHANGED_EVENT = "hfw-achievements-changed";
const MAX_COUNT = 9999;

export type AchievementState = { quizCompletions: number; perfectQuizzes: number; ticWins: number; memeExports: number };
export type AchievementEvent = { type: "quiz-complete"; percentage: number } | { type: "tic-win" } | { type: "meme-export" };
export type AchievementDefinition = {
  id: string;
  icon: string;
  metric: keyof AchievementState;
  target: number;
  titleKey: MessageKey;
  descriptionKey: MessageKey;
};

export const defaultAchievementState: AchievementState = { quizCompletions: 0, perfectQuizzes: 0, ticWins: 0, memeExports: 0 };
export const ACHIEVEMENT_POINT_VALUES = { quizCompletions: 10, perfectQuizzes: 20, ticWins: 5, memeExports: 5 } as const satisfies Record<keyof AchievementState, number>;

export function achievementPoints(state: AchievementState): number {
  return state.quizCompletions * ACHIEVEMENT_POINT_VALUES.quizCompletions
    + state.perfectQuizzes * ACHIEVEMENT_POINT_VALUES.perfectQuizzes
    + state.ticWins * ACHIEVEMENT_POINT_VALUES.ticWins
    + state.memeExports * ACHIEVEMENT_POINT_VALUES.memeExports;
}

export const ACHIEVEMENTS = [
  { id: "quiz-first", icon: "🧠", metric: "quizCompletions", target: 1, titleKey: "badgeQuizFirst", descriptionKey: "badgeQuizFirstDesc" },
  { id: "quiz-perfect", icon: "💯", metric: "perfectQuizzes", target: 1, titleKey: "badgePerfectQuiz", descriptionKey: "badgePerfectQuizDesc" },
  { id: "tic-first", icon: "❌", metric: "ticWins", target: 1, titleKey: "badgeTicFirst", descriptionKey: "badgeTicFirstDesc" },
  { id: "tic-hat-trick", icon: "🎩", metric: "ticWins", target: 3, titleKey: "badgeHatTrick", descriptionKey: "badgeHatTrickDesc" },
  { id: "meme-first", icon: "😂", metric: "memeExports", target: 1, titleKey: "badgeMemeFirst", descriptionKey: "badgeMemeFirstDesc" },
] as const satisfies readonly AchievementDefinition[];

function increment(value: number): number {
  return Math.min(MAX_COUNT, value + 1);
}

export function applyAchievementEvent(state: AchievementState, event: AchievementEvent): AchievementState {
  if (event.type === "quiz-complete") {
    if (!Number.isInteger(event.percentage) || event.percentage < 0 || event.percentage > 100) throw new Error("invalid_quiz_percentage");
    return {
      ...state,
      quizCompletions: increment(state.quizCompletions),
      perfectQuizzes: event.percentage === 100 ? increment(state.perfectQuizzes) : state.perfectQuizzes,
    };
  }
  if (event.type === "tic-win") return { ...state, ticWins: increment(state.ticWins) };
  return { ...state, memeExports: increment(state.memeExports) };
}

export function parseAchievementState(value: unknown): AchievementState {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return { ...defaultAchievementState };
  const input = value as Record<string, unknown>;
  const result = { ...defaultAchievementState };
  for (const key of Object.keys(result) as (keyof AchievementState)[]) {
    const candidate = input[key];
    if (typeof candidate === "number" && Number.isInteger(candidate) && candidate >= 0 && candidate <= MAX_COUNT) result[key] = candidate;
  }
  return result;
}

export function readAchievementState(raw: string | null): AchievementState {
  if (!raw) return { ...defaultAchievementState };
  try {
    return parseAchievementState(JSON.parse(raw));
  } catch {
    return { ...defaultAchievementState };
  }
}

export function achievementProgress(state: AchievementState, definition: AchievementDefinition) {
  const value = Math.min(state[definition.metric], definition.target);
  return {
    value,
    target: definition.target,
    unlocked: state[definition.metric] >= definition.target,
    percentage: Math.round((value / definition.target) * 100),
  };
}
