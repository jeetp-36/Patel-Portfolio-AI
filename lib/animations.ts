import type { Variants, Transition } from 'framer-motion';

/* ── Easing Curves ── */
export const easePremium: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const easeSpring: [number, number, number, number] = [0.34, 1.56, 0.64, 1];
export const easeSmooth: [number, number, number, number] = [0.4, 0, 0.2, 1];

/* ── Durations ── */
export const dur = {
  fast: 0.15,
  normal: 0.3,
  slow: 0.5,
  slower: 0.8,
};

/* ── Base Transitions ── */
export const transitionPremium: Transition = { duration: dur.normal, ease: easePremium };
export const transitionSpring: Transition = { type: 'spring', stiffness: 260, damping: 20 };
export const transitionSpringGentle: Transition = { type: 'spring', stiffness: 180, damping: 22 };

/* ── Page Transitions ── */
export const pageVariants: Variants = {
  initial: { opacity: 0, y: 12 },
  enter: { opacity: 1, y: 0, transition: transitionPremium },
  exit: { opacity: 0, y: -12, transition: { duration: dur.fast, ease: easePremium } },
};

/* ── Fade ── */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: transitionPremium },
};

/* ── Slide ── */
export const slideUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: transitionPremium },
};

export const slideDown: Variants = {
  hidden: { opacity: 0, y: -24 },
  visible: { opacity: 1, y: 0, transition: transitionPremium },
};

export const slideLeft: Variants = {
  hidden: { opacity: 0, x: 24 },
  visible: { opacity: 1, x: 0, transition: transitionPremium },
};

export const slideRight: Variants = {
  hidden: { opacity: 0, x: -24 },
  visible: { opacity: 1, x: 0, transition: transitionPremium },
};

/* ── Scale ── */
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1, transition: transitionSpring },
};

export const scaleInCenter: Variants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1, transition: transitionSpring },
};

/* ── Blur ── */
export const blurIn: Variants = {
  hidden: { opacity: 0, filter: 'blur(12px)' },
  visible: { opacity: 1, filter: 'blur(0px)', transition: { duration: dur.slow, ease: easePremium } },
};

/* ── Stagger Container ── */
export const staggerContainer = (stagger = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger, delayChildren },
  },
});

export const staggerFast = staggerContainer(0.05);
export const staggerNormal = staggerContainer(0.08);
export const staggerSlow = staggerContainer(0.12, 0.1);

/* ── Item for use inside stagger containers ── */
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: transitionPremium },
};

/* ── Hover / Tap ── */
export const hoverLift = {
  whileHover: { y: -4, transition: transitionSpring },
  whileTap: { scale: 0.97 },
};

export const hoverScale = {
  whileHover: { scale: 1.05, transition: transitionSpring },
  whileTap: { scale: 0.95 },
};

export const hoverGlow = {
  whileHover: {
    boxShadow: '0 0 40px -5px hsl(var(--primary) / 0.4)',
    transition: { duration: dur.normal, ease: easePremium },
  },
};

/* ── Floating animation (continuous) ── */
export const floatingAnimation = {
  animate: { y: [0, -12, 0] },
  transition: { duration: 6, repeat: Infinity, ease: 'easeInOut' as const },
};

export const floatingAnimationSlow = {
  animate: { y: [0, -6, 0] },
  transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' as const },
};

/* ── Scroll Reveal (whileInView) ── */
export const scrollReveal: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: transitionPremium },
};

export const scrollRevealLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: transitionPremium },
};

export const scrollRevealRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: transitionPremium },
};

export const scrollRevealScale: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: transitionSpring },
};

/* ── Viewport defaults ── */
export const viewportOnce = { once: true, margin: '-80px' };
