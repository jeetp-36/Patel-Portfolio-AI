'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check, Sparkles, Building2, Crown, Rocket, Gift,
  CreditCard, Wallet, Smartphone, Building, Landmark, Globe2,
} from 'lucide-react';
import { GlassCard } from '@/components/ui/glass-card';
import { GradientText, GlowOrb } from '@/components/ui/gradient';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { ScrollReveal, StaggerContainer, StaggerItem } from '@/components/motion/motion-components';

type Accent = 'primary' | 'secondary' | 'accent' | 'success';

const plans = [
  {
    name: 'Free',
    icon: Gift,
    monthly: 0,
    yearly: 0,
    description: 'Perfect for getting started with your first AI portfolio.',
    features: [
      '1 portfolio site',
      'AI Portfolio Builder (5 uses/mo)',
      'Basic templates',
      'Community support',
      'patelportfolio.ai subdomain',
    ],
    cta: 'Start for Free',
    popular: false,
    accent: 'accent' as Accent,
  },
  {
    name: 'Pro',
    icon: Rocket,
    monthly: 19,
    yearly: 15,
    description: 'For developers who want AI superpowers and custom branding.',
    features: [
      '5 portfolio sites',
      'Unlimited AI generation',
      'All premium templates',
      'Custom domain',
      'Resume builder + AI writer',
      'Analytics dashboard',
      'Priority support',
    ],
    cta: 'Get Pro',
    popular: true,
    accent: 'primary' as Accent,
  },
  {
    name: 'Business',
    icon: Building2,
    monthly: 49,
    yearly: 39,
    description: 'For teams and agencies managing multiple portfolios.',
    features: [
      '25 portfolio sites',
      'Everything in Pro',
      'Team collaboration',
      'AI blog generator',
      'White-label branding',
      'Advanced analytics',
      'API access',
    ],
    cta: 'Get Business',
    popular: false,
    accent: 'secondary' as Accent,
  },
  {
    name: 'Enterprise',
    icon: Crown,
    monthly: 149,
    yearly: 119,
    description: 'Unlimited everything with dedicated support and SLA.',
    features: [
      'Unlimited sites',
      'Everything in Business',
      'Dedicated account manager',
      'Custom integrations',
      'SSO + SAML',
      '99.9% uptime SLA',
      'On-premise option',
    ],
    cta: 'Contact Sales',
    popular: false,
    accent: 'success' as Accent,
  },
];

const accentText: Record<Accent, string> = {
  primary:   'text-primary',
  secondary: 'text-secondary-c',
  accent:    'text-accent-c',
  success:   'text-success',
};

const accentBg: Record<Accent, string> = {
  primary:   'bg-primary/10',
  secondary: 'bg-secondary/10',
  accent:    'bg-accent/10',
  success:   'bg-success/10',
};

const intlMethods = [
  { name: 'Stripe',      icon: CreditCard },
  { name: 'PayPal',      icon: Wallet     },
  { name: 'Apple Pay',   icon: Smartphone },
  { name: 'Google Pay',  icon: Smartphone },
];

const indiaMethods = [
  { name: 'Razorpay',           icon: CreditCard },
  { name: 'UPI',                icon: Smartphone },
  { name: 'PhonePe',            icon: Smartphone },
  { name: 'Paytm',              icon: Wallet     },
  { name: 'Credit/Debit Cards', icon: CreditCard },
  { name: 'Net Banking',        icon: Landmark   },
];

const faqs = [
  {
    q: 'Can I switch plans anytime?',
    a: 'Yes — upgrade or downgrade at any time. Changes take effect immediately and we prorate the billing difference automatically.',
  },
  {
    q: 'Is there a free trial?',
    a: 'The Free plan is free forever with no credit card required. Pro and Business plans include a 14-day money-back guarantee.',
  },
  {
    q: 'How does AI content generation work?',
    a: 'Our AI analyses your projects, skills, and experience to write compelling descriptions, resumes, and blog posts. You can edit everything it produces.',
  },
  {
    q: 'Can I use my own domain?',
    a: 'Yes — Pro, Business, and Enterprise plans support custom domains with automatic SSL and edge-optimised CDN delivery.',
  },
  {
    q: 'Do you offer student discounts?',
    a: 'Yes, students get 50% off any paid plan with a valid .edu email. Contact support to claim.',
  },
  {
    q: 'What payment methods are supported?',
    a: 'Globally: Stripe, PayPal, Apple Pay, Google Pay. In India: Razorpay, UPI, PhonePe, Paytm, Credit/Debit Cards, Net Banking.',
  },
  {
    q: 'Can I cancel my subscription?',
    a: 'Absolutely — cancel anytime from your dashboard. You keep access until the end of the current billing period.',
  },
  {
    q: 'Is my data secure?',
    a: 'We use AES-256 encryption, SOC 2 compliant infrastructure, and support 2FA. Your data is never sold or shared with third parties.',
  },
];

