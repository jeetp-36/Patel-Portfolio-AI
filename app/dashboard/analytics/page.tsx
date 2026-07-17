'use client';

import { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Eye,
  MousePointerClick,
  TrendingUp,
  Globe,
  Download,
  Mail,
  MapPin,
  Users,
  FileText,
  Smartphone,
  Monitor,
  Tablet,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/lib/auth-context';
import { supabase, type AnalyticsEvent, type Portfolio } from '@/lib/supabase';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';

const CHART_COLORS = ['hsl(199, 89%, 58%)', 'hsl(160, 84%, 52%)', 'hsl(280, 70%, 65%)', 'hsl(30, 90%, 60%)', 'hsl(340, 75%, 60%)'];
const DEVICE_ICONS: Record<string, typeof Monitor> = { desktop: Monitor, mobile: Smartphone, tablet: Tablet };

export default function AnalyticsPage() {
  const { user } = useAuth();
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null);
  const [events, setEvents] = useState<AnalyticsEvent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const { data: pf } = await supabase
        .from('portfolios')
        .select('*')
        .eq('user_id', user.id)
        .maybeSingle();
      if (pf) {
        setPortfolio(pf as Portfolio);
        const { data } = await supabase
          .from('analytics_events')
          .select('*')
          .eq('portfolio_id', pf.id)
          .order('created_at', { ascending: true })
          .limit(1000);
        setEvents(data as AnalyticsEvent[]);
      }
      setLoading(false);
    })();
  }, [user]);

  const viewsOverTime = useMemo(() => {
    const days: Record<string, { date: string; views: number; clicks: number; downloads: number; contacts: number }> = {};
    const now = new Date();
    for (let i = 29; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      days[key] = { date: key, views: 0, clicks: 0, downloads: 0, contacts: 0 };
    }
    events.forEach((e) => {
      const key = new Date(e.created_at).toISOString().slice(0, 10);
      if (days[key]) {
        if (e.event_type === 'view') days[key].views++;
        else if (e.event_type === 'click') days[key].clicks++;
        else if (e.event_type === 'resume_download') days[key].downloads++;
        else if (e.event_type === 'contact_submit') days[key].contacts++;
      }
    });
    return Object.values(days).map((d) => ({
      ...d,
      date: new Date(d.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
    }));
  }, [events]);

  const deviceBreakdown = useMemo(() => {
    const counts: Record<string, number> = {};
    events.forEach((e) => {
      const d = e.device || 'unknown';
      counts[d] = (counts[d] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [events]);

  const countryBreakdown = useMemo(() => {
    const counts: Record<string, number> = {};
    events.forEach((e) => {
      const c = e.country || 'Unknown';
      counts[c] = (counts[c] || 0) + 1;
    });
    return Object.entries(counts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 8);
  }, [events]);

  const trafficSources = useMemo(() => {
    const counts: Record<string, number> = {};
    events.forEach((e) => {
      const r = e.referrer || 'Direct';
      const source = r === '' || r === 'direct' ? 'Direct' : r.includes('google') ? 'Google' : r.includes('linkedin') ? 'LinkedIn' : r.includes('twitter') || r.includes('x.com') ? 'X/Twitter' : r.includes('github') ? 'GitHub' : r;
      counts[source] = (counts[source] || 0) + 1;
    });
    return Object.entries(counts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 6);
  }, [events]);

  const totalViews = events.filter((e) => e.event_type === 'view').length;
  const totalClicks = events.filter((e) => e.event_type === 'click').length;
  const totalDownloads = events.filter((e) => e.event_type === 'resume_download').length;
  const totalContacts = events.filter((e) => e.event_type === 'contact_submit').length;
  const uniqueVisitors = new Set(events.map((e) => e.visitor_id).filter(Boolean)).size;
  const uniqueDays = new Set(events.map((e) => new Date(e.created_at).toISOString().slice(0, 10))).size;
  const avgPerDay = uniqueDays > 0 ? Math.round(totalViews / uniqueDays) : 0;

  const stats = [
    { label: 'Total Views', value: totalViews, icon: Eye, color: 'text-chart-1' },
    { label: 'Unique Visitors', value: uniqueVisitors, icon: Users, color: 'text-chart-2' },
    { label: 'Resume Downloads', value: totalDownloads, icon: Download, color: 'text-chart-3' },
    { label: 'Contact Submits', value: totalContacts, icon: Mail, color: 'text-chart-5' },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold tracking-tight">Analytics</h1>
        <p className="text-muted-foreground mt-1">Understand how visitors interact with your portfolio.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.08 }}>
            <Card className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{s.label}</p>
                  <p className="font-display text-3xl font-bold mt-2">{s.value}</p>
                </div>
                <div className={`p-2.5 rounded-xl bg-muted/50 ${s.color}`}>
                  <s.icon className="w-5 h-5" />
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Views over time */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}>
        <Card className="p-6">
          <h2 className="font-display text-xl font-semibold mb-6">Traffic Overview (30 days)</h2>
          {events.length === 0 ? (
            <div className="h-64 flex items-center justify-center text-muted-foreground text-sm">
              No analytics data yet. Publish your portfolio to start tracking.
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={viewsOverTime}>
                <defs>
                  <linearGradient id="grad-views" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={CHART_COLORS[0]} stopOpacity={0.4} />
                    <stop offset="95%" stopColor={CHART_COLORS[0]} stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="grad-clicks" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={CHART_COLORS[1]} stopOpacity={0.4} />
                    <stop offset="95%" stopColor={CHART_COLORS[1]} stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="grad-downloads" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={CHART_COLORS[2]} stopOpacity={0.4} />
                    <stop offset="95%" stopColor={CHART_COLORS[2]} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 30% 16%)" />
                <XAxis dataKey="date" stroke="hsl(215 20% 65%)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(215 20% 65%)" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: 'hsl(222 47% 7%)', border: '1px solid hsl(222 30% 16%)', borderRadius: '0.5rem', fontSize: '13px' }}
                  labelStyle={{ color: 'hsl(215 20% 65%)' }}
                />
                <Area type="monotone" dataKey="views" stroke={CHART_COLORS[0]} strokeWidth={2} fill="url(#grad-views)" />
                <Area type="monotone" dataKey="clicks" stroke={CHART_COLORS[1]} strokeWidth={2} fill="url(#grad-clicks)" />
                <Area type="monotone" dataKey="downloads" stroke={CHART_COLORS[2]} strokeWidth={2} fill="url(#grad-downloads)" />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </Card>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Device breakdown */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }}>
          <Card className="p-6">
            <h2 className="font-display text-xl font-semibold mb-6">Device Breakdown</h2>
            {deviceBreakdown.length === 0 ? (
              <div className="h-64 flex items-center justify-center text-muted-foreground text-sm">No data available</div>
            ) : (
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie data={deviceBreakdown} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} innerRadius={50} paddingAngle={4}>
                    {deviceBreakdown.map((_, i) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: 'hsl(222 47% 7%)', border: '1px solid hsl(222 30% 16%)', borderRadius: '0.5rem', fontSize: '13px' }} />
                  <Legend formatter={(value) => <span style={{ color: 'hsl(215 20% 65%)', fontSize: '13px' }}>{value}</span>} />
                </PieChart>
              </ResponsiveContainer>
            )}
          </Card>
        </motion.div>

        {/* Traffic Sources */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.5 }}>
          <Card className="p-6">
            <h2 className="font-display text-xl font-semibold mb-6">Traffic Sources</h2>
            {trafficSources.length === 0 ? (
              <div className="h-64 flex items-center justify-center text-muted-foreground text-sm">No referrer data yet</div>
            ) : (
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={trafficSources} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 30% 16%)" horizontal={false} />
                  <XAxis type="number" stroke="hsl(215 20% 65%)" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
                  <YAxis type="category" dataKey="name" stroke="hsl(215 20% 65%)" fontSize={12} tickLine={false} axisLine={false} width={80} />
                  <Tooltip contentStyle={{ backgroundColor: 'hsl(222 47% 7%)', border: '1px solid hsl(222 30% 16%)', borderRadius: '0.5rem', fontSize: '13px' }} cursor={{ fill: 'hsl(222 30% 16% / 0.3)' }} />
                  <Bar dataKey="value" fill={CHART_COLORS[0]} radius={[0, 4, 4, 0]} barSize={20} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </Card>
        </motion.div>
      </div>

      {/* Country breakdown */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.6 }}>
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl bg-primary/10">
              <MapPin className="w-5 h-5 text-primary" />
            </div>
            <h2 className="font-display text-xl font-semibold">Top Countries</h2>
          </div>
          {countryBreakdown.length === 0 ? (
            <div className="h-32 flex items-center justify-center text-muted-foreground text-sm">No country data yet</div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {countryBreakdown.map((c, i) => (
                <div key={c.name} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-muted-foreground">#{i + 1}</span>
                    <span className="text-sm font-medium">{c.name}</span>
                  </div>
                  <Badge variant="secondary">{c.value}</Badge>
                </div>
              ))}
            </div>
          )}
        </Card>
      </motion.div>
    </div>
  );
}
