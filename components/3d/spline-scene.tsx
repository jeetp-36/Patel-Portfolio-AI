'use client';

import { type CSSProperties, useState, useEffect } from 'react';
import { SceneErrorBoundary } from './scene-error-boundary';
import { SceneSkeleton } from './scene-skeleton';

interface SplineSceneProps {
  /** Public Spline scene URL (https://prod.spline.design/...) or local path */
  scene: string;
  className?: string;
  style?: CSSProperties;
  label?: string;
}

/**
 * Lazy-loaded Spline scene with error boundary + loading skeleton.
 * The Spline runtime is loaded only at runtime via dynamic import(),
 * keeping it completely out of the webpack build graph.
 * Falls back gracefully if Spline fails to load or WebGL is unavailable.
 */
export function SplineScene({ scene, className, style, label = 'Loading scene...' }: SplineSceneProps) {
  const [SplineModule, setSplineModule] = useState<any>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let mounted = true;
    // Runtime-only import — kept as string to avoid TypeScript resolution
    (Function('return import("@splinetool/react-spline")')() as Promise<any>)
      .then((mod) => { if (mounted) setSplineModule(mod); })
      .catch(() => { if (mounted) setFailed(true); });
    return () => { mounted = false; };
  }, []);

  if (failed) {
    return (
      <div className={className} style={style}>
        <div className="w-full h-full flex items-center justify-center glass rounded-xl">
          <span className="text-xs text-muted-foreground">3D scene unavailable</span>
        </div>
      </div>
    );
  }

  if (!SplineModule) {
    return <SceneSkeleton className={className} label={label} />;
  }

  const Spline = SplineModule.default;
  return (
    <SceneErrorBoundary
      fallback={
        <div className={className} style={style}>
          <div className="w-full h-full flex items-center justify-center glass rounded-xl">
            <span className="text-xs text-muted-foreground">3D scene unavailable</span>
          </div>
        </div>
      }
    >
      <div className={className} style={style}>
        <Spline scene={scene} />
      </div>
    </SceneErrorBoundary>
  );
}
