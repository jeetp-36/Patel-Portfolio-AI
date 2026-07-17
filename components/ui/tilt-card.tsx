'use client';

import { useRef, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from 'framer-motion';
import { cn } from '@/lib/utils';

/* ── TiltCard — glass card with 3D mouse-tilt + soft shadow ── */
interface TiltCardProps {
  children: ReactNode;
  className?: string;
  glareOpacity?: number;
}

export function TiltCard({ children, className, glareOpacity = 0.08 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(y, [0, 1], [8, -8]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(x, [0, 1], [-8, 8]), { stiffness: 200, damping: 20 });
  const glareX = useTransform(x, [0, 1], ['0%', '100%']);
  const glareY = useTransform(y, [0, 1], ['0%', '100%']);
  const glareBg = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgba(255,255,255,${glareOpacity}), transparent 60%)`;

  function handleMouse(e: React.MouseEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left) / rect.width);
    y.set((e.clientY - rect.top) / rect.height);
  }

  function handleLeave() {
    x.set(0.5);
    y.set(0.5);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      className={cn(
        'glass glass-highlight rounded-xl p-6 shadow-large relative overflow-hidden',
        'transition-shadow duration-300 hover:shadow-glow',
        className,
      )}
    >
      <motion.div className="pointer-events-none absolute inset-0 rounded-xl" style={{ background: glareBg }} />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}

/* ── FloatingCard — continuously floating glass card ── */
interface FloatingCardProps {
  children: ReactNode;
  className?: string;
  duration?: number;
  delay?: number;
}

export function FloatingCard({ children, className, duration = 6, delay = 0 }: FloatingCardProps) {
  return (
    <motion.div
      animate={{ y: [0, -12, 0] }}
      transition={{ duration, repeat: Infinity, ease: 'easeInOut', delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
