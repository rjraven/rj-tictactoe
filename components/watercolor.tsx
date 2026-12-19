// Hand-made watercolor + pencil art, drawn with SVG (no image files).
import type { CSSProperties } from "react";

import { cn } from "@/lib/utils";

/** SVG filters and gradients used by every painted piece. Render once per page. */
export function WatercolorDefs() {
  // userSpaceOnUse regions so thin pencil lines never get clipped.
  const region = { filterUnits: "userSpaceOnUse" as const, x: -60, y: -60, width: 420, height: 420 };
  return (
    <svg aria-hidden width="0" height="0" style={{ position: "absolute", width: 0, height: 0 }} focusable="false">
      <defs>
        {[
          { id: "wc-a", seed: 3 },
          { id: "wc-b", seed: 11 },
          { id: "wc-c", seed: 27 },
        ].map(({ id, seed }) => (
          <filter key={id} id={id} {...region}>
            <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" seed={seed} result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="6" xChannelSelector="R" yChannelSelector="G" result="d" />
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={seed + 1} result="g" />
            <feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.9 1.2" result="ga" />
            <feComposite in="d" in2="ga" operator="in" result="grain" />
            <feGaussianBlur in="grain" stdDeviation="0.35" />
          </filter>
        ))}
        <filter id="wc-soft" {...region}>
          <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="3" seed="7" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="16" xChannelSelector="R" yChannelSelector="G" result="d" />
          <feGaussianBlur in="d" stdDeviation="0.8" />
        </filter>
        <filter id="pencil" {...region}>
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="5" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" xChannelSelector="R" yChannelSelector="G" result="d" />
          <feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="1" seed="9" result="g" />
          <feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.4 1.5" result="ga" />
          <feComposite in="d" in2="ga" operator="in" />
        </filter>

        <linearGradient id="mango-grad" x1="0" y1="0.3" x2="1" y2="0.7">
          <stop offset="0" stopColor="#b9c95a" />
          <stop offset="0.28" stopColor="#ffd84f" />
          <stop offset="0.7" stopColor="#f9a826" />
          <stop offset="1" stopColor="#ee6a36" />
        </linearGradient>
        <radialGradient id="coco-grad" cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#bb8352" />
          <stop offset="1" stopColor="#7d4826" />
        </radialGradient>
      </defs>
    </svg>
  );
}

const FILTERS = ["wc-a", "wc-b", "wc-c"];

// Elongated Carabao-style mango, drawn lying flat, then tilted.
const MANGO =
  "M15 50 C 14 37, 30 29, 50 29 C 70 29, 87 35, 87 49 C 87 60, 79 66, 66 70 C 52 74, 30 74, 22 66 C 17 61, 15 56, 15 50 Z";
const LEAF = "M19 42 C 11 31, 15 18, 29 13 C 33 25, 29 36, 19 42 Z";

export function MangoPiece({ variant = 0, className }: { variant?: number; className?: string }) {
  const wc = `url(#${FILTERS[variant % 3]})`;
  const wc2 = `url(#${FILTERS[(variant + 1) % 3]})`;
  return (
    <svg viewBox="0 0 100 100" className={cn("overflow-visible", className)} aria-hidden>
      <g transform="rotate(32 50 50) translate(0 4)">
        <g filter={wc}>
          <path d={MANGO} fill="url(#mango-grad)" fillOpacity="0.92" />
          <path d={MANGO} fill="none" stroke="#d9661f" strokeWidth="2.6" strokeOpacity="0.4" />
          <path d="M28 64 C 42 70, 62 69, 76 60" stroke="#fff4cc" strokeWidth="5" strokeOpacity="0.5" fill="none" strokeLinecap="round" />
        </g>
        <g filter={wc2}>
          <path d={LEAF} fill="#7db36a" fillOpacity="0.88" />
          <path d={LEAF} fill="none" stroke="#4e8a43" strokeWidth="2" strokeOpacity="0.5" />
        </g>
        <g filter="url(#pencil)" fill="none" stroke="#34302b" strokeLinecap="round" strokeOpacity="0.8">
          <path d={MANGO} strokeWidth="1.4" transform="translate(0.8 -1)" />
          <path d={LEAF} strokeWidth="1.2" />
          <path d="M20 40 C 22 30, 25 22, 28 15" strokeWidth="0.9" />
          <path d="M17 46 C 14 44, 12 42, 10 41" strokeWidth="1.7" />
        </g>
      </g>
    </svg>
  );
}

