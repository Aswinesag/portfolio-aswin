// components/ui/SkillTag.tsx
"use client";

import { useEffect, useId, useState } from "react";

interface Props { label: string; }

export default function SkillTag({ label }: Props) {
  const filterId = useId().replace(/:/g, "");
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const timeout = window.setTimeout(() => setRevealed(true), 80 + Math.random() * 320);
    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <span
      className="inline-block px-3 py-1 m-[3px] border border-crimson/40 text-bone
                 text-[11px] tracking-[0.15em] font-mono bg-crimson/8
                 transition-all duration-200
                 hover:border-crimson-mid hover:bg-crimson/25 hover:text-[#FF6666] hover:shadow-crimson"
    >
      <svg width="0" height="0" aria-hidden className="absolute">
        <defs>
          <filter id={filterId} x="-15%" y="-20%" width="130%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed="7" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="0.9" xChannelSelector="R" yChannelSelector="G" />
            <feGaussianBlur stdDeviation="0.25" />
          </filter>
        </defs>
      </svg>
      <span
        className={`ink-bleed-reveal ${revealed ? "is-revealed" : ""}`}
        style={{ filter: `url(#${filterId})` }}
      >
        {label}
      </span>
    </span>
  );
}