export function PricingSection() {
  const [yearly, setYearly] = useState(false);

  return (
    <section
      id="pricing"
      className="relative z-10 max-w-7xl mx-auto px-6 py-24 lg:py-32 scroll-mt-20"
    >
      {/* Header */}
      <ScrollReveal className="text-center mb-12">
        <p className="text-overline text-primary mb-3">Pricing</p>
        <h2 className="text-display font-display mb-4">
          Simple, <GradientText>transparent</GradientText> pricing
        </h2>
        <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto mb-8">
          Start free, upgrade when you are ready. No hidden fees, cancel anytime.
        </p>

        {/* Billing toggle */}
        <div className="inline-flex items-center gap-3 glass rounded-full px-5 py-2.5">
          <span
            className={`text-sm font-medium transition-colors ${
              !yearly ? 'text-foreground' : 'text-muted-foreground'
            }`}
          >
            Monthly
          </span>
          <Switch checked={yearly} onCheckedChange={setYearly} />
          <span
            className={`text-sm font-medium transition-colors ${
              yearly ? 'text-foreground' : 'text-muted-foreground'
            }`}
          >
            Yearly
          </span>
          <Badge className="ml-1 bg-success/15 text-success border-success/20">Save 20%</Badge>
        </div>
      </ScrollReveal>

      {/* Pricing cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
        {plans.map((plan, i) => (
          <ScrollReveal key={plan.name} delay={i * 0.08}>
            <div className={`relative h-full ${plan.popular ? 'lg:-mt-4' : ''}`}>
              {plan.popular && (
                <>
                  <GlowOrb
                    color="primary"
                    size="md"
                    className="top-0 left-1/2 -translate-x-1/2"
                    opacity={0.07}
                  />
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20">
                    <Badge className="gradient-primary text-white border-none shadow-sm px-3">
                      <Sparkles className="w-3 h-3 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                </>
              )}
              <motion.div
                whileHover={{ y: -8, transition: { type: 'spring', stiffness: 260, damping: 20 } }}
                className="h-full"
              >
                <GlassCard
                  variant={plan.popular ? 'strong' : 'default'}
                  glow={plan.popular ? 'md' : 'none'}
                  className={`p-6 h-full flex flex-col ${plan.popular ? 'border-primary/30' : ''}`}
                >
                  {/* Plan name + icon */}
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={`w-10 h-10 rounded-lg ${accentBg[plan.accent]} flex items-center justify-center`}
                    >
                      <plan.icon className={`w-5 h-5 ${accentText[plan.accent]}`} />
                    </div>
                    <h3 className="font-display font-bold text-lg">{plan.name}</h3>
                  </div>

                  {/* Price */}
                  <div className="mb-4">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-bold font-display tracking-tight">
                        ${yearly ? plan.yearly : plan.monthly}
                      </span>
                      <span className="text-sm text-muted-foreground">/mo</span>
                    </div>
                    {yearly && plan.monthly > 0 ? (
                      <p className="text-xs text-success mt-1">
                        Billed annually — save ${(plan.monthly - plan.yearly) * 12}/yr
                      </p>
                    ) : plan.monthly === 0 ? (
                      <p className="text-xs text-muted-foreground mt-1">Forever free</p>
                    ) : null}
                  </div>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
                    {plan.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2.5 mb-6 flex-1">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm">
                        <Check
                          className={`w-4 h-4 mt-0.5 shrink-0 ${accentText[plan.accent]}`}
                        />
                        <span className="text-foreground/90">{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Button
                    variant={plan.popular ? 'gradient' : 'glass'}
                    size="lg"
                    className={`w-full ${plan.popular ? 'glow-sm' : ''}`}
                  >
                    {plan.cta}
                  </Button>
                </GlassCard>
              </motion.div>
            </div>
          </ScrollReveal>
        ))}
      </div>

      {/* Payment Methods */}
      <ScrollReveal className="mb-20">
        <GlassCard variant="strong" className="p-8">
          <h3 className="font-display font-semibold text-xl text-center mb-2">
            Supported Payment Methods
          </h3>
          <p className="text-sm text-muted-foreground text-center mb-8">
            Pay your way — globally and locally
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {/* International */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Globe2 className="w-4 h-4 text-accent-c" />
                <span className="font-display font-semibold text-xs uppercase tracking-wider text-muted-foreground">
                  International
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {intlMethods.map((m) => (
                  <motion.div
                    key={m.name}
                    whileHover={{ scale: 1.03 }}
                    className="flex items-center gap-2.5 glass rounded-xl px-3 py-3 cursor-default"
                  >
                    <m.icon className="w-4 h-4 text-primary shrink-0" />
                    <span className="text-sm font-medium">{m.name}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* India */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Building className="w-4 h-4 text-primary" />
                <span className="font-display font-semibold text-xs uppercase tracking-wider text-muted-foreground">
                  India
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {indiaMethods.map((m) => (
                  <motion.div
                    key={m.name}
                    whileHover={{ scale: 1.03 }}
                    className="flex items-center gap-2.5 glass rounded-xl px-3 py-3 cursor-default"
                  >
                    <m.icon className="w-4 h-4 text-primary shrink-0" />
                    <span className="text-sm font-medium">{m.name}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </GlassCard>
      </ScrollReveal>

      {/* FAQ */}
      <ScrollReveal>
        <div className="text-center mb-10">
          <p className="text-overline text-primary mb-3">FAQ</p>
          <h3 className="text-display font-display mb-2">
            Frequently asked <GradientText>questions</GradientText>
          </h3>
          <p className="text-body text-muted-foreground">
            Everything you need to know before you start.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible>
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="glass rounded-xl px-5 mb-3 border-b-0"
              >
                <AccordionTrigger className="text-left font-display font-medium text-sm hover:no-underline py-5">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground pb-5 leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </ScrollReveal>
    </section>
  );
}
