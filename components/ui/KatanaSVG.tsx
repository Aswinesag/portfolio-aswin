// components/ui/KatanaSVG.tsx

interface Props {
  className?: string;
  style?:     React.CSSProperties;
}

export default function KatanaSVG({ className = "", style }: Props) {
  return (
    <svg
      viewBox="0 0 400 40"
      className={className}
      style={style}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <defs>
        <linearGradient id="bladeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor="#F5F5F0" stopOpacity="0.9" />
          <stop offset="70%"  stopColor="#C0C0C0" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#8B0000" stopOpacity="0.5" />
        </linearGradient>
        <linearGradient id="hiltGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor="#1A1A1A" />
          <stop offset="50%"  stopColor="#8B0000" />
          <stop offset="100%" stopColor="#1A1A1A" />
        </linearGradient>
        <filter id="glowBlade">
          <feGaussianBlur stdDeviation="1" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Blade */}
      <polygon
        points="50,18 370,19 380,20 370,21 50,22"
        fill="url(#bladeGrad)"
        filter="url(#glowBlade)"
      />
      {/* Guard (tsuba) */}
      <ellipse cx="60" cy="20" rx="10" ry="14" fill="#8B0000" opacity="0.9" />
      <ellipse cx="60" cy="20" rx="7"  ry="10" fill="#1A1A1A" />
      {/* Hilt */}
      <rect x="10" y="15" width="50" height="10" rx="4" fill="url(#hiltGrad)" />
      {/* Hilt wrapping */}
      {[15, 22, 29, 36, 43, 50].map((x) => (
        <line
          key={x}
          x1={x} y1="15" x2={x + 3} y2="25"
          stroke="#F5F5F0" strokeWidth="0.8" opacity="0.4"
        />
      ))}
      {/* Tip */}
      <polygon points="370,19 380,20 370,21 385,20" fill="#F5F5F0" opacity="0.8" />
    </svg>
  );
}
