'use client';

import { forwardRef, type HTMLAttributes } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatCardProps extends HTMLAttributes<HTMLDivElement> {
  label: string;
  value: string | number;
  icon?: LucideIcon;
  trend?: { value: string; up: boolean };
  accent?: 'primary' | 'secondary' | 'accent' | 'success' | 'warning';
  delay?: number;
}

const accentMap = {
  primary: { text: 'text-primary', bg: 'bg-primary/10', glow: 'glow-sm' },
  secondary: { text: 'text-secondary', bg: 'bg-secondary/10', glow: 'glow-secondary' },
  accent: { text: 'text-accent-c', bg: 'bg-accent/10', glow: 'glow-accent' },
  success: { text: 'text-success', bg: 'bg-success/10', glow: 'glow-success' },
  warning: { text: 'text-warning', bg: 'bg-warning/10', glow: 'glow-warning' },
};

export const StatCard = forwardRef<HTMLDivElement, StatCardProps>(
  ({ label, value, icon: Icon, trend, accent = 'primary', delay = 0, className, ...props }, ref) => {
    const a = accentMap[accent];
    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1], delay }}
        whileHover={{ y: -4, transition: { type: 'spring', stiffness: 260, damping: 20 } }}
        className={cn(
          'glass glass-highlight rounded-xl p-5 flex flex-col gap-3 cursor-default',
          className,
        )}
        {...(props as any)}
      >
        <div className="flex items-start justify-between">
          {Icon && (
            <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center', a.bg)}>
              <Icon className={cn('w-5 h-5', a.text)} />
            </div>
          )}
          {trend && (
            <div
              className={cn(
                'flex items-center gap-1 text-xs font-medium',
                trend.up ? 'text-success' : 'text-destructive',
              )}
            >
              {trend.up ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
              {trend.value}
            </div>
          )}
        </div>
        <div>
          <div className="text-2xl font-bold font-display tracking-tight">{value}</div>
          <div className="text-sm text-muted-foreground mt-0.5">{label}</div>
        </div>
      </motion.div>
    );
  },
);
StatCard.displayName = 'StatCard';

/* ── MiniStat — compact stat display for dashboards ── */
interface MiniStatProps {
  label: string;
  value: string | number;
  icon?: LucideIcon;
  accent?: 'primary' | 'secondary' | 'accent' | 'success' | 'warning';
}

export function MiniStat({ label, value, icon: Icon, accent = 'primary' }: MiniStatProps) {
  const a = accentMap[accent];
  return (
    <div className="flex items-center gap-3">
      {Icon && (
        <div className={cn('w-9 h-9 rounded-lg flex items-center justify-center shrink-0', a.bg)}>
          <Icon className={cn('w-4 h-4', a.text)} />
        </div>
      )}
      <div className="min-w-0">
        <div className="text-lg font-semibold font-display truncate">{value}</div>
        <div className="text-xs text-muted-foreground truncate">{label}</div>
      </div>
    </div>
  );
}
