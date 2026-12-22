// Icons and artwork, drawn with SVG so no extra packages or images are needed.

const PATHS = {
  home: "M3 11.5 12 4l9 7.5M5.5 10v10h4.5v-6h4v6h4.5V10",
  grid: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  letter: "M5 20 12 4l7 16M8 14h8",
  key: "M14.5 4a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11zM10.5 13.5 4 20M6 18l2.5 2.5M16 8h.01",
  pencil: "M4 20l4-1L19 8a2.1 2.1 0 0 0-3-3L5 16zM14 7l3 3",
  shuffle: "M3 7h4l10 10h4M3 17h4l3-3M14 10l3-3h4M18 4l3 3-3 3M18 14l3 3-3 3",
  book: "M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14",
  lock: "M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3M12 14.5v2",
  unlock: "M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 6.8-1.2M12 14.5v2",
  refresh: "M20 11a8 8 0 0 0-14-4L4 9M4 4v5h5M4 13a8 8 0 0 0 14 4l2-2M20 20v-5h-5",
  code: "M8 7l-5 5 5 5M16 7l5 5-5 5M14 5l-4 14",
  chevron: "M9 5l7 7-7 7",
  info: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v6M12 7.5h.01",
  copy: "M9 9h11v11H9zM5 15H4V4h11v1",
};

export type IconName = keyof typeof PATHS;

export function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d={PATHS[name]} />
    </svg>
  );
}

const SHIELD = "M50 4 92 18v36c0 30-20 48-42 58C28 102 8 84 8 54V18z";

function ShieldShape({ id }: { id: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${id}-edge`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#60a5fa" />
          <stop offset="1" stopColor="#7c3aed" />
        </linearGradient>
        <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1e3a8a" stopOpacity="0.7" />
          <stop offset="1" stopColor="#1e1b4b" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id={`${id}-lock`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bfdbfe" />
          <stop offset="1" stopColor="#818cf8" />
        </linearGradient>
      </defs>
      <path d={SHIELD} fill={`url(#${id}-fill)`} stroke={`url(#${id}-edge)`} strokeWidth="3.5" />
      <path d="M36 54V42a14 14 0 0 1 28 0v12" fill="none" stroke={`url(#${id}-lock)`} strokeWidth="7" />
      <rect x="30" y="52" width="40" height="32" rx="5" fill={`url(#${id}-lock)`} />
      <circle cx="50" cy="65" r="5" fill="#1e1b4b" />
      <path d="M47.5 68h5l1.5 9h-8z" fill="#1e1b4b" />
    </>
  );
}

export function Logo({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 100 116" aria-hidden="true" className={`${className} drop-shadow-[0_0_10px_#6366f1]`}>
      <ShieldShape id="logo" />
    </svg>
  );
}

// The big picture at the top right
export function HeroArt({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 600 270" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="ring" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#a855f7" />
          <stop offset="1" stopColor="#38bdf8" />
        </linearGradient>
        <radialGradient id="glow">
          <stop offset="0" stopColor="#4f46e5" stopOpacity="0.55" />
          <stop offset="1" stopColor="#4f46e5" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* columns of 0s and 1s */}
      <g fill="#6366f1" fontSize="13" fontFamily="monospace">
        {Array.from({ length: 14 }, (_, col) =>
          Array.from({ length: 4 + ((col * 5) % 4) }, (_, row) => (
            <text
              key={`${col}-${row}`}
              x={20 + col * 43}
              y={20 + row * 24 + ((col * 11) % 17)}
              opacity={0.15 + ((col + row * 3) % 5) * 0.11}
            >
              {(col * 7 + row * 3) % 5 < 2 ? 1 : 0}
            </text>
          ))
        )}
      </g>

      <ellipse cx="315" cy="130" rx="170" ry="130" fill="url(#glow)" />

      {/* glowing waves */}
      <g fill="none" stroke="url(#ring)" className="drop-shadow-[0_0_8px_#6366f1]">
        <path d="M0 262C120 180 220 262 340 248S520 160 600 150" strokeWidth="2.5" />
        <path d="M40 270C160 215 260 280 390 250S540 190 600 185" strokeWidth="1" opacity="0.6" />
      </g>

      {/* back half of the orbit, then the shield, then the front half */}
      <g transform="rotate(-9 315 130)" fill="none" stroke="url(#ring)" strokeWidth="3">
        <path d="M145 130a170 38 0 0 1 340 0" opacity="0.45" />
      </g>
      <g transform="translate(240 25) scale(1.5)" className="drop-shadow-[0_0_14px_#3b82f6]">
        <ShieldShape id="hero" />
      </g>
      <g transform="rotate(-9 315 130)" fill="none" stroke="url(#ring)" className="drop-shadow-[0_0_6px_#818cf8]">
        <path d="M145 130a170 38 0 0 0 340 0" strokeWidth="3" />
      </g>
    </svg>
  );
}