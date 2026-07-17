'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';

/* ── Wireframe Earth sphere ── */
function Earth() {
  const mesh = useRef<THREE.Mesh>(null);
  const wireMesh = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (mesh.current) mesh.current.rotation.y += delta * 0.08;
    if (wireMesh.current) wireMesh.current.rotation.y += delta * 0.08;
  });

  return (
    <group>
      {/* Solid dark core */}
      <mesh ref={mesh}>
        <sphereGeometry args={[1.4, 48, 48]} />
        <meshStandardMaterial
          color={new THREE.Color('hsl(230, 40%, 8%)')}
          emissive={new THREE.Color('hsl(210, 100%, 40%)')}
          emissiveIntensity={0.08}
          roughness={0.6}
          metalness={0.4}
        />
      </mesh>
      {/* Wireframe overlay */}
      <mesh ref={wireMesh} scale={1.005}>
        <sphereGeometry args={[1.4, 24, 24]} />
        <meshBasicMaterial color={new THREE.Color('hsl(185, 95%, 50%)')} wireframe transparent opacity={0.15} />
      </mesh>
      {/* Atmosphere glow */}
      <mesh scale={1.12}>
        <sphereGeometry args={[1.4, 32, 32]} />
        <meshBasicMaterial
          color={new THREE.Color('hsl(210, 100%, 50%)')}
          transparent
          opacity={0.04}
          side={THREE.BackSide}
        />
      </mesh>
    </group>
  );
}

/* ── Convert lat/long to 3D position on sphere ── */
function latLngToVec3(lat: number, lng: number, radius: number): [number, number, number] {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const y = radius * Math.cos(phi);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  return [x, y, z];
}

/* ── Glowing marker at a lat/lng ── */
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
      {/* Core dot */}
      <mesh>
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshBasicMaterial color={color} />
      </mesh>
      {/* Pulsing ring */}
      <mesh ref={ring}>
        <ringGeometry args={[0.05, 0.07, 16]} />
        <meshBasicMaterial color={color} transparent opacity={0.4} side={THREE.DoubleSide} />
      </mesh>
      {/* Expanding pulse */}
      <mesh ref={pulse}>
        <ringGeometry args={[0.04, 0.05, 16]} />
        <meshBasicMaterial color={color} transparent opacity={0.3} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

/* ── Connection arc between two points ── */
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

  const { curve, midPoint } = useMemo(() => {
    const s = new THREE.Vector3(...start);
    const e = new THREE.Vector3(...end);
    const mid = s.clone().add(e).multiplyScalar(0.5);
    const dist = s.distanceTo(e);
    mid.normalize().multiplyScalar(1.4 + dist * 0.25);
    const curve = new THREE.QuadraticBezierCurve3(s, mid, e);
    return { curve, midPoint: mid };
  }, [start, end]);

  const points = useMemo(() => curve.getPoints(40), [curve]);

  useFrame((state) => {
    if (!ref.current) return;
    const t = (state.clock.elapsedTime + delay) % 3;
    const progress = t / 3;
    if (progress < 1) {
      const pos = curve.getPoint(progress);
      ref.current.position.copy(pos);
      const mat = ref.current.material as THREE.MeshBasicMaterial;
      mat.opacity = Math.sin(progress * Math.PI) * 0.9;
    } else {
      (ref.current.material as THREE.MeshBasicMaterial).opacity = 0;
    }
  });

  return (
    <>
      {/* Static arc line */}
      <Line points={points} color={color} lineWidth={1} transparent opacity={0.25} />
      {/* Traveling pulse along arc */}
      <mesh ref={ref}>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshBasicMaterial color={color} transparent opacity={0} />
      </mesh>
    </>
  );
}

/* ── Marker locations ── */
const locations = [
  { lat: 40.7, lng: -74, color: 'hsl(210, 100%, 60%)', name: 'NYC' },
  { lat: 48.8, lng: 2.3, color: 'hsl(265, 85%, 70%)', name: 'Paris' },
  { lat: 35.6, lng: 139.6, color: 'hsl(185, 95%, 55%)', name: 'Tokyo' },
  { lat: 28.6, lng: 77.2, color: 'hsl(210, 100%, 60%)', name: 'Delhi' },
  { lat: -33.8, lng: 151.2, color: 'hsl(265, 85%, 70%)', name: 'Sydney' },
  { lat: 37.7, lng: -122.4, color: 'hsl(185, 95%, 55%)', name: 'SF' },
  { lat: 51.5, lng: -0.1, color: 'hsl(210, 100%, 60%)', name: 'London' },
  { lat: 1.3, lng: 103.8, color: 'hsl(265, 85%, 70%)', name: 'Singapore' },
];

const connections: [number, number][] = [
  [0, 5], [0, 6], [1, 6], [2, 7], [3, 7], [5, 4], [0, 3], [6, 1],
];

/* ── Globe Scene ── */
export function GlobeScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 50 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      style={{ width: '100%', height: '100%' }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 3, 5]} intensity={0.6} />
      <pointLight position={[-5, -2, -3]} intensity={0.3} color={new THREE.Color('hsl(265, 85%, 65%)')} />
      <Earth />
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
