import { Difficulty, DifficultyConfig } from "./types";

export const ICON_POOL: string[] = [
  "⚛️", "🐍", "🦀", "💎", "🐳", "🔥",
  "🚀", "⚡", "🧬", "🤖", "👾", "🎮",
  "💻", "🌐", "🔒", "📡", "🛸", "🧊",
];

export const DIFFICULTY_MAP: Record<Difficulty, DifficultyConfig> = {
  easy:   { label: "Easy (4×4)",   rows: 4, cols: 4, pairs: 8  },
  medium: { label: "Medium (4×6)", rows: 4, cols: 6, pairs: 12 },
  hard:   { label: "Hard (6×6)",   rows: 6, cols: 6, pairs: 18 },
};

export const FLIP_DELAY_MS = 800;
