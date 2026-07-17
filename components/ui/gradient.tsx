import { type HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

/* ── GradientText — animated gradient text ── */
interface GradientTextProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'primary' | 'secondary' | 'aurora';
  animated?: boolean;
}

export function GradientText({
  children,
  className,
  variant = 'primary',
  animated = false,
  ...props
}: GradientTextProps) {
  const variantClass = animated
    ? 'animated-gradient-text'
    : variant === 'primary'
      ? 'gradient-text'
      : 'gradient-text-secondary';
  return (
    <span className={cn(variantClass, className)} {...props}>
      {children}
    </span>
  );
}

/* ── GradientBorder — wrapper that adds a gradient border to children ── */
export function GradientBorder({
  children,
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('gradient-border rounded-xl relative', className)} {...props}>
      {children}
    </div>
  );
}

/* ── GlowOrb — decorative blurred gradient orb ── */
interface GlowOrbProps extends HTMLAttributes<HTMLDivElement> {
  color?: 'primary' | 'secondary' | 'accent' | 'warning' | 'success';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  opacity?: number;
}

const colorMap = {
  primary: 'bg-primary',
  secondary: 'bg-secondary',
  accent: 'bg-accent',
  warning: 'bg-warning',
  success: 'bg-success',
};

const sizeMap = {
  sm: 'w-32 h-32',
  md: 'w-64 h-64',
  lg: 'w-96 h-96',
  xl: 'w-[600px] h-[600px]',
};

export function GlowOrb({
  className,
  color = 'primary',
  size = 'lg',
  opacity = 0.1,
  ...props
}: GlowOrbProps) {
  return (
    <div
      className={cn('absolute rounded-full blur-[100px] pointer-events-none', colorMap[color], sizeMap[size], className)}
      style={{ opacity }}
      {...props}
    />
  );
}

/* ── AuroraBackground — animated aurora gradient blobs ── */
export function AuroraBackground({ className }: { className?: string }) {
  return (
    <div className={cn('absolute inset-0 overflow-hidden pointer-events-none', className)}>
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-primary/10 blur-[120px] animate-aurora" />
      <div
        className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-secondary/10 blur-[120px] animate-aurora"
        style={{ animationDelay: '4s' }}
      />
      <div
        className="absolute top-1/3 right-1/3 w-[300px] h-[300px] rounded-full bg-accent/8 blur-[100px] animate-aurora"
        style={{ animationDelay: '8s' }}
      />
    </div>
  );
}

/* ── ShimmerText — text with shimmer loading effect ── */
export function ShimmerText({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={cn('shimmer rounded inline-block', className)}>{children}</span>;
}
