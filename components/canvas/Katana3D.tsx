// components/canvas/Katana3D.tsx
"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { gsap } from "gsap";

function KatanaMesh({
  pointer,
  drag
}: {
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  drag: React.MutableRefObject<{ x: number; y: number; vx: number; vy: number }>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF("/katana.glb");

  const { model, center, fitScale } = useMemo(() => {
    const cloned = scene.clone(true);
    const box = new THREE.Box3().setFromObject(cloned);
    const size = box.getSize(new THREE.Vector3());
    const centerPoint = box.getCenter(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const scale = 4.9 / maxDim;

    cloned.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) return;
      const partName = child.name.toLowerCase();
      const isBlade =
        partName.includes("blade") ||
        partName.includes("edge") ||
        partName.includes("sword") ||
        partName.includes("steel");
      const mat = child.material as THREE.MeshStandardMaterial | THREE.MeshStandardMaterial[] | undefined;
      if (Array.isArray(mat)) {
        mat.forEach((m) => {
          m.metalness = Math.max(m.metalness ?? 0, isBlade ? 0.85 : 0.35);
          m.roughness = Math.min(m.roughness ?? 1, isBlade ? 0.24 : 0.6);
          m.envMapIntensity = Math.max(m.envMapIntensity ?? 1, isBlade ? 1.6 : 1.1);
          if (isBlade) {
            m.color = new THREE.Color("#d9dadf");
            m.emissive = new THREE.Color("#3b3f48");
            m.emissiveIntensity = 0.24;
          }
          m.side = THREE.DoubleSide;
          m.needsUpdate = true;
        });
      } else if (mat) {
        mat.metalness = Math.max(mat.metalness ?? 0, isBlade ? 0.85 : 0.35);
        mat.roughness = Math.min(mat.roughness ?? 1, isBlade ? 0.24 : 0.6);
        mat.envMapIntensity = Math.max(mat.envMapIntensity ?? 1, isBlade ? 1.6 : 1.1);
        if (isBlade) {
          mat.color = new THREE.Color("#d9dadf");
          mat.emissive = new THREE.Color("#3b3f48");
          mat.emissiveIntensity = 0.24;
        }
        mat.side = THREE.DoubleSide;
        mat.needsUpdate = true;
      }
    });

    return { model: cloned, center: centerPoint, fitScale: scale };
  }, [scene]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    drag.current.x += drag.current.vx;
    drag.current.y += drag.current.vy;
    drag.current.vx *= 0.92;
    drag.current.vy *= 0.92;
    drag.current.x = THREE.MathUtils.clamp(drag.current.x, -0.75, 0.75);
    drag.current.y = THREE.MathUtils.clamp(drag.current.y, -0.95, 0.95);

    const targetX = pointer.current.y * 0.35 + drag.current.y * 0.3 + Math.sin(t * 0.7) * 0.03;
    const targetY = pointer.current.x * 0.55 + drag.current.x * 0.45 + Math.cos(t * 0.5) * 0.07;

    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.08);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, 0.08);
    groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, -0.12, 0.08);
    groupRef.current.position.y = Math.sin(t * 1.1) * 0.03;
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]} rotation={[-0.05, 0.12, -0.08]}>
      <primitive
        object={model}
        position={[-center.x, -center.y, -center.z]}
        scale={[fitScale, fitScale, fitScale]}
      />
    </group>
  );
}

export default function Katana3D({ flashSignal = 0 }: { flashSignal?: number }) {
  const pointer = useRef({ x: 0, y: 0 });
  const drag = useRef({ x: 0, y: 0, vx: 0, vy: 0 });
  const slashFlashRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const lastRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!slashFlashRef.current || flashSignal === 0) return;
    const el = slashFlashRef.current;
    gsap.killTweensOf(el);
    gsap.set(el, { opacity: 0, xPercent: -140, scaleX: 0.8 });
    gsap
      .timeline()
      .to(el, { opacity: 0.9, duration: 0.07, ease: "power2.out" })
      .to(el, { xPercent: 160, opacity: 0, scaleX: 1.15, duration: 0.26, ease: "power3.inOut" }, 0);
  }, [flashSignal]);

  return (
    <div
      className="relative w-full h-[200px] md:h-[230px]"
      onPointerDown={(e) => {
        const target = e.currentTarget as HTMLDivElement;
        target.setPointerCapture(e.pointerId);
        draggingRef.current = true;
        lastRef.current.x = e.clientX;
        lastRef.current.y = e.clientY;
      }}
      onPointerMove={(e) => {
        const rect = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
        pointer.current.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        pointer.current.y = -((e.clientY - rect.top) / rect.height - 0.5) * 2;
        if (draggingRef.current) {
          const dx = (e.clientX - lastRef.current.x) / rect.width;
          const dy = (e.clientY - lastRef.current.y) / rect.height;
          drag.current.vx += dx * 0.6;
          drag.current.vy -= dy * 0.6;
          lastRef.current.x = e.clientX;
          lastRef.current.y = e.clientY;
        }
      }}
      onPointerUp={(e) => {
        const target = e.currentTarget as HTMLDivElement;
        if (target.hasPointerCapture(e.pointerId)) {
          target.releasePointerCapture(e.pointerId);
        }
        draggingRef.current = false;
      }}
      onPointerLeave={() => {
        pointer.current.x = 0;
        pointer.current.y = 0;
        draggingRef.current = false;
      }}
      onTouchMove={(e) => {
        const touch = e.touches[0];
        if (!touch) return;
        const rect = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
        pointer.current.x = ((touch.clientX - rect.left) / rect.width - 0.5) * 2;
        pointer.current.y = -((touch.clientY - rect.top) / rect.height - 0.5) * 2;
      }}
      onTouchEnd={() => {
        pointer.current.x = 0;
        pointer.current.y = 0;
      }}
      style={{ filter: "drop-shadow(0 0 28px rgba(139,0,0,0.24))", touchAction: "none" }}
    >
      <div
        ref={slashFlashRef}
        className="absolute top-1/2 left-1/2 h-[12px] w-[45%] -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{
          opacity: 0,
          transform: "translate(-50%, -50%) rotate(-14deg)",
          background: "linear-gradient(90deg, transparent, rgba(245,245,240,0.95), rgba(139,0,0,0.65), transparent)",
          filter: "blur(0.6px)"
        }}
      />
      <Canvas
        camera={{ position: [0, 0, 4.8], fov: 38 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.75} color="#f5f5f0" />
        <hemisphereLight intensity={0.5} color="#f2f2ec" groundColor="#1a1414" />
        <directionalLight position={[2.2, 2.4, 3.2]} intensity={1.5} color="#fffaf0" />
        <directionalLight position={[-2.6, 1.2, -2.2]} intensity={0.72} color="#d7e2ff" />
        <pointLight position={[0.9, 0.25, 2.4]} intensity={0.82} color="#ffffff" />
        <pointLight position={[0, 0.2, 2]} intensity={0.35} color="#8B0000" />
        <Suspense fallback={null}>
          <KatanaMesh pointer={pointer} drag={drag} />
        </Suspense>
      </Canvas>
    </div>
  );
}

useGLTF.preload("/katana.glb");
