'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';
import { useAdaptiveQuality } from '@/hooks/use-adaptive-quality';

function latLngToVec3(lat: number, lng: number, r: number): [number, number, number] {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return [
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta),
  ];
}

function Earth({ segments }: { segments: number }) {
  const mesh = useRef<THREE.Mesh>(null);
  const wire = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (mesh.current) mesh.current.rotation.y += delta * 0.08;
    if (wire.current) wire.current.rotation.y += delta * 0.08;
  });

  return (
    <group>
      <mesh ref={mesh}>
        <sphereGeometry args={[1.4, segments, segments]} />
        <meshStandardMaterial
          color={new THREE.Color('hsl(230, 40%, 8%)')}
          emissive={new THREE.Color('hsl(210, 100%, 40%)')}
          emissiveIntensity={0.08}
          roughness={0.6}
          metalness={0.4}
        />
      </mesh>
      <mesh ref={wire} scale={1.005}>
        <sphereGeometry args={[1.4, Math.min(segments, 24), Math.min(segments, 24)]} />
        <meshBasicMaterial color={new THREE.Color('hsl(185, 95%, 50%)')} wireframe transparent opacity={0.15} />
      </mesh>
      <mesh scale={1.12}>
        <sphereGeometry args={[1.4, segments, segments]} />
        <meshBasicMaterial color={new THREE.Color('hsl(210, 100%, 50%)')} transparent opacity={0.04} side={THREE.BackSide} />
      </mesh>
    </group>
  );
}

function Marker({ position, color }: { position: [number, number, number]; color: string }) {
  const ring = useRef<THREE.Mesh>(null);
  const pulse = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (ring.current) {
      const s = 1 + Math.sin(t * 3) * 0.3;
      ring.current.scale.set(s, s, s);
      (ring.current.material as THREE.MeshBasicMaterial).opacity = 0.5 - Math.sin(t * 3) * 0.3;
    }
    if (pulse.current) {
      const ps = 1 + ((t * 0.5) % 1) * 2;
      pulse.current.scale.set(ps, ps, ps);
      (pulse.current.material as THREE.MeshBasicMaterial).opacity = 0.4 * (1 - ((t * 0.5) % 1));
    }
  });

  return (
    <group position={position}>
      <mesh>
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshBasicMaterial color={color} />
      </mesh>
      <mesh ref={ring}>
        <ringGeometry args={[0.05, 0.07, 16]} />
        <meshBasicMaterial color={color} transparent opacity={0.4} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={pulse}>
        <ringGeometry args={[0.04, 0.05, 16]} />
        <meshBasicMaterial color={color} transparent opacity={0.3} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function ConnectionArc({
  start,
  end,
  color,
  delay = 0,
}: {
  start: [number, number, number];
  end: [number, number, number];
  color: string;
  delay?: number;
}) {
  const ref = useRef<THREE.Mesh>(null);

  const { curve, points } = useMemo(() => {
    const s = new THREE.Vector3(...start);
    const e = new THREE.Vector3(...end);
    const mid = s.clone().add(e).multiplyScalar(0.5);
    mid.normalize().multiplyScalar(1.4 + s.distanceTo(e) * 0.25);
    const curve = new THREE.QuadraticBezierCurve3(s, mid, e);
    return { curve, points: curve.getPoints(40) };
  }, [start, end]);

  useFrame((state) => {
    if (!ref.current) return;
    const t = (state.clock.elapsedTime + delay) % 3;
    const progress = t / 3;
    if (progress < 1) {
      ref.current.position.copy(curve.getPoint(progress));
      (ref.current.material as THREE.MeshBasicMaterial).opacity = Math.sin(progress * Math.PI) * 0.9;
    } else {
      (ref.current.material as THREE.MeshBasicMaterial).opacity = 0;
    }
  });

  return (
    <>
      <Line points={points} color={color} lineWidth={1} transparent opacity={0.25} />
      <mesh ref={ref}>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshBasicMaterial color={color} transparent opacity={0} />
      </mesh>
    </>
  );
}

const locations = [
  { lat: 40.7, lng: -74, color: 'hsl(210, 100%, 60%)' },
  { lat: 48.8, lng: 2.3, color: 'hsl(265, 85%, 70%)' },
  { lat: 35.6, lng: 139.6, color: 'hsl(185, 95%, 55%)' },
  { lat: 28.6, lng: 77.2, color: 'hsl(210, 100%, 60%)' },
  { lat: -33.8, lng: 151.2, color: 'hsl(265, 85%, 70%)' },
  { lat: 37.7, lng: -122.4, color: 'hsl(185, 95%, 55%)' },
  { lat: 51.5, lng: -0.1, color: 'hsl(210, 100%, 60%)' },
  { lat: 1.3, lng: 103.8, color: 'hsl(265, 85%, 70%)' },
];

const connections: [number, number][] = [
  [0, 5], [0, 6], [1, 6], [2, 7], [3, 7], [5, 4], [0, 3], [6, 1],
];

export function Globe() {
  const q = useAdaptiveQuality();
  if (q.tier === 'static') return null;

  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 50 }}
      dpr={q.dpr}
      gl={{ antialias: q.antialias, alpha: true, powerPreference: q.powerPreference }}
      style={{ width: '100%', height: '100%' }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 3, 5]} intensity={0.6} />
      <pointLight position={[-5, -2, -3]} intensity={0.3} color={new THREE.Color('hsl(265, 85%, 65%)')} />
      <Earth segments={q.sphereSegments} />
      {locations.map((loc, i) => (
        <Marker key={i} position={latLngToVec3(loc.lat, loc.lng, 1.4)} color={loc.color} />
      ))}
      {connections.map(([a, b], i) => (
        <ConnectionArc
          key={i}
          start={latLngToVec3(locations[a].lat, locations[a].lng, 1.4)}
          end={latLngToVec3(locations[b].lat, locations[b].lng, 1.4)}
          color={locations[a].color}
          delay={i * 0.4}
        />
      ))}
    </Canvas>
  );
}
