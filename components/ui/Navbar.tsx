// components/ui/Navbar.tsx
"use client";

import { haptic } from "@/lib/utils";

const SECTIONS = ["hero", "about", "skills", "projects", "contact"];

interface Props { onNavigate: () => void; }

export default function Navbar({ onNavigate }: Props) {
  const handleClick = () => {
    haptic(10);
    onNavigate();
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-[1000] flex items-center justify-between px-[60px] py-5"
      style={{
        borderBottom:   "1px solid #1A1A1A",
        background:     "linear-gradient(to bottom, rgba(0,0,0,0.98), transparent)",
        backdropFilter: "blur(10px)",
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3">
        <svg viewBox="0 0 40 40" width="32" height="32" aria-label="AK logo">
          <polygon points="20,2 38,32 2,32"  fill="none" stroke="#8B0000" strokeWidth="1.5" />
          <polygon points="20,8 34,30 6,30"  fill="none" stroke="#8B0000" strokeWidth="0.5" opacity="0.4" />
          <circle  cx="20" cy="22" r="3"     fill="#8B0000" />
        </svg>
        <span className="font-brush text-sm text-bone/90 tracking-widest2">AK</span>
      </div>

      {/* Section links */}
      <ul className="flex gap-10 list-none">
        {SECTIONS.map((s) => (
          <li key={s}>
            <a
              href={`#${s}`}
              onClick={handleClick}
              className="nav-katana-glance text-ash font-cinzel text-[10px] uppercase tracking-widest2 no-underline
                         transition-colors duration-200 hover:text-crimson-mid"
              style={{ animationDelay: `${SECTIONS.indexOf(s) * 0.8}s` }}
            >
              {s}
            </a>
          </li>
        ))}
      </ul>

      {/* Status badge */}
      <div className="flex items-center gap-2">
        <span
          className="w-[6px] h-[6px] rounded-full bg-crimson-mid animate-border-pulse"
          style={{ boxShadow: "0 0 8px #CC0000" }}
        />
        <span className="font-mono text-[9px] tracking-widest2 text-ash uppercase">
          Available for hire
        </span>
      </div>
    </nav>
  );
}
