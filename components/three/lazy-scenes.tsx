'use client';

import { Suspense, type CSSProperties } from 'react';
import dynamic from 'next/dynamic';
import { SceneErrorBoundary } from '@/components/3d/scene-error-boundary';
import { SceneSkeleton } from '@/components/3d/scene-skeleton';

/* Dynamic imports — all 3D scenes are client-only and code-split */
const HeroLaptop = dynamic(() => import('@/components/3d/HeroLaptop').then((m) => m.HeroLaptop), { ssr: false });
const Globe = dynamic(() => import('@/components/3d/Globe').then((m) => m.Globe), { ssr: false });
const AIBrain = dynamic(() => import('@/components/3d/AIBrain').then((m) => m.AIBrain), { ssr: false });
const GlassCubes = dynamic(() => import('@/components/3d/GlassCubes').then((m) => m.GlassCubes), { ssr: false });
const GlassSpheres = dynamic(() => import('@/components/3d/GlassSpheres').then((m) => m.GlassSpheres), { ssr: false });
const ParticleBackground = dynamic(() => import('@/components/3d/ParticleBackground').then((m) => m.ParticleBackground), { ssr: false });
const PortfolioCards = dynamic(() => import('@/components/3d/PortfolioCards').then((m) => m.PortfolioCards), { ssr: false });

/* ── Scene wrapper helper ── */
function wrap(Scene: React.ComponentType<any>, variant: 'default' | 'globe' | 'laptop' | 'brain' | 'cubes' | 'spheres' = 'default') {
  return function Wrapped({ className, style }: { className?: string; style?: CSSProperties }) {
    return (
      <SceneErrorBoundary
        fallback={
          <div className={className} style={style}>
            <div className="w-full h-full flex items-center justify-center glass rounded-xl">
              <span className="text-xs text-muted-foreground">3D unavailable</span>
            </div>
          </div>
        }
      >
        <Suspense fallback={<SceneSkeleton className={className} label="Loading 3D..." variant={variant} />}>
          <div className={className} style={style}>
            <Scene />
          </div>
        </Suspense>
      </SceneErrorBoundary>
    );
  };
}

export const LazyHeroLaptop = wrap(HeroLaptop, 'laptop');
export const LazyGlobe = wrap(Globe, 'globe');
export const LazyAIBrain = wrap(AIBrain, 'brain');
export const LazyCubesScene = wrap(GlassCubes, 'cubes');
export const LazySpheresScene = wrap(GlassSpheres, 'spheres');
export const LazyParticleBackground = wrap(ParticleBackground);
export const LazyPortfolioCards = wrap(PortfolioCards);
