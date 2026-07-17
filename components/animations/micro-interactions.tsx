'use client';

import { forwardRef, useRef, type ReactNode, type ButtonHTMLAttributes, type InputHTMLAttributes } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { cn } from '@/lib/utils';

/* ──────────────────────────────────────────────
   Premium micro-interaction components
   ────────────────────────────────────────────── */

/* ── Magnetic Button — cursor attraction effect ── */
interface MagneticButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  strength?: number;
}

export const MagneticButton = forwardRef<HTMLButtonElement, MagneticButtonProps>(
  ({ children, className, strength = 0.3, ...props }, ref) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const sx = useSpring(x, { stiffness: 200, damping: 15 });
    const sy = useSpring(y, { stiffness: 200, damping: 15 });

    function handleMove(e: React.MouseEvent<HTMLButtonElement>) {
      const rect = e.currentTarget.getBoundingClientRect();
      x.set((e.clientX - rect.left - rect.width / 2) * strength);
      y.set((e.clientY - rect.top - rect.height / 2) * strength);
    }
    function handleLeave() { x.set(0); y.set(0); }

    return (
      <motion.button
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ x: sx, y: sy }}
        whileTap={{ scale: 0.95 }}
        className={cn('transition-colors', className)}
        {...(props as any)}
      >
        {children}
      </motion.button>
    );
  },
);
MagneticButton.displayName = 'MagneticButton';

/* ── Ripple Button — expanding ripple on click ── */
interface RippleButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  rippleColor?: string;
}

export const RippleButton = forwardRef<HTMLButtonElement, RippleButtonProps>(
  ({ children, className, rippleColor = 'rgba(255,255,255,0.3)', ...props }, ref) => {
    const ripplesRef = useRef<{ x: number; y: number; id: number }[]>([]);

    function handleClick(e: React.MouseEvent<HTMLButtonElement>) {
      const rect = e.currentTarget.getBoundingClientRect();
      const ripple = { x: e.clientX - rect.left, y: e.clientY - rect.top, id: Date.now() };
      ripplesRef.current = [...ripplesRef.current, ripple];
      props.onClick?.(e);
      setTimeout(() => { ripplesRef.current = ripplesRef.current.filter((r) => r.id !== ripple.id); }, 600);
    }

    return (
      <motion.button
        ref={ref}
        onClick={handleClick}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
        className={cn('relative overflow-hidden', className)}
        {...(props as any)}
      >
        {children}
        {ripplesRef.current.map((r) => (
          <motion.span
            key={r.id}
            initial={{ scale: 0, opacity: 0.5 }}
            animate={{ scale: 4, opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="absolute rounded-full pointer-events-none"
            style={{ left: r.x - 12, top: r.y - 12, width: 24, height: 24, background: rippleColor }}
          />
        ))}
      </motion.button>
    );
  },
);
RippleButton.displayName = 'RippleButton';

/* ── Glow Input — animated focus ring ── */
interface GlowInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const GlowInput = forwardRef<HTMLInputElement, GlowInputProps>(
  ({ className, label, onFocus, onBlur, ...props }, ref) => {
    const focused = useRef(false);
    return (
      <div className="relative">
        {label && <label className="block text-xs font-medium text-muted-foreground mb-1.5">{label}</label>}
        <motion.input
          ref={ref}
          className={cn(
            'w-full rounded-lg glass px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60',
            'focus:outline-none transition-all',
            className,
          )}
          onFocus={(e) => { focused.current = true; onFocus?.(e); }}
          onBlur={(e) => { focused.current = false; onBlur?.(e); }}
          whileFocus={{ scale: 1.01 }}
          {...(props as any)}
        />
        <motion.div
          className="absolute inset-0 rounded-lg pointer-events-none ring-1 ring-primary/0"
          whileHover={{ '--tw-ring-color': 'rgba(0,128,255,0.1)' } as any}
        />
      </div>
    );
  },
);
GlowInput.displayName = 'GlowInput';

/* ── Nav Item Hover — underline grow + bg slide ── */
interface NavHoverProps {
  children: ReactNode;
  className?: string;
  active?: boolean;
  onClick?: () => void;
}

export function NavHover({ children, className, active, onClick }: NavHoverProps) {
  return (
    <motion.button
      onClick={onClick}
      className={cn('relative px-3 py-1.5 rounded-lg text-xs font-medium transition-colors', active ? 'text-primary' : 'text-muted-foreground hover:text-foreground', className)}
      whileHover="hover"
    >
      <motion.div
        className="absolute inset-0 rounded-lg bg-primary/8"
        initial={{ opacity: 0, scale: 0.8 }}
        variants={{ hover: { opacity: 1, scale: 1 } }}
        transition={{ duration: 0.2 }}
      />
      <span className="relative z-10">{children}</span>
      {active && (
        <motion.div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-6 rounded-full gradient-primary"
          layoutId="nav-underline"
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        />
      )}
    </motion.button>
  );
}

/* ── Modal Transition ── */
interface ModalTransitionProps {
  children: ReactNode;
  isOpen: boolean;
  onClose?: () => void;
  className?: string;
}

export function ModalTransition({ children, isOpen, onClose, className }: ModalTransitionProps) {
  return (
    <AnimatePresenceWrapper>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-50 bg-background/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
          />
          <motion.div
            className={cn('fixed z-50 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2', className)}
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
          >
            {children}
          </motion.div>
        </>
      )}
    </AnimatePresenceWrapper>
  );
}

/* Local re-export to avoid circular import issues */
import { AnimatePresence as AnimatePresenceWrapper } from 'framer-motion';

/* ── Dropdown Transition ── */
interface DropdownTransitionProps {
  children: ReactNode;
  isOpen: boolean;
  className?: string;
}

export function DropdownTransition({ children, isOpen, className }: DropdownTransitionProps) {
  return (
    <AnimatePresenceWrapper>
      {isOpen && (
        <motion.div
          className={cn('absolute z-40 origin-top', className)}
          initial={{ opacity: 0, scale: 0.95, y: -8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -8 }}
          transition={{ type: 'spring', stiffness: 400, damping: 28 }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresenceWrapper>
  );
}

/* ── Sidebar Animation ── */
interface AnimatedSidebarProps {
  children: ReactNode;
  isOpen: boolean;
  side?: 'left' | 'right';
  className?: string;
}

export function AnimatedSidebar({ children, isOpen, side = 'left', className }: AnimatedSidebarProps) {
  const xOffset = side === 'left' ? -288 : 288;
  return (
    <AnimatePresenceWrapper>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-background/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          />
          <motion.div
            className={cn('fixed top-0 bottom-0 z-50 w-72', side === 'left' ? 'left-0' : 'right-0', className)}
            initial={{ x: xOffset }}
            animate={{ x: 0 }}
            exit={{ x: xOffset }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            {children}
          </motion.div>
        </>
      )}
    </AnimatePresenceWrapper>
  );
}
