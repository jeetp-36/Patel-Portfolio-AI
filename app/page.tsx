'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles, ArrowRight, Zap, Globe2, Eye, TrendingUp, Menu, X,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { GlassCard } from '@/components/ui/glass-card';
import { GradientText, AuroraBackground } from '@/components/ui/gradient';
import { StatCard } from '@/components/ui/stat-card';
import {
  SlideUp,
  StaggerContainer,
  StaggerItem,
  ScrollReveal,
  Floating,
} from '@/components/motion/motion-components';
import {
  LazyHeroLaptop,
  LazyParticleBackground,
} from '@/components/three/lazy-scenes';
import { FeaturesSection } from '@/components/landing/features-section';
import { ShowcaseSection } from '@/components/landing/showcase-section';
import { PricingSection } from '@/components/landing/pricing-section';

/* ── smooth-scroll helper ── */
function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

const NAV_ITEMS = [
  { label: 'Features',     id: 'features'  },
  { label: '3D Showcase',  id: 'showcase'  },
  { label: 'Pricing',      id: 'pricing'   },
];

/* ─────────────────────────────────────────────
   PAGE
───────────────────────────────────────────── */
export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled]  = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-x-hidden">

      {/* Particle background — fixed, behind everything */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-60">
        <LazyParticleBackground />
      </div>

      {/* Aurora + grid */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-grid-fade opacity-20" />
        <AuroraBackground className="opacity-50" />
      </div>

      {/* ══════════════════════════
          NAVIGATION
      ══════════════════════════ */}
      <nav
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled ? 'glass-strong border-b border-border/40' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center glow-sm">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-bold text-sm tracking-tight">Patel Portfolio AI</span>
            <Badge variant="glass" className="ml-1 hidden sm:inline-flex">Beta</Badge>
          </div>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="px-3 py-1.5 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-primary/8 transition-all duration-200"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-2">
            <Link href="/login">
              <Button variant="ghost" size="sm">Sign in</Button>
            </Link>
            <Link href="/signup">
              <Button variant="gradient" size="sm" className="glow-sm">
                Get started <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Button>
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-primary/8 transition-all"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile drawer */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              key="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden glass-strong border-t border-border/40 overflow-hidden"
            >
              <div className="px-6 py-4 flex flex-col gap-2">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => { scrollTo(item.id); setMenuOpen(false); }}
                    className="text-left px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-primary/8 transition-all"
                  >
                    {item.label}
                  </button>
                ))}
                <div className="flex gap-2 pt-3 border-t border-border/40">
                  <Link href="/login" className="flex-1">
                    <Button variant="glass" size="sm" className="w-full">Sign in</Button>
                  </Link>
                  <Link href="/signup" className="flex-1">
                    <Button variant="gradient" size="sm" className="w-full">Get started</Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* ══════════════════════════
          HERO
      ══════════════════════════ */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-16 pb-24 lg:pt-24 lg:pb-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

          {/* Copy */}
          <div className="text-center lg:text-left">
            <SlideUp>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-primary/20 mb-8">
                <Sparkles className="w-3.5 h-3.5 text-primary" />
                <span className="text-xs font-medium text-primary">AI-powered portfolio builder</span>
              </div>
            </SlideUp>

            <SlideUp delay={0.1}>
              <h1 className="text-hero font-display mb-6">
                Build your<br />
                <GradientText animated>AI-powered portfolio</GradientText>
              </h1>
            </SlideUp>

            <SlideUp delay={0.2}>
              <p className="text-body-lg text-muted-foreground max-w-lg mx-auto lg:mx-0 mb-8">
                Create a stunning developer portfolio with an intelligent dashboard. Manage
                projects, skills, and experiences — all enhanced by AI. With 3D visuals and
                glassmorphism design.
              </p>
            </SlideUp>

            <SlideUp delay={0.3}>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <Link href="/signup">
                  <Button variant="gradient" size="lg" className="glow-md">
                    Start building <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
                <Button variant="glass" size="lg" onClick={() => scrollTo('features')}>
                  Explore features
                </Button>
              </div>
            </SlideUp>

            <SlideUp delay={0.4}>
              <div className="flex items-center gap-5 mt-8 justify-center lg:justify-start">
                <div className="flex -space-x-2">
                  {[0, 1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="w-7 h-7 rounded-full border-2 border-background bg-gradient-to-br from-primary to-secondary"
                    />
                  ))}
                </div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-foreground font-semibold">2,400+</span> developers building
                </p>
              </div>
            </SlideUp>
          </div>

          {/* 3D Laptop */}
          <SlideUp delay={0.2}>
            <div className="relative h-[360px] sm:h-[440px] lg:h-[520px]">
              <LazyHeroLaptop className="w-full h-full" />
            </div>
          </SlideUp>
        </div>
      </section>

      {/* ══════════════════════════
          STATS BAND
      ══════════════════════════ */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-10">
        <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-4" stagger={0.1}>
          <StaggerItem><StatCard label="Countries"        value="120+" icon={Globe2}     accent="accent"    /></StaggerItem>
          <StaggerItem><StatCard label="Avg Load Time"    value="0.3s" icon={Zap}        accent="primary"   /></StaggerItem>
          <StaggerItem><StatCard label="Monthly Visitors" value="2.4M" icon={Eye}        accent="secondary" /></StaggerItem>
          <StaggerItem><StatCard label="Uptime"           value="99.9%" icon={TrendingUp} accent="success"   /></StaggerItem>
        </StaggerContainer>
      </section>

      {/* ══════════════════════════
          FEATURES
      ══════════════════════════ */}
      <FeaturesSection />

      {/* ══════════════════════════
          3D SHOWCASE
      ══════════════════════════ */}
      <ShowcaseSection />

      {/* ══════════════════════════
          PRICING
      ══════════════════════════ */}
      <PricingSection />

      {/* ══════════════════════════
          CTA BANNER
      ══════════════════════════ */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 py-24">
        <ScrollReveal>
          <GlassCard
            variant="strong"
            glow="md"
            className="p-12 lg:p-16 text-center relative overflow-hidden"
          >
            {/* subtle glow blobs */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-0 left-1/4 w-64 h-64 rounded-full bg-primary/8 blur-[100px]" />
              <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-secondary/8 blur-[100px]" />
            </div>

            <div className="relative z-10">
              <Floating duration={4}>
                <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-6 glow-md">
                  <Sparkles className="w-7 h-7 text-white" />
                </div>
              </Floating>
              <h2 className="text-display font-display mb-4">
                Ready to build your <GradientText animated>portfolio?</GradientText>
              </h2>
              <p className="text-body-lg text-muted-foreground max-w-xl mx-auto mb-8">
                Join thousands of developers using AI to create stunning portfolios. Free to start,
                no credit card required.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <Link href="/signup">
                  <Button variant="gradient" size="lg" className="glow-md">
                    Get started free <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
                <Button variant="glass" size="lg" onClick={() => scrollTo('pricing')}>
                  View pricing
                </Button>
              </div>
            </div>
          </GlassCard>
        </ScrollReveal>
      </section>

      {/* ══════════════════════════
          FOOTER
      ══════════════════════════ */}
      <footer className="relative z-10 border-t border-border/40">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg gradient-primary flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-display font-bold text-sm">Patel Portfolio AI</span>
          </div>
          <div className="hidden md:flex items-center gap-5 text-xs text-muted-foreground">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="hover:text-foreground transition-colors"
              >
                {item.label}
              </button>
            ))}
            <span className="hover:text-foreground cursor-pointer transition-colors">Docs</span>
          </div>
          <p className="text-xs text-muted-foreground">© 2024 Patel Portfolio AI</p>
        </div>
      </footer>
    </div>
  );
}
