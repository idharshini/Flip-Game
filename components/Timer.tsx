"use client";

import { formatTime } from "@/lib/utils";

interface TimerProps {
  seconds: number;
}

export default function Timer({ seconds }: TimerProps) {
  return (
    <div className="flex items-center gap-2 text-cyan-300">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-5 h-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
      <span className="font-mono text-lg font-semibold tracking-wider">
        {formatTime(seconds)}
      </span>
    </div>
  );
}
