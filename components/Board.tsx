"use client";

import { CardData, Difficulty } from "@/lib/types";
import { DIFFICULTY_MAP } from "@/lib/constants";
import Card from "./Card";

interface BoardProps {
  cards: CardData[];
  onCardClick: (index: number) => void;
  disabled: boolean;
  difficulty: Difficulty;
}

export default function Board({ cards, onCardClick, disabled, difficulty }: BoardProps) {
  const config = DIFFICULTY_MAP[difficulty];

  const gridColsClass: Record<number, string> = {
    4: "grid-cols-4",
    6: "grid-cols-6",
  };

  return (
    <div
      className={`
        grid gap-2 sm:gap-3 w-full max-w-2xl mx-auto
        ${gridColsClass[config.cols] || "grid-cols-4"}
      `}
    >
      {cards.map((card, index) => (
        <Card
          key={card.id}
          card={card}
          onClick={() => onCardClick(index)}
          disabled={disabled}
        />
      ))}
    </div>
  );
}
