'use client';

import { Suspense, lazy, type ComponentType, type CSSProperties } from 'react';
import { SceneErrorBoundary } from './scene-error-boundary';
import { SceneSkeleton } from './scene-skeleton';

interface SceneWrapperProps {
  /** Dynamically imported scene component (already wrapped with dynamic/ssr:false) */
  scene: ComponentType<any>;
  className?: string;
  style?: CSSProperties;
  skeletonLabel?: string;
  skeletonVariant?: 'default' | 'globe' | 'laptop' | 'brain' | 'cubes' | 'spheres';
  fallback?: React.ReactNode;
}

/**
 * Unified wrapper for all 3D scenes:
 *  - Error boundary → static fallback on WebGL failure
 *  - Suspense → animated skeleton while chunk loads
 *  - Consistent sizing via className/style
 */
export function SceneWrapper({
  scene: Scene,
  className,
  style,
  skeletonLabel,
  skeletonVariant = 'default',
  fallback,
}: SceneWrapperProps) {
  return (
    <SceneErrorBoundary
      fallback={
        fallback ?? (
          <div className={className} style={style}>
            <div className="w-full h-full flex items-center justify-center glass rounded-xl">
              <span className="text-xs text-muted-foreground">3D unavailable</span>
            </div>
          </div>
        )
      }
    >
      <Suspense
        fallback={<SceneSkeleton className={className} label={skeletonLabel} variant={skeletonVariant} />}
      >
        <div className={className} style={style}>
          <Scene />
        </div>
      </Suspense>
    </SceneErrorBoundary>
  );
}

/**
 * Helper to create a lazy scene + wrapper in one call.
 * Usage: const MyScene = createLazyScene(() => import('./my-scene'));
 */
export function createLazyScene<T extends ComponentType<any>>(
  factory: () => Promise<{ default: T }>,
  options?: { ssr?: boolean },
) {
  const Lazy = lazy(factory);
  return function WrappedScene({ className, style, skeletonLabel, skeletonVariant }: Omit<SceneWrapperProps, 'scene'>) {
    return (
      <SceneWrapper
        scene={Lazy as any}
        className={className}
        style={style}
        skeletonLabel={skeletonLabel}
        skeletonVariant={skeletonVariant}
      />
    );
  };
}
