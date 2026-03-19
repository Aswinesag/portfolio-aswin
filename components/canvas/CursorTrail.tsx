// components/canvas/CursorTrail.tsx
"use client";

import { useEffect, useRef } from "react";

interface Point { x: number; y: number; age: number; }

export default function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // We use a local mutable array instead:
    let pts: Point[] = [];

    const onMove = (e: MouseEvent) => {
      pts.push({ x: e.clientX, y: e.clientY, age: 0 });
      if (pts.length > 40) pts.shift();
    };
    window.addEventListener("mousemove", onMove);

    let animId: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pts = pts.map((p) => ({ ...p, age: p.age + 1 })).filter((p) => p.age < 30);

      for (let i = 1; i < pts.length; i++) {
        const p    = pts[i];
        const prev = pts[i - 1];
        const alpha = (1 - p.age / 30) * 0.7;
        ctx.beginPath();
        ctx.moveTo(prev.x, prev.y);
        ctx.lineTo(p.x, p.y);
        ctx.strokeStyle = `rgba(139,0,0,${alpha})`;
        ctx.lineWidth   = (1 - p.age / 30) * 2.5;
        ctx.lineCap     = "round";
        ctx.stroke();
      }

      if (pts.length > 0) {
        const last = pts[pts.length - 1];
        ctx.beginPath();
        ctx.arc(last.x, last.y, 5, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(204,0,0,0.9)";
        ctx.fill();
      }

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[9990]"
      style={{ mixBlendMode: "screen" }}
      aria-hidden
    />
  );
}
