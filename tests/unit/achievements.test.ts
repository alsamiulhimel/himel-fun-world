import { describe, expect, it } from "vitest";
import { ACHIEVEMENTS, achievementPoints, achievementProgress, applyAchievementEvent, defaultAchievementState, parseAchievementState, readAchievementState } from "@/lib/achievements";
import { dictionaries } from "@/lib/i18n/dictionaries";

describe("achievement events", () => {
  it("starts with zero progress", () => {
    expect(defaultAchievementState).toEqual({ quizCompletions: 0, perfectQuizzes: 0, ticWins: 0, memeExports: 0 });
  });

  it("records quiz completion and only counts a perfect score separately", () => {
    const completed = applyAchievementEvent(defaultAchievementState, { type: "quiz-complete", percentage: 80 });
    expect(completed).toEqual({ ...defaultAchievementState, quizCompletions: 1 });
    const perfect = applyAchievementEvent(completed, { type: "quiz-complete", percentage: 100 });
    expect(perfect.quizCompletions).toBe(2);
    expect(perfect.perfectQuizzes).toBe(1);
    expect(defaultAchievementState.quizCompletions).toBe(0);
  });

  it.each([-1, 101, 50.5, Number.NaN])("rejects invalid quiz percentage %s", (percentage) => {
    expect(() => applyAchievementEvent(defaultAchievementState, { type: "quiz-complete", percentage })).toThrow("invalid_quiz_percentage");
  });

  it("records tic-tac-toe wins and meme exports independently", () => {
    const won = applyAchievementEvent(defaultAchievementState, { type: "tic-win" });
    const exported = applyAchievementEvent(won, { type: "meme-export" });
    expect(exported.ticWins).toBe(1);
    expect(exported.memeExports).toBe(1);
    expect(exported.quizCompletions).toBe(0);
  });

  it("caps counters at a safe maximum", () => {
    const state = { ...defaultAchievementState, ticWins: 9999 };
    expect(applyAchievementEvent(state, { type: "tic-win" }).ticWins).toBe(9999);
  });
});

describe("local achievement points", () => {
  it("starts at zero and applies the documented value to each counter", () => {
    expect(achievementPoints(defaultAchievementState)).toBe(0);
    expect(achievementPoints({ quizCompletions: 2, perfectQuizzes: 1, ticWins: 3, memeExports: 4 })).toBe(75);
  });

  it("includes both completion and perfect-score bonus for a perfect quiz", () => {
    const completed = applyAchievementEvent(defaultAchievementState, { type: "quiz-complete", percentage: 80 });
    expect(achievementPoints(completed)).toBe(10);
    const perfect = applyAchievementEvent(defaultAchievementState, { type: "quiz-complete", percentage: 100 });
    expect(achievementPoints(perfect)).toBe(30);
  });

  it("keeps the maximum sanitized counter total within safe integers", () => {
    expect(achievementPoints({ quizCompletions: 9999, perfectQuizzes: 9999, ticWins: 9999, memeExports: 9999 })).toBe(399960);
  });
});

describe("achievement storage", () => {
  it("restores valid counters and defaults missing fields", () => {
    expect(parseAchievementState({ quizCompletions: 2, ticWins: 3 })).toEqual({ quizCompletions: 2, perfectQuizzes: 0, ticWins: 3, memeExports: 0 });
  });

  it.each([null, [], "bad", { ticWins: -1 }, { ticWins: 1.5 }, { ticWins: 10000 }])("sanitizes malformed state %j", (value) => {
    const state = parseAchievementState(value);
    expect(state.ticWins).toBe(0);
    expect(state.quizCompletions).toBe(0);
  });

  it("handles malformed JSON", () => {
    expect(readAchievementState("{bad")).toEqual(defaultAchievementState);
    expect(readAchievementState(null)).toEqual(defaultAchievementState);
  });
});

describe("badge definitions and progress", () => {
  it("has five unique bilingual badges with valid translation keys", () => {
    expect(ACHIEVEMENTS).toHaveLength(5);
    expect(new Set(ACHIEVEMENTS.map((achievement) => achievement.id)).size).toBe(5);
    for (const achievement of ACHIEVEMENTS) {
      expect(achievement.target).toBeGreaterThan(0);
      expect(dictionaries.en[achievement.titleKey]).toBeTruthy();
      expect(dictionaries.bn[achievement.titleKey]).toBeTruthy();
      expect(dictionaries.en[achievement.descriptionKey]).toBeTruthy();
      expect(dictionaries.bn[achievement.descriptionKey]).toBeTruthy();
    }
  });

  it("caps displayed progress and unlocks at the target", () => {
    const hatTrick = ACHIEVEMENTS.find((achievement) => achievement.id === "tic-hat-trick")!;
    expect(achievementProgress({ ...defaultAchievementState, ticWins: 1 }, hatTrick)).toEqual({ value: 1, target: 3, unlocked: false, percentage: 33 });
    expect(achievementProgress({ ...defaultAchievementState, ticWins: 3 }, hatTrick).unlocked).toBe(true);
    expect(achievementProgress({ ...defaultAchievementState, ticWins: 99 }, hatTrick).value).toBe(3);
  });
});
