'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { useAdaptiveQuality } from '@/hooks/use-adaptive-quality';

function Node({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const pulse = 1 + Math.sin(state.clock.elapsedTime * 2 + position[0] + position[1]) * 0.15;
    ref.current.scale.setScalar(pulse);
  });
  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[0.08, 16, 16]} />
      <meshStandardMaterial
        color={new THREE.Color('hsl(210, 100%, 60%)')}
        emissive={new THREE.Color('hsl(210, 100%, 50%)')}
        emissiveIntensity={0.8}
      />
    </mesh>
  );
}

function ConnectionLine({ start, end, delay }: { start: [number, number, number]; end: [number, number, number]; delay: number }) {
  const ref = useRef<THREE.Mesh>(null);

  const { geometry, midpoint, quaternion } = useMemo(() => {
    const s = new THREE.Vector3(...start);
    const e = new THREE.Vector3(...end);
    const dir = new THREE.Vector3().subVectors(e, s);
    const len = dir.length();
    const mid = new THREE.Vector3().addVectors(s, e).multiplyScalar(0.5);
    const geo = new THREE.CylinderGeometry(0.008, 0.008, len, 6);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    return { geometry: geo, midpoint: mid, quaternion: q };
  }, [start, end]);

  useFrame((state) => {
    if (!ref.current) return;
    const t = (state.clock.elapsedTime + delay) % 4;
    (ref.current.material as THREE.MeshBasicMaterial).opacity = 0.08 + Math.sin((t / 4) * Math.PI * 2) * 0.12;
  });

  return (
    <mesh ref={ref} geometry={geometry} position={midpoint} quaternion={quaternion}>
      <meshBasicMaterial color={new THREE.Color('hsl(185, 95%, 50%)')} transparent opacity={0.1} />
    </mesh>
  );
}

function NeuralNetwork() {
  const ref = useRef<THREE.Group>(null);
  const { nodes, connections } = useMemo(() => {
    const layers = [3, 4, 4, 3];
    const nodes: { position: [number, number, number]; layer: number }[] = [];
    layers.forEach((count, li) => {
      const x = (li - (layers.length - 1) / 2) * 1.5;
      for (let i = 0; i < count; i++) {
        nodes.push({ position: [x, (i - (count - 1) / 2) * 1.2, 0], layer: li });
      }
    });
    const connections: { from: [number, number, number]; to: [number, number, number] }[] = [];
    for (let l = 0; l < layers.length - 1; l++) {
      nodes.filter((n) => n.layer === l).forEach((fn) => {
        nodes.filter((n) => n.layer === l + 1).forEach((tn) => {
          connections.push({ from: fn.position, to: tn.position });
        });
      });
    }
    return { nodes, connections };
  }, []);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.3;
    ref.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.15) * 0.15;
  });

  return (
    <group ref={ref}>
      {connections.map((c, i) => <ConnectionLine key={i} start={c.from} end={c.to} delay={i * 0.05} />)}
      {nodes.map((n, i) => <Node key={i} position={n.position} />)}
    </group>
  );
}

function CoreOrb() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ref.current) ref.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 1.5) * 0.08);
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.25, 32, 32]} />
      <meshStandardMaterial color={new THREE.Color('hsl(210, 100%, 50%)')} emissive={new THREE.Color('hsl(210, 100%, 50%)')} emissiveIntensity={1.2} roughness={0.1} metalness={0.9} />
    </mesh>
  );
}

function BrainParticles({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3 + Math.random() * 2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count]);

  useFrame((state) => { if (ref.current) { ref.current.rotation.y = state.clock.elapsedTime * 0.03; ref.current.rotation.x = state.clock.elapsedTime * 0.01; } });

  if (count === 0) return null;
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.05} color={new THREE.Color('hsl(210, 100%, 60%)')} transparent opacity={0.5} sizeAttenuation blending={THREE.AdditiveBlending} depthWrite={false} />
    </points>
  );
}

export function AIBrain() {
  const q = useAdaptiveQuality();
  if (q.tier === 'static') return null;

  return (
    <Canvas camera={{ position: [0, 0, 7], fov: 50 }} dpr={q.dpr} gl={{ antialias: q.antialias, alpha: true, powerPreference: q.powerPreference }} style={{ width: '100%', height: '100%' }}>
      <ambientLight intensity={0.4} />
      <pointLight position={[0, 0, 2]} intensity={1} color={new THREE.Color('hsl(210, 100%, 50%)')} />
      <pointLight position={[3, 3, 3]} intensity={0.4} color={new THREE.Color('hsl(185, 95%, 50%)')} />
      <pointLight position={[-3, -3, -3]} intensity={0.3} color={new THREE.Color('hsl(265, 85%, 65%)')} />
      <Float speed={0.8} rotationIntensity={0.2} floatIntensity={0.5}>
        <NeuralNetwork />
        <CoreOrb />
      </Float>
      <BrainParticles count={q.maxParticles > 100 ? 50 : 25} />
    </Canvas>
  );
}
