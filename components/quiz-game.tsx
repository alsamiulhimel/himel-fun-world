"use client";

import { useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { recordAchievementEvent } from "@/components/achievement-recorder";
import { answerQuizQuestion, advanceQuiz, createQuizState, quizPercentage, quizQuestions } from "@/lib/quiz";

export function QuizGame() {
  const { language, t } = useLanguage();
  const [state, setState] = useState(createQuizState);
  const question = quizQuestions[state.questionIndex];

  function restart() {
    setState(createQuizState());
  }

  function nextQuestion() {
    const next = advanceQuiz(state, quizQuestions);
    setState(next);
    if (next.finished) recordAchievementEvent({ type: "quiz-complete", percentage: quizPercentage(next.score, quizQuestions.length) });
  }

  return (
    <main className="simple-page tool-page quiz-page">
      <section className="tool-card quiz-card">
        <div className="tool-icon" aria-hidden="true">🧠</div>
        <span className="eyebrow">{t("freeTools")}</span>
        <h1>{t("quizGame")}</h1>
        <p className="tool-description">{t("quizGameDescription")}</p>
        {state.finished ? (
          <div className="quiz-result" data-testid="quiz-result">
            <span aria-hidden="true">🏆</span>
            <h2>{t("quizComplete")}</h2>
            <p className="quiz-final-score" data-testid="quiz-final-score">{state.score} / {quizQuestions.length}</p>
            <p>{t("yourScore")}: {quizPercentage(state.score, quizQuestions.length)}%</p>
            <p>{quizPercentage(state.score, quizQuestions.length) >= 80 ? t("quizExcellent") : quizPercentage(state.score, quizQuestions.length) >= 50 ? t("quizGood") : t("quizTryAgain")}</p>
            <button className="button" type="button" onClick={restart}>{t("playAgain")}</button>
          </div>
        ) : (
          <div className="quiz-play">
            <div className="quiz-meta">
              <p data-testid="quiz-progress">{t("question")} {state.questionIndex + 1} / {quizQuestions.length}</p>
              <p data-testid="quiz-score">{t("score")}: {state.score}</p>
            </div>
            <progress className="quiz-progress" max={quizQuestions.length} value={state.questionIndex + (state.selectedAnswer === null ? 0 : 1)} aria-label={t("quizProgress")} />
            <h2 className="quiz-question">{question.prompt[language]}</h2>
            <div className="quiz-options">
              {question.options.map((option, index) => {
                const answered = state.selectedAnswer !== null;
                const correct = answered && index === question.answerIndex;
                const wrong = answered && index === state.selectedAnswer && index !== question.answerIndex;
                return (
                  <button
                    className={`quiz-option${correct ? " is-correct" : ""}${wrong ? " is-wrong" : ""}`}
                    type="button"
                    key={option.en}
                    disabled={answered}
                    aria-pressed={state.selectedAnswer === index}
                    onClick={() => setState((current) => answerQuizQuestion(current, quizQuestions, index))}
                  >
                    {option[language]}
                  </button>
                );
              })}
            </div>
            {state.selectedAnswer !== null && (
              <div className="quiz-feedback" role="status">
                <p className={state.selectedAnswer === question.answerIndex ? "answer-correct" : "answer-wrong"}>
                  {state.selectedAnswer === question.answerIndex ? t("correctAnswer") : t("wrongAnswer")}
                </p>
                {state.selectedAnswer !== question.answerIndex && <p>{t("correctAnswerIs")}: {question.options[question.answerIndex][language]}</p>}
                <button
                  className="button"
                  type="button"
                  onClick={nextQuestion}
                >
                  {state.questionIndex === quizQuestions.length - 1 ? t("seeResults") : t("nextQuestion")}
                </button>
              </div>
            )}
          </div>
        )}
      </section>
    </main>
  );
}
