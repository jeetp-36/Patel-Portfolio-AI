'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

/* ──────────────────────────────────────────────
   Premium loading animations
   ────────────────────────────────────────────── */

/* ── Shimmer skeleton block ── */
export function ShimmerBlock({ className }: { className?: string }) {
  return <div className={cn('relative overflow-hidden bg-card/40 rounded-lg', className)}>
    <div className="absolute inset-0 shimmer" />
  </div>;
}

/* ── Skeleton card ── */
export function SkeletonCard({ className }: { className?: string }) {
  return (
    <div className={cn('glass rounded-xl p-6 space-y-4', className)}>
      <ShimmerBlock className="h-10 w-10 rounded-lg" />
      <ShimmerBlock className="h-4 w-3/4" />
      <ShimmerBlock className="h-3 w-full" />
      <ShimmerBlock className="h-3 w-2/3" />
      <div className="flex gap-2">
        <ShimmerBlock className="h-6 w-16 rounded-full" />
        <ShimmerBlock className="h-6 w-12 rounded-full" />
      </div>
    </div>
  );
}

/* ── Skeleton grid ── */
export function SkeletonGrid({ count = 6, className }: { count?: number; className?: string }) {
  return (
    <div className={cn('grid sm:grid-cols-2 lg:grid-cols-3 gap-6', className)}>
      {Array.from({ length: count }).map((_, i) => <SkeletonCard key={i} />)}
    </div>
  );
}

/* ── Animated progress bar ── */
interface ProgressBarProps {
  value: number;
  className?: string;
  showLabel?: boolean;
  animated?: boolean;
}

export function ProgressBar({ value, className, showLabel, animated = true }: ProgressBarProps) {
  return (
    <div className={cn('relative', className)}>
      <div className="h-2 rounded-full bg-card/40 overflow-hidden">
        <motion.div
          className="h-full rounded-full gradient-primary glow-sm"
          initial={animated ? { width: 0 } : false}
          animate={{ width: `${Math.min(100, Math.max(0, value))}%` }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
      {showLabel && (
        <div className="flex justify-between mt-1.5 text-xs text-muted-foreground">
          <span>Progress</span>
          <span className="text-foreground font-medium">{Math.round(value)}%</span>
        </div>
      )}
    </div>
  );
}

/* ── Animated logo (spinning sparkle) ── */
export function AnimatedLogo({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <motion.div
      className={cn('relative flex items-center justify-center', className)}
      animate={{ rotate: 360 }}
      transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
      style={{ width: size, height: size }}
    >
      <div className="absolute inset-0 rounded-xl gradient-primary glow-md" />
      <Sparkles className="relative z-10 text-white" style={{ width: size * 0.5, height: size * 0.5 }} />
    </motion.div>
  );
}

/* ── Full-screen loading overlay ── */
interface LoadingOverlayProps {
  isLoading: boolean;
  label?: string;
}

export function LoadingOverlay({ isLoading, label = 'Loading...' }: LoadingOverlayProps) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background/80 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <AnimatedLogo size={48} />
          <motion.div
            className="mt-6 h-1 w-32 rounded-full bg-card/40 overflow-hidden"
          >
            <motion.div
              className="h-full rounded-full gradient-primary"
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
              style={{ width: '50%' }}
            />
          </motion.div>
          <motion.span
            className="mt-4 text-sm text-muted-foreground"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            {label}
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ── Pulsing dots loader ── */
export function PulsingDots({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-1.5', className)}>
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="w-2 h-2 rounded-full bg-primary"
          animate={{ scale: [1, 1.5, 1], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </div>
  );
}

/* ── Page loading skeleton (dashboard layout) ── */
export function DashboardSkeleton() {
  return (
    <div className="p-6 lg:p-10 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <ShimmerBlock className="h-8 w-64" />
          <ShimmerBlock className="h-4 w-48" />
        </div>
        <ShimmerBlock className="h-10 w-32 rounded-lg" />
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="glass rounded-xl p-5 space-y-3">
            <ShimmerBlock className="h-10 w-10 rounded-lg" />
            <ShimmerBlock className="h-6 w-20" />
            <ShimmerBlock className="h-3 w-16" />
          </div>
        ))}
      </div>
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass rounded-xl p-6 space-y-4">
            <ShimmerBlock className="h-5 w-40" />
            <ShimmerBlock className="h-32 w-full" />
          </div>
        </div>
        <div className="space-y-6">
          <div className="glass rounded-xl p-6 space-y-4">
            <ShimmerBlock className="h-5 w-32" />
            <ShimmerBlock className="h-48 w-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
