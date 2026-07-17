'use client';

import { useEffect, useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GripVertical,
  Eye,
  EyeOff,
  Sparkles,
  Monitor,
  Tablet,
  Smartphone,
  Palette,
  Layout as LayoutIcon,
  Code,
  Save,
  Check,
  Loader2,
  ChevronDown,
  RotateCcw,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/lib/auth-context';
import {
  supabase,
  type Portfolio,
  type SectionConfig,
  type ThemeSettings,
  DEFAULT_SECTION_CONFIG,
  DEFAULT_THEME_SETTINGS,
  TEMPLATES,
} from '@/lib/supabase';
import { useAutoSave } from '@/hooks/use-auto-save';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

type DeviceType = 'desktop' | 'tablet' | 'mobile';
type BuilderTab = 'sections' | 'theme' | 'templates' | 'seo';

const FONTS = ['Inter', 'Roboto', 'Poppins', 'Montserrat', 'Playfair Display', 'JetBrains Mono', 'Source Code Pro'];
const CARD_STYLES = [
  { id: 'glass', label: 'Glass' },
  { id: 'solid', label: 'Solid' },
  { id: 'bordered', label: 'Bordered' },
  { id: 'minimal', label: 'Minimal' },
] as const;
const ANIMATIONS = [
  { id: 'smooth', label: 'Smooth' },
  { id: 'fade', label: 'Fade' },
  { id: 'slide', label: 'Slide' },
  { id: 'none', label: 'None' },
] as const;
const LAYOUTS = [
  { id: 'single', label: 'Single Column' },
  { id: 'sidebar', label: 'Sidebar' },
  { id: 'grid', label: 'Grid' },
] as const;

export default function PortfolioBuilderPage() {
  const { user, profile } = useAuth();
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null);
  const [loading, setLoading] = useState(true);
  const [device, setDevice] = useState<DeviceType>('desktop');
  const [tab, setTab] = useState<BuilderTab>('sections');
  const [sections, setSections] = useState<SectionConfig[]>(DEFAULT_SECTION_CONFIG);
  const [theme, setTheme] = useState<ThemeSettings>(DEFAULT_THEME_SETTINGS);
  const [seoData, setSeoData] = useState({ seo_title: '', seo_description: '', seo_keywords: '' });
  const [template, setTemplate] = useState('modern');
  const [heroName, setHeroName] = useState('');
  const [heroTitle, setHeroTitle] = useState('');
  const [heroBio, setHeroBio] = useState('');
  const dragIndex = useRef<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const { data: pf } = await supabase
        .from('portfolios')
        .select('*')
        .eq('user_id', user.id)
        .maybeSingle();
      if (pf) {
        const p = pf as Portfolio;
        setPortfolio(p);
        setSections(p.section_config || DEFAULT_SECTION_CONFIG);
        setTheme(p.theme_settings || DEFAULT_THEME_SETTINGS);
        setSeoData({
          seo_title: p.seo_title || '',
          seo_description: p.seo_description || '',
          seo_keywords: p.seo_keywords || '',
        });
        setTemplate(p.template || 'modern');
        setHeroName(p.name);
        setHeroTitle(p.title);
        setHeroBio(p.bio);
      }
      setLoading(false);
    })();
  }, [user]);

  const saveFn = useCallback(
    async (data: { sections: SectionConfig[]; theme: ThemeSettings; seoData: any; template: string; hero: any }) => {
      if (!portfolio) return { error: null };
      return await supabase
        .from('portfolios')
        .update({
          section_config: data.sections,
          theme_settings: data.theme,
          seo_title: data.seoData.seo_title,
          seo_description: data.seoData.seo_description,
          seo_keywords: data.seoData.seo_keywords,
          template: data.template,
          name: data.hero.name,
          title: data.hero.title,
          bio: data.hero.bio,
          updated_at: new Date().toISOString(),
        })
        .eq('id', portfolio.id);
    },
    [portfolio]
  );

  const builderData = { sections, theme, seoData, template, hero: { name: heroName, title: heroTitle, bio: heroBio } };
  const { status, saveNow } = useAutoSave(builderData, saveFn, 3000);

  const handleDragStart = (index: number) => {
    dragIndex.current = index;
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    setDragOverIndex(index);
  };

  const handleDrop = (index: number) => {
    if (dragIndex.current === null || dragIndex.current === index) return;
    const newSections = [...sections];
    const [moved] = newSections.splice(dragIndex.current, 1);
    newSections.splice(index, 0, moved);
    const reordered = newSections.map((s, i) => ({ ...s, order: i }));
    setSections(reordered);
    dragIndex.current = null;
    setDragOverIndex(null);
  };

  const toggleSection = (id: string) => {
    setSections(sections.map((s) => (s.id === id ? { ...s, visible: !s.visible } : s)));
  };

  const moveSection = (id: string, dir: -1 | 1) => {
    const idx = sections.findIndex((s) => s.id === id);
    const newIdx = idx + dir;
    if (newIdx < 0 || newIdx >= sections.length) return;
    const newSections = [...sections];
    [newSections[idx], newSections[newIdx]] = [newSections[newIdx], newSections[idx]];
    setSections(newSections.map((s, i) => ({ ...s, order: i })));
  };

  const resetTheme = () => {
    setTheme(DEFAULT_THEME_SETTINGS);
    toast.info('Theme reset to defaults');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!portfolio) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <p className="text-muted-foreground mb-4">No portfolio found. Create one from the dashboard.</p>
      </div>
    );
  }

  const deviceWidths = {
    desktop: '100%',
    tablet: '768px',
    mobile: '375px',
  };

  const tabs: { id: BuilderTab; label: string; icon: typeof LayoutIcon }[] = [
    { id: 'sections', label: 'Sections', icon: LayoutIcon },
    { id: 'theme', label: 'Theme', icon: Palette },
    { id: 'templates', label: 'Templates', icon: Code },
    { id: 'seo', label: 'SEO', icon: Sparkles },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">Portfolio Builder</h1>
          <p className="text-muted-foreground mt-1">Design your portfolio with live preview.</p>
        </div>
        <div className="flex items-center gap-3">
          <SaveStatusIndicator status={status} />
          <Button variant="outline" size="sm" onClick={saveNow} disabled={status === 'saving'}>
            {status === 'saving' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Save now
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-[400px_1fr] gap-6">
        {/* Left panel: controls */}
        <div className="space-y-4">
          {/* Tabs */}
          <div className="flex gap-1 p-1 rounded-xl bg-card border border-border w-fit">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={cn(
                  'flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-all',
                  tab === t.id ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <t.icon className="w-3.5 h-3.5" />
                {t.label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {tab === 'sections' && (
              <motion.div
                key="sections"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
              >
                <Card className="p-5">
                  <h2 className="font-display text-sm font-semibold mb-1">Section Management</h2>
                  <p className="text-xs text-muted-foreground mb-4">Drag to reorder. Toggle to show or hide.</p>
                  <div className="space-y-1.5">
                    {sections.map((section, index) => (
                      <div
                        key={section.id}
                        draggable
                        onDragStart={() => handleDragStart(index)}
                        onDragOver={(e) => handleDragOver(e, index)}
                        onDrop={() => handleDrop(index)}
                        onDragEnd={() => setDragOverIndex(null)}
                        className={cn(
                          'flex items-center gap-2 px-3 py-2.5 rounded-lg border transition-all cursor-grab active:cursor-grabbing',
                          dragOverIndex === index ? 'border-primary bg-primary/5' : 'border-border hover:border-muted-foreground/40',
                          !section.visible && 'opacity-50'
                        )}
                      >
                        <GripVertical className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                        <span className="flex-1 text-sm font-medium">{section.label}</span>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => moveSection(section.id, -1)}
                            disabled={index === 0}
                            className="text-muted-foreground hover:text-foreground disabled:opacity-30 p-1"
                          >
                            <ChevronDown className="w-3.5 h-3.5 rotate-180" />
                          </button>
                          <button
                            onClick={() => moveSection(section.id, 1)}
                            disabled={index === sections.length - 1}
                            className="text-muted-foreground hover:text-foreground disabled:opacity-30 p-1"
                          >
                            <ChevronDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => toggleSection(section.id)}
                            className="text-muted-foreground hover:text-primary p-1"
                          >
                            {section.visible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>

                <Card className="p-5 mt-4">
                  <h2 className="font-display text-sm font-semibold mb-4">Hero Content</h2>
                  <div className="space-y-3">
                    <div className="space-y-1.5">
                      <Label className="text-xs">Name</Label>
                      <Input value={heroName} onChange={(e) => setHeroName(e.target.value)} className="h-9" />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs">Title</Label>
                      <Input value={heroTitle} onChange={(e) => setHeroTitle(e.target.value)} className="h-9" />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs">Bio</Label>
                      <Textarea value={heroBio} onChange={(e) => setHeroBio(e.target.value)} rows={3} className="text-sm" />
                    </div>
                  </div>
                </Card>
              </motion.div>
            )}

            {tab === 'theme' && (
              <motion.div
                key="theme"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
              >
                <Card className="p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-display text-sm font-semibold">Theme Customizer</h2>
                    <Button variant="ghost" size="sm" onClick={resetTheme} className="text-xs h-7">
                      <RotateCcw className="w-3 h-3" /> Reset
                    </Button>
                  </div>

                  <div className="space-y-4">
                    <ColorRow label="Primary" value={theme.primaryColor} onChange={(v) => setTheme({ ...theme, primaryColor: v })} />
                    <ColorRow label="Secondary" value={theme.secondaryColor} onChange={(v) => setTheme({ ...theme, secondaryColor: v })} />
                    <ColorRow label="Accent" value={theme.accentColor} onChange={(v) => setTheme({ ...theme, accentColor: v })} />
                    <ColorRow label="Background" value={theme.backgroundColor} onChange={(v) => setTheme({ ...theme, backgroundColor: v })} />
                    <ColorRow label="Text" value={theme.textColor} onChange={(v) => setTheme({ ...theme, textColor: v })} />

                    <div className="space-y-1.5">
                      <Label className="text-xs">Font Family</Label>
                      <select
                        value={theme.fontFamily}
                        onChange={(e) => setTheme({ ...theme, fontFamily: e.target.value })}
                        className="w-full bg-input border border-border rounded-lg px-3 py-2 text-sm"
                      >
                        {FONTS.map((f) => <option key={f} value={f}>{f}</option>)}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <Label className="text-xs">Card Style</Label>
                      <div className="grid grid-cols-4 gap-2">
                        {CARD_STYLES.map((c) => (
                          <button
                            key={c.id}
                            onClick={() => setTheme({ ...theme, cardStyle: c.id })}
                            className={cn(
                              'px-2 py-2 rounded-lg border text-xs font-medium transition-all',
                              theme.cardStyle === c.id ? 'border-primary bg-primary/10 text-primary' : 'border-border text-muted-foreground hover:text-foreground'
                            )}
                          >
                            {c.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <Label className="text-xs">Border Radius: {theme.borderRadius}px</Label>
                      <input
                        type="range"
                        min={0}
                        max={32}
                        value={theme.borderRadius}
                        onChange={(e) => setTheme({ ...theme, borderRadius: parseInt(e.target.value) })}
                        className="w-full accent-primary"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label className="text-xs">Animation</Label>
                      <div className="grid grid-cols-4 gap-2">
                        {ANIMATIONS.map((a) => (
                          <button
                            key={a.id}
                            onClick={() => setTheme({ ...theme, animation: a.id })}
                            className={cn(
                              'px-2 py-2 rounded-lg border text-xs font-medium transition-all',
                              theme.animation === a.id ? 'border-primary bg-primary/10 text-primary' : 'border-border text-muted-foreground hover:text-foreground'
                            )}
                          >
                            {a.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <Label className="text-xs">Layout</Label>
                      <div className="grid grid-cols-3 gap-2">
                        {LAYOUTS.map((l) => (
                          <button
                            key={l.id}
                            onClick={() => setTheme({ ...theme, layout: l.id })}
                            className={cn(
                              'px-2 py-2 rounded-lg border text-xs font-medium transition-all',
                              theme.layout === l.id ? 'border-primary bg-primary/10 text-primary' : 'border-border text-muted-foreground hover:text-foreground'
                            )}
                          >
                            {l.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <Label className="text-xs">Mode</Label>
                      <div className="grid grid-cols-2 gap-2">
                        {(['dark', 'light'] as const).map((m) => (
                          <button
                            key={m}
                            onClick={() => setTheme({ ...theme, mode: m })}
                            className={cn(
                              'px-3 py-2 rounded-lg border text-xs font-medium transition-all capitalize',
                              theme.mode === m ? 'border-primary bg-primary/10 text-primary' : 'border-border text-muted-foreground hover:text-foreground'
                            )}
                          >
                            {m}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            )}

            {tab === 'templates' && (
              <motion.div
                key="templates"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
              >
                <Card className="p-5">
                  <h2 className="font-display text-sm font-semibold mb-1">Templates</h2>
                  <p className="text-xs text-muted-foreground mb-4">Switch templates without losing data.</p>
                  <div className="grid grid-cols-2 gap-3">
                    {TEMPLATES.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => {
                          setTemplate(t.id);
                          toast.success(`Template: ${t.name}`);
                        }}
                        className={cn(
                          'relative p-3 rounded-xl border text-left transition-all',
                          template === t.id ? 'border-primary glow-sm' : 'border-border hover:border-muted-foreground/50'
                        )}
                      >
                        <TemplatePreview id={t.id} />
                        <p className="text-sm font-medium mt-2">{t.name}</p>
                        <p className="text-xs text-muted-foreground">{t.description}</p>
                        {template === t.id && (
                          <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                            <Check className="w-3 h-3 text-primary-foreground" />
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </Card>
              </motion.div>
            )}

            {tab === 'seo' && (
              <motion.div
                key="seo"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
              >
                <Card className="p-5">
                  <h2 className="font-display text-sm font-semibold mb-1">SEO Metadata</h2>
                  <p className="text-xs text-muted-foreground mb-4">Optimize how your portfolio appears in search results.</p>
                  <div className="space-y-3">
                    <div className="space-y-1.5">
                      <Label className="text-xs">SEO Title</Label>
                      <Input
                        value={seoData.seo_title}
                        onChange={(e) => setSeoData({ ...seoData, seo_title: e.target.value })}
                        placeholder="John Doe — Full Stack Developer"
                        className="h-9"
                      />
                      <p className="text-xs text-muted-foreground">{seoData.seo_title.length}/60 characters</p>
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs">Meta Description</Label>
                      <Textarea
                        value={seoData.seo_description}
                        onChange={(e) => setSeoData({ ...seoData, seo_description: e.target.value })}
                        rows={3}
                        placeholder="Full stack developer with 5+ years of experience..."
                        className="text-sm"
                      />
                      <p className="text-xs text-muted-foreground">{seoData.seo_description.length}/160 characters</p>
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs">Keywords</Label>
                      <Input
                        value={seoData.seo_keywords}
                        onChange={(e) => setSeoData({ ...seoData, seo_keywords: e.target.value })}
                        placeholder="developer, react, nodejs, portfolio"
                        className="h-9"
                      />
                    </div>
                  </div>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right: Live preview */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex gap-1 p-1 rounded-xl bg-card border border-border">
              {(['desktop', 'tablet', 'mobile'] as DeviceType[]).map((d) => (
                <button
                  key={d}
                  onClick={() => setDevice(d)}
                  className={cn(
                    'flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-all capitalize',
                    device === d ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  {d === 'desktop' && <Monitor className="w-3.5 h-3.5" />}
                  {d === 'tablet' && <Tablet className="w-3.5 h-3.5" />}
                  {d === 'mobile' && <Smartphone className="w-3.5 h-3.5" />}
                  {d}
                </button>
              ))}
            </div>
            <Badge variant={portfolio.is_published ? 'default' : 'secondary'}>
              {portfolio.is_published ? 'Published' : 'Draft'}
            </Badge>
          </div>

          <div className="rounded-2xl border border-border bg-background overflow-hidden flex justify-center p-4 min-h-[600px]">
            <motion.div
              key={device}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              style={{ width: deviceWidths[device], maxWidth: '100%' }}
              className="rounded-xl overflow-hidden transition-all"
            >
              <LivePreview
                sections={sections}
                theme={theme}
                template={template}
                name={heroName}
                title={heroTitle}
                bio={heroBio}
              />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SaveStatusIndicator({ status }: { status: 'idle' | 'saving' | 'saved' | 'error' }) {
  return (
    <div className="flex items-center gap-2 text-xs">
      <AnimatePresence mode="wait">
        {status === 'saving' && (
          <motion.div key="saving" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-1.5 text-warning">
            <Loader2 className="w-3.5 h-3.5 animate-spin" /> Saving...
          </motion.div>
        )}
        {status === 'saved' && (
          <motion.div key="saved" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-1.5 text-success">
            <Check className="w-3.5 h-3.5" /> Saved
          </motion.div>
        )}
        {status === 'error' && (
          <motion.div key="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-1.5 text-destructive">
            Save failed
          </motion.div>
        )}
        {status === 'idle' && (
          <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-muted-foreground">
            Auto-save on
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ColorRow({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex items-center justify-between">
      <Label className="text-xs">{label}</Label>
      <div className="flex items-center gap-2">
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-8 h-8 rounded-lg border border-border cursor-pointer bg-transparent"
        />
        <Input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-24 h-8 text-xs font-mono"
        />
      </div>
    </div>
  );
}

function TemplatePreview({ id }: { id: string }) {
  const previews: Record<string, string> = {
    modern: 'from-blue-500 to-cyan-400',
    developer: 'from-gray-700 to-gray-900',
    minimal: 'from-gray-100 to-gray-300',
    creative: 'from-fuchsia-500 to-orange-400',
    luxury: 'from-amber-600 to-yellow-400',
    startup: 'from-emerald-500 to-teal-400',
    darkglass: 'from-slate-800 to-slate-600',
    cyberpunk: 'from-pink-500 to-purple-600',
    animated: 'from-violet-500 to-indigo-500',
    apple: 'from-zinc-200 to-zinc-400',
  };
  return (
    <div className={cn('w-full h-12 rounded-lg bg-gradient-to-br', previews[id] || previews.modern)} />
  );
}

function LivePreview({
  sections,
  theme,
  template,
  name,
  title,
  bio,
}: {
  sections: SectionConfig[];
  theme: ThemeSettings;
  template: string;
  name: string;
  title: string;
  bio: string;
}) {
  const isLight = theme.mode === 'light';
  const bg = theme.backgroundColor;
  const text = theme.textColor;
  const primary = theme.primaryColor;
  const radius = `${theme.borderRadius}px`;
  const cardBg = theme.cardStyle === 'glass' ? 'rgba(255,255,255,0.05)' : theme.cardStyle === 'solid' ? 'rgba(255,255,255,0.08)' : 'transparent';
  const cardBorder = theme.cardStyle === 'bordered' ? `1px solid ${theme.secondaryColor}40` : theme.cardStyle === 'minimal' ? 'none' : `1px solid rgba(255,255,255,0.08)`;

  const visibleSections = sections.filter((s) => s.visible).sort((a, b) => a.order - b.order);

  return (
    <div
      style={{
        background: bg,
        color: text,
        fontFamily: theme.fontFamily,
        borderRadius: radius,
      }}
      className="p-6 min-h-[500px]"
    >
      {visibleSections.map((section) => {
        const animClass = theme.animation === 'fade' ? 'opacity-90' : theme.animation === 'slide' ? 'translate-y-0' : '';

        if (section.id === 'hero') {
          return (
            <div key={section.id} className="text-center py-8" style={{ borderBottom: `1px solid ${primary}20` }}>
              <div
                className="w-20 h-20 mx-auto rounded-full flex items-center justify-center text-3xl font-bold mb-4"
                style={{ background: `linear-gradient(135deg, ${primary}, ${theme.secondaryColor})`, color: '#fff' }}
              >
                {name?.charAt(0).toUpperCase() || 'U'}
              </div>
              <h1 className="text-2xl font-bold mb-2">{name || 'Your Name'}</h1>
              <p style={{ color: primary }} className="text-sm font-medium mb-3">{title || 'Your Title'}</p>
              <p className="text-xs opacity-70 max-w-md mx-auto">{bio || 'Your bio will appear here...'}</p>
            </div>
          );
        }

        if (section.id === 'about') {
          return (
            <div key={section.id} className="py-6">
              <h2 className="text-lg font-bold mb-3">About Me</h2>
              <p className="text-xs opacity-70 leading-relaxed">{bio || 'Write something about yourself...'}</p>
            </div>
          );
        }

        if (section.id === 'skills') {
          return (
            <div key={section.id} className="py-6">
              <h2 className="text-lg font-bold mb-3">Skills</h2>
              <div className="flex flex-wrap gap-2">
                {['React', 'TypeScript', 'Node.js', 'Python', 'AWS'].map((s) => (
                  <span key={s} style={{ background: cardBg, border: cardBorder, borderRadius: radius }} className="px-3 py-1.5 text-xs">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          );
        }

        if (section.id === 'experience') {
          return (
            <div key={section.id} className="py-6">
              <h2 className="text-lg font-bold mb-3">Experience</h2>
              <div className="space-y-3">
                <div style={{ background: cardBg, border: cardBorder, borderRadius: radius }} className="p-3">
                  <p className="text-sm font-semibold">Senior Developer</p>
                  <p style={{ color: primary }} className="text-xs">Tech Corp · 2022 - Present</p>
                </div>
                <div style={{ background: cardBg, border: cardBorder, borderRadius: radius }} className="p-3">
                  <p className="text-sm font-semibold">Frontend Developer</p>
                  <p style={{ color: primary }} className="text-xs">Startup Inc · 2020 - 2022</p>
                </div>
              </div>
            </div>
          );
        }

        if (section.id === 'education') {
          return (
            <div key={section.id} className="py-6">
              <h2 className="text-lg font-bold mb-3">Education</h2>
              <div style={{ background: cardBg, border: cardBorder, borderRadius: radius }} className="p-3">
                <p className="text-sm font-semibold">B.S. Computer Science</p>
                <p style={{ color: primary }} className="text-xs">University · 2016 - 2020</p>
              </div>
            </div>
          );
        }

        if (section.id === 'projects') {
          return (
            <div key={section.id} className="py-6">
              <h2 className="text-lg font-bold mb-3">Projects</h2>
              <div className="grid grid-cols-2 gap-3">
                {[1, 2].map((i) => (
                  <div key={i} style={{ background: cardBg, border: cardBorder, borderRadius: radius }} className="overflow-hidden">
                    <div className="h-20" style={{ background: `linear-gradient(135deg, ${primary}30, ${theme.secondaryColor}30)` }} />
                    <div className="p-3">
                      <p className="text-sm font-semibold">Project {i}</p>
                      <p className="text-xs opacity-60">A great project description...</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        }

        if (section.id === 'certificates') {
          return (
            <div key={section.id} className="py-6">
              <h2 className="text-lg font-bold mb-3">Certificates</h2>
              <div style={{ background: cardBg, border: cardBorder, borderRadius: radius }} className="p-3 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${theme.accentColor}30` }}>
                  <Sparkles className="w-4 h-4" style={{ color: theme.accentColor }} />
                </div>
                <div>
                  <p className="text-sm font-semibold">AWS Certified</p>
                  <p className="text-xs opacity-60">Amazon · 2023</p>
                </div>
              </div>
            </div>
          );
        }

        if (section.id === 'resume') {
          return (
            <div key={section.id} className="py-6">
              <h2 className="text-lg font-bold mb-3">Resume</h2>
              <button
                style={{ background: primary, color: '#fff', borderRadius: radius }}
                className="px-4 py-2 text-xs font-medium"
              >
                Download Resume
              </button>
            </div>
          );
        }

        if (section.id === 'testimonials') {
          return (
            <div key={section.id} className="py-6">
              <h2 className="text-lg font-bold mb-3">Testimonials</h2>
              <div style={{ background: cardBg, border: cardBorder, borderRadius: radius }} className="p-3">
                <p className="text-xs italic opacity-80 mb-2">&ldquo;An exceptional developer who delivers quality work.&rdquo;</p>
                <p className="text-xs font-semibold">— Jane Smith, CTO at TechCorp</p>
              </div>
            </div>
          );
        }

        if (section.id === 'blog') {
          return (
            <div key={section.id} className="py-6">
              <h2 className="text-lg font-bold mb-3">Blog</h2>
              <div style={{ background: cardBg, border: cardBorder, borderRadius: radius }} className="p-3">
                <p className="text-sm font-semibold">Getting Started with React</p>
                <p className="text-xs opacity-60 mt-1">A comprehensive guide for beginners...</p>
              </div>
            </div>
          );
        }

        if (section.id === 'contact') {
          return (
            <div key={section.id} className="py-6">
              <h2 className="text-lg font-bold mb-3">Contact</h2>
              <p className="text-xs opacity-70 mb-3">Get in touch for collaborations.</p>
              <button style={{ background: primary, color: '#fff', borderRadius: radius }} className="px-4 py-2 text-xs font-medium">
                Send Message
              </button>
            </div>
          );
        }

        if (section.id === 'social') {
          return (
            <div key={section.id} className="py-6 flex gap-3 justify-center">
              {['GitHub', 'LinkedIn', 'Twitter'].map((s) => (
                <span key={s} style={{ background: cardBg, border: cardBorder, borderRadius: radius }} className="px-3 py-1.5 text-xs">
                  {s}
                </span>
              ))}
            </div>
          );
        }

        return null;
      })}
    </div>
  );
}
