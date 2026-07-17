'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Environment, ContactShadows, RoundedBox, Text } from '@react-three/drei';
import * as THREE from 'three';
import { useAdaptiveQuality } from '@/hooks/use-adaptive-quality';

/* ── Portfolio UI mockup rendered to canvas texture ── */
function createPortfolioTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 564;
  canvas.height = 344;
  const ctx = canvas.getContext('2d')!;

  const bg = ctx.createLinearGradient(0, 0, 564, 344);
  bg.addColorStop(0, '#0a0e27');
  bg.addColorStop(1, '#15152a');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 564, 344);

  // Nav bar
  ctx.fillStyle = 'rgba(255,255,255,0.04)';
  ctx.fillRect(0, 0, 564, 36);
  ctx.fillStyle = '#0080ff';
  ctx.beginPath();
  ctx.arc(20, 18, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.font = '11px sans-serif';
  ctx.fillText('Projects  Skills  Experience  Contact', 200, 22);

  // Hero
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 28px sans-serif';
  ctx.fillText('Aarav Patel', 30, 90);
  ctx.fillStyle = '#00b8d4';
  ctx.font = '14px sans-serif';
  ctx.fillText('Full-Stack Engineer & AI Developer', 30, 112);

  // Avatar
  ctx.fillStyle = 'rgba(0,128,255,0.2)';
  ctx.beginPath();
  ctx.arc(500, 80, 30, 0, Math.PI * 2);
  ctx.fill();

  // Project cards
  const cards = [
    { x: 30, y: 150, c: 'rgba(0,128,255,0.12)' },
    { x: 210, y: 150, c: 'rgba(128,85,255,0.15)' },
    { x: 390, y: 150, c: 'rgba(0,184,212,0.12)' },
  ];
  cards.forEach((card) => {
    ctx.fillStyle = card.c;
    ctx.beginPath();
    if ((ctx as any).roundRect) (ctx as any).roundRect(card.x, card.y, 150, 90, 8);
    else ctx.rect(card.x, card.y, 150, 90);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.15)';
    ctx.fillRect(card.x + 12, card.y + 60, 80, 6);
  });

  // Stats
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  ctx.fillRect(30, 270, 504, 50);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 16px sans-serif';
  ctx.fillText('12.4K', 50, 300);
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.font = '10px sans-serif';
  ctx.fillText('Views', 50, 314);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/* ── Laptop model from primitives ── */
function LaptopModel() {
  const group = useRef<THREE.Group>(null);
  const screen = useRef<THREE.Group>(null);
  const { viewport } = useThree();
  const texture = useMemo(() => createPortfolioTexture(), []);

  useFrame((state) => {
    if (!group.current) return;
    const x = state.pointer.x * viewport.width * 0.15;
    const y = state.pointer.y * viewport.height * 0.1;
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, x, 0.05);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -y, 0.05);
    if (screen.current) {
      screen.current.rotation.x = THREE.MathUtils.lerp(
        screen.current.rotation.x,
        -1.35 + Math.sin(state.clock.elapsedTime * 0.4) * 0.02,
        0.03,
      );
    }
  });

  return (
    <group ref={group} scale={1.4}>
      <group ref={screen} position={[0, 0, -0.65]}>
        <RoundedBox args={[3, 1.9, 0.06]} radius={0.06} smoothness={4} position={[0, 0.95, 0]}>
          <meshStandardMaterial color="#1a1a2e" metalness={0.7} roughness={0.25} />
        </RoundedBox>
        <mesh position={[0, 0.95, 0.04]}>
          <planeGeometry args={[2.82, 1.72]} />
          <meshBasicMaterial map={texture} />
        </mesh>
      </group>
      <mesh position={[0, 0, -0.62]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.05, 0.05, 3, 16]} />
        <meshStandardMaterial color="#2a2a3e" metalness={0.8} roughness={0.3} />
      </mesh>
      <group position={[0, -0.02, 0.35]}>
        <RoundedBox args={[3, 0.08, 2]} radius={0.04} smoothness={4}>
          <meshStandardMaterial color="#15152a" metalness={0.5} roughness={0.4} />
        </RoundedBox>
        <mesh position={[0, 0.05, 0.2]}>
          <planeGeometry args={[2.6, 1.4]} />
          <meshStandardMaterial color="#0d0d1a" roughness={0.6} />
        </mesh>
        <RoundedBox args={[0.9, 0.02, 0.55]} radius={0.02} position={[0, 0.06, 0.9]}>
          <meshStandardMaterial color="#1a1a2e" roughness={0.3} />
        </RoundedBox>
      </group>
    </group>
  );
}

/* ── HeroLaptop — exported scene ── */
export function HeroLaptop() {
  const q = useAdaptiveQuality();
  if (q.tier === 'static') return null;

  return (
    <Canvas
      camera={{ position: [0, 0.5, 5], fov: 45 }}
      dpr={q.dpr}
      gl={{ antialias: q.antialias, alpha: true, powerPreference: q.powerPreference }}
      style={{ width: '100%', height: '100%' }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 5, 3]} intensity={0.9} castShadow={q.shadows} />
      <pointLight position={[-3, 2, -2]} intensity={0.5} color={new THREE.Color('hsl(265, 85%, 65%)')} />
      <pointLight position={[3, -1, 2]} intensity={0.3} color={new THREE.Color('hsl(185, 95%, 50%)')} />
      <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.6}>
        <LaptopModel />
      </Float>
      {q.shadows && <ContactShadows position={[0, -1.8, 0]} opacity={0.25} scale={8} blur={4} far={3} />}
      {q.environmentPreset && <Environment preset={q.environmentPreset} />}
    </Canvas>
  );
}
