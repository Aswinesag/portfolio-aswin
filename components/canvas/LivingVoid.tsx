// components/canvas/LivingVoid.tsx
"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { gsap } from "gsap";

type SlashDirection = { x: number; y: number };

// Layer 1: Ember Field (Rising Ash)
function EmberField({
  slashDirection,
  parallaxRef
}: {
  slashDirection: SlashDirection;
  parallaxRef: React.MutableRefObject<THREE.Group | null>;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const gustRef = useRef({ x: 0, y: 0, power: 0 });
  const particleCount = 420;

  const { geometry, velocities, phases } = useMemo(() => {
    const geom = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    const alphas = new Float32Array(particleCount);
    const speeds = new Float32Array(particleCount);
    const phaseData = new Float32Array(particleCount);
    const vel = new Float32Array(particleCount * 3);
    const crimson = new THREE.Color("#8B0000");
    const ash = new THREE.Color("#4A4A4A");

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const mixFactor = Math.random() > 0.35 ? 1 : 0;
      const color = ash.clone().lerp(crimson, mixFactor);
      const zDepth = -6 + Math.random() * 10;
      const depthFactor = THREE.MathUtils.clamp((zDepth + 6) / 10, 0, 1);

      positions[i3] = (Math.random() - 0.5) * 24;
      positions[i3 + 1] = -10 + Math.random() * 20;
      positions[i3 + 2] = zDepth;

      colors[i3] = color.r;
      colors[i3 + 1] = color.g;
      colors[i3 + 2] = color.b;

      // Varying size + alpha create depth-of-field "Z-space" feel.
      sizes[i] = THREE.MathUtils.lerp(4.2, 1.3, depthFactor) + Math.random() * 1.6;
      alphas[i] = THREE.MathUtils.lerp(0.62, 0.16, depthFactor);
      speeds[i] = 0.25 + Math.random() * 0.55;
      phaseData[i] = Math.random() * Math.PI * 2;

      vel[i3] = (Math.random() - 0.5) * 0.08;
      vel[i3 + 1] = 0.28 + Math.random() * 0.48;
      vel[i3 + 2] = (Math.random() - 0.5) * 0.03;
    }

    geom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geom.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geom.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    geom.setAttribute("aAlpha", new THREE.BufferAttribute(alphas, 1));
    geom.setAttribute("aTone", new THREE.BufferAttribute(phaseData, 1));

    return { geometry: geom, velocities: vel, phases: phaseData, speeds };
  }, []);

  useEffect(() => {
    if (Math.abs(slashDirection.x) < 0.1 && Math.abs(slashDirection.y) < 0.1) return;
    gsap.killTweensOf(gustRef.current);
    gsap.fromTo(
      gustRef.current,
      {
        x: slashDirection.x * 3.2,
        y: slashDirection.y * 3.2,
        power: 1
      },
      {
        x: 0,
        y: 0,
        power: 0,
        duration: 0.9,
        ease: "power2.out"
      }
    );
  }, [slashDirection]);

  useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  useFrame((state, delta) => {
    if (!pointsRef.current || !materialRef.current) return;
    const posAttr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
    const positions = posAttr.array as Float32Array;
    const t = state.clock.getElapsedTime();

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const baseUp = velocities[i3 + 1] * delta;
      const wobble = Math.sin(t * 0.85 + phases[i]) * 0.22 * delta;
      const gustX = gustRef.current.x * gustRef.current.power * 0.65 * delta;
      const gustY = gustRef.current.y * gustRef.current.power * 0.5 * delta;

      positions[i3] += velocities[i3] * delta + wobble + gustX;
      positions[i3 + 1] += baseUp + gustY;
      positions[i3 + 2] += velocities[i3 + 2] * delta;

      if (positions[i3 + 1] > 12) {
        positions[i3 + 1] = -10;
        positions[i3] = (Math.random() - 0.5) * 24;
        positions[i3 + 2] = -6 + Math.random() * 10;
      }
      if (positions[i3] > 14 || positions[i3] < -14) {
        positions[i3] *= -0.85;
      }
    }

    posAttr.needsUpdate = true;
    materialRef.current.uniforms.uTime.value = t;
  });

  const shaderMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { uTime: { value: 0 } },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexColors: true,
        vertexShader: `
          attribute float aSize;
          attribute float aAlpha;
          attribute float aTone;
          varying float vAlpha;
          varying float vTone;
          varying vec3 vColor;
          uniform float uTime;

          void main() {
            vAlpha = aAlpha;
            vTone = aTone;
            vColor = color;
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            float depthScale = clamp(320.0 / -mvPosition.z, 0.8, 5.0);
            gl_PointSize = aSize * depthScale;
            gl_Position = projectionMatrix * mvPosition;
          }
        `,
        fragmentShader: `
          varying float vAlpha;
          varying float vTone;
          varying vec3 vColor;

          float random(vec2 st) {
            return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
          }

          void main() {
            vec2 p = gl_PointCoord * 2.0 - 1.0;
            float angle = vTone;
            mat2 rot = mat2(cos(angle), -sin(angle), sin(angle), cos(angle));
            p = rot * p;

            // Slightly irregular ember silhouette.
            float n = random(p + vTone) * 0.2;
            float radius = length(vec2(p.x * 0.85, p.y * (1.12 + n)));
            float shape = 1.0 - smoothstep(0.48, 1.0, radius);
            float core = 1.0 - smoothstep(0.0, 0.4, radius);
            vec3 col = vColor + core * vec3(0.13, 0.03, 0.03);

            gl_FragColor = vec4(col, shape * vAlpha);
            if (gl_FragColor.a < 0.01) discard;
          }
        `
      }),
    []
  );

  useEffect(() => {
    return () => shaderMaterial.dispose();
  }, [shaderMaterial]);

  return (
    <group ref={parallaxRef}>
      <points ref={pointsRef} geometry={geometry}>
        <primitive ref={materialRef} object={shaderMaterial} attach="material" />
      </points>
    </group>
  );
}

