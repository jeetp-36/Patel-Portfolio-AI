'use client';

import { useState, useEffect, useMemo } from 'react';

export type QualityTier = 'high' | 'medium' | 'low' | 'static';

interface QualityConfig {
  tier: QualityTier;
  dpr: [number, number];
  antialias: boolean;
  powerPreference: 'high-performance' | 'default';
  maxParticles: number;
  sphereSegments: number;
  environmentPreset: 'city' | 'sunset' | 'studio' | null;
  shadows: boolean;
}

const configs: Record<QualityTier, QualityConfig> = {
  high: {
    tier: 'high',
    dpr: [1, 2],
    antialias: true,
    powerPreference: 'high-performance',
    maxParticles: 200,
    sphereSegments: 64,
    environmentPreset: 'city',
    shadows: true,
  },
  medium: {
    tier: 'medium',
    dpr: [1, 1.5],
    antialias: true,
    powerPreference: 'high-performance',
    maxParticles: 100,
    sphereSegments: 32,
    environmentPreset: 'city',
    shadows: false,
  },
  low: {
    tier: 'low',
    dpr: [0.75, 1],
    antialias: false,
    powerPreference: 'default',
    maxParticles: 40,
    sphereSegments: 16,
    environmentPreset: null,
    shadows: false,
  },
  static: {
    tier: 'static',
    dpr: [0.5, 0.5],
    antialias: false,
    powerPreference: 'default',
    maxParticles: 0,
    sphereSegments: 8,
    environmentPreset: null,
    shadows: false,
  },
};

/**
 * Adaptive quality hook — detects device capability and returns
 * appropriate render settings for 3D scenes.
 *
 * Detection signals:
 *  - prefers-reduced-motion
 *  - hardware concurrency (CPU cores)
 *  - device memory
 *  - viewport width (mobile)
 *  - WebGL context availability
 */
export function useAdaptiveQuality(): QualityConfig {
  const [tier, setTier] = useState<QualityTier>('high');

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cores = navigator.hardwareConcurrency || 4;
    const memory = (navigator as any).deviceMemory || 4;
    const isMobile = window.innerWidth < 768;

    // Check WebGL availability
    let hasWebGL = false;
    try {
      const canvas = document.createElement('canvas');
      hasWebGL = !!(canvas.getContext('webgl') || canvas.getContext('experimental-webgl'));
    } catch {
      hasWebGL = false;
    }

    if (!hasWebGL || reduceMotion) {
      setTier('static');
    } else if (isMobile || cores <= 4 || memory <= 4) {
      setTier('low');
    } else if (cores <= 8 || memory <= 8) {
      setTier('medium');
    } else {
      setTier('high');
    }
  }, []);

  return useMemo(() => configs[tier], [tier]);
}
