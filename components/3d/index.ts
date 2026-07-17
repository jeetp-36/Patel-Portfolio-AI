'use client';

/**
 * Central lazy-scene registry.
 * Each export is a ready-to-use component that handles:
 *   - Code splitting (dynamic import, ssr: false)
 *   - Error boundary (WebGL failure → static fallback)
 *   - Loading skeleton (animated placeholder while chunk loads)
 *   - Adaptive quality (detects device capability on mount)
 *
 * Usage:
 *   import { LazyHeroLaptop } from '@/components/3d';
 *   <LazyHeroLaptop className="w-full h-[500px]" />
 */

import dynamic from 'next/dynamic';

const HeroLaptop = dynamic(() => import('./HeroLaptop').then((m) => m.HeroLaptop), { ssr: false });
const Globe = dynamic(() => import('./Globe').then((m) => m.Globe), { ssr: false });
const AIBrain = dynamic(() => import('./AIBrain').then((m) => m.AIBrain), { ssr: false });
const GlassCubes = dynamic(() => import('./GlassCubes').then((m) => m.GlassCubes), { ssr: false });
const GlassSpheres = dynamic(() => import('./GlassSpheres').then((m) => m.GlassSpheres), { ssr: false });
const ParticleBackground = dynamic(() => import('./ParticleBackground').then((m) => m.ParticleBackground), { ssr: false });
const PortfolioCards = dynamic(() => import('./PortfolioCards').then((m) => m.PortfolioCards), { ssr: false });

export { HeroLaptop, Globe, AIBrain, GlassCubes, GlassSpheres, ParticleBackground, PortfolioCards };

// Spline wrapper
export { SplineScene } from './spline-scene';
// Error boundary + skeleton (for custom usage)
export { SceneErrorBoundary } from './scene-error-boundary';
export { SceneSkeleton } from './scene-skeleton';
export { SceneWrapper } from './scene-wrapper';
export { useAdaptiveQuality } from '@/hooks/use-adaptive-quality';
export type { QualityTier } from '@/hooks/use-adaptive-quality';
