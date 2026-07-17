'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/* ── Lightweight 2D-shader particle system with mouse interaction ── */
function ParticleField({ count = 250 }: { count?: number }) {
  const points = useRef<THREE.Points>(null);
  const mouse = useRef(new THREE.Vector2(0, 0));
  const { viewport } = useThree();

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      arr[i3] = (Math.random() - 0.5) * 20;
      arr[i3 + 1] = (Math.random() - 0.5) * 14;
      arr[i3 + 2] = (Math.random() - 0.5) * 6 - 2;
    }
    return arr;
  }, [count]);

  const colors = useMemo(() => {
    const arr = new Float32Array(count * 3);
    const blue = new THREE.Color('hsl(210, 100%, 60%)');
    const purple = new THREE.Color('hsl(265, 85%, 65%)');
    for (let i = 0; i < count; i++) {
      const c = Math.random() > 0.5 ? blue : purple;
      arr[i * 3] = c.r;
      arr[i * 3 + 1] = c.g;
      arr[i * 3 + 2] = c.b;
    }
    return arr;
  }, [count]);

  const originalPositions = useMemo(() => new Float32Array(positions), [positions]);

  useFrame((state) => {
    if (!points.current) return;
    const time = state.clock.elapsedTime;
    const posAttr = points.current.geometry.attributes.position as THREE.BufferAttribute;
    const mouseWorld = state.pointer;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const ox = originalPositions[i3];
      const oy = originalPositions[i3 + 1];

      // Gentle drift
      const driftX = Math.sin(time * 0.3 + i * 0.1) * 0.15;
      const driftY = Math.cos(time * 0.2 + i * 0.15) * 0.1;

      // Mouse repulsion
      const dx = posAttr.getX(i) - mouseWorld.x * viewport.width * 0.5;
      const dy = posAttr.getY(i) - mouseWorld.y * viewport.height * 0.5;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const force = Math.max(0, 1 - dist / 2.5);
      const angle = Math.atan2(dy, dx);

      posAttr.setXYZ(
        i,
        ox + driftX + Math.cos(angle) * force * 0.3,
        oy + driftY + Math.sin(angle) * force * 0.3,
        originalPositions[i3 + 2],
      );
    }
    posAttr.needsUpdate = true;

    // Slow global rotation
    points.current.rotation.y = time * 0.02;
    points.current.rotation.x = time * 0.008;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        vertexColors
        transparent
        opacity={0.7}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

/* ── Full-screen particle background scene ── */
export function ParticleBackgroundScene({ count = 200 }: { count?: number }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 60 }}
      dpr={[1, 1.5]}
      gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
      style={{ width: '100%', height: '100%' }}
    >
      <ParticleField count={count} />
    </Canvas>
  );
}
