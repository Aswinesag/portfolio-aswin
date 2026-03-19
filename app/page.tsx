// app/page.tsx
"use client";

import LivingVoid from "@/components/canvas/LivingVoid";
import CursorTrail from "@/components/canvas/CursorTrail";
import ParticleField from "@/components/canvas/ParticleField";
import InkSpread from "@/components/canvas/InkSpread";
import SlashOverlay from "@/components/ui/SlashOverlay";
import Navbar from "@/components/ui/Navbar";
import HannyaChat from "@/components/ui/HannyaChat";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/ui/Footer";
import LoadCeremony from "@/components/ui/LoadCeremony";
import { useState, useCallback, useEffect } from "react";
import { haptic } from "@/lib/utils";

export default function Home() {
  const [showCeremony, setShowCeremony] = useState(true);
  const [slashing, setSlashing] = useState(false);
  const [slashDirection, setSlashDirection] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const seen = window.sessionStorage.getItem("ceremony_seen");
    if (seen === "1") {
      setShowCeremony(false);
    }
  }, []);

  const triggerSlash = useCallback((direction?: { x: number; y: number }) => {
    haptic(10);
    setSlashing(true);
    if (direction) {
      setSlashDirection(direction);
    }
  }, []);

  const handleSlashComplete = useCallback(() => {
    setSlashing(false);
    setSlashDirection({ x: 0, y: 0 });
  }, []);

  const handleCeremonyComplete = useCallback(() => {
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem("ceremony_seen", "1");
    }
    setShowCeremony(false);
  }, []);

  return (
    <main className="relative min-h-screen overflow-x-hidden">
      {showCeremony && <LoadCeremony onComplete={handleCeremonyComplete} />}

      {/* Living Void background system */}
      <LivingVoid slashDirection={slashDirection} />

      {/* Interactive overlays */}
      <ParticleField />
      <InkSpread />
      <CursorTrail />
      <SlashOverlay active={slashing} onComplete={handleSlashComplete} />

      {/* Chrome */}
      <Navbar onNavigate={triggerSlash} />
      <HannyaChat />

      {/* Content sections */}
      <HeroSection onNavigate={triggerSlash} />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection onSlash={triggerSlash} />

      <Footer />
    </main>
  );
}
