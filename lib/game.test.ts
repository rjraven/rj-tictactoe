import { describe, expect, it } from "vitest";
import {
  WIN_LINES,
  addResult,
  emptyBoard,
  emptyScore,
  getStatus,
  getWinner,
  isDraw,
  makeMove,
  newGame,
  type Board,
  type GameState,
} from "./game";

/** Play a list of cell indexes in order, starting from a new game. */
function play(moves: number[]): GameState {
  return moves.reduce((s, i) => makeMove(s, i), newGame());
}

describe("win lines", () => {
  it("has exactly 8 win lines", () => {
    expect(WIN_LINES).toHaveLength(8);
  });

  it.each(WIN_LINES.map((l) => [l.join("-"), l] as const))(
    "detects a Mango win on line %s",
    (_name, line) => {
      const board: Board = emptyBoard();
      for (const i of line) board[i] = "mango";
      expect(getWinner(board)).toEqual({ winner: "mango", line: [...line] });
    },
  );

  it.each(WIN_LINES.map((l) => [l.join("-"), l] as const))(
    "detects a Coconut win on line %s",
    (_name, line) => {
      const board: Board = emptyBoard();
      for (const i of line) board[i] = "coconut";
      expect(getWinner(board)?.winner).toBe("coconut");
    },
  );

  it("reports no winner on an empty board", () => {
    expect(getWinner(emptyBoard())).toBeNull();
  });

  it("finds a win through real moves (Mango top row)", () => {
    // Mango: 0,1,2  Coconut: 3,4
    const s = play([0, 3, 1, 4, 2]);
    expect(getStatus(s)).toEqual({ kind: "won", winner: "mango", line: [0, 1, 2] });
  });
});

describe("draw", () => {
  // M C M
  // M C C
  // C M M
  const drawMoves = [0, 1, 2, 4, 3, 5, 7, 6, 8];

  it("is a draw when the board is full and nobody won", () => {
    const s = play(drawMoves);
    expect(s.board.every((c) => c !== null)).toBe(true);
    expect(isDraw(s.board)).toBe(true);
    expect(getStatus(s)).toEqual({ kind: "draw" });
  });

  it("is not a draw when the board is not full", () => {
    expect(isDraw(play([0, 1, 2]).board)).toBe(false);
  });

  it("is not a draw when the last move fills the board AND wins", () => {
    // Mango wins on the 9th move with the 0-4-8 diagonal
    const s = play([0, 2, 1, 3, 4, 6, 5, 7, 8]);
    expect(s.board.every((c) => c !== null)).toBe(true);
    expect(isDraw(s.board)).toBe(false);
    expect(getStatus(s).kind).toBe("won");
  });
});

describe("no move after win", () => {
  it("ignores moves once someone has won", () => {
    const won = play([0, 3, 1, 4, 2]); // Mango wins
    const after = makeMove(won, 8);
    expect(after).toBe(won);
    expect(after.board[8]).toBeNull();
  });

  it("ignores moves after a draw", () => {
    const drawn = play([0, 1, 2, 4, 3, 5, 7, 6, 8]);
    expect(makeMove(drawn, 0)).toBe(drawn);
  });

  it("ignores a move on a taken cell", () => {
    const s = play([4]);
    const again = makeMove(s, 4);
    expect(again).toBe(s);
    expect(again.board[4]).toBe("mango");
  });

  it("ignores out-of-range moves", () => {
    const s = newGame();
    expect(makeMove(s, -1)).toBe(s);
    expect(makeMove(s, 9)).toBe(s);
    expect(makeMove(s, 1.5)).toBe(s);
  });
});

describe("turn switching", () => {
  it("Mango (Player 1) goes first", () => {
    expect(newGame().turn).toBe("mango");
    expect(getStatus(newGame())).toEqual({ kind: "playing", turn: "mango" });
  });

  it("switches turns after every valid move", () => {
    let s = newGame();
    s = makeMove(s, 0);
    expect(s.turn).toBe("coconut");
    expect(s.board[0]).toBe("mango");
    s = makeMove(s, 1);
    expect(s.turn).toBe("mango");
    expect(s.board[1]).toBe("coconut");
  });

  it("does not switch turns on an invalid move", () => {
    const s = makeMove(newGame(), 0);
    expect(makeMove(s, 0).turn).toBe("coconut");
  });

  it("does not change the old board (immutable)", () => {
    const s = newGame();
    makeMove(s, 0);
    expect(s.board[0]).toBeNull();
  });
});

describe("scoreboard", () => {
  it("counts wins and draws", () => {
    let score = emptyScore();
    score = addResult(score, getStatus(play([0, 3, 1, 4, 2]))); // mango
    score = addResult(score, getStatus(play([0, 3, 1, 4, 8, 5]))); // coconut
    score = addResult(score, getStatus(play([0, 1, 2, 4, 3, 5, 7, 6, 8]))); // draw
    score = addResult(score, getStatus(newGame())); // still playing: no change
    expect(score).toEqual({ mango: 1, coconut: 1, draws: 1 });
  });
});
