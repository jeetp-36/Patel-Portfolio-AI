'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles, Palette, Type, Boxes, Waves, Layers, Eye, Zap,
  ArrowRight, ChevronRight, Copy, Check, Github, MousePointerClick,
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { GlassCard } from '@/components/ui/glass-card';
import { GradientText, AuroraBackground, GlowOrb } from '@/components/ui/gradient';
import { StatCard } from '@/components/ui/stat-card';
import { IconBadge, GradientIconBadge } from '@/components/ui/icon-badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Skeleton, SkeletonText, SkeletonCard } from '@/components/ui/skeleton-premium';
import { LazyHeroLaptop, LazyGlobe, LazyAIBrain, LazyParticleBackground } from '@/components/three/lazy-scenes';
import { FadeIn, SlideUp, ScaleIn, BlurIn, StaggerContainer, StaggerItem, Floating } from '@/components/motion/motion-components';

const navSections = [
  { id: 'colors', label: 'Colors', icon: Palette },
  { id: 'typography', label: 'Typography', icon: Type },
  { id: 'components', label: 'Components', icon: Boxes },
  { id: 'glass', label: 'Glassmorphism', icon: Layers },
  { id: 'animations', label: 'Animations', icon: Waves },
  { id: '3d', label: '3D Experience', icon: Eye },
];

const colorSwatches = [
  { name: 'Primary', desc: 'Neon Blue', var: '--primary', class: 'bg-primary' },
  { name: 'Secondary', desc: 'Royal Purple', var: '--secondary', class: 'bg-secondary' },
  { name: 'Accent', desc: 'Electric Cyan', var: '--accent', class: 'bg-accent' },
  { name: 'Success', desc: 'Emerald', var: '--success', class: 'bg-success' },
  { name: 'Warning', desc: 'Amber', var: '--warning', class: 'bg-warning' },
  { name: 'Destructive', desc: 'Red', var: '--destructive', class: 'bg-destructive' },
  { name: 'Background', desc: 'Dark Navy', var: '--background', class: 'bg-background border border-border' },
  { name: 'Muted', desc: 'Gray', var: '--muted', class: 'bg-muted' },
];

const gradients = [
  { name: 'Primary', class: 'gradient-primary' },
  { name: 'Secondary', class: 'gradient-secondary' },
  { name: 'Aurora', class: 'gradient-aurora' },
  { name: 'Sunset', class: 'gradient-sunset' },
];

const typeScale = [
  { label: 'Hero', className: 'text-hero font-display', sample: 'Build your future' },
  { label: 'Display', className: 'text-display font-display', sample: 'Design that inspires' },
  { label: 'Title', className: 'text-title font-display', sample: 'Premium components' },
  { label: 'Subtitle', className: 'text-subtitle', sample: 'A complete design system' },
  { label: 'Body Large', className: 'text-body-lg', sample: 'Readable, professional body text for paragraphs.' },
  { label: 'Body', className: 'text-body', sample: 'Consistent, optimized for UI and dashboards.' },
  { label: 'Caption', className: 'text-caption text-muted-foreground', sample: 'Supporting text and metadata' },
  { label: 'Overline', className: 'text-overline text-primary', sample: 'Section Label' },
];

