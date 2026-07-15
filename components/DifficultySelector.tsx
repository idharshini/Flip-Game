"use client";

import { Difficulty } from "@/lib/types";
import { DIFFICULTY_MAP } from "@/lib/constants";

interface DifficultySelectorProps {
  current: Difficulty;
  onChange: (difficulty: Difficulty) => void;
}

const difficulties: Difficulty[] = ["easy", "medium", "hard"];

export default function DifficultySelector({
  current,
  onChange,
}: DifficultySelectorProps) {
  return (
    <div className="flex gap-2">
      {difficulties.map((d) => {
        const isActive = d === current;
        return (
          <button
            key={d}
            onClick={() => onChange(d)}
            className={`
              px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium
              transition-all duration-200 cursor-pointer
              border
              ${
                isActive
                  ? "bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-[0_0_12px_rgba(0,240,255,0.3)]"
                  : "bg-transparent border-slate-600 text-slate-400 hover:border-slate-400 hover:text-slate-300"
              }
            `}
          >
            {DIFFICULTY_MAP[d].label}
          </button>
        );
      })}
    </div>
  );
}
