import type { Language } from "@/lib/i18n/dictionaries";

type LocalizedText = Record<Language, string>;

export type QuizQuestion = {
  prompt: LocalizedText;
  options: LocalizedText[];
  answerIndex: number;
};

export type QuizState = {
  questionIndex: number;
  score: number;
  selectedAnswer: number | null;
  finished: boolean;
};

export const quizQuestions: QuizQuestion[] = [
  {
    prompt: { en: "Which planet is known as the Red Planet?", bn: "লাল গ্রহ নামে কোন গ্রহ পরিচিত?" },
    options: [
      { en: "Earth", bn: "পৃথিবী" },
      { en: "Mars", bn: "মঙ্গল" },
      { en: "Jupiter", bn: "বৃহস্পতি" },
      { en: "Venus", bn: "শুক্র" },
    ],
    answerIndex: 1,
  },
  {
    prompt: { en: "How many days are there in a leap year?", bn: "লিপ ইয়ারে কত দিন থাকে?" },
    options: [
      { en: "365", bn: "৩৬৫" },
      { en: "366", bn: "৩৬৬" },
      { en: "364", bn: "৩৬৪" },
      { en: "367", bn: "৩৬৭" },
    ],
    answerIndex: 1,
  },
  {
    prompt: { en: "What is the capital of Bangladesh?", bn: "বাংলাদেশের রাজধানী কোনটি?" },
    options: [
      { en: "Dhaka", bn: "ঢাকা" },
      { en: "Chattogram", bn: "চট্টগ্রাম" },
      { en: "Khulna", bn: "খুলনা" },
      { en: "Sylhet", bn: "সিলেট" },
    ],
    answerIndex: 0,
  },
  {
    prompt: { en: "Which gas do plants absorb from the atmosphere?", bn: "উদ্ভিদ বাতাস থেকে কোন গ্যাস শোষণ করে?" },
    options: [
      { en: "Oxygen", bn: "অক্সিজেন" },
      { en: "Nitrogen", bn: "নাইট্রোজেন" },
      { en: "Carbon dioxide", bn: "কার্বন ডাই-অক্সাইড" },
      { en: "Hydrogen", bn: "হাইড্রোজেন" },
    ],
    answerIndex: 2,
  },
  {
    prompt: { en: "What is 7 × 8?", bn: "৭ × ৮ = কত?" },
    options: [
      { en: "54", bn: "৫৪" },
      { en: "56", bn: "৫৬" },
      { en: "58", bn: "৫৮" },
      { en: "64", bn: "৬৪" },
    ],
    answerIndex: 1,
  },
];

export function createQuizState(): QuizState {
  return { questionIndex: 0, score: 0, selectedAnswer: null, finished: false };
}

export function answerQuizQuestion(state: QuizState, questions: QuizQuestion[], answerIndex: number): QuizState {
  const question = questions[state.questionIndex];
  if (state.finished || state.selectedAnswer !== null) throw new Error("question_already_answered");
  if (!question || !Number.isInteger(answerIndex) || answerIndex < 0 || answerIndex >= question.options.length) {
    throw new Error("invalid_answer");
  }
  return {
    ...state,
    selectedAnswer: answerIndex,
    score: state.score + (answerIndex === question.answerIndex ? 1 : 0),
  };
}

export function advanceQuiz(state: QuizState, questions: QuizQuestion[]): QuizState {
  if (state.finished || state.selectedAnswer === null || !questions[state.questionIndex]) {
    throw new Error("answer_required");
  }
  if (state.questionIndex === questions.length - 1) return { ...state, finished: true };
  return { ...state, questionIndex: state.questionIndex + 1, selectedAnswer: null };
}

export function quizPercentage(score: number, total: number): number {
  if (!Number.isInteger(score) || !Number.isInteger(total) || total <= 0 || score < 0 || score > total) {
    throw new Error("invalid_score");
  }
  return Math.round((score / total) * 100);
}
