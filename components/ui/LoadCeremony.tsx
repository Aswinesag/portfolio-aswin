// components/ui/LoadCeremony.tsx
"use client";

import { useEffect } from "react";
import { haptic } from "@/lib/utils";

interface Props {
  onComplete: () => void;
}

export default function LoadCeremony({ onComplete }: Props) {
  useEffect(() => {
    const slashTimer = window.setTimeout(() => {
      haptic(14);
    }, 600);

    const completeTimer = window.setTimeout(() => {
      onComplete();
    }, 1400);

    return () => {
      window.clearTimeout(slashTimer);
      window.clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[99999] bg-black pointer-events-auto overflow-hidden">
      <style>{`
        .ceremony-kanji-stroke {
          stroke-dasharray: 1300;
          stroke-dashoffset: 1300;
          animation: ceremonyDraw 600ms linear forwards;
        }
        .ceremony-kanji-fill {
          opacity: 0;
          animation: ceremonyFill 180ms ease forwards;
          animation-delay: 420ms;
        }
        .ceremony-slash {
          transform: translate(-130vw, -50%) rotate(-33deg);
          animation: ceremonySlash 300ms cubic-bezier(0.2, 0.7, 0.2, 1) forwards;
          animation-delay: 600ms;
        }
        .ceremony-left-half {
          animation: ceremonySplitLeft 500ms cubic-bezier(0.77,0,0.175,1) forwards;
          animation-delay: 900ms;
        }
        .ceremony-right-half {
          animation: ceremonySplitRight 500ms cubic-bezier(0.77,0,0.175,1) forwards;
          animation-delay: 900ms;
        }

        @keyframes ceremonyDraw {
          from { stroke-dashoffset: 1300; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes ceremonyFill {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes ceremonySlash {
          from { transform: translate(-130vw, -50%) rotate(-33deg); opacity: 0; }
          10%  { opacity: 1; }
          to   { transform: translate(130vw, -50%) rotate(-33deg); opacity: 1; }
        }
        @keyframes ceremonySplitLeft {
          from { transform: translateX(0); }
          to { transform: translateX(-115vw); }
        }
        @keyframes ceremonySplitRight {
          from { transform: translateX(0); }
          to { transform: translateX(115vw); }
        }
      `}</style>

      <div
        className="absolute inset-0 ceremony-left-half bg-black"
        style={{ clipPath: "polygon(0 0, 100% 0, 62% 100%, 0 100%)" }}
      />
      <div
        className="absolute inset-0 ceremony-right-half bg-black"
        style={{ clipPath: "polygon(38% 0, 100% 0, 100% 100%, 0 100%)" }}
      />

      <div className="absolute inset-0 flex items-center justify-center">
        <svg viewBox="0 0 500 260" width="500" height="260" aria-hidden>
          <text
            x="250"
            y="185"
            textAnchor="middle"
            className="ceremony-kanji-fill"
            style={{
              fill: "#8B0000",
              fontFamily: "'Cinzel Decorative', 'Noto Serif JP', serif",
              fontSize: "180px",
              fontWeight: 900,
            }}
          >
            武
          </text>
          <text
            x="250"
            y="185"
            textAnchor="middle"
            className="ceremony-kanji-stroke"
            style={{
              fill: "transparent",
              stroke: "#8B0000",
              strokeWidth: 2.2,
              fontFamily: "'Cinzel Decorative', 'Noto Serif JP', serif",
              fontSize: "180px",
              fontWeight: 900,
            }}
          >
            武
          </text>
        </svg>
      </div>

      <div
        className="absolute top-1/2 left-1/2 ceremony-slash"
        style={{
          width: "180vw",
          height: "4px",
          background: "#8B0000",
          boxShadow: "0 0 20px #CC0000",
          transformOrigin: "center",
        }}
      />
    </div>
  );
}
