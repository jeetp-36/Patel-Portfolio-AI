'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

/* ── Neural network node ── */
function Node({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const pulse = 1 + Math.sin(state.clock.elapsedTime * 2 + position[0] + position[1]) * 0.15;
    ref.current.scale.setScalar(scale * pulse);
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

/* ── Neural network — layered nodes with connections ── */
function NeuralNetwork() {
  const groupRef = useRef<THREE.Group>(null);

  const { nodes, connections } = useMemo(() => {
    const layers = [3, 4, 4, 3]; // nodes per layer
    const spacing = 1.2;
    const layerGap = 1.5;
    const nodes: { position: [number, number, number]; layer: number; index: number }[] = [];

    layers.forEach((count, layerIdx) => {
      const x = (layerIdx - (layers.length - 1) / 2) * layerGap;
      for (let i = 0; i < count; i++) {
        const y = (i - (count - 1) / 2) * spacing;
        nodes.push({ position: [x, y, 0], layer: layerIdx, index: i });
      }
    });

    const connections: { from: [number, number, number]; to: [number, number, number] }[] = [];
    for (let l = 0; l < layers.length - 1; l++) {
      const fromNodes = nodes.filter((n) => n.layer === l);
      const toNodes = nodes.filter((n) => n.layer === l + 1);
      fromNodes.forEach((fn) => {
        toNodes.forEach((tn) => {
          connections.push({ from: fn.position, to: tn.position });
        });
      });
    }

    return { nodes, connections };
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    // Subtle idle rotation
    groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.3;
    groupRef.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.15) * 0.15;
  });

  return (
    <group ref={groupRef}>
      {/* Connection lines */}
      {connections.map((conn, i) => (
        <ConnectionLine key={i} start={conn.from} end={conn.to} delay={i * 0.05} />
      ))}
      {/* Nodes */}
      {nodes.map((node, i) => (
        <Node key={i} position={node.position} />
      ))}
    </group>
  );
}

/* ── Animated connection line between nodes ── */
function ConnectionLine({
  start,
  end,
  delay,
}: {
  start: [number, number, number];
  end: [number, number, number];
  delay: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const { geometry, midpoint } = useMemo(() => {
    const s = new THREE.Vector3(...start);
    const e = new THREE.Vector3(...end);
    const dir = new THREE.Vector3().subVectors(e, s);
    const length = dir.length();
    const mid = new THREE.Vector3().addVectors(s, e).multiplyScalar(0.5);
    const geo = new THREE.CylinderGeometry(0.008, 0.008, length, 6);
    return { geometry: geo, midpoint: mid };
  }, [start, end]);

  const { quaternion } = useMemo(() => {
    const s = new THREE.Vector3(...start);
    const e = new THREE.Vector3(...end);
    const dir = new THREE.Vector3().subVectors(e, s).normalize();
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    return { quaternion: q };
  }, [start, end]);

  useFrame((state) => {
    if (!ref.current) return;
    const t = (state.clock.elapsedTime + delay) % 4;
    const phase = t / 4;
    const mat = ref.current.material as THREE.MeshBasicMaterial;
    mat.opacity = 0.08 + Math.sin(phase * Math.PI * 2) * 0.12;
  });

  return (
    <mesh ref={ref} geometry={geometry} position={midpoint} quaternion={quaternion}>
      <meshBasicMaterial color={new THREE.Color('hsl(185, 95%, 50%)')} transparent opacity={0.1} />
    </mesh>
  );
}

/* ── Floating particles around the brain ── */
function BrainParticles({ count = 60 }: { count?: number }) {
  const points = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const r = 3 + Math.random() * 2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (points.current) {
      points.current.rotation.y = state.clock.elapsedTime * 0.03;
      points.current.rotation.x = state.clock.elapsedTime * 0.01;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color={new THREE.Color('hsl(210, 100%, 60%)')}
        transparent
        opacity={0.5}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

/* ── Central glowing core ── */
function CoreOrb() {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!mesh.current) return;
    const pulse = 1 + Math.sin(state.clock.elapsedTime * 1.5) * 0.08;
    mesh.current.scale.setScalar(pulse);
  });
  return (
    <mesh ref={mesh} position={[0, 0, 0]}>
      <sphereGeometry args={[0.25, 32, 32]} />
      <meshStandardMaterial
        color={new THREE.Color('hsl(210, 100%, 50%)')}
        emissive={new THREE.Color('hsl(210, 100%, 50%)')}
        emissiveIntensity={1.2}
        roughness={0.1}
        metalness={0.9}
      />
    </mesh>
  );
}

/* ── AI Brain Scene ── */
export function BrainScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 50 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      style={{ width: '100%', height: '100%' }}
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[0, 0, 2]} intensity={1} color={new THREE.Color('hsl(210, 100%, 50%)')} />
      <pointLight position={[3, 3, 3]} intensity={0.4} color={new THREE.Color('hsl(185, 95%, 50%)')} />
      <pointLight position={[-3, -3, -3]} intensity={0.3} color={new THREE.Color('hsl(265, 85%, 65%)')} />
      <Float speed={0.8} rotationIntensity={0.2} floatIntensity={0.5}>
        <NeuralNetwork />
        <CoreOrb />
      </Float>
      <BrainParticles count={50} />
    </Canvas>
  );
}
