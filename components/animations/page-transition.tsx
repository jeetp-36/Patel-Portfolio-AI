'use client';

import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { type ReactNode } from 'react';
import { pageVariants, transitionSpring, transitionPremium } from '@/lib/animations';

interface PageTransitionProps {
  children: ReactNode;
  /** Transition style preset */
  mode?: 'fade' | 'scale' | 'slide' | 'blur' | 'spring';
  className?: string;
}

const modeOverrides: Record<string, Record<string, { opacity?: number; scale?: number; x?: number; filter?: string }>> = {
  fade: { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } },
  scale: { initial: { opacity: 0, scale: 0.96 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 0.98 } },
  slide: { initial: { opacity: 0, x: 20 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -20 } },
  blur: { initial: { opacity: 0, filter: 'blur(12px)' }, animate: { opacity: 1, filter: 'blur(0px)' }, exit: { opacity: 0, filter: 'blur(8px)' } },
  spring: { initial: { opacity: 0, scale: 0.95 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 1.02 } },
};

const modeTransition: Record<string, any> = {
  fade: transitionPremium,
  scale: transitionPremium,
  slide: transitionPremium,
  blur: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
  spring: transitionSpring,
};

/**
 * Animated page wrapper for use in Next.js template.tsx files.
 * Automatically animates on route changes via pathname key.
 *
 * Supports fade, scale, slide, blur, and spring presets.
 * Respects prefers-reduced-motion.
 */
export function PageTransition({ children, mode = 'fade', className }: PageTransitionProps) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  if (reduceMotion) return <div className={className}>{children}</div>;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        variants={modeOverrides[mode]}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={modeTransition[mode]}
        className={className}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
