// components/canvas/DigitalSensei.tsx
"use client";

import { useRef, useState, useEffect, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useGLTF, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { gsap } from "gsap";

interface DigitalSenseiProps {
  position?: [number, number, number];
  scale?: number;
  onInteraction?: () => void;
}

function HannyaModel({ position = [0, 0, 0], scale = 1, onInteraction }: DigitalSenseiProps) {
  const modelRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF("/hannya_mask.glb");
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);

  // Clone once and compute deterministic fit scale for the circular 70x70 button.
  const { model, fitScale, center } = useMemo(() => {
    const cloned = scene.clone(true);
    const box = new THREE.Box3().setFromObject(cloned);
    const centerPoint = box.getCenter(new THREE.Vector3());
    const sphere = box.getBoundingSphere(new THREE.Sphere());
    const radius = Math.max(sphere.radius, 0.001);

    // Matches camera z=5.1 and object z=0.35 (distance ~= 4.75), fov=45deg.
    const cameraDistance = 5.1 - 0.35;
    const visibleHeight = 2 * cameraDistance * Math.tan((45 * Math.PI) / 360);

    // Keep a small margin so the model visually fills the circle but never clips.
    const targetDiameter = visibleHeight * 0.9;
    const computedFit = targetDiameter / (2 * radius);

    return { model: cloned, fitScale: computedFit, center: centerPoint };
  }, [scene]);

  // Auto-rotation animation
  useFrame(() => {
    if (modelRef.current && !hovered) {
      // Subtle auto-rotation when not hovered
      modelRef.current.rotation.y += 0.003;
    }
  });

  // Hover effect
  useEffect(() => {
    if (modelRef.current) {
      gsap.to(modelRef.current.scale, {
        x: hovered ? scale * fitScale * 1.06 : scale * fitScale,
        y: hovered ? scale * fitScale * 1.06 : scale * fitScale,
        z: hovered ? scale * fitScale * 1.06 : scale * fitScale,
        duration: 0.3,
        ease: "power2.out"
      });
    }
  }, [fitScale, hovered, scale]);

  // Click animation
  useEffect(() => {
    if (clicked && modelRef.current) {
      // Spin animation on click
      gsap.to(modelRef.current.rotation, {
        y: modelRef.current.rotation.y + Math.PI * 2,
        duration: 0.8,
        ease: "power3.inOut",
        onComplete: () => setClicked(false)
      });
      
      onInteraction?.();
    }
  }, [clicked, onInteraction]);

  // Traverse model and apply materials
  useEffect(() => {
    model.traverse((child: THREE.Object3D) => {
      if (child instanceof THREE.Mesh) {
        // Ensure mesh is visible
        child.visible = true;
        
        // Create or enhance materials for better visual appearance
        if (child.material) {
          const material = child.material as THREE.MeshStandardMaterial;
          
          // Make materials more responsive to lighting
          material.roughness = 0.34;
          material.metalness = 0.18;
          material.envMapIntensity = 1.0;
          
          // Ensure material is visible
          material.transparent = false;
          material.opacity = 1.0;
          material.side = THREE.DoubleSide;
          
          // Add emissive glow for crimson parts
          if (material.color && material.color.getHex() === 0x8b0000) { // Crimson color
            material.emissive = new THREE.Color(0x5f0b0b);
            material.emissiveIntensity = 0.42;
          } else if (material.color) {
            // Add slight emissive to all materials for visibility
            material.emissive = new THREE.Color(0x2c2c2c);
            material.emissiveIntensity = 0.2;
          }
          
          material.needsUpdate = true;
        } else {
          // Create a default material if none exists
          child.material = new THREE.MeshStandardMaterial({
            color: 0xcccccc,
            roughness: 0.3,
            metalness: 0.1,
            emissive: 0x222222,
            emissiveIntensity: 0.1
          });
        }
      }
    });
  }, [model]);

  return (
    <group
      ref={modelRef}
      position={[position[0], position[1], position[2] + 0.35]}
      scale={[scale * fitScale, scale * fitScale, scale * fitScale]}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={() => setClicked(true)}
    >
      <primitive object={model} position={[-center.x, -center.y, -center.z]} />
    </group>
  );
}

function SceneLighting() {
  return (
    <>
      {/* Stronger ambient light for base illumination */}
      <ambientLight intensity={0.9} color="#ffffff" />
      
      {/* Main directional light from above */}
      <directionalLight
        position={[4, 6, 6]}
        intensity={1.45}
        color="#ffffff"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      
      {/* Rim light for dramatic edge highlighting */}
      <directionalLight
        position={[-5, 4, -5]}
        intensity={1.0}
        color="#ff6b6b"
      />
      
      {/* Point light for dynamic glow */}
      <pointLight
        position={[0, 1.8, 3]}
        intensity={1.35}
        color="#cc0000"
        distance={10}
        decay={2}
      />

      <pointLight
        position={[0, 0.3, 4.5]}
        intensity={0.8}
        color="#f3f0e8"
        distance={8}
        decay={2}
      />
      
      {/* Bottom fill light */}
      <pointLight
        position={[0, -1.8, 2]}
        intensity={0.75}
        color="#4a0a0a"
        distance={8}
        decay={2}
      />
    </>
  );
}

export default function DigitalSensei({ 
  position = [0, 0, 0], 
  scale = 1,
  onInteraction 
}: DigitalSenseiProps) {
  const { camera } = useThree();
  
  // Set camera position for optimal viewing
  useEffect(() => {
    camera.position.set(0, 0.08, 5.1);
    camera.lookAt(0, 0, 0);
  }, [camera]);

  return (
    <>
      <SceneLighting />
      <HannyaModel 
        position={position} 
        scale={scale} 
        onInteraction={onInteraction}
      />
      
      {/* OrbitControls for manual rotation */}
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI * 0.3}
        maxPolarAngle={Math.PI * 0.7}
        minAzimuthAngle={-Math.PI * 0.5}
        maxAzimuthAngle={Math.PI * 0.5}
        enableDamping={true}
        dampingFactor={0.05}
        rotateSpeed={0.5}
      />
    </>
  );
}

// Preload the model
useGLTF.preload("/hannya_mask.glb");
