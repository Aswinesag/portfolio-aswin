// components/sections/AboutSection.tsx
"use client";

import { useState } from "react";
import BloodDivider from "@/components/ui/BloodDivider";
import ShojiReveal from "@/components/ui/ShojiReveal";
import { PERSON, EDUCATION, CERTIFICATIONS } from "@/lib/data";
import { haptic } from "@/lib/utils";

interface SocialButtonProps {
  href: string;
  label: string;
  children: React.ReactNode;
}

function SocialButton({ href, label, children }: SocialButtonProps) {
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      onClick={() => haptic(10)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setPressed(false);
      }}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      className="relative flex items-center justify-center no-underline"
      style={{
        width: "44px",
        height: "44px",
        background: hovered ? "rgba(139,0,0,0.15)" : "transparent",
        border: `2px solid ${hovered ? "#CC0000" : "#8B0000"}`,
        boxShadow: hovered ? "0 0 16px rgba(139,0,0,0.5)" : "none",
        transform: pressed ? "scale(0.88)" : "scale(1)",
        transition: "all 0.25s ease",
      }}
    >
      <span
        className="absolute pointer-events-none"
        style={{
          top: "-26px",
          opacity: hovered ? 1 : 0,
          transform: hovered ? "translateY(0)" : "translateY(4px)",
          transition: "all 0.25s ease",
          fontFamily: "'Cinzel', serif",
          fontSize: "10px",
          letterSpacing: "0.15em",
          color: "#F5F5F0",
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </span>
      <span
        style={{
          width: "20px",
          height: "20px",
          display: "inline-flex",
          color: hovered ? "#CC0000" : "#F5F5F0",
          transition: "color 0.25s ease",
        }}
      >
        {children}
      </span>
    </a>
  );
}

export default function AboutSection() {
  return (
    <section id="about" className="min-h-screen px-[60px] py-[100px] relative">
      <BloodDivider />

      {/* Section label */}
      <p className="font-cinzel text-[10px] tracking-widest3 text-crimson text-center mb-5">
        -- ? -- THE SCROLL OF MASTERY -- ? --
      </p>

      <ShojiReveal delay={400}>
        <div
          className="grid gap-[80px] items-start max-w-[1200px] mx-auto"
          style={{ gridTemplateColumns: "1fr 1fr" }}
        >
          {/* -- Left: Bio -- */}
          <div>
            <h2
              className="font-brush font-black text-bone leading-none mb-6"
              style={{ fontSize: "clamp(36px,4vw,56px)" }}
            >
              THE WARRIOR'S
              <br />
              <span className="text-crimson">PATH</span>
            </h2>

            <p className="font-body text-[16px] text-ash leading-[1.9] mb-5">
              Forged in the crucible of Silicon and Steel - a Computer Engineering scholar walking the
              path between ancient discipline and cutting-edge intelligence. Currently honing his art at{" "}
              <span className="text-bone">{EDUCATION.institution}</span>, Panvel, with a blade sharpened
              by relentless study.
            </p>
            <p className="font-body text-[15px] text-[#666] leading-[1.9] italic">
              "The warrior who masters both sword and scroll becomes unstoppable. Aswin has chosen AI as
              his weapon and engineering as his way."
            </p>

            {/* CGPA card */}
            <div
              className="mt-8 p-5"
              style={{ border: "1px solid #1A1A1A", background: "rgba(139,0,0,0.05)" }}
            >
              <p className="font-cinzel text-[10px] tracking-widest2 text-crimson mb-3">
                CURRENT STANDING
              </p>
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-cinzel text-[13px] text-bone">{EDUCATION.degree}</p>
                  <p className="font-mono text-[11px] text-ash mt-1">
                    {EDUCATION.institution} · {EDUCATION.period}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-brush font-black text-crimson text-[32px] leading-none">
                    {EDUCATION.cgpa}
                  </p>
                  <p className="font-mono text-[9px] text-ash tracking-widest2 mt-1">CGPA</p>
                </div>
              </div>
            </div>
          </div>

          {/* -- Right: Certifications -- */}
          <div>
            <p className="font-cinzel text-[10px] tracking-widest3 text-crimson mb-8">
              BATTLE HONOURS &amp; CERTIFICATIONS
            </p>

            {CERTIFICATIONS.map((cert, i) => (
              <div
                key={i}
                className="relative flex justify-between items-start px-6 py-5 mb-3
                           transition-all duration-300 group"
                style={{
                  border: "1px solid #1A1A1A",
                  background: "rgba(10,10,10,0.5)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = "#8B0000";
                  (e.currentTarget as HTMLDivElement).style.background = "rgba(139,0,0,0.07)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = "#1A1A1A";
                  (e.currentTarget as HTMLDivElement).style.background = "rgba(10,10,10,0.5)";
                }}
              >
                {/* Left accent bar */}
                <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-crimson" />

                <div>
                  <p className="font-cinzel text-[9px] tracking-widest2 text-crimson mb-1">{cert.org}</p>
                  <p className="font-body text-[13px] text-bone">{cert.name}</p>
                </div>

                <div className="flex flex-col items-end gap-1 shrink-0 ml-4">
                  <span className="text-xl">{cert.icon}</span>
                  <span className="font-mono text-[11px] text-ash">{cert.year}</span>
                </div>
              </div>
            ))}

            {/* Contact quick-links */}
            <div className="mt-6 flex gap-3 flex-wrap items-center">
              <a
                href={`mailto:${PERSON.email}`}
                className="font-mono text-[10px] tracking-[0.15em] text-crimson
                           no-underline px-4 py-2 border border-crimson/40
                           transition-all duration-200 hover:bg-crimson/[0.13]"
              >
                ? {PERSON.email}
              </a>
              <span className="font-mono text-[10px] tracking-[0.15em] text-ash px-4 py-2 border border-[#222]">
                ? {PERSON.phone}
              </span>

              <SocialButton href={PERSON.linkedin} label="LINKEDIN">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden>
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </SocialButton>

              <SocialButton href={PERSON.github} label="GITHUB">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden>
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5 5 0 0 0 20 4.77 4.92 4.92 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A4.92 4.92 0 0 0 5 4.77a5 5 0 0 0-1.33 3.48c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                </svg>
              </SocialButton>
            </div>
          </div>
        </div>
      </ShojiReveal>

      <BloodDivider />
    </section>
  );
}

