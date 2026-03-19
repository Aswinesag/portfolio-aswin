// components/sections/HeroSection.tsx
"use client";

import { useCallback, useRef, useState } from "react";
import Katana3D from "@/components/canvas/Katana3D";
import { PERSON } from "@/lib/data";
import { clamp, haptic } from "@/lib/utils";
import { gsap } from "gsap";

interface Props { onNavigate: () => void; }

interface MagneticButtonProps {
  children: React.ReactNode;
  className: string;
  href: string;
  onClick: () => void;
}

function MagneticButton({ children, className, href, onClick }: MagneticButtonProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLAnchorElement>(null);

  return (
    <div
      ref={wrapperRef}
      onMouseEnter={() => haptic(8)}
      onMouseMove={(e) => {
        if (!wrapperRef.current || !buttonRef.current) return;
        const rect = wrapperRef.current.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = clamp(e.clientX - cx, -20, 20);
        const dy = clamp(e.clientY - cy, -20, 20);
        buttonRef.current.style.transition = "transform 0.15s ease";
        buttonRef.current.style.transform = `translate(${dx * 0.35}px, ${dy * 0.35}px)`;
      }}
      onMouseLeave={() => {
        if (!buttonRef.current) return;
        buttonRef.current.style.transition = "transform 0.5s cubic-bezier(0.23,1,0.32,1)";
        buttonRef.current.style.transform = "translate(0,0)";
      }}
    >
      <a ref={buttonRef} href={href} onClick={onClick} className={className}>
        {children}
      </a>
    </div>
  );
}

/* Decorative ink-splatter SVG */
function InkSplatter({
  style,
}: {
  style?: React.CSSProperties;
}) {
  return (
    <svg viewBox="0 0 100 100" style={style} xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <circle cx="50" cy="50" r="20" fill="#8B0000" />
      {[0, 60, 120, 180, 240, 300].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const len = 15 + (i % 3) * 8;
        const cx  = Number((50 + Math.cos(rad) * (20 + len / 2)).toFixed(3));
        const cy  = Number((50 + Math.sin(rad) * (20 + len / 2)).toFixed(3));
        return (
          <ellipse
            key={i}
            cx={cx} cy={cy}
            rx={3 + (i % 3)} ry={len / 2}
            transform={`rotate(${angle}, ${cx}, ${cy})`}
            fill="#8B0000"
          />
        );
      })}
    </svg>
  );
}

