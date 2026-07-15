"use client";

import { formatTime } from "@/lib/utils";

interface WinModalProps {
  moves: number;
  time: number;
  onPlayAgain: () => void;
}

function getStarRating(moves: number, totalPairs: number): number {
  const ratio = moves / totalPairs;
  if (ratio <= 1.2) return 3;
  if (ratio <= 1.8) return 2;
  return 1;
}

export default function WinModal({ moves, time, onPlayAgain }: WinModalProps) {
  const stars = getStarRating(moves, Math.round(moves * 0.7)); // approximate

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm animate-fade-in">
      {/* Confetti particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 rounded-full animate-confetti"
            style={{
              left: `${Math.random() * 100}%`,
              backgroundColor: ["#00f0ff", "#ff00e5", "#39ff14", "#ffcc00", "#ff6b6b"][
                i % 5
              ],
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div
        className="
          relative mx-4 p-8 sm:p-10 rounded-2xl
          bg-gradient-to-br from-slate-800/90 to-slate-900/95
          border border-cyan-400/30
          shadow-[0_0_40px_rgba(0,240,255,0.2)]
          backdrop-blur-md
          text-center
          animate-scale-in
          max-w-sm w-full
        "
      >
        <h2 className="text-3xl sm:text-4xl font-bold mb-2 neon-text-cyan">
          🎉 You Won!
        </h2>
        <p className="text-slate-400 mb-6 text-sm">
          Incredible memory skills!
        </p>

        {/* Stars */}
        <div className="flex justify-center gap-1 mb-6 text-4xl">
          {[1, 2, 3].map((s) => (
            <span
              key={s}
              className={`transition-all duration-500 ${
                s <= stars
                  ? "text-yellow-400 drop-shadow-[0_0_8px_rgba(255,204,0,0.6)] scale-110"
                  : "text-slate-600 scale-90"
              }`}
              style={{ animationDelay: `${s * 200}ms` }}
            >
              ★
            </span>
          ))}
        </div>

        {/* Stats */}
        <div className="flex justify-center gap-8 mb-8">
          <div>
            <p className="text-2xl font-mono font-bold text-cyan-300">
              {formatTime(time)}
            </p>
            <p className="text-xs text-slate-500 uppercase tracking-wider mt-1">
              Time
            </p>
          </div>
          <div>
            <p className="text-2xl font-mono font-bold text-fuchsia-300">
              {moves}
            </p>
            <p className="text-xs text-slate-500 uppercase tracking-wider mt-1">
              Moves
            </p>
          </div>
        </div>

        <button
          onClick={onPlayAgain}
          className="
            w-full py-3 px-6 rounded-xl font-semibold text-base
            bg-gradient-to-r from-cyan-500 to-fuchsia-500
            text-white
            shadow-[0_0_20px_rgba(0,240,255,0.3)]
            hover:shadow-[0_0_30px_rgba(0,240,255,0.5)]
            hover:scale-105
            active:scale-95
            transition-all duration-200
            cursor-pointer
          "
        >
          Play Again 🔄
        </button>
      </div>
    </div>
  );
}