// Layer 2: Shadow Mist (Ground Fog)
function ShadowMist({ parallaxRef }: { parallaxRef: React.MutableRefObject<THREE.Group | null> }) {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uGlowPosition: { value: new THREE.Vector2(0, -3.5) }
        },
        transparent: true,
        depthWrite: false,
        blending: THREE.NormalBlending,
        side: THREE.DoubleSide,
        vertexShader: `
          varying vec2 vUv;
          varying vec3 vWorld;
          void main() {
            vUv = uv;
            vec4 worldPos = modelMatrix * vec4(position, 1.0);
            vWorld = worldPos.xyz;
            gl_Position = projectionMatrix * viewMatrix * worldPos;
          }
        `,
        fragmentShader: `
          uniform float uTime;
          uniform vec2 uGlowPosition;
          varying vec2 vUv;
          varying vec3 vWorld;

          vec2 fade(vec2 t) { return t * t * (3.0 - 2.0 * t); }

          float hash(vec2 p) {
            return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
          }

          float perlin(vec2 p) {
            vec2 i = floor(p);
            vec2 f = fract(p);
            float a = hash(i);
            float b = hash(i + vec2(1.0, 0.0));
            float c = hash(i + vec2(0.0, 1.0));
            float d = hash(i + vec2(1.0, 1.0));
            vec2 u = fade(f);
            return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
          }

          float fbm(vec2 p) {
            float value = 0.0;
            float amp = 0.6;
            for (int i = 0; i < 5; i++) {
              value += amp * perlin(p);
              p *= 2.0;
              amp *= 0.5;
            }
            return value;
          }

          void main() {
            vec2 uv = vUv;
            vec2 flow = vec2(uv.x * 2.2, uv.y * 1.25 + uTime * 0.045);
            float n1 = fbm(flow);
            float n2 = fbm(flow * 1.8 - vec2(uTime * 0.018, 0.0));
            float fog = n1 * 0.62 + n2 * 0.38;

            float verticalMask = smoothstep(1.0, 0.12, uv.y);
            float nearGround = smoothstep(-5.8, -1.4, vWorld.y);
            float alpha = fog * 0.48 * verticalMask * nearGround;

            // Blood-red catch-light around mask summon zone.
            float glowDist = distance(vWorld.xy, uGlowPosition);
            float glow = 1.0 - smoothstep(0.0, 4.8, glowDist);

            vec3 shadowCharcoal = vec3(0.07, 0.07, 0.075);
            vec3 bloodGlow = vec3(0.545, 0.0, 0.0);
            vec3 color = mix(shadowCharcoal, bloodGlow, glow * 0.22);
            gl_FragColor = vec4(color, alpha);
          }
        `
      }),
    []
  );

  useEffect(() => {
    return () => material.dispose();
  }, [material]);

  useFrame(({ clock }) => {
    material.uniforms.uTime.value = clock.getElapsedTime();
  });

  return (
    <group ref={parallaxRef}>
      <mesh position={[0, -4.1, -4.5]} rotation={[-0.34, 0, 0]}>
        <planeGeometry args={[46, 16, 1, 1]} />
        <primitive object={material} attach="material" />
      </mesh>
    </group>
  );
}