export default function HeroSection({ onNavigate }: Props) {
  const [flashSignal, setFlashSignal] = useState(0);
  const resumeBtnRef = useRef<HTMLAnchorElement>(null);
  const splatterRef = useRef<HTMLDivElement>(null);
  const triggerKatanaFlash = useCallback(() => {
    setFlashSignal((v) => v + 1);
  }, []);

  const triggerResumeEffect = () => {
    haptic(12);
    if (!resumeBtnRef.current || !splatterRef.current) return;
    const host = splatterRef.current;
    host.innerHTML = "";

    for (let i = 0; i < 14; i++) {
      const particle = document.createElement("span");
      const size = 3 + Math.random() * 6;
      particle.style.position = "absolute";
      particle.style.left = "50%";
      particle.style.top = "50%";
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.borderRadius = "9999px";
      particle.style.background = i % 3 === 0 ? "#CC0000" : "#8B0000";
      particle.style.pointerEvents = "none";
      particle.style.opacity = "0.95";
      host.appendChild(particle);

      const angle = Math.random() * Math.PI * 2;
      const distance = 18 + Math.random() * 56;
      gsap.fromTo(
        particle,
        { x: 0, y: 0, scale: 1 },
        {
          x: Math.cos(angle) * distance,
          y: Math.sin(angle) * distance,
          scale: 0.2,
          opacity: 0,
          duration: 0.45 + Math.random() * 0.25,
          ease: "power2.out",
          onComplete: () => particle.remove()
        }
      );
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center
                 px-[60px] pt-[100px] pb-[60px] overflow-hidden"
    >
      {/* Atmospheric rings */}
      {[700, 500].map((size) => (
        <div
          key={size}
          className="absolute rounded-full pointer-events-none"
          style={{
            width:     size, height:   size,
            border:    "1px solid rgba(139,0,0,0.08)",
            top:       "50%", left:    "50%",
            transform: "translate(-50%,-50%)",
          }}
        />
      ))}

      {/* Ink splatters */}
      <InkSplatter style={{ position:"absolute", left:"5%",  top:"10%", width:100, opacity:0.12, pointerEvents:"none" }} />
      <InkSplatter style={{ position:"absolute", right:"8%", top:"55%", width:80,  opacity:0.08, pointerEvents:"none" }} />
      <InkSplatter style={{ position:"absolute", right:"35%",top:"4%",  width:60,  opacity:0.10, pointerEvents:"none" }} />

      {/* Katana */}
      <div className="w-full max-w-[600px] mb-10 animate-katana-slide">
        <Katana3D flashSignal={flashSignal} />
      </div>

      {/* Text block */}
      <div className="text-center relative z-[2]">
        {/* Japanese eyebrow */}
        <p
          className="font-brush text-[12px] text-crimson tracking-widest4 mb-4
                     animate-fade-in-up [animation-delay:300ms]"
        >
          侍エンジニア — SAMURAI ENGINEER
        </p>

        {/* Name */}
        <h1
          className="font-brush font-black leading-[0.95] text-bone
                     text-shadow-crimson animate-hero-reveal [animation-delay:200ms]"
          style={{ fontSize: "clamp(48px,8vw,100px)" }}
        >
          ASWIN
        </h1>
        <h1
          className="font-brush font-black leading-[0.95] text-crimson
                     text-shadow-crimson-l animate-hero-reveal mb-6
                     [animation-delay:400ms]"
          style={{ fontSize: "clamp(48px,8vw,100px)" }}
        >
          KUMAR
        </h1>

        {/* Tagline */}
        <p
          className="font-cinzel text-ash tracking-widest3 uppercase mb-4
                     animate-fade-in-up [animation-delay:800ms]"
          style={{ fontSize: "clamp(13px,1.5vw,17px)" }}
        >
          {PERSON.tagline}
        </p>

        {/* Divider */}
        <div
          className="w-[200px] h-px mx-auto my-6 animate-fade-in-up [animation-delay:1000ms]"
          style={{ background: "linear-gradient(to right, transparent, #8B0000, transparent)" }}
        />

        {/* CTAs */}
        <div className="flex gap-5 justify-center flex-wrap animate-fade-in-up [animation-delay:1200ms]">
          <MagneticButton
            href="#projects"
            onClick={onNavigate}
            className="px-10 py-[14px] bg-crimson text-bone font-cinzel text-[11px]
                       tracking-widest2 uppercase no-underline
                       transition-all duration-300
                       hover:bg-crimson-mid hover:shadow-crimson-btn"
          >
            VIEW TRIALS
          </MagneticButton>
          <MagneticButton
            href="#contact"
            onClick={onNavigate}
            className="px-10 py-[14px] bg-transparent text-bone font-cinzel text-[11px]
                       tracking-widest2 uppercase no-underline
                       border border-[#444] transition-all duration-300
                       hover:border-crimson hover:text-crimson-mid"
          >
            CONTACT SENSEI
          </MagneticButton>
          <a
            ref={resumeBtnRef}
            href="/AKResume.pdf"
            download
            onMouseEnter={triggerKatanaFlash}
            onFocus={triggerKatanaFlash}
            onClick={triggerResumeEffect}
            className="group relative overflow-hidden px-10 py-[14px]
                       border border-crimson text-bone font-brush text-[14px] tracking-[0.12em]
                       no-underline transition-all duration-300 hover:shadow-crimson-btn"
            style={{
              background: "linear-gradient(135deg, rgba(26,0,0,0.8), rgba(0,0,0,0.9))",
            }}
          >
            <span
              className="pointer-events-none absolute inset-y-0 -left-[35%] w-[28%] -skew-x-[25deg]
                         bg-gradient-to-r from-transparent via-[#F5F5F0]/80 to-transparent
                         transition-transform duration-500 group-hover:translate-x-[390%]"
            />
            <span className="relative z-[2]">DOWNLOAD SCROLL</span>
            <span ref={splatterRef} className="pointer-events-none absolute inset-0 z-[3]" />
          </a>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-10 flex flex-col items-center gap-2 animate-fade-in-up [animation-delay:2000ms]">
        <span className="font-mono text-[9px] tracking-widest2 text-[#444] uppercase">Scroll</span>
        <div
          className="w-px animate-blood-drip bg-crimson"
          style={{ background: "linear-gradient(to bottom, #8B0000, transparent)" }}
        />
      </div>
    </section>
  );
}