export default function DesignSystemPage() {
  const [activeSection, setActiveSection] = useState('hero');
  const [switchOn, setSwitchOn] = useState(true);
  const [copied, setCopied] = useState<string | null>(null);

  const copyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 bg-grid-fade opacity-30 pointer-events-none" />
      <AuroraBackground />

      {/* ── Top Nav ── */}
      <nav className="sticky top-0 z-50 glass-strong border-b border-border/40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center glow-sm">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-bold text-sm">Design System</span>
            <Badge variant="glass" className="ml-2 hidden sm:inline-flex">v1.0</Badge>
          </div>
          <div className="hidden md:flex items-center gap-1">
            {navSections.map((s) => (
              <button
                key={s.id}
                onClick={() => document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' })}
                className="px-3 py-1.5 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-primary/8 transition-all"
              >
                {s.label}
              </button>
            ))}
          </div>
          <Link href="/">
            <Button variant="ghost" size="sm">
              Back to app <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Button>
          </Link>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section id="hero" className="relative max-w-7xl mx-auto px-6 pt-24 pb-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <SlideUp>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-primary/20 mb-8">
                <Sparkles className="w-3.5 h-3.5 text-primary" />
                <span className="text-xs font-medium text-primary">Premium · Futuristic · AI-first</span>
              </div>
            </SlideUp>
            <SlideUp delay={0.1}>
              <h1 className="text-hero font-display mb-6">
                Patel Portfolio AI
                <br />
                <GradientText animated>Design System</GradientText>
              </h1>
            </SlideUp>
            <SlideUp delay={0.2}>
              <p className="text-body-lg text-muted-foreground max-w-lg mb-8">
                A complete design language combining Apple's elegance, Framer's motion, Linear's clarity,
                Vercel's precision, and Stripe's polish — with 3D and AI at its core.
              </p>
            </SlideUp>
            <SlideUp delay={0.3}>
              <div className="flex flex-wrap gap-3">
                <Button variant="gradient" size="lg" onClick={() => document.getElementById('colors')?.scrollIntoView({ behavior: 'smooth' })}>
                  Explore System <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
                <Button variant="glass" size="lg" onClick={() => document.getElementById('3d')?.scrollIntoView({ behavior: 'smooth' })}>
                  <Eye className="w-4 h-4 mr-1" /> View 3D
                </Button>
              </div>
            </SlideUp>
          </div>
          {/* 3D Hero Scene */}
          <div className="relative h-[400px] lg:h-[500px]">
            <LazyHeroLaptop className="w-full h-full" />
          </div>
        </div>
      </section>

      {/* ── Quick Stats ── */}
      <section className="relative max-w-7xl mx-auto px-6 pb-24">
        <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StaggerItem>
            <StatCard label="Color Tokens" value="24+" icon={Palette} accent="primary" />
          </StaggerItem>
          <StaggerItem>
            <StatCard label="Components" value="40+" icon={Boxes} accent="secondary" />
          </StaggerItem>
          <StaggerItem>
            <StatCard label="Animations" value="12" icon={Waves} accent="accent" />
          </StaggerItem>
          <StaggerItem>
            <StatCard label="3D Scenes" value="4" icon={Eye} accent="success" />
          </StaggerItem>
        </StaggerContainer>
      </section>

      {/* ── Colors ── */}
      <Section id="colors" title="Color System" subtitle="Neon Blue, Royal Purple, Electric Cyan — gradients throughout">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {colorSwatches.map((c, i) => (
            <StaggerItem key={c.name}>
              <GlassCard className="p-4" hover>
                <div
                  className={`w-full h-24 rounded-lg mb-3 ${c.class} cursor-pointer`}
                  onClick={() => copyText(`hsl(var(${c.var}))`, c.name)}
                />
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold">{c.name}</div>
                    <div className="text-xs text-muted-foreground">{c.desc}</div>
                  </div>
                  {copied === c.name ? (
                    <Check className="w-3.5 h-3.5 text-success" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-pointer" onClick={() => copyText(`hsl(var(${c.var}))`, c.name)} />
                  )}
                </div>
              </GlassCard>
            </StaggerItem>
          ))}
        </div>

        <SubSection title="Gradients">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {gradients.map((g) => (
              <div key={g.name} className={`${g.class} rounded-xl h-24 flex items-end p-4`}>
                <span className="text-white text-sm font-semibold drop-shadow-lg">{g.name}</span>
              </div>
            ))}
          </div>
        </SubSection>

        <SubSection title="Glow Effects">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { name: 'Glow SM', class: 'glow-sm' },
              { name: 'Glow MD', class: 'glow-md' },
              { name: 'Glow LG', class: 'glow-lg' },
              { name: 'Glow Accent', class: 'glow-accent' },
              { name: 'Glow Secondary', class: 'glow-secondary' },
              { name: 'Glow Success', class: 'glow-success' },
              { name: 'Glow Warning', class: 'glow-warning' },
              { name: 'Glow Destructive', class: 'glow-destructive' },
            ].map((g) => (
              <div key={g.name} className={`glass rounded-xl h-24 flex items-center justify-center ${g.class}`}>
                <span className="text-xs text-muted-foreground font-medium">{g.name}</span>
              </div>
            ))}
          </div>
        </SubSection>
      </Section>

      {/* ── Typography ── */}
      <Section id="typography" title="Typography Scale" subtitle="Modern sans-serif, bold headings, readable body, professional UI">
        <GlassCard className="p-6 lg:p-8 space-y-6">
          {typeScale.map((t) => (
            <div key={t.label} className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6 border-b border-border/30 pb-4 last:border-0">
              <div className="sm:w-32 shrink-0">
                <Badge variant="outline" className="text-2xs">{t.label}</Badge>
              </div>
              <div className={`${t.className} flex-1`}>{t.sample}</div>
            </div>
          ))}
        </GlassCard>
        <SubSection title="Gradient Text">
          <div className="space-y-4">
            <GlassCard className="p-8 text-center">
              <p className="text-display font-display">
                <GradientText>Gradient Text Primary</GradientText>
              </p>
            </GlassCard>
            <GlassCard className="p-8 text-center">
              <p className="text-display font-display">
                <GradientText variant="secondary">Gradient Text Secondary</GradientText>
              </p>
            </GlassCard>
            <GlassCard className="p-8 text-center">
              <p className="text-display font-display">
                <GradientText animated>Animated Gradient Text</GradientText>
              </p>
            </GlassCard>
          </div>
        </SubSection>
      </Section>

      {/* ── Components ── */}
      <Section id="components" title="Components" subtitle="Buttons, cards, forms, badges, and more — one consistent design language">
        <SubSection title="Buttons">
          <GlassCard className="p-6">
            <div className="flex flex-wrap gap-3">
              <Button>Default</Button>
              <Button variant="gradient">Gradient</Button>
              <Button variant="glass">Glass</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Destructive</Button>
              <Button variant="link">Link</Button>
            </div>
            <div className="flex flex-wrap gap-3 mt-4">
              <Button size="sm">Small</Button>
              <Button size="default">Default</Button>
              <Button size="lg">Large</Button>
              <Button size="icon"><Sparkles className="w-4 h-4" /></Button>
              <Button size="iconSm"><Sparkles className="w-3.5 h-3.5" /></Button>
            </div>
          </GlassCard>
        </SubSection>

        <SubSection title="Badges">
          <GlassCard className="p-6">
            <div className="flex flex-wrap gap-2">
              <Badge>Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="accent">Accent</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="destructive">Destructive</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="glass">Glass</Badge>
            </div>
          </GlassCard>
        </SubSection>

        <SubSection title="Icon Badges">
          <GlassCard className="p-6">
            <div className="flex flex-wrap gap-4 items-center">
              <IconBadge variant="primary"><Sparkles className="w-5 h-5" /></IconBadge>
              <IconBadge variant="secondary"><Palette className="w-5 h-5" /></IconBadge>
              <IconBadge variant="accent"><Zap className="w-5 h-5" /></IconBadge>
              <IconBadge variant="success"><Check className="w-5 h-5" /></IconBadge>
              <IconBadge variant="warning"><Eye className="w-5 h-5" /></IconBadge>
              <GradientIconBadge><Sparkles className="w-5 h-5" /></GradientIconBadge>
              <IconBadge size="lg" variant="gradient" rounded="full"><Github className="w-6 h-6" /></IconBadge>
            </div>
          </GlassCard>
        </SubSection>

        <SubSection title="Form Elements">
          <div className="grid md:grid-cols-2 gap-4">
            <GlassCard className="p-6 space-y-4">
              <div>
                <Label htmlFor="ds-input">Input Field</Label>
                <Input id="ds-input" placeholder="Enter your name" className="mt-2" />
              </div>
              <div>
                <Label htmlFor="ds-textarea">Textarea</Label>
                <Textarea id="ds-textarea" placeholder="Write something..." className="mt-2" />
              </div>
            </GlassCard>
            <GlassCard className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="ds-switch">Toggle Switch</Label>
                <Switch checked={switchOn} onCheckedChange={setSwitchOn} />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="ds-switch2">Disabled Toggle</Label>
                <Switch checked={false} onCheckedChange={() => {}} disabled />
              </div>
            </GlassCard>
          </div>
        </SubSection>

        <SubSection title="Stat Cards (Dashboard Widgets)">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Total Views" value="12.4K" icon={Eye} trend={{ value: '+12%', up: true }} accent="primary" />
            <StatCard label="AI Generations" value="847" icon={Zap} trend={{ value: '+34%', up: true }} accent="accent" />
            <StatCard label="Projects" value="23" icon={Boxes} trend={{ value: '+3', up: true }} accent="secondary" />
            <StatCard label="Bounce Rate" value="42%" icon={MousePointerClick} trend={{ value: '-8%', up: false }} accent="warning" />
          </div>
        </SubSection>

        <SubSection title="Skeleton Loaders">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <GlassCard className="p-6 space-y-4">
              <div className="flex items-center gap-3">
                <Skeleton className="w-10 h-10 rounded-lg" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-3 w-1/2" />
                  <Skeleton className="h-2.5 w-1/3" />
                </div>
              </div>
              <SkeletonText lines={3} />
            </GlassCard>
            <SkeletonCard />
            <GlassCard className="p-6 space-y-4">
              <Skeleton className="h-32 w-full rounded-xl" />
              <SkeletonText lines={2} />
            </GlassCard>
          </div>
        </SubSection>
      </Section>

      {/* ── Glassmorphism ── */}
      <Section id="glass" title="Glassmorphism" subtitle="Semi-transparent surfaces with blur, thin borders, and edge highlights">
        <div className="grid sm:grid-cols-3 gap-4">
          <GlassCard variant="subtle" className="p-8 text-center">
            <div className="text-title font-display mb-2">Subtle</div>
            <p className="text-caption text-muted-foreground">35% opacity · 12px blur</p>
          </GlassCard>
          <GlassCard variant="default" className="p-8 text-center">
            <div className="text-title font-display mb-2">Default</div>
            <p className="text-caption text-muted-foreground">55% opacity · 20px blur</p>
          </GlassCard>
          <GlassCard variant="strong" className="p-8 text-center">
            <div className="text-title font-display mb-2">Strong</div>
            <p className="text-caption text-muted-foreground">75% opacity · 28px blur</p>
          </GlassCard>
        </div>
        <SubSection title="Gradient Border Cards">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="gradient-border rounded-xl p-8">
              <div className="text-title font-display mb-2">Gradient Border</div>
              <p className="text-body text-muted-foreground">A subtle gradient border using mask compositing — elegant and performant.</p>
            </div>
            <GlassCard glow="md" className="p-8">
              <div className="text-title font-display mb-2">Glow Card</div>
              <p className="text-body text-muted-foreground">Glass card with a soft primary glow shadow for emphasis.</p>
            </GlassCard>
          </div>
        </SubSection>
      </Section>

      {/* ── Animations ── */}
      <Section id="animations" title="Animations" subtitle="Framer Motion — fade, slide, scale, blur, elastic, floating, scroll reveal">
        <SubSection title="Entrance Animations">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <FadeIn>
              <GlassCard className="p-6 text-center"><div className="text-sm font-semibold">FadeIn</div></GlassCard>
            </FadeIn>
            <SlideUp>
              <GlassCard className="p-6 text-center"><div className="text-sm font-semibold">SlideUp</div></GlassCard>
            </SlideUp>
            <ScaleIn>
              <GlassCard className="p-6 text-center"><div className="text-sm font-semibold">ScaleIn</div></GlassCard>
            </ScaleIn>
            <BlurIn>
              <GlassCard className="p-6 text-center"><div className="text-sm font-semibold">BlurIn</div></GlassCard>
            </BlurIn>
          </div>
        </SubSection>
        <SubSection title="Continuous Animations">
          <div className="grid sm:grid-cols-3 gap-4">
            <GlassCard className="p-6 text-center animate-float">
              <div className="text-sm font-semibold">Float</div>
              <p className="text-xs text-muted-foreground mt-1">6s infinite</p>
            </GlassCard>
            <GlassCard className="p-6 text-center pulse-glow">
              <div className="text-sm font-semibold">Pulse Glow</div>
              <p className="text-xs text-muted-foreground mt-1">3s infinite</p>
            </GlassCard>
            <GlassCard className="p-6 text-center animate-spin-slow">
              <div className="text-sm font-semibold">Spin Slow</div>
              <p className="text-xs text-muted-foreground mt-1">20s linear</p>
            </GlassCard>
          </div>
        </SubSection>
        <SubSection title="Scroll Reveal & Stagger">
          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {['01', '02', '03', '04'].map((n) => (
              <StaggerItem key={n}>
                <GlassCard className="p-6 text-center" hover>
                  <div className="text-2xl font-bold gradient-text mb-2">{n}</div>
                  <div className="text-xs text-muted-foreground">Staggered reveal</div>
                </GlassCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </SubSection>
        <SubSection title="Floating Element">
          <div className="flex justify-center py-8">
            <Floating>
              <div className="gradient-primary w-20 h-20 rounded-2xl glow-md flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
            </Floating>
          </div>
        </SubSection>
      </Section>

      {/* ── 3D Experience ── */}
      <Section id="3d" title="3D Experience" subtitle="React Three Fiber — glass spheres, cubes, particles, AI orb — lazy loaded, elegant">
        <div className="grid lg:grid-cols-2 gap-6">
          <GlassCard className="p-2 overflow-hidden">
            <div className="h-[300px] relative">
              <LazyHeroLaptop className="w-full h-full" />
            </div>
            <div className="p-4">
              <div className="text-sm font-semibold">Hero Scene</div>
              <p className="text-xs text-muted-foreground mt-1">Floating glass spheres, cubes, and particle field</p>
            </div>
          </GlassCard>
          <GlassCard className="p-2 overflow-hidden">
            <div className="h-[300px] relative">
              <LazyAIBrain className="w-full h-full" />
            </div>
            <div className="p-4">
              <div className="text-sm font-semibold">AI Orb Scene</div>
              <p className="text-xs text-muted-foreground mt-1">Pulsing AI brain with wireframe shell</p>
            </div>
          </GlassCard>
        </div>
        <div className="grid lg:grid-cols-2 gap-6 mt-6">
          <GlassCard className="p-2 overflow-hidden">
            <div className="h-[250px] relative">
              <LazyParticleBackground className="w-full h-full" />
            </div>
            <div className="p-4">
              <div className="text-sm font-semibold">Particle Field</div>
              <p className="text-xs text-muted-foreground mt-1">Ambient floating particles for backgrounds</p>
            </div>
          </GlassCard>
          <GlassCard className="p-2 overflow-hidden">
            <div className="h-[250px] relative">
              <LazyHeroLaptop className="w-full h-full" />
            </div>
            <div className="p-4">
              <div className="text-sm font-semibold">Floating Card Scene</div>
              <p className="text-xs text-muted-foreground mt-1">Small glass shapes for card backgrounds</p>
            </div>
          </GlassCard>
        </div>
      </Section>

      {/* ── Footer ── */}
      <footer className="relative border-t border-border/40 mt-24">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center glow-sm">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="font-display font-bold">Patel Portfolio AI</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Design System v1.0 — Premium · Futuristic · AI-first
            </p>
            <Link href="/">
              <Button variant="ghost" size="sm">
                Back to app <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ── Section wrapper ── */
function Section({ id, title, subtitle, children }: { id: string; title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <section id={id} className="relative max-w-7xl mx-auto px-6 py-20 scroll-mt-20">
      <SlideUp>
        <div className="mb-10">
          <div className="text-overline text-primary mb-3">{title}</div>
          <h2 className="text-title font-display">{title}</h2>
          <p className="text-body text-muted-foreground mt-2 max-w-2xl">{subtitle}</p>
        </div>
      </SlideUp>
      <StaggerContainer stagger={0.05} className="space-y-8">
        {children}
      </StaggerContainer>
    </section>
  );
}

/* ── Subsection wrapper ── */
function SubSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <StaggerItem>
      <div>
        <h3 className="text-sm font-semibold text-muted-foreground mb-4 uppercase tracking-wider">{title}</h3>
        {children}
      </div>
    </StaggerItem>
  );
}
