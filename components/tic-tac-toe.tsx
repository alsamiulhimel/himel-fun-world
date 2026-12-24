"use client";

import { useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { recordAchievementEvent } from "@/components/achievement-recorder";
import { applyTicMove, createTicBoard, getTicStatus, nextTicPlayer, type TicPlayer } from "@/lib/tic-tac-toe";

const initialScores = { X: 0, O: 0, draws: 0 };

export function TicTacToe() {
  const { t } = useLanguage();
  const [board, setBoard] = useState(createTicBoard);
  const [player, setPlayer] = useState<TicPlayer>("X");
  const [scores, setScores] = useState(initialScores);
  const status = getTicStatus(board);
  const statusText = status.winner ? t("ticWinner").replace("{player}", status.winner) : status.draw ? t("ticDraw") : t("ticTurn").replace("{player}", player);

  function play(index: number) {
    if (status.complete) return;
    const next = applyTicMove(board, index, player);
    const nextStatus = getTicStatus(next);
    setBoard(next);
    if (nextStatus.winner) {
      setScores((current) => ({ ...current, [nextStatus.winner!]: current[nextStatus.winner!] + 1 }));
      recordAchievementEvent({ type: "tic-win" });
    } else if (nextStatus.draw) setScores((current) => ({ ...current, draws: current.draws + 1 }));
    else setPlayer(nextTicPlayer(player));
  }

  function nextRound() {
    setBoard(createTicBoard());
    setPlayer("X");
  }

  return (
    <main className="simple-page tool-page tic-page">
      <section className="tool-card tic-card">
        <div className="tool-icon" aria-hidden="true">❌</div>
        <span className="eyebrow">{t("games")}</span>
        <h1>{t("ticTacToe")}</h1>
        <p className="tool-description">{t("ticTacToeDescription")}</p>
        <div className="tic-scoreboard" aria-label={t("score")}>
          <div><span>{t("ticXWins")}</span><strong data-testid="tic-score-x">{scores.X}</strong></div>
          <div><span>{t("ticOWins")}</span><strong data-testid="tic-score-o">{scores.O}</strong></div>
          <div><span>{t("ticDraws")}</span><strong data-testid="tic-score-draws">{scores.draws}</strong></div>
        </div>
        <p className="tic-status" role="status" data-testid="tic-status">{statusText}</p>
        <div className="tic-grid" role="grid" aria-label={t("ticTacToeBoard")}>
          {board.map((cell, index) => <button
            key={index}
            type="button"
            role="gridcell"
            className={`tic-cell${status.winningLine.includes(index) ? " is-winning" : ""}`}
            data-testid={`tic-cell-${index}`}
            aria-label={`${t("ticCell")} ${index + 1}${cell ? ` ${cell}` : ""}`}
            disabled={cell !== null || status.complete}
            onClick={() => play(index)}
          >{cell}</button>)}
        </div>
        <div className="tic-actions">
          <button className="button" type="button" onClick={nextRound}>{t("ticNextRound")}</button>
          <button className="button button-secondary" type="button" onClick={() => setScores(initialScores)}>{t("ticResetScore")}</button>
        </div>
        <p className="tool-note">{t("ticLocalNote")}</p>
      </section>
    </main>
  );
}
