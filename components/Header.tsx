"use client";

import { Difficulty } from "@/lib/types";
import DifficultySelector from "./DifficultySelector";

interface HeaderProps {
  difficulty: Difficulty;
  onDifficultyChange: (difficulty: Difficulty) => void;
  onRestart: () => void;
}

export default function Header({
  difficulty,
  onDifficultyChange,
  onRestart,
}: HeaderProps) {
  return (
    <header className="w-full max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
      <h1 className="text-2xl sm:text-3xl font-bold neon-text-cyan tracking-tight">
        🧠 Flip Game
      </h1>

      <div className="flex items-center gap-3">
        <DifficultySelector
          current={difficulty}
          onChange={onDifficultyChange}
        />

        <button
          onClick={onRestart}
          title="Restart game"
          className="
            p-2 rounded-lg border border-slate-600
            text-slate-400 hover:text-white
            hover:border-fuchsia-400
            hover:shadow-[0_0_12px_rgba(255,0,229,0.3)]
            transition-all duration-200
            cursor-pointer
          "
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            />
          </svg>
        </button>
      </div>
    </header>
  );
}
