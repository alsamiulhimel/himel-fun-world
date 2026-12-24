"use client";

import Link from "next/link";
import { useLanguage } from "@/components/language-provider";

export function GamesIndex() {
  const { t } = useLanguage();
  return (
    <main className="simple-page">
      <div className="page-heading"><div><span className="eyebrow">{t("freeTools")}</span><h1>{t("gamesTitle")}</h1><p>{t("gamesDescription")}</p></div></div>
      <div className="tools-grid games-grid">
        <Link className="tool-link-card" href="/tools/quiz-game"><span aria-hidden="true">🧠</span><div><h2>{t("quizGame")}</h2><p>{t("quizGameDescription")}</p><strong>{t("open")} →</strong></div></Link>
        <Link className="tool-link-card" href="/games/tic-tac-toe"><span aria-hidden="true">❌</span><div><span className="game-tag">{t("twoPlayersLocal")}</span><h2>{t("ticTacToe")}</h2><p>{t("ticTacToeDescription")}</p><strong>{t("open")} →</strong></div></Link>
      </div>
      <Link className="tool-link-card achievements-entry" href="/achievements"><span aria-hidden="true">🏆</span><div><h2>{t("achievementsTitle")}</h2><p>{t("achievementsDescription")}</p><strong>{t("open")} →</strong></div></Link>
    </main>
  );
}
