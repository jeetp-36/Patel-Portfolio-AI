'use client';

import { motion, type HTMLMotionProps } from 'framer-motion';
import { forwardRef } from 'react';
import { slideUp, staggerItem, viewportOnce, hoverLift } from '@/lib/animations';

type MotionDivProps = Omit<HTMLMotionProps<'div'>, 'ref'> & { delay?: number };

/* ── MotionDiv — base animated div ── */
export const MotionDiv = motion.div;

/* ── FadeIn — fades in on mount ── */
export const FadeIn = forwardRef<HTMLDivElement, MotionDivProps>(
  ({ children, delay = 0, ...props }, ref) => (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1], delay }}
      {...props}
    >
      {children}
    </motion.div>
  ),
);
FadeIn.displayName = 'FadeIn';

/* ── SlideUp — slides up + fades in on mount ── */
export const SlideUp = forwardRef<HTMLDivElement, MotionDivProps & { y?: number }>(
  ({ children, delay = 0, y = 24, ...props }, ref) => (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1], delay }}
      {...props}
    >
      {children}
    </motion.div>
  ),
);
SlideUp.displayName = 'SlideUp';

/* ── ScaleIn — scales in with spring on mount ── */
export const ScaleIn = forwardRef<HTMLDivElement, MotionDivProps>(
  ({ children, delay = 0, ...props }, ref) => (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20, delay }}
      {...props}
    >
      {children}
    </motion.div>
  ),
);
ScaleIn.displayName = 'ScaleIn';

/* ── BlurIn — blurs in on mount ── */
export const BlurIn = forwardRef<HTMLDivElement, MotionDivProps>(
  ({ children, delay = 0, ...props }, ref) => (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, filter: 'blur(12px)' }}
      animate={{ opacity: 1, filter: 'blur(0px)' }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay }}
      {...props}
    >
      {children}
    </motion.div>
  ),
);
BlurIn.displayName = 'BlurIn';

/* ── ScrollReveal — animates when scrolled into view ── */
export const ScrollReveal = forwardRef<HTMLDivElement, MotionDivProps>(
  ({ children, delay = 0, ...props }, ref) => (
    <motion.div
      ref={ref}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={slideUp}
      transition={{ delay }}
      {...props}
    >
      {children}
    </motion.div>
  ),
);
ScrollReveal.displayName = 'ScrollReveal';

/* ── StaggerContainer — wraps staggered children ── */
export const StaggerContainer = forwardRef<HTMLDivElement, Omit<HTMLMotionProps<'div'>, 'ref'> & { stagger?: number; delayChildren?: number }>(
  ({ children, stagger = 0.08, delayChildren = 0, ...props }, ref) => (
    <motion.div
      ref={ref}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger, delayChildren } },
      }}
      {...props}
    >
      {children}
    </motion.div>
  ),
);
StaggerContainer.displayName = 'StaggerContainer';

/* ── StaggerItem — child of StaggerContainer ── */
export const StaggerItem = forwardRef<HTMLDivElement, Omit<HTMLMotionProps<'div'>, 'ref'>>(
  ({ children, ...props }, ref) => (
    <motion.div ref={ref} variants={staggerItem} {...props}>
      {children}
    </motion.div>
  ),
);
StaggerItem.displayName = 'StaggerItem';

/* ── HoverCard — lifts on hover ── */
export const HoverCard = forwardRef<HTMLDivElement, Omit<HTMLMotionProps<'div'>, 'ref'>>(
  ({ children, ...props }, ref) => (
    <motion.div
      ref={ref}
      variants={staggerItem}
      whileHover={{ y: -6, transition: { type: 'spring', stiffness: 260, damping: 20 } }}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {children}
    </motion.div>
  ),
);
HoverCard.displayName = 'HoverCard';

/* ── Floating — continuous gentle float ── */
export const Floating = forwardRef<HTMLDivElement, Omit<HTMLMotionProps<'div'>, 'ref'> & { duration?: number }>(
  ({ children, duration = 6, ...props }, ref) => (
    <motion.div
      ref={ref}
      animate={{ y: [0, -12, 0] }}
      transition={{ duration, repeat: Infinity, ease: 'easeInOut' }}
      {...props}
    >
      {children}
    </motion.div>
  ),
);
Floating.displayName = 'Floating';

/* ── PageTransition — wraps page content for route transitions ── */
export const PageTransition = forwardRef<HTMLDivElement, Omit<HTMLMotionProps<'div'>, 'ref'>>(
  ({ children, ...props }, ref) => (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      {...props}
    >
      {children}
    </motion.div>
  ),
);
PageTransition.displayName = 'PageTransition';

export { hoverLift };
