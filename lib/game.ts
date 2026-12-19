// Pure game logic for RJ's Tic-Tac-Toe. No React here, so it is easy to test.

export type Player = "mango" | "coconut";
export type Cell = Player | null;
export type Board = Cell[]; // 9 cells, index 0..8, left-to-right, top-to-bottom

export const PLAYERS: Record<Player, { emoji: string; name: string; label: string }> = {
  mango: { emoji: "🥭", name: "Mango", label: "Player 1" },
  coconut: { emoji: "🥥", name: "Coconut", label: "Player 2" },
};

/** The 8 ways to win: 3 rows, 3 columns, 2 diagonals. */
export const WIN_LINES: readonly [number, number, number][] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export function emptyBoard(): Board {
  return Array<Cell>(9).fill(null);
}

export function otherPlayer(p: Player): Player {
  return p === "mango" ? "coconut" : "mango";
}

export interface WinResult {
  winner: Player;
  line: [number, number, number];
}

/** Returns the winner and the winning line, or null if nobody has won. */
export function getWinner(board: Board): WinResult | null {
  for (const line of WIN_LINES) {
    const [a, b, c] = line;
    const v = board[a];
    if (v && v === board[b] && v === board[c]) {
      return { winner: v, line: [a, b, c] };
    }
  }
  return null;
}

/** A draw means the board is full and nobody won. */
export function isDraw(board: Board): boolean {
  return board.every((cell) => cell !== null) && getWinner(board) === null;
}

export type Status =
  | { kind: "playing"; turn: Player }
  | { kind: "won"; winner: Player; line: [number, number, number] }
  | { kind: "draw" };

export interface GameState {
  board: Board;
  turn: Player;
}

export function newGame(starter: Player = "mango"): GameState {
  return { board: emptyBoard(), turn: starter };
}

export function getStatus(state: GameState): Status {
  const win = getWinner(state.board);
  if (win) return { kind: "won", winner: win.winner, line: win.line };
  if (isDraw(state.board)) return { kind: "draw" };
  return { kind: "playing", turn: state.turn };
}

/**
 * Place the current player's mark at `index`.
 * Returns the SAME state object (unchanged) if the move is not allowed:
 * cell taken, index out of range, or the game is already over.
 */
export function makeMove(state: GameState, index: number): GameState {
  if (!Number.isInteger(index) || index < 0 || index > 8) return state;
  if (state.board[index] !== null) return state;
  if (getStatus(state).kind !== "playing") return state;

  const board = state.board.slice();
  board[index] = state.turn;
  return { board, turn: otherPlayer(state.turn) };
}

export interface Score {
  mango: number;
  coconut: number;
  draws: number;
}

export const emptyScore = (): Score => ({ mango: 0, coconut: 0, draws: 0 });

/** Adds a finished game's result to the score. Playing games change nothing. */
export function addResult(score: Score, status: Status): Score {
  if (status.kind === "won") return { ...score, [status.winner]: score[status.winner] + 1 };
  if (status.kind === "draw") return { ...score, draws: score.draws + 1 };
  return score;
}
