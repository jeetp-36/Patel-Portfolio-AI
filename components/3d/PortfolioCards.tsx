'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment, MeshTransmissionMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { useAdaptiveQuality } from '@/hooks/use-adaptive-quality';

function FloatingShape({ position, type, scale = 1, color, segments = 32 }: { position: [number, number, number]; type: 'sphere' | 'box'; scale?: number; color: string; segments?: number }) {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y = state.clock.elapsedTime * 0.2;
      mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
  });
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1.5}>
      <mesh ref={mesh} position={position} scale={scale}>
        {type === 'sphere'
          ? <sphereGeometry args={[1, segments, segments]} />
          : <boxGeometry args={[1.2, 1.2, 1.2]} />}
        <MeshTransmissionMaterial thickness={0.5} roughness={0} transmission={1} ior={1.5} chromaticAberration={0.05} backside samples={6} resolution={256} color={new THREE.Color(color)} />
      </mesh>
    </Float>
  );
}

function Sparkles({ count, radius = 8 }: { count: number; radius?: number }) {
  const points = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) { arr[i * 3] = (Math.random() - 0.5) * radius * 2; arr[i * 3 + 1] = (Math.random() - 0.5) * radius * 2; arr[i * 3 + 2] = (Math.random() - 0.5) * radius * 2; }
    return arr;
  }, [count, radius]);
  useFrame((state) => { if (points.current) { points.current.rotation.y = state.clock.elapsedTime * 0.05; points.current.rotation.x = state.clock.elapsedTime * 0.02; } });
  if (count === 0) return null;
  return (
    <points ref={points}>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry>
      <pointsMaterial size={0.04} color={new THREE.Color('hsl(210, 100%, 60%)')} transparent opacity={0.6} sizeAttenuation blending={THREE.AdditiveBlending} depthWrite={false} />
    </points>
  );
}

/**
 * PortfolioCards — 3D glass shapes that float behind portfolio card sections.
 * Not the cards themselves (those are DOM), but the ambient 3D shapes behind them.
 */
export function PortfolioCards() {
  const q = useAdaptiveQuality();
  if (q.tier === 'static') return null;

  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 50 }} dpr={q.dpr} gl={{ antialias: q.antialias, alpha: true, powerPreference: q.powerPreference }} style={{ width: '100%', height: '100%' }}>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} />
      <pointLight position={[-5, -5, -5]} intensity={0.4} color={new THREE.Color('hsl(265, 85%, 65%)')} />
      <pointLight position={[5, 5, -5]} intensity={0.3} color={new THREE.Color('hsl(185, 95%, 50%)')} />
      <FloatingShape position={[1.5, 0.5, 0]} type="sphere" scale={1.1} color="hsl(210, 100%, 55%)" segments={q.sphereSegments} />
      <FloatingShape position={[-1.8, -0.3, -1]} type="box" scale={0.7} color="hsl(265, 85%, 65%)" />
      <FloatingShape position={[-0.5, 1.8, -1]} type="sphere" scale={0.5} color="hsl(185, 95%, 50%)" segments={q.sphereSegments} />
      <Sparkles count={q.maxParticles > 100 ? 60 : 20} />
      {q.environmentPreset && <Environment preset={q.environmentPreset} />}
    </Canvas>
  );
}
