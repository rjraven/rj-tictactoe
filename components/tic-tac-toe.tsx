"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CoconutPiece, DrawPiece, MangoPiece, SketchGrid, Wash, WinStroke } from "@/components/watercolor";
import {
  PLAYERS,
  addResult,
  emptyScore,
  getStatus,
  makeMove,
  newGame,
  type GameState,
  type Player,
  type Score,
  type Status,
} from "@/lib/game";
import { cn } from "@/lib/utils";

const SCORE_KEY = "rj-tictactoe-score-v1";

const PIGMENT: Record<Player, string> = { mango: "#f39a1f", coconut: "#8a5434" };
const WASH: Record<Player, string> = { mango: "#ffc94d", coconut: "#d6b08c" };

function loadScore(): Score {
  try {
    const raw = window.localStorage.getItem(SCORE_KEY);
    if (!raw) return emptyScore();
    const s = JSON.parse(raw) as Partial<Score>;
    const n = (v: unknown) => (typeof v === "number" && Number.isFinite(v) && v >= 0 ? Math.floor(v) : 0);
    return { mango: n(s.mango), coconut: n(s.coconut), draws: n(s.draws) };
  } catch {
    return emptyScore();
  }
}

function saveScore(score: Score) {
  try {
    window.localStorage.setItem(SCORE_KEY, JSON.stringify(score));
  } catch {
    /* storage can be blocked (private mode etc.) — the score still works in memory */
  }
}

const label = (p: Player) => `${PLAYERS[p].emoji} ${PLAYERS[p].name}`;

function Piece({ player, variant, className }: { player: Player; variant: number; className?: string }) {
  return player === "mango" ? (
    <MangoPiece variant={variant} className={className} />
  ) : (
    <CoconutPiece variant={variant} className={className} />
  );
}

const focusRing =
  "focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dashed focus-visible:outline-sea";

