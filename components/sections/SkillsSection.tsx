// components/sections/SkillsSection.tsx
"use client";

import SkillTag    from "@/components/ui/SkillTag";
import BloodDivider from "@/components/ui/BloodDivider";
import { SKILLS }  from "@/lib/data";

export default function SkillsSection() {
  return (
    <section id="skills" className="px-[60px] pb-[100px] pt-[60px] relative">
      {/* Heading */}
      <div className="text-center mb-[60px]">
        <p className="font-cinzel text-[10px] tracking-widest3 text-crimson mb-4">
          ── 参 ── THE ARSENAL OF WAR ── 参 ──
        </p>
        <h2
          className="font-brush font-black text-bone leading-tight"
          style={{ fontSize: "clamp(32px,4vw,52px)" }}
        >
          WEAPONS &amp;<br />
          <span className="text-crimson">DISCIPLINES</span>
        </h2>
      </div>

      {/* Grid */}
      <div
        className="max-w-[1200px] mx-auto grid gap-6"
        style={{ gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))" }}
      >
        {SKILLS.map((group) => (
          <div
            key={group.category}
            className="p-7 transition-all duration-300"
            style={{
              border:     "1px solid #1A1A1A",
              background: "rgba(10,10,10,0.6)",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLDivElement).style.borderColor = "rgba(139,0,0,0.53)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLDivElement).style.borderColor = "#1A1A1A")
            }
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[18px]">{group.icon}</span>
              <span className="font-cinzel text-[9px] tracking-[0.25em] text-crimson">
                {group.category}
              </span>
            </div>
            <div>
              {group.items.map((skill) => (
                <SkillTag key={skill} label={skill} />
              ))}
            </div>
          </div>
        ))}
      </div>

      <BloodDivider />
    </section>
  );
}