// Layer 3: Parallax Depth + Interaction (mouse + gyroscope)
function ParallaxController({
  emberGroupRef,
  mistGroupRef
}: {
  emberGroupRef: React.MutableRefObject<THREE.Group | null>;
  mistGroupRef: React.MutableRefObject<THREE.Group | null>;
}) {
  const { camera } = useThree();
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMouseMove = (event: MouseEvent) => {
      target.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      target.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    const onOrientation = (event: DeviceOrientationEvent) => {
      if (event.beta === null || event.gamma === null) return;
      target.current.x = THREE.MathUtils.clamp(event.gamma / 45, -1, 1);
      target.current.y = THREE.MathUtils.clamp(event.beta / 90, -1, 1);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("deviceorientation", onOrientation, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("deviceorientation", onOrientation);
    };
  }, []);

  useFrame((_, delta) => {
    const smoothing = 1 - Math.pow(0.001, delta);
    const tx = target.current.x;
    const ty = target.current.y;

    camera.position.x += (tx * 0.28 - camera.position.x) * smoothing;
    camera.position.y += (ty * 0.1 - camera.position.y) * smoothing;
    camera.rotation.y += (tx * 0.02 - camera.rotation.y) * smoothing;

    if (emberGroupRef.current) {
      emberGroupRef.current.position.x += (tx * 0.5 - emberGroupRef.current.position.x) * smoothing;
      emberGroupRef.current.rotation.y += (tx * 0.055 - emberGroupRef.current.rotation.y) * smoothing;
    }

    if (mistGroupRef.current) {
      mistGroupRef.current.position.x += (tx * 0.26 - mistGroupRef.current.position.x) * smoothing;
      mistGroupRef.current.rotation.y += (tx * 0.03 - mistGroupRef.current.rotation.y) * smoothing;
    }
  });

  return null;
}

export default function LivingVoid({ slashDirection }: { slashDirection: SlashDirection }) {
  const emberGroupRef = useRef<THREE.Group | null>(null);
  const mistGroupRef = useRef<THREE.Group | null>(null);

  return (
    <div className="fixed inset-0 pointer-events-none" style={{ zIndex: -1 }}>
      <Canvas
        camera={{ position: [0, 0, 10], fov: 58 }}
        gl={{
          alpha: true,
          antialias: false,
          powerPreference: "high-performance"
        }}
        dpr={[1, 1.5]}
      >
        <ParallaxController emberGroupRef={emberGroupRef} mistGroupRef={mistGroupRef} />
        <EmberField slashDirection={slashDirection} parallaxRef={emberGroupRef} />
        <ShadowMist parallaxRef={mistGroupRef} />
      </Canvas>
    </div>
  );
}
