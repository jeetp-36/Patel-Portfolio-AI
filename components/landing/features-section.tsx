'use client';

import { motion } from 'framer-motion';
import {
  Zap, FileText, MousePointer2, PenLine, Newspaper, Eye,
  BarChart3, Globe2, Smartphone, Monitor, ShieldCheck, Cloud,
} from 'lucide-react';
import { GlassCard } from '@/components/ui/glass-card';
import { GradientText } from '@/components/ui/gradient';
import { IconBadge } from '@/components/ui/icon-badge';
import { ScrollReveal, StaggerContainer, StaggerItem } from '@/components/motion/motion-components';

type Accent = 'primary' | 'secondary' | 'accent' | 'success';

const features: { icon: React.ElementType; title: string; desc: string; accent: Accent }[] = [
  { icon: Zap,            title: 'AI Portfolio Builder',       desc: 'Generate a complete portfolio from your GitHub, LinkedIn, or a simple prompt — in seconds.',        accent: 'primary'   },
  { icon: FileText,       title: 'Resume Builder',             desc: 'Drag-and-drop resume editor with ATS-friendly templates and live preview.',                          accent: 'secondary' },
  { icon: MousePointer2,  title: 'Drag & Drop Editor',         desc: 'Visually arrange every section, project, and skill block with real-time updates.',                   accent: 'accent'    },
  { icon: PenLine,        title: 'AI Resume Writer',           desc: 'AI tailors your resume to each job description with keyword optimization.',                          accent: 'primary'   },
  { icon: Newspaper,      title: 'AI Blog Generator',          desc: 'Turn rough notes into polished, SEO-ready blog posts with one click.',                               accent: 'secondary' },
  { icon: Eye,            title: 'AI Portfolio Review',        desc: 'Get instant AI feedback on design, content clarity, and impact.',                                    accent: 'accent'    },
  { icon: BarChart3,      title: 'Dashboard Analytics',        desc: 'Real-time visitor tracking, engagement metrics, and AI-powered insights.',                           accent: 'success'   },
  { icon: Globe2,         title: 'Custom Domains',             desc: 'Connect your own domain with automatic SSL and edge-optimised delivery.',                            accent: 'primary'   },
  { icon: Smartphone,     title: 'Mobile App',                 desc: 'Manage your portfolio on the go with native iOS and Android apps.',                                  accent: 'secondary' },
  { icon: Monitor,        title: 'Desktop App',                desc: 'Full-featured desktop experience for macOS, Windows, and Linux.',                                    accent: 'accent'    },
  { icon: ShieldCheck,    title: 'Secure Authentication',      desc: 'Bank-grade encryption with OAuth, 2FA, and session management.',                                     accent: 'success'   },
  { icon: Cloud,          title: 'Cloud Storage',              desc: 'Unlimited file and image hosting with global CDN distribution.',                                     accent: 'primary'   },
];

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="relative z-10 max-w-7xl mx-auto px-6 py-24 lg:py-32 scroll-mt-20"
    >
      {/* Section header */}
      <ScrollReveal className="text-center mb-16">
        <p className="text-overline text-primary mb-3">Features</p>
        <h2 className="text-display font-display mb-4">
          Everything you need to <GradientText>stand out</GradientText>
        </h2>
        <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto">
          Twelve powerful tools — from AI content generation to global analytics — all in one
          beautifully designed platform.
        </p>
      </ScrollReveal>

      {/* Cards grid */}
      <StaggerContainer
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        stagger={0.06}
      >
        {features.map((f) => (
          <StaggerItem key={f.title}>
            <motion.div
              whileHover={{ y: -6, transition: { type: 'spring', stiffness: 260, damping: 20 } }}
              whileTap={{ scale: 0.98 }}
              className="h-full"
            >
              <GlassCard className="p-6 h-full group cursor-default">
                <div className="flex items-start gap-4">
                  <IconBadge
                    variant={f.accent}
                    size="lg"
                    rounded="xl"
                    className="shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                  >
                    <f.icon className="w-5 h-5" />
                  </IconBadge>
                  <div>
                    <h3 className="font-display font-semibold text-base mb-1.5 leading-tight">
                      {f.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                  </div>
                </div>
                {/* subtle hover divider */}
                <div className="mt-4 h-px bg-gradient-to-r from-transparent via-border/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </GlassCard>
            </motion.div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  );
}
