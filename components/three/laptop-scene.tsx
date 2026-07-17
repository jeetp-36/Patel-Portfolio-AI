'use client';

import { useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Environment, ContactShadows, RoundedBox, Text } from '@react-three/drei';
import * as THREE from 'three';

/* ── Laptop model built from primitives ── */
function LaptopModel() {
  const group = useRef<THREE.Group>(null);
  const screen = useRef<THREE.Group>(null);
  const { viewport } = useThree();

  useFrame((state) => {
    if (!group.current) return;
    // Mouse-follow: rotate the laptop slightly toward cursor
    const x = state.pointer.x * viewport.width * 0.15;
    const y = state.pointer.y * viewport.height * 0.1;
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, x, 0.05);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -y, 0.05);

    // Subtle screen tilt breathing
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
      {/* Screen assembly */}
      <group ref={screen} position={[0, 0, -0.65]}>
        {/* Screen back panel */}
        <RoundedBox args={[3, 1.9, 0.06]} radius={0.06} smoothness={4} position={[0, 0.95, 0]}>
          <meshStandardMaterial color="#1a1a2e" metalness={0.7} roughness={0.25} />
        </RoundedBox>
        {/* Screen display — portfolio mockup */}
        <mesh position={[0, 0.95, 0.04]}>
          <planeGeometry args={[2.82, 1.72]} />
          <meshBasicMaterial>
            <canvasTexture attach="map" args={[createPortfolioCanvas()]} />
          </meshBasicMaterial>
        </mesh>
        {/* Apple-style camera notch */}
        <mesh position={[0, 1.78, 0.05]}>
          <circleGeometry args={[0.018, 16]} />
          <meshBasicMaterial color="#0a0a14" />
        </mesh>
      </group>

      {/* Hinge bar */}
      <mesh position={[0, 0, -0.62]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.05, 0.05, 3, 16]} />
        <meshStandardMaterial color="#2a2a3e" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Base / keyboard deck */}
      <group position={[0, -0.02, 0.35]}>
        <RoundedBox args={[3, 0.08, 2]} radius={0.04} smoothness={4}>
          <meshStandardMaterial color="#15152a" metalness={0.5} roughness={0.4} />
        </RoundedBox>
        {/* Keyboard area */}
        <mesh position={[0, 0.05, 0.2]}>
          <planeGeometry args={[2.6, 1.4]} />
          <meshStandardMaterial color="#0d0d1a" roughness={0.6} />
        </mesh>
        {/* Trackpad */}
        <RoundedBox args={[0.9, 0.02, 0.55]} radius={0.02} position={[0, 0.06, 0.9]}>
          <meshStandardMaterial color="#1a1a2e" roughness={0.3} />
        </RoundedBox>
      </group>
    </group>
  );
}

/* ── Generate a portfolio UI mockup on a canvas texture ── */
function createPortfolioCanvas(): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = 564;
  canvas.height = 344;
  const ctx = canvas.getContext('2d')!;

  // Background gradient
  const bg = ctx.createLinearGradient(0, 0, 564, 344);
  bg.addColorStop(0, '#0a0e27');
  bg.addColorStop(1, '#15152a');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 564, 344);

  // Top nav bar
  ctx.fillStyle = 'rgba(255,255,255,0.04)';
  ctx.fillRect(0, 0, 564, 36);
  // Logo dot
  ctx.fillStyle = '#0080ff';
  ctx.beginPath();
  ctx.arc(20, 18, 6, 0, Math.PI * 2);
  ctx.fill();
  // Nav items
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.font = '11px sans-serif';
  ctx.fillText('Projects  Skills  Experience  Contact', 200, 22);

  // Hero section
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 28px sans-serif';
  ctx.fillText('Aarav Patel', 30, 90);
  ctx.fillStyle = '#00b8d4';
  ctx.font = '14px sans-serif';
  ctx.fillText('Full-Stack Engineer & AI Developer', 30, 112);

  // Avatar circle
  ctx.fillStyle = 'rgba(0,128,255,0.2)';
  ctx.beginPath();
  ctx.arc(500, 80, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,128,255,0.5)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Project cards
  const cards = [
    { x: 30, y: 150, c: 'rgba(0,128,255,0.12)' },
    { x: 210, y: 150, c: 'rgba(265,85,65,0.15)' },
    { x: 390, y: 150, c: 'rgba(0,184,212,0.12)' },
  ];
  cards.forEach((card) => {
    ctx.fillStyle = card.c;
    ctx.beginPath();
    if ((ctx as any).roundRect) {
      (ctx as any).roundRect(card.x, card.y, 150, 90, 8);
    } else {
      ctx.rect(card.x, card.y, 150, 90);
    }
    ctx.fill();
    // Card title bar
    ctx.fillStyle = 'rgba(255,255,255,0.15)';
    ctx.fillRect(card.x + 12, card.y + 60, 80, 6);
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.fillRect(card.x + 12, card.y + 72, 50, 4);
  });

  // Stats bar
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  ctx.fillRect(30, 270, 504, 50);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 16px sans-serif';
  ctx.fillText('12.4K', 50, 300);
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.font = '10px sans-serif';
  ctx.fillText('Views', 50, 314);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 16px sans-serif';
  ctx.fillText('847', 170, 300);
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.font = '10px sans-serif';
  ctx.fillText('Stars', 170, 314);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 16px sans-serif';
  ctx.fillText('23', 280, 300);
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.font = '10px sans-serif';
  ctx.fillText('Projects', 280, 314);

  return canvas;
}

/* ── Hero Laptop Scene ── */
export function LaptopScene() {
  return (
    <Canvas
      camera={{ position: [0, 0.5, 5], fov: 45 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      style={{ width: '100%', height: '100%' }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 5, 3]} intensity={0.9} castShadow />
      <pointLight position={[-3, 2, -2]} intensity={0.5} color={new THREE.Color('hsl(265, 85%, 65%)')} />
      <pointLight position={[3, -1, 2]} intensity={0.3} color={new THREE.Color('hsl(185, 95%, 50%)')} />
      <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.6}>
        <LaptopModel />
      </Float>
      <ContactShadows position={[0, -1.8, 0]} opacity={0.25} scale={8} blur={4} far={3} />
      <Environment preset="city" />
    </Canvas>
  );
}
