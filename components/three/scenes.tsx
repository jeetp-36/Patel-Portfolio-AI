'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment, MeshTransmissionMaterial, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

/* ── Floating Glass Sphere ── */
function GlassSphere({ position = [0, 0, 0], scale = 1 }: { position?: [number, number, number]; scale?: number }) {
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
        <sphereGeometry args={[1, 64, 64]} />
        <MeshTransmissionMaterial
          thickness={0.5}
          roughness={0}
          transmission={1}
          ior={1.5}
          chromaticAberration={0.05}
          backside
          samples={6}
          resolution={256}
        />
      </mesh>
    </Float>
  );
}

/* ── Interactive Cube ── */
function GlassCube({ position = [0, 0, 0], scale = 1 }: { position?: [number, number, number]; scale?: number }) {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.x = state.clock.elapsedTime * 0.15;
      mesh.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
  });
  return (
    <Float speed={1.5} rotationIntensity={0.8} floatIntensity={1}>
      <mesh ref={mesh} position={position} scale={scale}>
        <boxGeometry args={[1.2, 1.2, 1.2]} />
        <MeshTransmissionMaterial
          thickness={0.3}
          roughness={0.05}
          transmission={1}
          ior={1.3}
          chromaticAberration={0.03}
          backside
          samples={4}
          resolution={256}
        />
      </mesh>
    </Float>
  );
}

/* ── Floating Particle Field ── */
function Particles({ count = 80, radius = 8 }: { count?: number; radius?: number }) {
  const points = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      arr[i3] = (Math.random() - 0.5) * radius * 2;
      arr[i3 + 1] = (Math.random() - 0.5) * radius * 2;
      arr[i3 + 2] = (Math.random() - 0.5) * radius * 2;
    }
    return arr;
  }, [count, radius]);

  useFrame((state) => {
    if (points.current) {
      points.current.rotation.y = state.clock.elapsedTime * 0.05;
      points.current.rotation.x = state.clock.elapsedTime * 0.02;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color={new THREE.Color('hsl(210, 100%, 60%)')}
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

/* ── AI Brain Orb — pulsing glowing sphere ── */
function AIOrb({ position = [0, 0, 0], scale = 1 }: { position?: [number, number, number]; scale?: number }) {
  const mesh = useRef<THREE.Mesh>(null);
  const wireframe = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (mesh.current) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.04;
      mesh.current.scale.setScalar(scale * pulse);
    }
    if (wireframe.current) {
      wireframe.current.rotation.y = state.clock.elapsedTime * 0.3;
      wireframe.current.rotation.x = state.clock.elapsedTime * 0.15;
    }
  });
  return (
    <Float speed={1} rotationIntensity={0.3} floatIntensity={0.8}>
      <group position={position}>
        <mesh ref={mesh}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial
            color={new THREE.Color('hsl(210, 100%, 50%)')}
            emissive={new THREE.Color('hsl(210, 100%, 50%)')}
            emissiveIntensity={0.6}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>
        <mesh ref={wireframe} scale={1.15}>
          <sphereGeometry args={[1, 16, 16]} />
          <meshBasicMaterial color={new THREE.Color('hsl(185, 95%, 50%)')} wireframe transparent opacity={0.3} />
        </mesh>
      </group>
    </Float>
  );
}

/* ── Lighting ── */
function StudioLighting() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} />
      <pointLight position={[-5, -5, -5]} intensity={0.4} color={new THREE.Color('hsl(265, 85%, 65%)')} />
      <pointLight position={[5, 5, -5]} intensity={0.3} color={new THREE.Color('hsl(185, 95%, 50%)')} />
    </>
  );
}

/* ============================================
   EXPORTED SCENES
   ============================================ */

/* HeroScene — floating glass shapes + particles for hero sections */
export function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 50 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      style={{ width: '100%', height: '100%' }}
    >
      <StudioLighting />
      <GlassSphere position={[1.5, 0.5, 0]} scale={1.1} />
      <GlassCube position={[-1.8, -0.3, -1]} scale={0.7} />
      <GlassSphere position={[-0.5, 1.8, -1]} scale={0.5} />
      <Particles count={60} radius={7} />
      <ContactShadows position={[0, -2.5, 0]} opacity={0.2} scale={10} blur={3} far={4} />
      <Environment preset="city" />
    </Canvas>
  );
}

/* AIOrbScene — animated AI brain orb */
export function AIOrbScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 50 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      style={{ width: '100%', height: '100%' }}
    >
      <StudioLighting />
      <AIOrb scale={1.2} />
      <Particles count={50} radius={5} />
      <Environment preset="city" />
    </Canvas>
  );
}

/* ParticleFieldScene — ambient floating particles only */
export function ParticleFieldScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 50 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      style={{ width: '100%', height: '100%' }}
    >
      <ambientLight intensity={0.5} />
      <Particles count={120} radius={10} />
    </Canvas>
  );
}

/* FloatingCardScene — small glass shapes for card backgrounds */
export function FloatingCardScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 4], fov: 50 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      style={{ width: '100%', height: '100%' }}
    >
      <StudioLighting />
      <GlassSphere position={[0.8, 0.3, 0]} scale={0.6} />
      <GlassCube position={[-0.8, -0.2, 0]} scale={0.4} />
      <Particles count={30} radius={4} />
      <Environment preset="city" />
    </Canvas>
  );
}
