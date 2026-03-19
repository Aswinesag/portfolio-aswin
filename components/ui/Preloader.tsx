// components/ui/Preloader.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { useGLTF, useProgress } from "@react-three/drei";
import { gsap } from "gsap";

function playSlashRevealSound() {
  if (typeof window === "undefined") return;
  const AudioCtx = window.AudioContext || (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return;

  const ctx = new AudioCtx();
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  const shimmer = ctx.createOscillator();
  const mainGain = ctx.createGain();
  const shimmerGain = ctx.createGain();

  osc.type = "triangle";
  osc.frequency.setValueAtTime(420, now);
  osc.frequency.exponentialRampToValueAtTime(120, now + 0.24);

  shimmer.type = "sawtooth";
  shimmer.frequency.setValueAtTime(2800, now);
  shimmer.frequency.exponentialRampToValueAtTime(980, now + 0.18);

  mainGain.gain.setValueAtTime(0.0001, now);
  mainGain.gain.exponentialRampToValueAtTime(0.34, now + 0.015);
  mainGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);

  shimmerGain.gain.setValueAtTime(0.0001, now);
  shimmerGain.gain.exponentialRampToValueAtTime(0.1, now + 0.012);
  shimmerGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.17);

  osc.connect(mainGain).connect(ctx.destination);
  shimmer.connect(shimmerGain).connect(ctx.destination);
  osc.start(now);
  shimmer.start(now);
  osc.stop(now + 0.34);
  shimmer.stop(now + 0.22);
  window.setTimeout(() => {
    void ctx.close();
  }, 420);
}

export default function Preloader() {
  const { progress, active, total } = useProgress();
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(true);
  const [displayProgress, setDisplayProgress] = useState(0);
  const [windowLoaded, setWindowLoaded] = useState(false);

  const topPanelRef = useRef<HTMLDivElement>(null);
  const bottomPanelRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const slashRef = useRef<HTMLDivElement>(null);
  const strokeTextRef = useRef<SVGTextElement>(null);
  const maskRectRef = useRef<SVGRectElement>(null);
  const progressProxyRef = useRef({ value: 0 });
  const exitingRef = useRef(false);
  const startAtRef = useRef(0);

  useEffect(() => {
    setMounted(true);
    startAtRef.current = performance.now();
    useGLTF.preload("/hannya_mask.glb");
  }, []);

  useEffect(() => {
    const onLoad = () => setWindowLoaded(true);
    if (document.readyState === "complete") {
      setWindowLoaded(true);
      return;
    }
    window.addEventListener("load", onLoad);
    return () => window.removeEventListener("load", onLoad);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const prevOverflow = document.body.style.overflow;
    const prevTouch = document.body.style.touchAction;
    if (visible) {
      document.body.style.overflow = "hidden";
      document.body.style.touchAction = "none";
    }
    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.touchAction = prevTouch;
    };
  }, [mounted, visible]);

  useEffect(() => {
    if (!mounted) return;
    const target = Math.max(0, Math.min(100, progress));
    gsap.to(progressProxyRef.current, {
      value: target,
      duration: 0.28,
      ease: "power2.out",
      onUpdate: () => setDisplayProgress(progressProxyRef.current.value)
    });
  }, [progress, mounted]);

  useEffect(() => {
    if (!mounted) return;
    if (!strokeTextRef.current || !maskRectRef.current) return;
    gsap.set(strokeTextRef.current, { strokeDasharray: 1400, strokeDashoffset: 1400 });
    gsap.set(maskRectRef.current, { attr: { width: 0 } });

    const tl = gsap.timeline();
    tl.to(strokeTextRef.current, {
      strokeDashoffset: 0,
      duration: 1.15,
      ease: "power2.out"
    }).to(
      maskRectRef.current,
      {
        attr: { width: 1200 },
        duration: 0.95,
        ease: "power2.out"
      },
      0.32
    );
  }, [mounted]);

  useEffect(() => {
    if (!mounted || exitingRef.current) return;
    const elapsed = performance.now() - startAtRef.current;
    const threeReady = total > 0 ? progress >= 100 && !active : elapsed > 1200;
    const ready = windowLoaded && threeReady && displayProgress >= 99.5;
    if (!ready) return;

    exitingRef.current = true;
    const tl = gsap.timeline({
      onComplete: () => setVisible(false)
    });

    tl.to(contentRef.current, {
      opacity: 0,
      duration: 0.16,
      ease: "power1.out"
    })
      .add(() => playSlashRevealSound(), "+=0.01")
      .to(
        slashRef.current,
        {
          opacity: 1,
          scaleX: 1,
          duration: 0.1,
          ease: "power2.out"
        },
        "<"
      )
      .to(
        topPanelRef.current,
        {
          xPercent: -115,
          yPercent: -8,
          duration: 0.7,
          ease: "power4.inOut"
        },
        "<+=0.03"
      )
      .to(
        bottomPanelRef.current,
        {
          xPercent: 115,
          yPercent: 8,
          duration: 0.7,
          ease: "power4.inOut"
        },
        "<"
      )
      .to(
        slashRef.current,
        {
          opacity: 0,
          duration: 0.2,
          ease: "power1.out"
        },
        "<+=0.2"
      );
  }, [active, displayProgress, mounted, progress, total, windowLoaded]);

  if (!mounted || !visible) return null;

  return (
    <div className="fixed inset-0 z-[12000] bg-void pointer-events-auto">
      <div
        ref={topPanelRef}
        className="absolute inset-0 bg-void"
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 36%, 0 66%)" }}
      />
      <div
        ref={bottomPanelRef}
        className="absolute inset-0 bg-void"
        style={{ clipPath: "polygon(0 66%, 100% 36%, 100% 100%, 0 100%)" }}
      />

      <div
        ref={slashRef}
        className="absolute top-1/2 left-1/2 w-[170vw] h-[2px] pointer-events-none"
        style={{
          opacity: 0,
          transform: "translate(-50%, -50%) rotate(-22deg) scaleX(0.04)",
          transformOrigin: "center",
          background: "linear-gradient(90deg, transparent, #F5F5F0, #8B0000, transparent)",
          boxShadow: "0 0 14px rgba(245,245,240,0.6), 0 0 24px rgba(139,0,0,0.6)"
        }}
      />

      <div ref={contentRef} className="absolute inset-0 flex flex-col items-center justify-center px-6">
        <svg viewBox="0 0 1200 260" className="w-[min(94vw,860px)] h-auto mb-6" aria-hidden>
          <defs>
            <mask id="brush-mask">
              <rect ref={maskRectRef} x="0" y="0" width="0" height="260" fill="#fff" />
            </mask>
          </defs>
          <text
            ref={strokeTextRef}
            x="600"
            y="170"
            textAnchor="middle"
            fill="none"
            stroke="#F5F5F0"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ fontFamily: "'Cinzel Decorative', 'Noto Serif JP', serif", fontSize: "128px", letterSpacing: "0.08em" }}
          >
            ASWIN KUMAR
          </text>
          <text
            x="600"
            y="170"
            textAnchor="middle"
            fill="#F5F5F0"
            mask="url(#brush-mask)"
            style={{ fontFamily: "'Cinzel Decorative', 'Noto Serif JP', serif", fontSize: "128px", letterSpacing: "0.08em" }}
          >
            ASWIN KUMAR
          </text>
        </svg>

        <div className="w-[min(88vw,360px)] h-[2px] bg-[#240000] overflow-hidden">
          <div className="h-full bg-crimson" style={{ width: `${displayProgress}%` }} />
        </div>
      </div>
    </div>
  );
}
