'use client';

import { useRef, useEffect, type ReactNode } from 'react';
import { motion, useInView, useReducedMotion, type Variants } from 'framer-motion';
import { easePremium, dur, viewportOnce } from '@/lib/animations';

/* ──────────────────────────────────────────────
   Scroll-triggered animation primitives
   Built on Framer Motion + Intersection Observer
   (via useInView). Respects prefers-reduced-motion.
   ────────────────────────────────────────────── */

interface ScrollAnimProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Amount of element visible before triggering (0-1) */
  amount?: number;
  /** Margin around viewport root, e.g. "-80px" */
  margin?: string;
  once?: boolean;
}

/* ── Fade ── */
export function ScrollFade({ children, className, delay = 0, amount = 0.3, margin, once = true }: ScrollAnimProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount, margin: margin as any, once });
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: dur.normal, delay, ease: easePremium }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Slide Up ── */
export function ScrollSlideUp({ children, className, delay = 0, amount = 0.3, margin, once = true }: ScrollAnimProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount, margin: margin as any, once });
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
      transition={{ duration: dur.slow, delay, ease: easePremium }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Slide from Left ── */
export function ScrollSlideLeft({ children, className, delay = 0, amount = 0.3, margin, once = true }: ScrollAnimProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount, margin: margin as any, once });
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -40 }}
      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
      transition={{ duration: dur.slow, delay, ease: easePremium }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Slide from Right ── */
export function ScrollSlideRight({ children, className, delay = 0, amount = 0.3, margin, once = true }: ScrollAnimProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount, margin: margin as any, once });
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: 40 }}
      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
      transition={{ duration: dur.slow, delay, ease: easePremium }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Scale In ── */
export function ScrollScaleIn({ children, className, delay = 0, amount = 0.3, margin, once = true }: ScrollAnimProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount, margin: margin as any, once });
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Blur In ── */
export function ScrollBlurIn({ children, className, delay = 0, amount = 0.3, margin, once = true }: ScrollAnimProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount, margin: margin as any, once });
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, filter: 'blur(12px)' }}
      animate={inView ? { opacity: 1, filter: 'blur(0px)' } : { opacity: 0, filter: 'blur(12px)' }}
      transition={{ duration: dur.slow, delay, ease: easePremium }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Stagger Group (scroll-triggered) ── */
interface ScrollStaggerProps extends ScrollAnimProps {
  stagger?: number;
  delayChildren?: number;
}

export function ScrollStagger({ children, className, stagger = 0.08, delayChildren = 0, amount = 0.2, margin, once = true }: ScrollStaggerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount, margin: margin as any, once });
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;

  const containerVariants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: stagger, delayChildren } },
  };
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: dur.normal, ease: easePremium } },
  };

  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      className={className}
    >
      {Array.isArray(children) ? children.map((child, i) => (
        <motion.div key={i} variants={itemVariants}>{child}</motion.div>
      )) : <motion.div variants={itemVariants}>{children}</motion.div>}
    </motion.div>
  );
}

/* ── Count-up stat animation (scroll-triggered) ── */
interface ScrollCountUpProps {
  value: number;
  suffix?: string;
  prefix?: string;
  className?: string;
  duration?: number;
}

export function ScrollCountUp({ value, suffix = '', prefix = '', className, duration = 1.2 }: ScrollCountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { amount: 0.5, once: true });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!inView || !ref.current || reduce) return;
    const start = 0;
    const startTime = performance.now();
    function tick(now: number) {
      const elapsed = (now - startTime) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + (value - start) * eased);
      if (ref.current) ref.current.textContent = prefix + current.toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }, [inView, value, prefix, suffix, duration, reduce]);

  return (
    <span ref={ref} className={className}>
      {prefix}{reduce ? value.toLocaleString() : 0}{suffix}
    </span>
  );
}
