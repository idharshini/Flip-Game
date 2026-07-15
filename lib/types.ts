export interface CardData {
  id: number;
  pairId: number;
  icon: string;
  isFlipped: boolean;
  isSolved: boolean;
}

export type Difficulty = "easy" | "medium" | "hard";

export interface DifficultyConfig {
  label: string;
  rows: number;
  cols: number;
  pairs: number;
}

export interface GameState {
  cards: CardData[];
  flippedIndices: number[];
  solvedPairs: number;
  totalPairs: number;
  moves: number;
  gameStarted: boolean;
  gameWon: boolean;
  difficulty: Difficulty;
  isLocked: boolean;
  elapsedSeconds: number;
}

export type GameAction =
  | { type: "FLIP_CARD"; index: number }
  | { type: "CHECK_MATCH" }
  | { type: "RESET_GAME" }
  | { type: "SET_DIFFICULTY"; difficulty: Difficulty }
  | { type: "TICK" };
