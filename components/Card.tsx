"use client";

import { CardData } from "@/lib/types";

interface CardProps {
  card: CardData;
  onClick: () => void;
  disabled: boolean;
}

export default function Card({ card, onClick, disabled }: CardProps) {
  const { isFlipped, isSolved, icon } = card;
  const showFace = isFlipped || isSolved;

  return (
    <button
      onClick={onClick}
      disabled={disabled || isSolved}
      aria-label={showFace ? icon : "Hidden card"}
      className={`
        relative aspect-square w-full cursor-pointer
        [perspective:600px]
        disabled:cursor-default
        group
      `}
    >
      <div
        className={`
          relative w-full h-full transition-transform duration-500
          [transform-style:preserve-3d]
          ${showFace ? "[transform:rotateY(180deg)]" : ""}
        `}
      >
        {/* Back face */}
        <div
          className={`
            absolute inset-0 flex items-center justify-center
            rounded-xl border-2
            [backface-visibility:hidden]
            bg-gradient-to-br from-slate-800 to-slate-900
            border-cyan-500/30
            shadow-[0_0_12px_rgba(0,240,255,0.15)]
            group-hover:border-cyan-400/60
            group-hover:shadow-[0_0_20px_rgba(0,240,255,0.3)]
            transition-all duration-300
          `}
        >
          <span className="text-2xl sm:text-3xl text-cyan-400/40 select-none">?</span>
        </div>

        {/* Front face */}
        <div
          className={`
            absolute inset-0 flex items-center justify-center
            rounded-xl border-2
            [backface-visibility:hidden]
            [transform:rotateY(180deg)]
            bg-gradient-to-br from-slate-700/80 to-slate-800/90
            backdrop-blur-sm
            transition-all duration-300
            ${
              isSolved
                ? "border-green-400 shadow-[0_0_20px_rgba(57,255,20,0.4)] animate-glow-pulse"
                : "border-cyan-400 shadow-[0_0_16px_rgba(0,240,255,0.3)]"
            }
          `}
        >
          <span className="text-3xl sm:text-4xl md:text-5xl select-none">{icon}</span>
        </div>
      </div>
    </button>
  );
}
