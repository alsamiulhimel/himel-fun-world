export type TicPlayer = "X" | "O";
export type TicCell = TicPlayer | null;
export type TicBoard = TicCell[];

export const TIC_WIN_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
] as const;

export type TicStatus = { winner: TicPlayer | null; winningLine: number[]; draw: boolean; complete: boolean };

export function createTicBoard(): TicBoard {
  return Array<TicCell>(9).fill(null);
}

export function getTicStatus(board: TicBoard): TicStatus {
  if (board.length !== 9) throw new Error("invalid_board");
  for (const line of TIC_WIN_LINES) {
    const [a, b, c] = line;
    const player = board[a];
    if (player && player === board[b] && player === board[c]) return { winner: player, winningLine: [...line], draw: false, complete: true };
  }
  const draw = board.every((cell) => cell !== null);
  return { winner: null, winningLine: [], draw, complete: draw };
}

export function applyTicMove(board: TicBoard, index: number, player: TicPlayer): TicBoard {
  if (getTicStatus(board).complete) throw new Error("game_over");
  if (!Number.isInteger(index) || index < 0 || index > 8 || board[index] !== null) throw new Error("invalid_move");
  if (player !== "X" && player !== "O") throw new Error("invalid_player");
  const next = [...board];
  next[index] = player;
  return next;
}

export function nextTicPlayer(player: TicPlayer): TicPlayer {
  return player === "X" ? "O" : "X";
}
