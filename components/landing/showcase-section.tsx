'use client';

import { motion } from 'framer-motion';
import { MousePointerClick, Sparkles, ScrollText } from 'lucide-react';
import { GlassCard } from '@/components/ui/glass-card';
import { GradientText, GlowOrb } from '@/components/ui/gradient';
import { Badge } from '@/components/ui/badge';
import {
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from '@/components/motion/motion-components';
import {
  LazyHeroLaptop,
  LazyGlobe,
  LazyAIBrain,
  LazyCubesScene,
  LazySpheresScene,
  LazyParticleBackground,
  LazyPortfolioCards,
} from '@/components/three/lazy-scenes';

type Color = 'primary' | 'secondary' | 'accent';

const highlights = [
  { icon: MousePointerClick, title: 'Mouse Interaction', desc: 'Every scene responds to cursor movement with parallax and rotation.' },
  { icon: ScrollText,        title: 'Scroll Animations',  desc: 'Seamless reveal animations as you scroll, powered by Framer Motion.' },
  { icon: Sparkles,          title: 'Lazy Loading',       desc: 'Scenes load on-demand with skeleton fallbacks for optimal performance.' },
];

function SceneTile({
  children,
  color,
  position,
  className,
}: {
  children: React.ReactNode;
  color: Color;
  position: string;
  className?: string;
}) {
  return (
    <div className={`relative rounded-2xl overflow-hidden glass-strong p-2 ${className ?? ''}`}>
      <GlowOrb color={color} size="md" className={position} opacity={0.06} />
      {children}
    </div>
  );
}

export function ShowcaseSection() {
  return (
    <section
      id="showcase"
      className="relative z-10 max-w-7xl mx-auto px-6 py-24 lg:py-32 scroll-mt-20"
    >
      {/* Header */}
      <ScrollReveal className="text-center mb-16">
        <p className="text-overline text-accent-c mb-3">3D Showcase</p>
        <h2 className="text-display font-display mb-4">
          Experience the <GradientText variant="secondary">dimension</GradientText>
        </h2>
        <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto">
          Interactive 3D scenes powered by Three.js — with mouse interaction, scroll animations,
          and lazy-loaded performance.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
          <Badge variant="glass"><MousePointerClick className="w-3 h-3 mr-1 inline" /> Mouse Interaction</Badge>
          <Badge variant="glass"><ScrollText className="w-3 h-3 mr-1 inline" /> Scroll Animations</Badge>
          <Badge variant="glass"><Sparkles className="w-3 h-3 mr-1 inline" /> Framer Motion</Badge>
        </div>
      </ScrollReveal>

      {/* Full-width laptop hero scene */}
      <ScrollReveal className="mb-10">
        <div className="relative rounded-2xl overflow-hidden glass-strong p-2">
          <GlowOrb color="primary" size="lg" className="top-0 left-1/4" opacity={0.06} />
          <div className="relative h-[340px] sm:h-[440px] lg:h-[500px]">
            <LazyHeroLaptop className="w-full h-full" />
          </div>
        </div>
      </ScrollReveal>

      {/* Row 1 — Portfolio Cards + AI Brain */}
      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        <ScrollReveal>
          <SceneTile color="secondary" position="bottom-0 right-0" className="h-[380px] lg:h-[480px]">
            <LazyPortfolioCards className="w-full h-full" />
          </SceneTile>
        </ScrollReveal>
        <ScrollReveal delay={0.12}>
          <SceneTile color="primary" position="top-0 left-0" className="h-[380px] lg:h-[480px]">
            <LazyAIBrain className="w-full h-full" />
          </SceneTile>
        </ScrollReveal>
      </div>

      {/* Row 2 — Globe + Cubes */}
      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        <ScrollReveal>
          <SceneTile color="accent" position="bottom-0 left-0" className="h-[380px] lg:h-[480px]">
            <LazyGlobe className="w-full h-full" />
          </SceneTile>
        </ScrollReveal>
        <ScrollReveal delay={0.12}>
          <SceneTile color="secondary" position="top-0 right-0" className="h-[380px] lg:h-[480px]">
            <LazyCubesScene className="w-full h-full" />
          </SceneTile>
        </ScrollReveal>
      </div>

      {/* Row 3 — Spheres + Particles */}
      <div className="grid lg:grid-cols-2 gap-6 mb-12">
        <ScrollReveal>
          <SceneTile color="primary" position="top-0 left-0" className="h-[360px] lg:h-[440px]">
            <LazySpheresScene className="w-full h-full" />
          </SceneTile>
        </ScrollReveal>
        <ScrollReveal delay={0.12}>
          <SceneTile color="accent" position="bottom-0 right-0" className="h-[360px] lg:h-[440px]">
            <LazyParticleBackground className="w-full h-full" />
          </SceneTile>
        </ScrollReveal>
      </div>

      {/* Feature highlights */}
      <StaggerContainer className="grid sm:grid-cols-3 gap-5" stagger={0.1}>
        {highlights.map((item) => (
          <StaggerItem key={item.title}>
            <GlassCard className="p-6" hover>
              <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <item.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-display font-semibold text-sm mb-1.5">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </GlassCard>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  );
}
