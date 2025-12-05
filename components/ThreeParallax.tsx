"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Icosahedron,
  Line,
  MeshDistortMaterial,
  PointMaterial,
  Points,
  Sparkles,
  Sphere,
} from "@react-three/drei";
import { EffectComposer, Bloom, Noise, Vignette } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import * as THREE from "three";

type ThreeParallaxProps = {
  pointer: { x: number; y: number };
  scrollProgress: number;
  charge: number;
};

const SIGNAL_RING_RADII = [2.6, 3.4, 4.2];

const createRandom = (seed: number) => {
  let value = seed % 2147483647;
  if (value <= 0) value += 2147483646;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
};

const useLatest = <T,>(value: T) => {
  const ref = useRef(value);
  useEffect(() => {
    ref.current = value;
  }, [value]);
  return ref;
};

const StarField = ({ pointer }: { pointer: { x: number; y: number } }) => {
  const points = useMemo(() => {
    const count = 600; // Reduced from 1400 to 600 for better performance
    const positions = new Float32Array(count * 3);
    const random = createRandom(42);
    for (let i = 0; i < count * 3; i += 3) {
      positions[i] = (random() - 0.5) * 60;
      positions[i + 1] = (random() - 0.5) * 50;
      positions[i + 2] = (random() - 0.5) * 50;
    }
    return positions;
  }, []);

  const pointerRef = useLatest(pointer);
  const groupRef = useRef<THREE.Points>(null);

  useFrame((_state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.04;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      pointerRef.current.y * 0.12,
      0.08
    );
  });

  return (
    <Points
      positions={points}
      stride={3}
      ref={groupRef}
      rotation={[0, Math.PI * 0.25, 0]}
      frustumCulled={false}
    >
      <PointMaterial color="#7cf5ff" size={0.04} sizeAttenuation transparent opacity={0.85} />
    </Points>
  );
};

const SignalRings = ({
  pointer,
  scrollProgress,
}: {
  pointer: { x: number; y: number };
  scrollProgress: number;
}) => {
  const circle = useMemo(
    () =>
      SIGNAL_RING_RADII.map((radius) =>
        Array.from({ length: 64 }, (_, index) => {
          const theta = (index / 64) * Math.PI * 2;
          return new THREE.Vector3(
            Math.cos(theta) * radius,
            Math.sin(theta) * radius,
            Math.sin(index * 0.05) * 0.2
          );
        })
      ),
    []
  );
  const pointerRef = useLatest(pointer);
  const scrollRef = useLatest(scrollProgress);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      pointerRef.current.y * 0.25,
      0.06
    );
    groupRef.current.rotation.y += delta * 0.08;
    const scale = 1 + scrollRef.current * 0.35;
    groupRef.current.scale.setScalar(scale);
  });

  return (
    <group ref={groupRef}>
      {circle.map((points, idx) => (
        <Line
          key={`ring-${idx}`}
          points={points}
          color={idx % 2 === 0 ? "#53f3f9" : "#b16dff"}
          lineWidth={1.2}
          dashed
          dashSize={0.45}
          gapSize={0.3}
        />
      ))}
    </group>
  );
};

const DataRibbon = ({ scrollProgress }: { scrollProgress: number }) => {
  const scrollRef = useLatest(scrollProgress);
  const groupRef = useRef<THREE.Group>(null);
  const ribbons = useMemo(() => {
    const random = createRandom(99);
    return Array.from({ length: 2 }, (_, idx) => {
      const points = Array.from({ length: 15 }, (_p, i) => {
        const x = (i - 7.5) * 0.6;
        const y = Math.sin(i * 0.4 + idx) * 0.8 + random() * 0.4;
        const z = Math.cos(i * 0.4 + idx) * 0.6;
        return new THREE.Vector3(x, y, z);
      });
      const curve = new THREE.CatmullRomCurve3(points);
      return curve.getPoints(100);
    });
  }, []);

  useFrame((_state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.12;
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      scrollRef.current * 0.8 - 0.4,
      0.08
    );
  });

  return (
    <group ref={groupRef} position={[0, 0.2, -1]}>
      {ribbons.map((points, idx) => (
        <Line
          key={`ribbon-${idx}`}
          points={points}
          color={idx % 2 === 0 ? "#7cf5ff" : "#ff6bd8"}
          lineWidth={1}
          dashed
          dashSize={0.35}
          gapSize={0.25}
        />
      ))}
    </group>
  );
};

const FloatingShard = ({
  seed,
  pointer,
  scrollProgress,
}: {
  seed: number;
  pointer: { x: number; y: number };
  scrollProgress: number;
}) => {
  const pointerRef = useLatest(pointer);
  const scrollRef = useLatest(scrollProgress);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_state, delta) => {
    if (!groupRef.current) return;
    const { x, y } = pointerRef.current;
    groupRef.current.rotation.y += delta * (0.3 + seed * 0.05);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, y * 0.4, 0.1);
    const base = 1 + scrollRef.current * 0.5;
    groupRef.current.position.y = Math.sin((seed + scrollRef.current) * Math.PI * 2) * 0.6;
    groupRef.current.position.x = x * 1.8 + seed * 0.6;
    groupRef.current.scale.setScalar(base * (0.4 + seed * 0.35));
  });

  return (
    <Float floatIntensity={1.4} speed={1 + seed}>
      <group ref={groupRef}>
        <Icosahedron args={[seed * 0.9 + 0.8, 1]}>
          <MeshDistortMaterial
            color={seed > 0.5 ? "#7cf5ff" : "#facc15"}
            roughness={0.2}
            metalness={0.6}
            speed={1.2 + seed}
            distort={0.35 + seed * 0.2}
          />
        </Icosahedron>
      </group>
    </Float>
  );
};

