'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useAdaptiveQuality } from '@/hooks/use-adaptive-quality';

function ParticleField({ count }: { count: number }) {
  const points = useRef<THREE.Points>(null);
  const { viewport } = useThree();

  const { positions, colors, original } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const original = new Float32Array(count * 3);
    const blue = new THREE.Color('hsl(210, 100%, 60%)');
    const purple = new THREE.Color('hsl(265, 85%, 65%)');
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const x = (Math.random() - 0.5) * 20;
      const y = (Math.random() - 0.5) * 14;
      const z = (Math.random() - 0.5) * 6 - 2;
      positions[i3] = x; positions[i3 + 1] = y; positions[i3 + 2] = z;
      original[i3] = x; original[i3 + 1] = y; original[i3 + 2] = z;
      const c = Math.random() > 0.5 ? blue : purple;
      colors[i3] = c.r; colors[i3 + 1] = c.g; colors[i3 + 2] = c.b;
    }
    return { positions, colors, original };
  }, [count]);

  useFrame((state) => {
    if (!points.current) return;
    const time = state.clock.elapsedTime;
    const posAttr = points.current.geometry.attributes.position as THREE.BufferAttribute;
    const mx = state.pointer.x * viewport.width * 0.5;
    const my = state.pointer.y * viewport.height * 0.5;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const driftX = Math.sin(time * 0.3 + i * 0.1) * 0.15;
      const driftY = Math.cos(time * 0.2 + i * 0.15) * 0.1;
      const dx = posAttr.getX(i) - mx;
      const dy = posAttr.getY(i) - my;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const force = Math.max(0, 1 - dist / 2.5);
      const angle = Math.atan2(dy, dx);
      posAttr.setXYZ(i, original[i3] + driftX + Math.cos(angle) * force * 0.3, original[i3 + 1] + driftY + Math.sin(angle) * force * 0.3, original[i3 + 2]);
    }
    posAttr.needsUpdate = true;
    points.current.rotation.y = time * 0.02;
    points.current.rotation.x = time * 0.008;
  });

  if (count === 0) return null;
  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.08} vertexColors transparent opacity={0.7} sizeAttenuation blending={THREE.AdditiveBlending} depthWrite={false} />
    </points>
  );
}

export function ParticleBackground() {
  const q = useAdaptiveQuality();
  if (q.tier === 'static') return null;

  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 60 }} dpr={q.dpr} gl={{ antialias: false, alpha: true, powerPreference: q.powerPreference }} style={{ width: '100%', height: '100%' }}>
      <ParticleField count={q.maxParticles} />
    </Canvas>
  );
}
