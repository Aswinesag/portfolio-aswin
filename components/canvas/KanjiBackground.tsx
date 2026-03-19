// components/canvas/KanjiBackground.tsx
"use client";

const KANJI = ["武", "道", "侍", "剣", "心", "技", "義", "勇", "智", "仁", "禅", "気"];

export default function KanjiBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden>
      {KANJI.map((k, i) => (
        <div
          key={k + i}
          className="absolute select-none animate-kanji-float font-brush"
          style={{
            fontSize:        `${60 + (i % 4) * 30}px`,
            color:           "#8B0000",
            opacity:         0.03 + (i % 3) * 0.015,
            left:            `${(i * 137.5) % 100}%`,
            top:             `${(i * 97)    % 100}%`,
            animationDelay:  `${i * 0.7}s`,
            animationDuration:`${8 + i * 1.3}s`,
          }}
        >
          {k}
        </div>
      ))}
    </div>
  );
}
