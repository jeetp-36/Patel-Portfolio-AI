'use client';

import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const iconBadgeVariants = cva(
  'inline-flex items-center justify-center rounded-lg shrink-0 transition-all',
  {
    variants: {
      size: {
        sm: 'w-8 h-8',
        md: 'w-10 h-10',
        lg: 'w-12 h-12',
        xl: 'w-14 h-14',
      },
      variant: {
        primary: 'bg-primary/10 text-primary',
        secondary: 'bg-secondary/10 text-secondary-c',
        accent: 'bg-accent/10 text-accent-c',
        success: 'bg-success/10 text-success',
        warning: 'bg-warning/10 text-warning',
        destructive: 'bg-destructive/10 text-destructive',
        gradient: 'gradient-primary text-white',
      },
      rounded: {
        default: 'rounded-lg',
        full: 'rounded-full',
        xl: 'rounded-xl',
      },
    },
    defaultVariants: { size: 'md', variant: 'primary', rounded: 'default' },
  },
);

export interface IconBadgeProps
  extends ButtonHTMLAttributes<HTMLDivElement>,
    VariantProps<typeof iconBadgeVariants> {}

export const IconBadge = forwardRef<HTMLDivElement, IconBadgeProps>(
  ({ className, size, variant, rounded, ...props }, ref) => (
    <div ref={ref} className={cn(iconBadgeVariants({ size, variant, rounded }), className)} {...props} />
  ),
);
IconBadge.displayName = 'IconBadge';

/* ── GradientIconBadge — icon badge with gradient background and glow ── */
export const GradientIconBadge = forwardRef<HTMLDivElement, Omit<IconBadgeProps, 'variant'>>(
  ({ className, size = 'md', rounded = 'default', ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'inline-flex items-center justify-center gradient-primary text-white shrink-0 glow-sm',
        iconBadgeVariants({ size, rounded }),
        className,
      )}
      {...props}
    />
  ),
);
GradientIconBadge.displayName = 'GradientIconBadge';
