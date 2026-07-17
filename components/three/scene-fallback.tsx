'use client';

import { cn } from '@/lib/utils';

/* ── SceneImageFallback — static image shown while 3D scene loads ── */
export function SceneImageFallback({
  className,
  label = 'Loading 3D...',
}: {
  className?: string;
  label?: string;
}) {
  return (
    <div className={cn('flex items-center justify-center', className)}>
      <div className="relative w-full h-full">
        {/* Blurred gradient backdrop */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 rounded-2xl blur-2xl" />
        {/* Placeholder shape */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
          <div className="w-24 h-24 rounded-2xl glass glass-highlight flex items-center justify-center animate-float-slow">
            <div className="w-12 h-12 rounded-xl gradient-primary opacity-60 pulse-glow" />
          </div>
          <span className="text-xs text-muted-foreground animate-pulse">{label}</span>
        </div>
      </div>
    </div>
  );
}
