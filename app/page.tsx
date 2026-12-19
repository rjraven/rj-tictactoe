import { TicTacToe } from "@/components/tic-tac-toe";
import { Wash, WatercolorDefs } from "@/components/watercolor";

export default function Home() {
  return (
    <div className="relative isolate flex min-h-screen flex-col overflow-x-hidden">
      <WatercolorDefs />

      {/* soft background washes: sun, sea, sand */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <Wash color="#ffd36b" opacity={0.32} className="absolute -top-24 -left-20 h-80 w-96" />
        <Wash color="#7cc3cf" opacity={0.22} shape={1} className="absolute top-40 -right-28 h-96 w-[26rem]" />
        <Wash color="#f4b58a" opacity={0.18} className="absolute -bottom-28 left-1/4 h-72 w-[30rem]" />
      </div>

      <header className="px-4 pt-10 pb-4 text-center sm:pt-14">
        <p className="text-sm tracking-[0.25em] text-muted-foreground uppercase">Cebu summer</p>
        <h1 className="relative mx-auto mt-1 inline-block px-4 font-hand text-[clamp(2.6rem,12vw,4.5rem)] font-bold whitespace-nowrap leading-none text-ink">
          <Wash color="#ffc94d" opacity={0.45} shape={1} className="absolute -bottom-1 left-0 -z-10 h-[45%] w-full" />
          RJ&apos;s Tic-Tac-Toe
        </h1>
        <p className="mt-3 text-lg text-graphite">
          🥭 Mango <span className="text-muted-foreground">(Player 1)</span> vs 🥥 Coconut{" "}
          <span className="text-muted-foreground">(Player 2)</span>
        </p>
      </header>

      <main className="flex-1 px-5 pb-12 sm:px-8">
        <TicTacToe />
      </main>

      <footer className="px-4 pb-8 text-center text-base text-muted-foreground">
        <svg aria-hidden viewBox="0 0 300 10" className="mx-auto mb-4 h-2.5 w-48">
          <path d="M4 6 C 80 2, 200 9, 296 4" fill="none" stroke="#5b544b" strokeWidth="1.4" strokeLinecap="round" filter="url(#pencil)" />
        </svg>
        Built by RJ Raven Lariosa ·{" "}
        <a
          href="https://github.com/rjraven"
          target="_blank"
          rel="noopener noreferrer"
          className="text-ink underline decoration-mango decoration-2 underline-offset-4 outline-none hover:decoration-mango-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dashed focus-visible:outline-sea"
        >
          github.com/rjraven
        </a>
      </footer>
    </div>
  );
}
