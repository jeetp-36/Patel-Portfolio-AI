'use client';

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { GlassCard } from '@/components/ui/glass-card';
import { IconBadge } from '@/components/ui/icon-badge';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollSlideUp } from '@/components/animations/scroll-animations';
import { cn } from '@/lib/utils';
import { Sparkles, TrendingUp, Zap, Brain, ArrowUpRight, Lightbulb, CheckCircle2, Circle, Send, Bot } from 'lucide-react';

/* ──────────────────────────────────────────────
   Premium dashboard widgets
   ────────────────────────────────────────────── */

/* ── Completion Checklist Widget ── */
interface CompletionItem {
  label: string;
  done: boolean;
  tip?: string;
}

export function CompletionWidget({ items, delay = 0 }: { items: CompletionItem[]; delay?: number }) {
  const doneCount = items.filter((i) => i.done).length;
  const pct = Math.round((doneCount / items.length) * 100);

  return (
    <ScrollSlideUp delay={delay}>
      <GlassCard className="p-6" highlight>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" />
            Portfolio Completion
          </h3>
          <Badge variant="glass">{pct}%</Badge>
        </div>
        {/* Progress bar */}
        <div className="h-2 rounded-full bg-card/40 overflow-hidden mb-5">
          <motion.div
            className="h-full rounded-full gradient-primary glow-sm"
            initial={{ width: 0 }}
            whileInView={{ width: `${pct}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
        {/* Checklist */}
        <div className="grid grid-cols-2 gap-2">
          {items.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03 }}
              className="flex items-center gap-2"
            >
              {item.done ? (
                <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0" />
              ) : (
                <Circle className="w-4 h-4 text-muted-foreground/40 flex-shrink-0" />
              )}
              <span className={cn('text-xs', item.done ? 'text-muted-foreground line-through' : 'text-foreground')}>{item.label}</span>
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </ScrollSlideUp>
  );
}

/* ── AI Assistant Widget ── */
interface ChatMessage { role: 'user' | 'ai'; text: string }

export function AIAssistantWidget({ delay = 0 }: { delay?: number }) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'ai', text: "Hi! I'm your AI assistant. Ask me about improving your portfolio." },
  ]);
  const [input, setInput] = useState('');
  const ref = useRef<HTMLDivElement>(null);

  function send() {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages((m) => [...m, { role: 'user', text: userMsg }]);
    setInput('');
    // Canned AI reply
    setTimeout(() => {
      const replies = [
        'Great question! I recommend adding more detail to your project descriptions.',
        'Your portfolio is looking good. Consider adding a blog section to increase engagement.',
        'I can help you optimize your resume. Try the Resume Builder for AI-powered suggestions.',
        'Your most viewed project is getting attention. Consider adding a live demo link.',
      ];
      setMessages((m) => [...m, { role: 'ai', text: replies[Math.floor(Math.random() * replies.length)] }]);
    }, 800);
  }

  return (
    <ScrollSlideUp delay={delay}>
      <GlassCard className="p-6 flex flex-col" highlight>
        <div className="flex items-center gap-2 mb-4">
          <IconBadge variant="gradient" size="sm"><Bot className="w-4 h-4" /></IconBadge>
          <h3 className="text-sm font-semibold">AI Assistant</h3>
          <Badge variant="glass" className="ml-auto">Online</Badge>
        </div>
        <div ref={ref} className="h-64 overflow-y-auto space-y-3 mb-4 pr-1">
          <AnimatePresence>
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn('flex', msg.role === 'user' ? 'justify-end' : 'justify-start')}
              >
                <div className={cn(
                  'max-w-[80%] rounded-lg px-3 py-2 text-xs',
                  msg.role === 'user' ? 'gradient-primary text-white' : 'glass text-foreground',
                )}>
                  {msg.text}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && send()}
            placeholder="Ask AI..."
            className="flex-1 glass rounded-lg px-3 py-2 text-xs focus:outline-none"
          />
          <Button size="sm" variant="gradient" onClick={send} className="px-3">
            <Send className="w-3.5 h-3.5" />
          </Button>
        </div>
      </GlassCard>
    </ScrollSlideUp>
  );
}

/* ── Recent Activity Widget ── */
interface ActivityItem {
  id: string;
  type: string;
  description: string;
  timestamp: string;
}

export function ActivityWidget({ items, delay = 0 }: { items: ActivityItem[]; delay?: number }) {
  const dotColor: Record<string, string> = {
    view: 'bg-primary',
    click: 'bg-accent-c',
    update: 'bg-success',
    publish: 'bg-secondary-c',
  };

  return (
    <ScrollSlideUp delay={delay}>
      <GlassCard className="p-6" highlight>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold">Recent Activity</h3>
          <TrendingUp className="w-4 h-4 text-muted-foreground" />
        </div>
        <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
          {items.length === 0 && <p className="text-xs text-muted-foreground text-center py-8">No activity yet</p>}
          {items.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="flex items-start gap-3"
            >
              <div className={cn('w-2 h-2 rounded-full mt-1.5 flex-shrink-0', dotColor[item.type] || 'bg-muted-foreground')} />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-foreground truncate">{item.description}</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">{item.timestamp}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </ScrollSlideUp>
  );
}

/* ── Quick Actions Widget ── */
interface QuickAction {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  href?: string;
  onClick?: () => void;
  accent?: 'primary' | 'secondary' | 'accent' | 'success';
}

export function QuickActionsWidget({ actions, delay = 0 }: { actions: QuickAction[]; delay?: number }) {
  const accentBg = {
    primary: 'bg-primary/10 text-primary',
    secondary: 'bg-secondary/10 text-secondary-c',
    accent: 'bg-accent/10 text-accent-c',
    success: 'bg-success/10 text-success',
  };

  return (
    <ScrollSlideUp delay={delay}>
      <GlassCard className="p-6" highlight>
        <h3 className="text-sm font-semibold mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-3">
          {actions.map((action, i) => (
            <motion.button
              key={action.label}
              onClick={action.onClick}
              whileHover={{ y: -3, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
              whileTap={{ scale: 0.97 }}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-lg p-4 flex flex-col items-center gap-2 text-center hover:border-primary/20 transition-colors"
            >
              <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center', accentBg[action.accent || 'primary'])}>
                <action.icon className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium">{action.label}</span>
            </motion.button>
          ))}
        </div>
      </GlassCard>
    </ScrollSlideUp>
  );
}

/* ── Suggested Improvements Widget ── */
export function SuggestionsWidget({ suggestions, delay = 0 }: { suggestions: { title: string; tip: string }[]; delay?: number }) {
  return (
    <ScrollSlideUp delay={delay}>
      <GlassCard className="p-6" highlight>
        <div className="flex items-center gap-2 mb-4">
          <Lightbulb className="w-4 h-4 text-warning" />
          <h3 className="text-sm font-semibold">AI Suggestions</h3>
        </div>
        <div className="space-y-3">
          {suggestions.length === 0 && <p className="text-xs text-muted-foreground text-center py-4">No suggestions — your portfolio is complete!</p>}
          {suggestions.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass-subtle rounded-lg p-3"
            >
              <div className="flex items-center gap-2 mb-1">
                <ArrowUpRight className="w-3.5 h-3.5 text-primary" />
                <span className="text-xs font-semibold">{s.title}</span>
              </div>
              <p className="text-xs text-muted-foreground">{s.tip}</p>
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </ScrollSlideUp>
  );
}