export function TicTacToe() {
  const [game, setGame] = useState<GameState>(() => newGame());
  const [score, setScore] = useState<Score>(emptyScore);
  const [round, setRound] = useState(0); // bumps on New Game so splashes re-mount
  const [loaded, setLoaded] = useState(false);
  const cellRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const status = getStatus(game);
  const over = status.kind !== "playing";
  const winLine = status.kind === "won" ? status.line : null;

  // Load saved score once, after hydration (avoids server/client mismatch).
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time read from localStorage after mount
    setScore(loadScore());
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) saveScore(score);
  }, [score, loaded]);

  function play(index: number) {
    const next = makeMove(game, index);
    if (next === game) return; // not allowed (taken cell or game over)
    setGame(next);
    const nextStatus = getStatus(next);
    if (nextStatus.kind !== "playing") setScore((s) => addResult(s, nextStatus));
  }

  function startNewGame() {
    setGame(newGame());
    setRound((r) => r + 1);
    requestAnimationFrame(() => cellRefs.current[4]?.focus());
  }

  // Arrow keys move between squares (Tab / Enter / Space also work, since squares are buttons).
  function onCellKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    const row = Math.floor(index / 3);
    const col = index % 3;
    let target: number | null = null;
    if (e.key === "ArrowRight") target = row * 3 + ((col + 1) % 3);
    if (e.key === "ArrowLeft") target = row * 3 + ((col + 2) % 3);
    if (e.key === "ArrowDown") target = ((row + 1) % 3) * 3 + col;
    if (e.key === "ArrowUp") target = ((row + 2) % 3) * 3 + col;
    if (target !== null) {
      e.preventDefault();
      cellRefs.current[target]?.focus();
    }
  }

  return (
    <div className="mx-auto grid w-full max-w-4xl gap-8 md:grid-cols-[minmax(0,1fr)_260px] md:items-start md:gap-10">
      {/* ---------- Game ---------- */}
      <Card className="relative gap-0 overflow-visible rounded-none border-0 bg-transparent py-0 shadow-none">
        <CardContent className="flex flex-col items-center gap-6 px-0">
          <StatusBanner status={status} />

          <div className="relative aspect-square w-full max-w-[400px]">
            <SketchGrid className="absolute inset-0 h-full w-full" />
            {winLine && status.kind === "won" && (
              <WinStroke key={`stroke-${round}`} line={winLine} color={PIGMENT[status.winner]} />
            )}
            <div role="group" aria-label="Tic-Tac-Toe board" className="absolute inset-0 grid grid-cols-3 grid-rows-3">
              {game.board.map((cell, i) => {
                const r = Math.floor(i / 3);
                const c = i % 3;
                const inWin = winLine?.includes(i) ?? false;
                const disabled = cell !== null || over;
                return (
                  <button
                    key={i}
                    ref={(el) => {
                      cellRefs.current[i] = el;
                    }}
                    type="button"
                    data-cell={i}
                    aria-label={`Row ${r + 1}, column ${c + 1}: ${cell ? PLAYERS[cell].name : "empty"}${inWin ? ", winning square" : ""}`}
                    aria-disabled={disabled}
                    onClick={() => play(i)}
                    onKeyDown={(e) => onCellKeyDown(e, i)}
                    className={cn(
                      "group relative m-[8%] flex items-center justify-center rounded-[40%_60%_55%_45%/50%_45%_55%_50%] outline-none transition-colors",
                      "focus-visible:outline-2 focus-visible:outline-dashed focus-visible:outline-sea",
                      !disabled && "cursor-pointer hover:bg-sea-light/20",
                      disabled && "cursor-default",
                    )}
                  >
                    {cell ? (
                      <span
                        className={cn(
                          "animate-paint-in block h-[92%] w-[92%] transition-opacity duration-300",
                          status.kind === "won" && !inWin && "opacity-35",
                        )}
                      >
                        <span
                          className={cn("block h-full w-full", inWin && "animate-win-bounce")}
                          style={inWin ? { animationDelay: `${(winLine?.indexOf(i) ?? 0) * 120}ms` } : undefined}
                        >
                          <Piece player={cell} variant={i} className="h-full w-full" />
                        </span>
                      </span>
                    ) : !over ? (
                      <span
                        aria-hidden
                        className="block h-[84%] w-[84%] opacity-0 transition-opacity duration-200 group-hover:opacity-20 group-focus-visible:opacity-20"
                      >
                        <Piece player={game.turn} variant={i} className="h-full w-full" />
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>

          <Button
            onClick={startNewGame}
            className={cn(
              "sketch-border group relative isolate h-auto bg-transparent px-9 py-1.5 font-hand text-3xl font-bold text-ink shadow-none hover:bg-transparent",
              focusRing,
            )}
          >
            <Wash
              color="#ff9e6b"
              opacity={0.42}
              className="absolute inset-0 -z-10 size-full transition-opacity group-hover:opacity-80"
            />
            New Game
          </Button>
        </CardContent>

        {status.kind === "won" && <Splashes key={round} winner={status.winner} />}
      </Card>

      {/* ---------- Scoreboard ---------- */}
      <Card className="sketch-border-alt gap-3 bg-white/40 py-5 shadow-none">
        <CardHeader className="px-6">
          <CardTitle className="font-hand text-4xl font-bold">Scoreboard</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4 px-6">
          <ul className="grid grid-cols-3 gap-2 md:grid-cols-1 md:gap-1" aria-label="Scoreboard">
            <ScoreRow icon={<MangoPiece variant={1} className="h-11 w-11" />} title="Mango" sub="Player 1 wins" value={score.mango} />
            <ScoreRow icon={<CoconutPiece variant={2} className="h-11 w-11" />} title="Coconut" sub="Player 2 wins" value={score.coconut} />
            <ScoreRow icon={<DrawPiece className="h-11 w-11" />} title="Draws" sub="nobody won" value={score.draws} />
          </ul>
          <Button
            variant="ghost"
            onClick={() => setScore(emptyScore())}
            className={cn(
              "sketch-border h-auto bg-transparent py-1 font-hand text-2xl font-semibold text-graphite hover:bg-sea-light/25 hover:text-ink",
              focusRing,
            )}
          >
            Reset Score
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

function StatusBanner({ status }: { status: Status }) {
  let text: string;
  let wash: string;
  let sub: string;
  if (status.kind === "won") {
    text = `Winner: ${label(status.winner)}!`;
    wash = WASH[status.winner];
    sub = "Press New Game to play again";
  } else if (status.kind === "draw") {
    text = "It's a draw!";
    wash = "#8fcfd8";
    sub = "Nobody got three in a row";
  } else {
    text = `Turn: ${label(status.turn)}`;
    wash = status.turn === "mango" ? "#ffe08a" : "#e6cdb3";
    sub = `${PLAYERS[status.turn].label}, pick a square`;
  }
  const big = status.kind !== "playing";
  return (
    <div className="flex min-h-[96px] w-full flex-col items-center justify-end gap-1 text-center">
      <p
        key={text}
        role="status"
        aria-live="polite"
        data-testid="status"
        className="animate-fade-up relative isolate inline-block px-7 py-1"
      >
        <Wash
          color={wash}
          opacity={big ? 0.62 : 0.5}
          shape={status.kind === "won" && status.winner === "coconut" ? 1 : 0}
          className="absolute inset-x-0 top-[10%] -z-10 h-[90%] w-full"
        />
        <span className={cn("font-hand font-bold leading-none text-ink", big ? "text-5xl sm:text-6xl" : "text-4xl sm:text-5xl")}>
          {text}
        </span>
      </p>
      <p className="text-base text-muted-foreground">{sub}</p>
    </div>
  );
}

function ScoreRow({ icon, title, sub, value }: { icon: ReactNode; title: string; sub: string; value: number }) {
  return (
    <li className="flex flex-col items-center gap-0.5 py-1 text-center md:flex-row md:gap-3 md:text-left">
      <span className="shrink-0">{icon}</span>
      <span className="flex flex-col leading-tight md:flex-1">
        <span className="text-lg">{title}</span>
        <span className="text-sm text-muted-foreground">{sub}</span>
      </span>
      <span className="font-hand text-5xl font-bold tabular-nums leading-none" aria-label={`${title}: ${value}`}>
        {value}
      </span>
    </li>
  );
}

const SPLASH_COLORS = ["#f6a823", "#ef6a3a", "#3f9fb0", "#ffd36b", "#7db36a", "#a9d8de"];

/** Watercolor "confetti": soft pigment drops that drift down after a win. */
function Splashes({ winner }: { winner: Player }) {
  const drops = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => {
        const r = (n: number) => {
          const x = Math.sin((i + 1) * 12.9898 + n * 78.233) * 43758.5453;
          return x - Math.floor(x);
        };
        return {
          left: `${Math.round(((i + r(1)) / 28) * 100)}%`,
          delay: `${(r(2) * 0.7).toFixed(2)}s`,
          dur: `${(2.2 + r(3) * 1.6).toFixed(2)}s`,
          drift: `${Math.round((r(4) - 0.5) * 120)}px`,
          size: 10 + Math.round(r(6) * 22),
          color: i % 3 === 0 ? PIGMENT[winner] : SPLASH_COLORS[i % SPLASH_COLORS.length],
        };
      }),
    [winner],
  );
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {drops.map((d, i) => (
        <span
          key={i}
          className="splash"
          style={
            {
              left: d.left,
              width: d.size,
              height: d.size,
              background: d.color,
              opacity: 0.7,
              "--delay": d.delay,
              "--dur": d.dur,
              "--drift": d.drift,
            } as unknown as CSSProperties
          }
        />
      ))}
    </div>
  );
}
