// components/ui/ShojiReveal.tsx
"use client";

import { useEffect, useRef, useState } from "react";

interface Props {
  children: React.ReactNode;
  /** Delay in ms before the doors begin opening once visible. */
  delay?: number;
}

export default function ShojiReveal({ children, delay = 300 }: Props) {
  const [open, setOpen]     = useState(false);
  const containerRef        = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setOpen(true), delay);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={containerRef} className="relative overflow-hidden">
      {children}

      {/* Left door */}
      <div
        className="absolute inset-y-0 left-0 right-1/2 z-10 pointer-events-none"
        style={{
          background:  "linear-gradient(to right, #000 80%, #1A1A1A)",
          transition:  "transform 1.2s cubic-bezier(0.77,0,0.175,1)",
          transform:   open ? "translateX(-100%)" : "translateX(0)",
        }}
      />
      {/* Right door */}
      <div
        className="absolute inset-y-0 right-0 left-1/2 z-10 pointer-events-none"
        style={{
          background:  "linear-gradient(to left, #000 80%, #1A1A1A)",
          transition:  "transform 1.2s cubic-bezier(0.77,0,0.175,1)",
          transform:   open ? "translateX(100%)" : "translateX(0)",
        }}
      />
    </div>
  );
}
