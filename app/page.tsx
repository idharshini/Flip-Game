"use client";

import { useGameState } from "@/hooks/useGameState";
import Header from "@/components/Header";
import Board from "@/components/Board";
import Timer from "@/components/Timer";
import MoveCounter from "@/components/MoveCounter";
import WinModal from "@/components/WinModal";

export default function Home() {
  const { state, flipCard, resetGame, setDifficulty } = useGameState("easy");

  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-8 sm:py-12">
      <Header
        difficulty={state.difficulty}
        onDifficultyChange={setDifficulty}
        onRestart={resetGame}
      />

      {/* Stats bar */}
      <div className="w-full max-w-2xl mx-auto flex items-center justify-between mb-6 px-1">
        <Timer seconds={state.elapsedSeconds} />
        <MoveCounter moves={state.moves} />
      </div>

      {/* Game board */}
      <Board
        cards={state.cards}
        onCardClick={flipCard}
        disabled={state.isLocked || state.gameWon}
        difficulty={state.difficulty}
      />

      {/* Pairs progress */}
      <div className="mt-6 text-sm text-slate-500">
        {state.solvedPairs} / {state.totalPairs} pairs found
      </div>

      {/* Win modal */}
      {state.gameWon && (
        <WinModal
          moves={state.moves}
          time={state.elapsedSeconds}
          onPlayAgain={resetGame}
        />
      )}
    </main>
  );
}
