'use client';

import { useRef, useMemo } from 'react';
import { motion, useInView } from 'framer-motion';
import { useTheme } from 'next-themes';
import { BarChart, Bar, ResponsiveContainer, XAxis, Tooltip, AreaChart, Area, LineChart, Line, RadialBarChart, RadialBar, PolarAngleAxis } from 'recharts';
import { GlassCard } from '@/components/ui/glass-card';
import { ScrollSlideUp } from '@/components/animations/scroll-animations';
import { cn } from '@/lib/utils';

/* ──────────────────────────────────────────────
   Premium animated chart components
   ────────────────────────────────────────────── */

const chartColors = {
  primary: 'hsl(210, 100%, 50%)',
  secondary: 'hsl(265, 85%, 60%)',
  accent: 'hsl(185, 95%, 50%)',
  success: 'hsl(152, 65%, 45%)',
  warning: 'hsl(38, 90%, 55%)',
};

/* ── Animated Area Chart ── */
interface AreaChartCardProps {
  title: string;
  data: { name: string; value: number }[];
  color?: keyof typeof chartColors;
  className?: string;
  delay?: number;
}

export function AreaChartCard({ title, data, color = 'primary', className, delay = 0 }: AreaChartCardProps) {
  const c = chartColors[color];
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3, once: true });

  return (
    <ScrollSlideUp delay={delay} className={className}>
      <GlassCard className="p-6 h-full" highlight>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold">{title}</h3>
          <div className="w-2 h-2 rounded-full" style={{ background: c, boxShadow: `0 0 8px ${c}` }} />
        </div>
        <div ref={ref} className="h-40 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
              <defs>
                <linearGradient id={`grad-${title}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={c} stopOpacity={0.3} />
                  <stop offset="100%" stopColor={c} stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: 'hsl(230, 10%, 60%)' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: 'hsl(230, 30%, 10%)', border: '1px solid hsl(210, 100%, 50% / 0.2)', borderRadius: '8px', fontSize: 12 }}
                labelStyle={{ color: 'hsl(230, 10%, 70%)' }}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke={c}
                strokeWidth={2}
                fill={`url(#grad-${title})`}
                animationBegin={inView ? 0 : 9999}
                animationDuration={800}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>
    </ScrollSlideUp>
  );
}

/* ── Animated Bar Chart ── */
interface BarChartCardProps {
  title: string;
  data: { name: string; value: number }[];
  color?: keyof typeof chartColors;
  className?: string;
  delay?: number;
}

export function BarChartCard({ title, data, color = 'accent', className, delay = 0 }: BarChartCardProps) {
  const c = chartColors[color];
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3, once: true });

  return (
    <ScrollSlideUp delay={delay} className={className}>
      <GlassCard className="p-6 h-full" highlight>
        <h3 className="text-sm font-semibold mb-4">{title}</h3>
        <div ref={ref} className="h-40 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: 'hsl(230, 10%, 60%)' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: 'hsl(230, 30%, 10%)', border: '1px solid hsl(210, 100%, 50% / 0.2)', borderRadius: '8px', fontSize: 12 }}
                cursor={{ fill: 'hsl(210, 100%, 50% / 0.05)' }}
              />
              <Bar
                dataKey="value"
                fill={c}
                radius={[4, 4, 0, 0]}
                animationBegin={inView ? 0 : 9999}
                animationDuration={800}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>
    </ScrollSlideUp>
  );
}

/* ── Radial Progress Chart ── */
interface RadialProgressCardProps {
  title: string;
  value: number;
  label?: string;
  color?: keyof typeof chartColors;
  className?: string;
  delay?: number;
}

export function RadialProgressCard({ title, value, label = '', color = 'primary', className, delay = 0 }: RadialProgressCardProps) {
  const c = chartColors[color];
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3, once: true });
  const data = [{ name: title, value, fill: c }];

  return (
    <ScrollSlideUp delay={delay} className={className}>
      <GlassCard className="p-6 h-full flex flex-col items-center" highlight>
        <h3 className="text-sm font-semibold mb-2 self-start">{title}</h3>
        <div ref={ref} className="h-36 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart data={data} innerRadius="65%" outerRadius="100%" startAngle={90} endAngle={-270}>
              <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
              <RadialBar
                dataKey="value"
                cornerRadius={8}
                background={{ fill: 'hsl(230, 20%, 15%)' }}
                animationBegin={inView ? 0 : 9999}
                animationDuration={1000}
              />
            </RadialBarChart>
          </ResponsiveContainer>
        </div>
        <div className="text-center -mt-20 relative z-10">
          <motion.div
            className="text-2xl font-display font-bold"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.3 }}
          >
            {value}%
          </motion.div>
          {label && <div className="text-xs text-muted-foreground mt-1">{label}</div>}
        </div>
      </GlassCard>
    </ScrollSlideUp>
  );
}

/* ── Animated Line Chart ── */
interface LineChartCardProps {
  title: string;
  data: { name: string; value: number }[];
  color?: keyof typeof chartColors;
  className?: string;
  delay?: number;
}

export function LineChartCard({ title, data, color = 'success', className, delay = 0 }: LineChartCardProps) {
  const c = chartColors[color];
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3, once: true });

  return (
    <ScrollSlideUp delay={delay} className={className}>
      <GlassCard className="p-6 h-full" highlight>
        <h3 className="text-sm font-semibold mb-4">{title}</h3>
        <div ref={ref} className="h-40 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: 'hsl(230, 10%, 60%)' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: 'hsl(230, 30%, 10%)', border: '1px solid hsl(210, 100%, 50% / 0.2)', borderRadius: '8px', fontSize: 12 }}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke={c}
                strokeWidth={2}
                dot={{ fill: c, r: 3 }}
                activeDot={{ r: 5 }}
                animationBegin={inView ? 0 : 9999}
                animationDuration={800}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>
    </ScrollSlideUp>
  );
}

/* ── Floating Analytics Card (3D tilt + float) ── */
interface FloatingStatCardProps {
  label: string;
  value: string | number;
  icon: React.ComponentType<{ className?: string }>;
  trend?: { value: string; up: boolean };
  accent?: 'primary' | 'secondary' | 'accent' | 'success';
  delay?: number;
  className?: string;
}

const accentMap = {
  primary: { text: 'text-primary', bg: 'bg-primary/10', glow: 'glow-sm' },
  secondary: { text: 'text-secondary-c', bg: 'bg-secondary/10', glow: '' },
  accent: { text: 'text-accent-c', bg: 'bg-accent/10', glow: '' },
  success: { text: 'text-success', bg: 'bg-success/10', glow: '' },
};

export function FloatingStatCard({ label, value, icon: Icon, trend, accent = 'primary', delay = 0, className }: FloatingStatCardProps) {
  const a = accentMap[accent];
  return (
    <ScrollSlideUp delay={delay} className={className}>
      <motion.div
        className={cn('glass glass-highlight rounded-xl p-5 relative overflow-hidden', a.glow, className)}
        whileHover={{ y: -6, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
        whileTap={{ scale: 0.98 }}
      >
        <div className="flex items-start justify-between mb-3">
          <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center', a.bg)}>
            <Icon className={cn('w-5 h-5', a.text)} />
          </div>
          {trend && (
            <div className={cn('text-xs font-medium', trend.up ? 'text-success' : 'text-destructive')}>
              {trend.up ? '↑' : '↓'} {trend.value}
            </div>
          )}
        </div>
        <div className="text-2xl font-display font-bold">{value}</div>
        <div className="text-xs text-muted-foreground mt-1">{label}</div>
      </motion.div>
    </ScrollSlideUp>
  );
}
