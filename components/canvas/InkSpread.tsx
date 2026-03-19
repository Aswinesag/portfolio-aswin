// components/canvas/InkSpread.tsx
"use client";

import { useEffect, useRef } from "react";

export default function InkSpread() {
  const layerRef = useRef<HTMLDivElement>(null);
  const pulseTimerRef = useRef<number>();
  const bloomTimerRef = useRef<number>();
  const alphaTargetRef = useRef(0.07);

  useEffect(() => {
    const el = layerRef.current;
    if (!el) return;

    el.style.setProperty("--x", "50%");
    el.style.setProperty("--y", "50%");
    el.style.setProperty("--r", "600px");
    el.style.setProperty("--a", "0.07");

    const onMouseMove = (event: MouseEvent) => {
      el.style.setProperty("--x", `${event.clientX}px`);
      el.style.setProperty("--y", `${event.clientY}px`);
    };

    const onMouseOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target?.closest("section")) return;
      if (pulseTimerRef.current) window.clearTimeout(pulseTimerRef.current);
      alphaTargetRef.current = 0.13;
      el.style.setProperty("--a", "0.13");
      pulseTimerRef.current = window.setTimeout(() => {
        alphaTargetRef.current = 0.07;
        el.style.setProperty("--a", "0.07");
      }, 300);
    };

    const onMouseDown = () => {
      if (bloomTimerRef.current) window.clearTimeout(bloomTimerRef.current);
      el.style.transition = "background 0.1s ease";
      el.style.setProperty("--r", "900px");
      el.style.setProperty("--a", "0.15");
      bloomTimerRef.current = window.setTimeout(() => {
        el.style.transition = "background 0.45s cubic-bezier(0.23,1,0.32,1)";
        el.style.setProperty("--r", "600px");
        el.style.setProperty("--a", `${alphaTargetRef.current}`);
      }, 300);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mouseover", onMouseOver, { passive: true });
    window.addEventListener("mousedown", onMouseDown);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", onMouseOver);
      window.removeEventListener("mousedown", onMouseDown);
      if (pulseTimerRef.current) window.clearTimeout(pulseTimerRef.current);
      if (bloomTimerRef.current) window.clearTimeout(bloomTimerRef.current);
    };
  }, []);

  return (
    <div
      ref={layerRef}
      className="fixed inset-0 pointer-events-none z-[2]"
      style={{
        background:
          "radial-gradient(var(--r, 600px) circle at var(--x, 50%) var(--y, 50%), rgba(139,0,0,var(--a, 0.07)), transparent 70%)",
        transition: "background 0.15s ease"
      }}
    />
  );
}