const AuroraPlane = ({ scrollProgress }: { scrollProgress: number }) => {
  const scrollRef = useLatest(scrollProgress);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((_state, delta) => {
    if (!materialRef.current || !meshRef.current) return;
    materialRef.current.distort = 0.35 + scrollRef.current * 0.4;
    meshRef.current.rotation.z += delta * 0.02;
  });

  return (
    <mesh ref={meshRef} position={[0, -1.4, -4]} rotation={[-Math.PI / 2.4, 0, 0]}>
      <planeGeometry args={[18, 18, 32, 32]} />
      <MeshDistortMaterial
        ref={materialRef}
        color="#0f172a"
        emissive="#14f1ff"
        emissiveIntensity={0.1}
        metalness={0.1}
        roughness={0.4}
        speed={0.25}
        distort={0.4}
      />
    </mesh>
  );
};

const PulseCore = ({
  pointer,
  scrollProgress,
  charge,
}: {
  pointer: { x: number; y: number };
  scrollProgress: number;
  charge: number;
}) => {
  const pointerRef = useLatest(pointer);
  const scrollRef = useLatest(scrollProgress);
  const chargeRef = useLatest(charge);
  const sphereRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial>(null);
  const baseCoreColor = useMemo(() => new THREE.Color("#1fffe2"), []);
  const burstCoreColor = useMemo(() => new THREE.Color("#f472b6"), []);
  const lerpColor = useMemo(() => new THREE.Color("#1fffe2"), []);

  useFrame((_state, delta) => {
    if (!sphereRef.current || !materialRef.current) return;
    const targetScale = 1 + scrollRef.current * 0.8 + chargeRef.current * 0.5;
    sphereRef.current.scale.x = THREE.MathUtils.lerp(sphereRef.current.scale.x, targetScale, 0.08);
    sphereRef.current.scale.y = sphereRef.current.scale.x;
    sphereRef.current.scale.z = sphereRef.current.scale.x;
    sphereRef.current.position.x = pointerRef.current.x * 0.5;
    sphereRef.current.position.y = pointerRef.current.y * 0.4;
    sphereRef.current.rotation.y += delta * 0.6;
    lerpColor.copy(baseCoreColor).lerp(burstCoreColor, chargeRef.current);
    materialRef.current.color.lerp(lerpColor, 0.08);
    materialRef.current.emissiveIntensity = 0.8 + chargeRef.current * 1.4;
    materialRef.current.distort = 0.25 + chargeRef.current * 0.35;
  });

  return (
    <Sphere args={[1.2, 32, 32]} ref={sphereRef}>
      <MeshDistortMaterial
        ref={materialRef}
        color="#1fffe2"
        emissive="#6C63FF"
        emissiveIntensity={0.8}
        speed={2.6}
        distort={0.25}
        metalness={0.15}
        roughness={0.1}
      />
    </Sphere>
  );
};

export default function ThreeParallax({ pointer, scrollProgress, charge }: ThreeParallaxProps) {
  return (
    <div className="three-stage">
      <Canvas
        dpr={[1, 1.5]}
        gl={{ 
          antialias: false,
          powerPreference: "high-performance",
          alpha: false,
          stencil: false,
          depth: true
        }}
        camera={{ position: [0, 0, 10], fov: 45, near: 0.1, far: 100 }}
        style={{ pointerEvents: "none" }}
        frameloop="always"
        performance={{ min: 0.5 }}
      >
        <color attach="background" args={["#030712"]} />
        <ambientLight intensity={0.6} color="#d6e8ff" />
        <pointLight position={[5, 5, 5]} intensity={1.8} color="#7cf5ff" />
        <pointLight position={[-6, -4, -4]} intensity={1.2} color="#ff6bd8" />

        <AuroraPlane scrollProgress={scrollProgress} />
        <PulseCore pointer={pointer} scrollProgress={scrollProgress} charge={charge} />
        <SignalRings pointer={pointer} scrollProgress={scrollProgress} />
        <DataRibbon scrollProgress={scrollProgress} />
        <StarField pointer={pointer} />
        <Sparkles
          color="#c3f5ff"
          count={60}
          size={3}
          speed={0.4}
          opacity={0.3}
          scale={[22, 12, 12]}
        />

        {[0.5].map((seed) => (
          <FloatingShard
            key={`shard-${seed}`}
            seed={seed}
            pointer={pointer}
            scrollProgress={scrollProgress}
          />
        ))}

        <EffectComposer disableNormalPass multisampling={0}>
          <Bloom intensity={0.8} luminanceThreshold={0.3} luminanceSmoothing={0.4} mipmapBlur />
          <Vignette eskil={false} offset={0.22} darkness={0.8} />
        </EffectComposer>
      </Canvas>
    </div>
  );
}

