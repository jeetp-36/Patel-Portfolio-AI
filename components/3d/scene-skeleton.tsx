'use client';

import { motion } from 'framer-motion';

interface SceneSkeletonProps {
  className?: string;
  label?: string;
  variant?: 'default' | 'globe' | 'laptop' | 'brain' | 'cubes' | 'spheres';
}

const variantGlow: Record<string, string> = {
  default: 'from-primary/20 to-secondary/20',
  globe: 'from-accent/20 to-primary/20',
  laptop: 'from-primary/20 to-accent/20',
  brain: 'from-primary/20 to-secondary/20',
  cubes: 'from-secondary/20 to-accent/20',
  spheres: 'from-accent/20 to-secondary/20',
};

/**
 * Animated loading skeleton shown while a 3D scene lazy-loads.
 * Uses shimmer + pulse + floating placeholder shape.
 */
export function SceneSkeleton({ className = '', label = 'Loading 3D...', variant = 'default' }: SceneSkeletonProps) {
  return (
    <div className={`relative flex items-center justify-center overflow-hidden ${className}`}>
      {/* Blurred gradient backdrop */}
      <div className={`absolute inset-0 bg-gradient-to-br ${variantGlow[variant]} blur-3xl opacity-40`} />

      {/* Shimmer sweep */}
      <div className="absolute inset-0 shimmer opacity-30" />

      {/* Floating placeholder shape */}
      <div className="relative flex flex-col items-center gap-4">
        <motion.div
          animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="w-20 h-20 rounded-2xl glass glass-highlight flex items-center justify-center"
        >
          <div className="w-10 h-10 rounded-xl gradient-primary opacity-50 pulse-glow" />
        </motion.div>
        <motion.span
          animate={{ opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="text-xs text-muted-foreground"
        >
          {label}
        </motion.span>
      </div>
    </div>
  );
}
