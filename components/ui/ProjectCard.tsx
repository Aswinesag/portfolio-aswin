// components/sections/ProjectCard.tsx
"use client";

import { useRef, useState } from "react";
import TiltCard from "@/components/ui/TiltCard";
import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial } from "@react-three/drei";
import { motion } from "framer-motion";
import * as THREE from "three";

interface Props {
  index:       number;
  trial:       string;
  title:       string;
  githubLink:  string;
  subtitle:    string;
  tech:        string[];
  description: string;
}

function AuraBlob() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.z = state.clock.getElapsedTime() * 0.15;
  });

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <torusKnotGeometry args={[1.25, 0.32, 180, 22, 2, 3]} />
      <MeshDistortMaterial
        color="#8B0000"
        distort={0.34}
        speed={1.5}
        roughness={0.42}
        metalness={0.15}
        emissive="#8B0000"
        emissiveIntensity={0.42}
        transparent
        opacity={0.34}
      />
    </mesh>
  );
}

function CrimsonAura({ active }: { active: boolean }) {
  return (
    <div
      className="absolute inset-0 pointer-events-none transition-opacity duration-300"
      style={{ opacity: active ? 1 : 0 }}
    >
      <Canvas
        camera={{ position: [0, 0, 3.1], fov: 50 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        dpr={[1, 1.4]}
      >
        <ambientLight intensity={0.18} />
        <pointLight position={[0, 0.2, 2]} intensity={0.5} color="#cc0000" />
        <AuraBlob />
      </Canvas>
    </div>
  );
}

export default function ProjectCard({
  index, trial, title, githubLink, subtitle, tech, description,
}: Props) {
  const [hovered, setHovered] = useState(false);

  return (
    <TiltCard className="flex-1 min-w-[280px]">
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="relative overflow-hidden p-8 pb-16 min-h-[280px] transition-all duration-300"
        style={{
          background: hovered
            ? "linear-gradient(135deg,#0D0000 0%,#1A0000 50%,#0D0D0D 100%)"
            : "linear-gradient(135deg,#0A0A0A 0%,#111 100%)",
          border:     `1px solid ${hovered ? "#8B0000" : "#222"}`,
          boxShadow:  hovered
            ? "0 20px 60px rgba(139,0,0,0.2), inset 0 0 60px rgba(139,0,0,0.03)"
            : "none",
        }}
      >
        <CrimsonAura active={hovered} />

        {/* Corner accents */}
        <div
          className="absolute top-0 left-0 transition-all duration-300"
          style={{
            width:      hovered ? "80px" : "40px",
            height:     hovered ? "80px" : "40px",
            borderTop:  "2px solid #8B0000",
            borderLeft: "2px solid #8B0000",
          }}
        />
        <div
          className="absolute bottom-0 right-0 transition-all duration-300"
          style={{
            width:        hovered ? "80px" : "40px",
            height:       hovered ? "80px" : "40px",
            borderBottom: "2px solid #8B0000",
            borderRight:  "2px solid #8B0000",
          }}
        />

        {/* Background number */}
        <span
          className="absolute top-[10px] right-5 font-brush text-crimson leading-none select-none"
          style={{ fontSize: "60px", opacity: 0.15 }}
        >
          0{index + 1}
        </span>

        {/* Content */}
        <p className="relative z-[2] font-mono text-[10px] tracking-widest2 text-crimson mb-2">
          {trial}
        </p>
        <h3 className="relative z-[2] font-brush text-[18px] text-bone leading-snug mb-2">
          {title}
        </h3>
        <p className="relative z-[2] font-mono text-[11px] tracking-[0.1em] text-crimson mb-4">
          {subtitle}
        </p>
        <p className="relative z-[2] font-body text-[13px] text-ash leading-[1.7] mb-5">
          {description}
        </p>

        {/* Tech stack */}
        <div className="relative z-[2] flex flex-wrap gap-1">
          {tech.map((t) => (
            <span
              key={t}
              className="font-mono text-[10px] tracking-[0.1em] text-ash px-2 py-[2px]"
              style={{ border: "1px solid rgba(139,0,0,0.27)" }}
            >
              {t}
            </span>
          ))}
        </div>

        <motion.a
          href={githubLink}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ rotate: 360, scale: 1.07 }}
          transition={{ duration: 0.55, ease: "easeInOut" }}
          className="absolute z-[3] bottom-4 right-4 w-11 h-11 rounded-full
                     flex items-center justify-center border border-[#3a3a3a] no-underline"
          style={{
            background: hovered ? "#8B0000" : "#000000",
            boxShadow: hovered ? "0 0 18px rgba(139,0,0,0.5)" : "0 0 0 rgba(0,0,0,0)",
            transition: "background-color 220ms ease, box-shadow 220ms ease, border-color 220ms ease",
            borderColor: hovered ? "#CC0000" : "#3a3a3a",
          }}
          aria-label={`Open ${title} on GitHub`}
        >
          <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden>
            <path fill="#F5F5F0" d="M12 2l2.2 5.4L20 9.1l-4.3 3.8L16.8 19 12 15.9 7.2 19l1.1-6.1L4 9.1l5.8-1.7z" />
          </svg>
        </motion.a>
      </div>
    </TiltCard>
  );
}
