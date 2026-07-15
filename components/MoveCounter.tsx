"use client";

interface MoveCounterProps {
  moves: number;
}

export default function MoveCounter({ moves }: MoveCounterProps) {
  return (
    <div className="flex items-center gap-2 text-fuchsia-300">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-5 h-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
      </svg>
      <span className="font-mono text-lg font-semibold tracking-wider">
        {moves} {moves === 1 ? "move" : "moves"}
      </span>
    </div>
  );
}
