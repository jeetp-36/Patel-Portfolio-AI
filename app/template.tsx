'use client';

import { PageTransition } from '@/components/animations/page-transition';

/**
 * Next.js template.tsx — wraps every route in a page transition.
 * Uses AnimatePresence with pathname key for smooth route changes.
 * Mode: spring (scale + fade for premium feel).
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <PageTransition mode="spring">{children}</PageTransition>;
}
