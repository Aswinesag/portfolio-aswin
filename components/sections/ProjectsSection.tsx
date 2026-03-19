// components/sections/ProjectsSection.tsx
"use client";

import BloodDivider from "@/components/ui/BloodDivider";
import ProjectCard  from "@/components/ui/ProjectCard";
import { PROJECTS } from "@/lib/data";

export default function ProjectsSection() {
  return (
    <section id="projects" className="px-[60px] pb-[100px] pt-[60px] relative">
      {/* Heading */}
      <div className="text-center mb-[60px]">
        <p className="font-cinzel text-[10px] tracking-widest3 text-crimson mb-4">
          ── 四 ── TRIALS OF THE WARRIOR ── 四 ──
        </p>
        <h2
          className="font-brush font-black text-bone leading-tight"
          style={{ fontSize: "clamp(32px,4vw,52px)" }}
        >
          BATTLE-TESTED<br />
          <span className="text-crimson">SYSTEMS</span>
        </h2>
      </div>

      {/* Cards */}
      <div className="max-w-[1300px] mx-auto flex gap-6 flex-wrap">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.index} {...project} />
        ))}
      </div>

      <BloodDivider />
    </section>
  );
}
