import { describe, expect, it } from "vitest";
import { advanceQuiz, answerQuizQuestion, createQuizState, quizPercentage, quizQuestions } from "@/lib/quiz";

describe("quiz content", () => {
  it("has five complete bilingual questions", () => {
    expect(quizQuestions).toHaveLength(5);
    for (const question of quizQuestions) {
      expect(question.prompt.en).toBeTruthy();
      expect(question.prompt.bn).toBeTruthy();
      expect(question.options).toHaveLength(4);
      expect(question.answerIndex).toBeGreaterThanOrEqual(0);
      expect(question.answerIndex).toBeLessThan(4);
      expect(new Set(question.options.map((option) => option.en)).size).toBe(4);
      for (const option of question.options) {
        expect(option.en).toBeTruthy();
        expect(option.bn).toBeTruthy();
      }
    }
  });
});

describe("quiz state", () => {
  it("starts at the first question with no score", () => {
    expect(createQuizState()).toEqual({ questionIndex: 0, score: 0, selectedAnswer: null, finished: false });
  });

  it("adds one point for a correct answer", () => {
    const state = answerQuizQuestion(createQuizState(), quizQuestions, 1);
    expect(state.score).toBe(1);
    expect(state.selectedAnswer).toBe(1);
  });

  it("does not add a point for a wrong answer", () => {
    const state = answerQuizQuestion(createQuizState(), quizQuestions, 0);
    expect(state.score).toBe(0);
    expect(state.selectedAnswer).toBe(0);
  });

  it("prevents answering the same question twice", () => {
    const state = answerQuizQuestion(createQuizState(), quizQuestions, 1);
    expect(() => answerQuizQuestion(state, quizQuestions, 1)).toThrow("question_already_answered");
    expect(state.score).toBe(1);
  });

  it.each([-1, 4, 1.5, Number.NaN])("rejects invalid answer %s", (answer) => {
    expect(() => answerQuizQuestion(createQuizState(), quizQuestions, answer)).toThrow("invalid_answer");
  });

  it("requires an answer before advancing", () => {
    expect(() => advanceQuiz(createQuizState(), quizQuestions)).toThrow("answer_required");
  });

  it("advances and clears the previous selection", () => {
    const answered = answerQuizQuestion(createQuizState(), quizQuestions, 1);
    expect(advanceQuiz(answered, quizQuestions)).toEqual({ questionIndex: 1, score: 1, selectedAnswer: null, finished: false });
  });

  it("finishes after the final answer", () => {
    let state = createQuizState();
    for (const question of quizQuestions) {
      state = answerQuizQuestion(state, quizQuestions, question.answerIndex);
      state = advanceQuiz(state, quizQuestions);
    }
    expect(state.finished).toBe(true);
    expect(state.score).toBe(5);
    expect(() => advanceQuiz(state, quizQuestions)).toThrow("answer_required");
  });

  it("calculates rounded percentage and rejects impossible scores", () => {
    expect(quizPercentage(4, 5)).toBe(80);
    expect(quizPercentage(1, 3)).toBe(33);
    expect(() => quizPercentage(6, 5)).toThrow("invalid_score");
    expect(() => quizPercentage(1, 0)).toThrow("invalid_score");
  });
});
