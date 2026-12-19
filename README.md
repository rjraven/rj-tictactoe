# RJ's Tic-Tac-Toe 🥭 vs 🥥

A two-player Tic-Tac-Toe with a **Cebu summer** theme, painted in a minimal, sketchy **watercolor** style.
Player 1 is **🥭 Mango**, Player 2 is **🥥 Coconut**.

[![Play now](https://img.shields.io/badge/%E2%96%B6%20Play%20now-rj--tictactoe.vercel.app-f39a1f?style=for-the-badge)](https://rj-tictactoe.vercel.app)

<!-- LIVE-LINK -->
**Live demo:** https://rj-tictactoe.vercel.app
<!-- /LIVE-LINK -->

![Mango wins](screenshots/02-mango-wins.png)

## Features

- Two players take turns on a 3×3 board drawn like a pencil sketch.
- Clear result banner: **"Winner: 🥭 Mango!"** or **"It's a draw!"**, plus a **"Turn: 🥥 Coconut"** indicator while playing.
- Win animation: a watercolor brush stroke paints through the winning line, the pieces bounce, and paint drops fall.
- **New Game** button starts a fresh board.
- **Scoreboard** counts Mango wins, Coconut wins and draws, with a **Reset Score** button. The score is kept in the browser (localStorage, with a safe fallback if storage is blocked).
- Works on phone and desktop. Fully keyboard playable: Tab to the board, arrow keys to move, Enter or Space to place a piece.
- Respects "reduce motion" settings.

## How to run

**Windows, the easy way (double-click):**

| File | What it does |
| --- | --- |
| `1-setup.bat` | Installs Node.js, Git, GitHub CLI and Vercel CLI if missing, logs you in, runs `npm install` |
| `2-run-local.bat` | Runs the tests, starts the game, opens http://localhost:3000 |
| `3-publish.bat` | First publish: tests + build, public GitHub repo, Vercel production deploy, saves links to `LINKS.txt` |
| `4-update.bat` | After any change: tests + build, commit + push, deploy to production |

**Any computer (terminal):**

```bash
npm install
npm test        # unit tests (Vitest)
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Tech used

- [Next.js](https://nextjs.org) 16 (App Router) + React 19 + TypeScript
- Tailwind CSS 4
- shadcn/ui components (Button, Card)
- Vitest for unit tests
- Hand-made SVG art (watercolor and pencil filters), no image files
- Hosted on Vercel

## Project layout

```
lib/game.ts            game rules: win check (8 lines), draw check, moves, turns, score
lib/game.test.ts       31 unit tests: all 8 win lines, draw, no move after win, turn switching
components/tic-tac-toe.tsx   the game screen + scoreboard
components/watercolor.tsx    painted mango/coconut, sketch grid, brush stroke, washes
components/ui/         shadcn/ui Button and Card
screenshots/           01-start, 02-mango-wins, 03-draw, 04-scoreboard
```

## Screenshots

| Start | Draw | Scoreboard |
| --- | --- | --- |
| ![Start](screenshots/01-start.png) | ![Draw](screenshots/03-draw.png) | ![Scoreboard](screenshots/04-scoreboard.png) |

---

Built by RJ Raven Lariosa · [github.com/rjraven](https://github.com/rjraven) · made with AI help (Claude)
