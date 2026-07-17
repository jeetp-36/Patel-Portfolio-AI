'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment, MeshTransmissionMaterial } from '@react-three/drei';
import * as THREE from 'three';

/* ── Glass sphere with depth, reflection, glow ── */
function GlassSphere({
  position,
  scale = 1,
  color,
  speed = 1,
}: {
  position: [number, number, number];
  scale?: number;
  color: string;
  speed?: number;
}) {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y = state.clock.elapsedTime * 0.1 * speed;
    }
  });

  return (
    <Float speed={speed * 0.6} rotationIntensity={0.3} floatIntensity={1.2}>
      <mesh ref={mesh} position={position} scale={scale}>
        <sphereGeometry args={[1, 64, 64]} />
        <MeshTransmissionMaterial
          thickness={0.6}
          roughness={0}
          transmission={1}
          ior={1.5}
          chromaticAberration={0.06}
          backside
          samples={6}
          resolution={256}
          color={new THREE.Color(color)}
          attenuationColor={new THREE.Color(color)}
          attenuationDistance={0.5}
        />
      </mesh>
      {/* Glow halo */}
      <mesh position={position} scale={scale * 1.3}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial color={new THREE.Color(color)} transparent opacity={0.04} side={THREE.BackSide} />
      </mesh>
    </Float>
  );
}

/* ── Small ambient particles for depth ── */
function DepthParticles({ count = 40 }: { count?: number }) {
  const points = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      arr[i3] = (Math.random() - 0.5) * 12;
      arr[i3 + 1] = (Math.random() - 0.5) * 8;
      arr[i3 + 2] = (Math.random() - 0.5) * 6 - 1;
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (points.current) {
      points.current.rotation.y = state.clock.elapsedTime * 0.03;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color={new THREE.Color('hsl(210, 100%, 70%)')}
        transparent
        opacity={0.4}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

/* ── Floating Glass Spheres Scene ── */
export function SpheresScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 50 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      style={{ width: '100%', height: '100%' }}
    >
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={0.7} />
      <pointLight position={[-5, -3, -3]} intensity={0.4} color={new THREE.Color('hsl(265, 85%, 65%)')} />
      <pointLight position={[5, 3, -2]} intensity={0.3} color={new THREE.Color('hsl(185, 95%, 50%)')} />
      <GlassSphere position={[0, 0.5, 0]} scale={1.2} color="hsl(210, 100%, 55%)" speed={0.8} />
      <GlassSphere position={[-2.5, -0.8, -1]} scale={0.6} color="hsl(265, 85%, 65%)" speed={1.2} />
      <GlassSphere position={[2.3, -0.3, -0.5]} scale={0.8} color="hsl(185, 95%, 50%)" speed={1} />
      <GlassSphere position={[1.5, 1.8, -1.5]} scale={0.4} color="hsl(210, 100%, 65%)" speed={1.4} />
      <GlassSphere position={[-1.5, 1.5, -0.8]} scale={0.5} color="hsl(265, 85%, 70%)" speed={0.9} />
      <DepthParticles count={35} />
      <Environment preset="city" />
    </Canvas>
  );
}
