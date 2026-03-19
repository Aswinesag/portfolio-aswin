// components/ui/SlashOverlay.tsx
"use client";

import { useEffect } from "react";

interface Props {
  active:     boolean;
  onComplete: () => void;
}

export default function SlashOverlay({ active, onComplete }: Props) {
  useEffect(() => {
    if (!active) return;
    const t = setTimeout(onComplete, 800);
    return () => clearTimeout(t);
  }, [active, onComplete]);

  if (!active) return null;

  return (
    <div className="fixed inset-0 z-[9999] pointer-events-none overflow-hidden" aria-hidden>
      {/* Black wipe */}
      <div
        className="absolute inset-0 bg-void animate-slash-reveal"
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
      />
      {/* Crimson blade line */}
      <div
        className="absolute top-0 bottom-0 animate-slash-line"
        style={{
          left:      "50%",
          width:     "4px",
          background:"#8B0000",
          boxShadow: "0 0 20px #CC0000, 0 0 60px #8B0000",
          transform: "rotate(-5deg)",
        }}
      />
    </div>
  );
}