export function CoconutPiece({ variant = 0, className }: { variant?: number; className?: string }) {
  const wc = `url(#${FILTERS[variant % 3]})`;
  const wc2 = `url(#${FILTERS[(variant + 2) % 3]})`;
  const hatch = [-150, -120, -90, -60, -30, 0, 30, 60, 100, 140, 170, 210];
  return (
    <svg viewBox="0 0 100 100" className={cn("overflow-visible", className)} aria-hidden>
      <g filter={wc}>
        <circle cx="50" cy="52" r="32" fill="url(#coco-grad)" fillOpacity="0.9" />
        <circle cx="50" cy="52" r="32" fill="none" stroke="#3e2112" strokeWidth="2.6" strokeOpacity="0.45" />
      </g>
      <g filter={wc2}>
        <circle cx="50" cy="52" r="23.5" fill="#fffaf0" />
        <circle cx="50" cy="52" r="21" fill="none" stroke="#eadfc8" strokeWidth="5" />
        <ellipse cx="46" cy="48" rx="9" ry="6" fill="#d9eef0" fillOpacity="0.7" />
      </g>
      <g filter="url(#pencil)" fill="none" stroke="#34302b" strokeLinecap="round" strokeOpacity="0.8">
        <circle cx="50.6" cy="51.4" r="32.4" strokeWidth="1.4" />
        <circle cx="49.6" cy="52.4" r="23.6" strokeWidth="1.1" />
        {hatch.map((a) => {
          const r = (a * Math.PI) / 180;
          const x1 = 50 + Math.cos(r) * 26.5;
          const y1 = 52 + Math.sin(r) * 26.5;
          const x2 = 50 + Math.cos(r + 0.12) * 30.5;
          const y2 = 52 + Math.sin(r + 0.12) * 30.5;
          return <path key={a} d={`M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}`} strokeWidth="0.9" strokeOpacity="0.55" />;
        })}
      </g>
    </svg>
  );
}

/** Two overlapping washes, for "draw". */
export function DrawPiece({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={cn("overflow-visible", className)} aria-hidden>
      <g filter="url(#wc-b)" style={{ mixBlendMode: "multiply" }}>
        <circle cx="40" cy="52" r="24" fill="#f8b13a" fillOpacity="0.7" />
        <circle cx="62" cy="52" r="24" fill="#5fb3c1" fillOpacity="0.6" />
      </g>
      <g filter="url(#pencil)" fill="none" stroke="#34302b" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.8">
        <path d="M37 47 L65 46" />
        <path d="M36 58 L64 57" />
      </g>
    </svg>
  );
}

/** The # grid, drawn twice per line with a pencil wobble. */
export function SketchGrid({ className }: { className?: string }) {
  const lines = [
    ["M101 10 C 98 80, 103 170, 99 290", "M98 14 C 101 100, 97 200, 102 286"],
    ["M200 8 C 203 90, 197 190, 201 292", "M202 12 C 199 100, 203 196, 198 288"],
    ["M10 99 C 90 103, 200 96, 290 101", "M14 102 C 100 98, 196 103, 286 98"],
    ["M8 201 C 100 197, 190 204, 292 199", "M12 198 C 96 202, 200 197, 288 202"],
  ];
  return (
    <svg viewBox="0 0 300 300" className={cn("pointer-events-none", className)} aria-hidden>
      <g filter="url(#pencil)" fill="none" stroke="#3a352f" strokeLinecap="round">
        {lines.map(([a, b], i) => (
          <g key={i}>
            <path d={a} strokeWidth="2.6" strokeOpacity="0.85" />
            <path d={b} strokeWidth="1.2" strokeOpacity="0.5" />
          </g>
        ))}
      </g>
    </svg>
  );
}

/** A painted brush stroke through the three winning squares. */
export function WinStroke({ line, color }: { line: [number, number, number]; color: string }) {
  const center = (i: number) => [50 + (i % 3) * 100, 50 + Math.floor(i / 3) * 100];
  const [x1, y1] = center(line[0]);
  const [x2, y2] = center(line[2]);
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  const ext = 34;
  const ax = x1 - (dx / len) * ext;
  const ay = y1 - (dy / len) * ext;
  const bx = x2 + (dx / len) * ext;
  const by = y2 + (dy / len) * ext;
  const d = `M${ax.toFixed(1)} ${ay.toFixed(1)} L${bx.toFixed(1)} ${by.toFixed(1)}`;
  return (
    <svg viewBox="0 0 300 300" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
      <g filter="url(#wc-soft)" style={{ mixBlendMode: "multiply" }} strokeLinecap="round" fill="none">
        <path className="brush-stroke" pathLength={1} d={d} stroke={color} strokeWidth="26" strokeOpacity="0.38" />
        <path className="brush-stroke" pathLength={1} d={d} stroke={color} strokeWidth="11" strokeOpacity="0.4" transform="translate(2 -3)" />
      </g>
    </svg>
  );
}

const BLOBS = [
  "M100 18 C 150 14, 188 52, 184 100 C 180 150, 140 186, 96 182 C 50 178, 14 146, 18 98 C 22 52, 56 22, 100 18 Z",
  "M96 24 C 140 10, 192 44, 180 96 C 170 146, 150 180, 100 178 C 48 176, 20 150, 22 102 C 24 58, 56 36, 96 24 Z",
];

/** A loose watercolor wash, for backgrounds and behind text. */
export function Wash({
  color,
  opacity = 0.35,
  className,
  style,
  shape = 0,
}: {
  color: string;
  opacity?: number;
  className?: string;
  style?: CSSProperties;
  shape?: 0 | 1;
}) {
  return (
    <svg viewBox="0 0 200 200" preserveAspectRatio="none" className={cn("pointer-events-none", className)} style={style} aria-hidden>
      <g filter="url(#wc-soft)" style={{ mixBlendMode: "multiply" }}>
        <path d={BLOBS[shape]} fill={color} fillOpacity={opacity} />
        <path d={BLOBS[shape]} fill="none" stroke={color} strokeWidth="5" strokeOpacity={opacity * 0.9} />
        <path d={BLOBS[1 - shape]} fill={color} fillOpacity={opacity * 0.45} transform="translate(20 16) scale(0.78)" />
      </g>
    </svg>
  );
}
