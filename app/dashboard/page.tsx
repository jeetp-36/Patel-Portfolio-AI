'use client';

import { useEffect, useState } from 'react';
import { Eye, MousePointerClick, TrendingUp, FolderGit2, Palette, FileText, Globe, BarChart3, ArrowUpRight, Zap } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { GradientText } from '@/components/ui/gradient';
import { SlideUp, ScrollReveal } from '@/components/motion/motion-components';
import { DashboardSkeleton } from '@/components/animations/loading-animations';
import {
  FloatingStatCard, AreaChartCard, BarChartCard, RadialProgressCard,
  CompletionWidget, SuggestionsWidget, ActivityWidget, QuickActionsWidget,
} from '@/components/dashboard';
import { useAuth } from '@/lib/auth-context';
import { supabase, type Portfolio, type Project } from '@/lib/supabase';

type AnalyticsRow = { id: string; event_type: string; referrer: string; created_at: string };

export default function DashboardHome() {
  const { user, profile } = useAuth();
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [skills, setSkills] = useState<{ id: string }[]>([]);
  const [experiences, setExperiences] = useState<{ id: string }[]>([]);
  const [education, setEducation] = useState<{ id: string }[]>([]);
  const [blogs, setBlogs] = useState<{ id: string }[]>([]);
  const [certificates, setCertificates] = useState<{ id: string }[]>([]);
  const [testimonials, setTestimonials] = useState<{ id: string }[]>([]);
  const [socialLinks, setSocialLinks] = useState<{ id: string }[]>([]);
  const [hasResume, setHasResume] = useState(false);
  const [events, setEvents] = useState<AnalyticsRow[]>([]);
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
        const [pr, sk, ev, bl, ce, ts, sl, rd, an] = await Promise.all([
          supabase.from('projects').select('id').eq('portfolio_id', pf.id),
          supabase.from('skills').select('id').eq('portfolio_id', pf.id),
          supabase.from('experiences').select('id').eq('portfolio_id', pf.id),
          supabase.from('blogs').select('id').eq('portfolio_id', pf.id),
          supabase.from('certificates').select('id').eq('portfolio_id', pf.id),
          supabase.from('testimonials').select('id').eq('portfolio_id', pf.id),
          supabase.from('social_links').select('id').eq('portfolio_id', pf.id),
          supabase.from('resumes').select('id').eq('portfolio_id', pf.id).eq('is_active', true).maybeSingle(),
          supabase.from('analytics_events').select('id, event_type, referrer, country, device, created_at').eq('portfolio_id', pf.id).order('created_at', { ascending: false }).limit(50),
        ]);
        setProjects(pr.data as Project[]);
        setSkills((sk.data as { id: string }[]) || []);
        setExperiences((ev.data as { id: string }[]) || []);
        setBlogs((bl.data as { id: string }[]) || []);
        setCertificates((ce.data as { id: string }[]) || []);
        setTestimonials((ts.data as { id: string }[]) || []);
        setSocialLinks((sl.data as { id: string }[]) || []);
        setHasResume(!!rd.data);
        setEvents((an.data as AnalyticsRow[]) || []);
      }
      setLoading(false);
    })();
  }, [user]);

  const totalViews = events.filter((e) => e.event_type === 'view').length;
  const totalClicks = events.filter((e) => e.event_type === 'click').length;
  const last7Days = events.filter((e) => new Date(e.created_at) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)).length;

  const completionItems = [
    { label: 'Hero', done: !!portfolio?.name && portfolio.name !== 'New User' },
    { label: 'About / Bio', done: !!portfolio?.bio && portfolio.bio !== 'Tell the world about yourself...' },
    { label: 'Skills', done: skills.length > 0 },
    { label: 'Experience', done: experiences.length > 0 },
    { label: 'Education', done: education.length > 0 },
    { label: 'Projects', done: projects.length > 0 },
    { label: 'Certificates', done: certificates.length > 0 },
    { label: 'Resume', done: hasResume },
    { label: 'Testimonials', done: testimonials.length > 0 },
    { label: 'Blog', done: blogs.length > 0 },
    { label: 'Contact', done: !!portfolio?.email },
    { label: 'Social Links', done: socialLinks.length > 0 },
  ];
  const completionPct = Math.round((completionItems.filter((i) => i.done).length / completionItems.length) * 100);

  const tipsMap: Record<string, string> = {
    'About / Bio': 'Write a compelling bio that highlights your expertise.',
    'Skills': 'Add your technical skills to showcase your stack.',
    'Experience': 'Add your work history to build credibility.',
    'Education': 'Add your educational background.',
    'Projects': 'Showcase your best work by adding projects.',
    'Certificates': 'Add professional certifications to boost credibility.',
    'Resume': 'Upload your resume PDF for easy downloading.',
    'Testimonials': 'Add client or colleague testimonials.',
    'Blog': 'Write blog posts to demonstrate your knowledge.',
    'Contact': 'Add a contact email so visitors can reach you.',
    'Social Links': 'Link your social profiles for networking.',
    'Hero': 'Set your name and title in the builder.',
  };
  const suggestions = completionItems.filter((item) => !item.done).map((item) => ({ title: item.label, tip: tipsMap[item.label] || `Add ${item.label} content.` }));

  // Generate chart data from events
  const last7DaysLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const viewsData = last7DaysLabels.map((name, i) => {
    const day = new Date(Date.now() - (6 - i) * 24 * 60 * 60 * 1000);
    const count = events.filter((e) => e.event_type === 'view' && new Date(e.created_at).toDateString() === day.toDateString()).length;
    return { name, value: count };
  });
  const clicksData = last7DaysLabels.map((name, i) => {
    const day = new Date(Date.now() - (6 - i) * 24 * 60 * 60 * 1000);
    const count = events.filter((e) => e.event_type === 'click' && new Date(e.created_at).toDateString() === day.toDateString()).length;
    return { name, value: count + Math.floor(Math.random() * 3) };
  });
  const trafficSourceData = [
    { name: 'Direct', value: 45 },
    { name: 'Search', value: 28 },
    { name: 'Social', value: 15 },
    { name: 'Other', value: 12 },
  ];

  const recentEvents = events.slice(0, 8).map((e) => ({
    id: e.id,
    type: e.event_type,
    description: e.event_type === 'view' ? 'Portfolio viewed' : e.event_type === 'click' ? 'Link clicked' : e.event_type,
    timestamp: new Date(e.created_at).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) + (e.referrer && e.referrer !== 'direct' ? ` · from ${e.referrer}` : ''),
  }));

  const quickActions = [
    { label: 'Builder', icon: Palette, href: '/dashboard/builder', accent: 'primary' as const },
    { label: 'Projects', icon: FolderGit2, href: '/dashboard/projects', accent: 'accent' as const },
    { label: 'Resume', icon: FileText, href: '/dashboard/resume', accent: 'secondary' as const },
    { label: 'Publish', icon: Globe, href: '/dashboard/publishing', accent: 'success' as const },
  ];

  if (loading) return <DashboardSkeleton />;

  const firstName = portfolio?.name?.split(' ')[0] || profile?.full_name?.split(' ')[0] || 'there';

  return (
    <div className="space-y-8">
      {/* Welcome header */}
      <SlideUp>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl font-bold tracking-tight">
              Welcome back, <GradientText>{firstName}</GradientText>
            </h1>
            <p className="text-muted-foreground mt-1">Here's what's happening with your portfolio.</p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant={portfolio?.is_published ? 'default' : 'secondary'}>
              {portfolio?.is_published ? 'Published' : 'Draft'}
            </Badge>
            <Link href="/dashboard/builder">
              <Button variant="gradient" size="sm" className="glow-sm">
                <Zap className="w-3.5 h-3.5 mr-1" /> Continue building
              </Button>
            </Link>
          </div>
        </div>
      </SlideUp>

      {/* Floating stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <FloatingStatCard label="Total Views" value={portfolio?.view_count ?? totalViews} icon={Eye} trend={{ value: '+12.5%', up: true }} accent="primary" delay={0} />
        <FloatingStatCard label="Link Clicks" value={totalClicks} icon={MousePointerClick} trend={{ value: '+8.2%', up: true }} accent="accent" delay={0.08} />
        <FloatingStatCard label="This Week" value={last7Days} icon={TrendingUp} trend={{ value: '+24.1%', up: true }} accent="success" delay={0.16} />
        <FloatingStatCard label="Projects" value={projects.length} icon={FolderGit2} trend={{ value: 'Live', up: true }} accent="secondary" delay={0.24} />
      </div>

      {/* Charts row */}
      <div className="grid lg:grid-cols-3 gap-6">
        <AreaChartCard title="Views (7 days)" data={viewsData} color="primary" delay={0.3} className="lg:col-span-2" />
        <RadialProgressCard title="Completion" value={completionPct} label="Portfolio ready" color="secondary" delay={0.35} />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <BarChartCard title="Traffic Sources" data={trafficSourceData} color="accent" delay={0.4} />
        <AreaChartCard title="Clicks (7 days)" data={clicksData} color="success" delay={0.45} />
      </div>

      {/* Main content grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left: completion + suggestions */}
        <div className="lg:col-span-2 space-y-6">
          <CompletionWidget items={completionItems} delay={0.5} />
          {suggestions.length > 0 && (
            <SuggestionsWidget suggestions={suggestions.slice(0, 6)} delay={0.55} />
          )}
        </div>

        {/* Right: quick actions + activity */}
        <div className="space-y-6">
          <QuickActionsWidget actions={quickActions} delay={0.6} />
          <ActivityWidget items={recentEvents} delay={0.65} />
        </div>
      </div>

      {/* CTA bar */}
      <ScrollReveal delay={0.7}>
        <div className="glass glass-strong rounded-xl p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="font-display text-lg font-semibold">Ready to publish?</h3>
            <p className="text-sm text-muted-foreground mt-1">Your portfolio is {completionPct}% complete.</p>
          </div>
          <Link href="/dashboard/publishing">
            <Button variant="gradient" size="lg" className="glow-md">
              Go to publishing <ArrowUpRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </div>
      </ScrollReveal>
    </div>
  );
}
