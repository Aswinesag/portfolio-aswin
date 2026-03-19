// components/ui/DigitalSenseiWrapper.tsx
"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import DigitalSensei from "@/components/canvas/DigitalSensei";
import { useState, useEffect } from "react";

interface DigitalSenseiWrapperProps {
  onInteraction?: () => void;
  className?: string;
}

export default function DigitalSenseiWrapper({ 
  onInteraction, 
  className = "" 
}: DigitalSenseiWrapperProps) {
  const [mounted, setMounted] = useState(false);

  // Avoid hydration issues
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    // Fallback placeholder during SSR
    return (
      <div className={`w-[50px] h-[50px] rounded-full bg-gradient-to-br from-[#2A0000] to-[#000] ${className}`} />
    );
  }

  return (
    <div className={`w-[70px] h-[70px] ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ 
          alpha: true, 
          antialias: true,
          powerPreference: "high-performance"
        }}
        dpr={[1, 2]}
      >
        <Suspense fallback={null}>
          <DigitalSensei 
            position={[0, 0, 0]} 
            scale={1}
            onInteraction={onInteraction}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
