'use client';

import { forwardRef, type HTMLAttributes } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

/* ── GlassCard — the core glassmorphism card ── */
interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'subtle' | 'default' | 'strong';
  glow?: 'none' | 'sm' | 'md' | 'lg' | 'accent' | 'secondary';
  hover?: boolean;
  highlight?: boolean;
}

const glowMap = {
  none: '',
  sm: 'glow-sm',
  md: 'glow-md',
  lg: 'glow-lg',
  accent: 'glow-accent',
  secondary: 'glow-secondary',
};

const variantMap = {
  subtle: 'glass-subtle',
  default: 'glass',
  strong: 'glass-strong',
};

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, variant = 'default', glow = 'none', hover = false, highlight = true, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'rounded-xl',
        variantMap[variant],
        highlight && 'glass-highlight',
        glowMap[glow],
        hover && 'transition-all duration-300 ease-premium hover:-translate-y-1 hover:border-primary/30',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  ),
);
GlassCard.displayName = 'GlassCard';

/* ── AnimatedGlassCard — glass card with motion hover lift ── */
export const AnimatedGlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, variant = 'default', glow = 'none', highlight = true, children, ...props }, ref) => (
    <motion.div
      ref={ref}
      whileHover={{ y: -6, transition: { type: 'spring', stiffness: 260, damping: 20 } }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        'rounded-xl cursor-pointer',
        variantMap[variant],
        highlight && 'glass-highlight',
        glowMap[glow],
        className,
      )}
      {...(props as any)}
    >
      {children}
    </motion.div>
  ),
);
AnimatedGlassCard.displayName = 'AnimatedGlassCard';

/* ── GradientCard — card with gradient border ── */
export const GradientCard = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('rounded-xl gradient-border relative overflow-hidden', className)}
      {...props}
    >
      {children}
    </div>
  ),
);
GradientCard.displayName = 'GradientCard';
