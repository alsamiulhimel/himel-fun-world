import { describe, expect, it } from "vitest";
import { applyTicMove, createTicBoard, getTicStatus, nextTicPlayer, TIC_WIN_LINES, type TicBoard } from "@/lib/tic-tac-toe";

describe("tic-tac-toe board", () => {
  it("creates nine independent empty cells", () => {
    const first = createTicBoard();
    const second = createTicBoard();
    expect(first).toEqual(Array(9).fill(null));
    expect(first).not.toBe(second);
  });

  it("applies moves immutably", () => {
    const board = createTicBoard();
    const next = applyTicMove(board, 4, "X");
    expect(board[4]).toBeNull();
    expect(next[4]).toBe("X");
    expect(next).not.toBe(board);
  });

  it("alternates players", () => {
    expect(nextTicPlayer("X")).toBe("O");
    expect(nextTicPlayer("O")).toBe("X");
  });

  it.each(TIC_WIN_LINES.map((line) => ({ line })))("detects winning line %j", ({ line }) => {
    const board = createTicBoard();
    for (const index of line) board[index] = "X";
    expect(getTicStatus(board)).toEqual({ winner: "X", winningLine: [...line], draw: false, complete: true });
  });

  it("detects O wins", () => {
    const board: TicBoard = ["O", "O", "O", null, "X", null, "X", null, null];
    expect(getTicStatus(board).winner).toBe("O");
  });

  it("detects a full-board draw", () => {
    const board: TicBoard = ["X", "O", "X", "X", "O", "O", "O", "X", "X"];
    expect(getTicStatus(board)).toEqual({ winner: null, winningLine: [], draw: true, complete: true });
  });

  it("does not mark an incomplete board as complete", () => {
    expect(getTicStatus(createTicBoard()).complete).toBe(false);
  });

  it("rejects occupied and out-of-range moves", () => {
    const board = applyTicMove(createTicBoard(), 0, "X");
    expect(() => applyTicMove(board, 0, "O")).toThrow("invalid_move");
    expect(() => applyTicMove(board, 9, "O")).toThrow("invalid_move");
    expect(() => applyTicMove(board, 1.5, "O")).toThrow("invalid_move");
  });

  it("rejects moves after a win", () => {
    const board: TicBoard = ["X", "X", "X", null, "O", null, "O", null, null];
    expect(() => applyTicMove(board, 8, "O")).toThrow("game_over");
  });

  it("rejects malformed boards and players", () => {
    expect(() => getTicStatus([])).toThrow("invalid_board");
    expect(() => applyTicMove(createTicBoard(), 0, "Z" as "X")).toThrow("invalid_player");
  });
});
