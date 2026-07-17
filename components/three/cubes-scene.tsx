'use client';

import { useRef, useState } from 'react';
import { Canvas, useFrame, type ThreeEvent } from '@react-three/fiber';
import { Float, Environment, MeshTransmissionMaterial, Text } from '@react-three/drei';
import * as THREE from 'three';

/* ── Feature cube with labeled faces ── */
function FeatureCube({
  label,
  position,
  color,
  delay,
}: {
  label: string;
  position: [number, number, number];
  color: string;
  delay: number;
}) {
  const mesh = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const targetRotation = useRef({ x: 0, y: 0 });

  useFrame((_, delta) => {
    if (!mesh.current) return;
    if (hovered) {
      targetRotation.current.y += delta * 1.5;
      targetRotation.current.x += delta * 0.8;
    } else {
      // Slowly return to idle when not hovered
      targetRotation.current.y += delta * 0.15;
      targetRotation.current.x = THREE.MathUtils.lerp(targetRotation.current.x, 0, delta * 2);
    }
    mesh.current.rotation.y = targetRotation.current.y;
    mesh.current.rotation.x = targetRotation.current.x;
  });

  return (
    <group position={position}>
      <Float speed={hovered ? 0 : 1.5} rotationIntensity={0.3} floatIntensity={0.8}>
        <mesh
          ref={mesh}
          onPointerOver={(e: ThreeEvent<PointerEvent>) => {
            e.stopPropagation();
            setHovered(true);
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            setHovered(false);
            document.body.style.cursor = 'default';
          }}
        >
          <boxGeometry args={[1.4, 1.4, 1.4]} />
          <MeshTransmissionMaterial
            thickness={0.4}
            roughness={0.05}
            transmission={0.85}
            ior={1.35}
            chromaticAberration={0.04}
            backside
            samples={4}
            resolution={256}
            color={new THREE.Color(color)}
          />
        </mesh>
        {/* Label text on front face */}
        <Text
          position={[0, 0, 0.72]}
          fontSize={0.22}
          color={new THREE.Color(color)}
          anchorX="center"
          anchorY="middle"
        >
          {label}
        </Text>
        {/* Label on back face */}
        <Text
          position={[0, 0, -0.72]}
          rotation={[0, Math.PI, 0]}
          fontSize={0.22}
          color={new THREE.Color(color)}
          anchorX="center"
          anchorY="middle"
        >
          {label}
        </Text>
      </Float>
    </group>
  );
}

/* ── Glass Cubes Scene ── */
const features = [
  { label: 'AI', position: [-2.4, 0, 0] as [number, number, number], color: 'hsl(210, 100%, 55%)' },
  { label: 'Resume', position: [-0.8, 0.3, 0] as [number, number, number], color: 'hsl(265, 85%, 65%)' },
  { label: 'Portfolio', position: [0.8, -0.2, 0] as [number, number, number], color: 'hsl(185, 95%, 50%)' },
  { label: 'Analytics', position: [2.4, 0.1, 0] as [number, number, number], color: 'hsl(152, 65%, 50%)' },
];

export function CubesScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 50 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      style={{ width: '100%', height: '100%' }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 5, 3]} intensity={0.8} />
      <pointLight position={[-3, 2, -2]} intensity={0.4} color={new THREE.Color('hsl(265, 85%, 65%)')} />
      <pointLight position={[3, -1, 2]} intensity={0.3} color={new THREE.Color('hsl(185, 95%, 50%)')} />
      {features.map((f, i) => (
        <FeatureCube key={f.label} label={f.label} position={f.position} color={f.color} delay={i} />
      ))}
      <Environment preset="city" />
    </Canvas>
  );
}
