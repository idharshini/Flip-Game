import { CardData } from "./types";
import { ICON_POOL } from "./constants";

/** Fisher-Yates shuffle (returns a new array). */
export function shuffle<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/** Pick `pairs` icons, duplicate each, shuffle, and assign unique IDs. */
export function generateCards(pairs: number): CardData[] {
  const icons = shuffle(ICON_POOL).slice(0, pairs);
  const cards: CardData[] = [];

  icons.forEach((icon, pairId) => {
    cards.push(
      { id: pairId * 2,     pairId, icon, isFlipped: false, isSolved: false },
      { id: pairId * 2 + 1, pairId, icon, isFlipped: false, isSolved: false },
    );
  });

  return shuffle(cards);
}

/** Format seconds as MM:SS. */
export function formatTime(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}
