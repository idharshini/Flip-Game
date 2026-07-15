"use client";

import { useReducer, useCallback, useEffect, useRef } from "react";
import { GameState, GameAction, Difficulty } from "@/lib/types";
import { DIFFICULTY_MAP, FLIP_DELAY_MS } from "@/lib/constants";
import { generateCards } from "@/lib/utils";

function createInitialState(difficulty: Difficulty): GameState {
  const config = DIFFICULTY_MAP[difficulty];
  return {
    cards: generateCards(config.pairs),
    flippedIndices: [],
    solvedPairs: 0,
    totalPairs: config.pairs,
    moves: 0,
    gameStarted: false,
    gameWon: false,
    difficulty,
    isLocked: false,
    elapsedSeconds: 0,
  };
}

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case "FLIP_CARD": {
      const { index } = action;
      const card = state.cards[index];

      // Ignore: board locked, already flipped, already solved
      if (state.isLocked || card.isFlipped || card.isSolved) return state;

      const newCards = state.cards.map((c, i) =>
        i === index ? { ...c, isFlipped: true } : c
      );
      const newFlipped = [...state.flippedIndices, index];
      const isSecondFlip = newFlipped.length === 2;

      return {
        ...state,
        cards: newCards,
        flippedIndices: newFlipped,
        moves: isSecondFlip ? state.moves + 1 : state.moves,
        gameStarted: true,
        isLocked: isSecondFlip, // lock board after 2nd flip
      };
    }

    case "CHECK_MATCH": {
      if (state.flippedIndices.length !== 2) return state;

      const [i, j] = state.flippedIndices;
      const isMatch = state.cards[i].pairId === state.cards[j].pairId;

      const newCards = state.cards.map((c, idx) => {
        if (isMatch && (idx === i || idx === j)) {
          return { ...c, isSolved: true };
        }
        if (!isMatch && (idx === i || idx === j)) {
          return { ...c, isFlipped: false };
        }
        return c;
      });

      const newSolvedPairs = isMatch
        ? state.solvedPairs + 1
        : state.solvedPairs;
      const gameWon = newSolvedPairs === state.totalPairs;

      return {
        ...state,
        cards: newCards,
        flippedIndices: [],
        solvedPairs: newSolvedPairs,
        gameWon,
        isLocked: false,
      };
    }

    case "TICK": {
      if (!state.gameStarted || state.gameWon) return state;
      return { ...state, elapsedSeconds: state.elapsedSeconds + 1 };
    }

    case "RESET_GAME":
      return createInitialState(state.difficulty);

    case "SET_DIFFICULTY":
      return createInitialState(action.difficulty);

    default:
      return state;
  }
}

export function useGameState(initialDifficulty: Difficulty = "easy") {
  const [state, dispatch] = useReducer(
    gameReducer,
    initialDifficulty,
    createInitialState
  );

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const matchTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Timer: tick every second while game is active
  useEffect(() => {
    if (state.gameStarted && !state.gameWon) {
      timerRef.current = setInterval(() => {
        dispatch({ type: "TICK" });
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [state.gameStarted, state.gameWon]);

  // Auto-check match after second flip
  useEffect(() => {
    if (state.flippedIndices.length === 2) {
      matchTimeoutRef.current = setTimeout(() => {
        dispatch({ type: "CHECK_MATCH" });
      }, FLIP_DELAY_MS);
    }
    return () => {
      if (matchTimeoutRef.current) clearTimeout(matchTimeoutRef.current);
    };
  }, [state.flippedIndices]);

  const flipCard = useCallback((index: number) => {
    dispatch({ type: "FLIP_CARD", index });
  }, []);

  const resetGame = useCallback(() => {
    if (matchTimeoutRef.current) clearTimeout(matchTimeoutRef.current);
    dispatch({ type: "RESET_GAME" });
  }, []);

  const setDifficulty = useCallback((difficulty: Difficulty) => {
    if (matchTimeoutRef.current) clearTimeout(matchTimeoutRef.current);
    dispatch({ type: "SET_DIFFICULTY", difficulty });
  }, []);

  return { state, flipCard, resetGame, setDifficulty };
}
