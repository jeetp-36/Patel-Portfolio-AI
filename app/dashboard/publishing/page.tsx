'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import {
  Globe,
  Copy,
  Check,
  Share2,
  Linkedin,
  Twitter,
  Facebook,
  Mail,
  Download,
  Loader2,
  Sparkles,
  Search,
  ExternalLink,
  Link2,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { useAuth } from '@/lib/auth-context';
import { supabase, type Portfolio } from '@/lib/supabase';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

export default function PublishingPage() {
  const { user, profile } = useAuth();
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);
  const [slug, setSlug] = useState('');
  const [seoTitle, setSeoTitle] = useState('');
  const [seoDescription, setSeoDescription] = useState('');
  const [seoKeywords, setSeoKeywords] = useState('');
  const [published, setPublished] = useState(false);

  const load = useCallback(async () => {
    if (!user) return;
    const { data: pf } = await supabase.from('portfolios').select('*').eq('user_id', user.id).maybeSingle();
    if (pf) {
      const p = pf as Portfolio;
      setPortfolio(p);
      setSlug(p.slug || (profile?.full_name || user.email || 'user').toLowerCase().replace(/[^a-z0-9]/g, ''));
      setSeoTitle(p.seo_title || '');
      setSeoDescription(p.seo_description || '');
      setSeoKeywords(p.seo_keywords || '');
      setPublished(p.is_published);
    }
    setLoading(false);
  }, [user, profile]);

  useEffect(() => {
    load();
  }, [load]);

  const publicUrl = portfolio ? `https://patelportfolio.ai/${slug}` : '';
  const shareUrl = publicUrl;

  const handleSaveSettings = async () => {
    if (!portfolio) return;
    setSaving(true);
    const { error } = await supabase
      .from('portfolios')
      .update({
        slug,
        seo_title: seoTitle,
        seo_description: seoDescription,
        seo_keywords: seoKeywords,
        published_url: publicUrl,
        updated_at: new Date().toISOString(),
      })
      .eq('id', portfolio.id);
    setSaving(false);
    if (error) toast.error('Failed to save');
    else toast.success('Settings saved');
  };

  const handleTogglePublish = async () => {
    if (!portfolio) return;
    setSaving(true);
    const newState = !published;
    const { error } = await supabase
      .from('portfolios')
      .update({
        is_published: newState,
        slug,
        published_url: publicUrl,
        updated_at: new Date().toISOString(),
      })
      .eq('id', portfolio.id);
    setSaving(false);
    if (error) {
      toast.error('Failed to update');
      return;
    }
    setPublished(newState);
    toast.success(newState ? 'Portfolio published!' : 'Portfolio unpublished');
  };

  const copyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    toast.success('Link copied to clipboard');
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadQR = () => {
    const svg = document.getElementById('qr-code');
    if (!svg) return;
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    img.onload = () => {
      canvas.width = img.width * 2;
      canvas.height = img.height * 2;
      ctx?.scale(2, 2);
      ctx?.drawImage(img, 0, 0);
      const a = document.createElement('a');
      a.download = `portfolio-qr-${slug}.png`;
      a.href = canvas.toDataURL('image/png');
      a.click();
      toast.success('QR code downloaded');
    };
    img.src = 'data:image/svg+xml;base64,' + btoa(svgData);
  };

  const shareLinks = [
    {
      name: 'LinkedIn',
      icon: Linkedin,
      color: 'hover:bg-[#0a66c2] hover:text-white',
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
    },
    {
      name: 'X (Twitter)',
      icon: Twitter,
      color: 'hover:bg-black hover:text-white',
      url: `https://twitter.com/intent/tweet?text=${encodeURIComponent('Check out my portfolio!')}&url=${encodeURIComponent(shareUrl)}`,
    },
    {
      name: 'Facebook',
      icon: Facebook,
      color: 'hover:bg-[#1877f2] hover:text-white',
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
    },
    {
      name: 'Email',
      icon: Mail,
      color: 'hover:bg-primary hover:text-primary-foreground',
      url: `mailto:?subject=${encodeURIComponent('My Portfolio')}&body=${encodeURIComponent(`Check out my portfolio: ${shareUrl}`)}`,
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!portfolio) {
    return <div className="text-center py-20 text-muted-foreground">No portfolio found.</div>;
  }

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="font-display text-3xl font-bold tracking-tight">Publishing & Sharing</h1>
        <p className="text-muted-foreground mt-1">Publish your portfolio and share it with the world.</p>
      </div>

      {/* Publish Status */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl bg-primary/10">
              <Globe className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold">Publish Status</h2>
              <p className="text-sm text-muted-foreground">Control your portfolio visibility.</p>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30 mb-4">
            <div className="flex items-center gap-3">
              <div className={cn('w-3 h-3 rounded-full', published ? 'bg-success animate-pulse' : 'bg-muted-foreground')} />
              <div>
                <p className="font-medium">{published ? 'Published' : 'Draft'}</p>
                <p className="text-xs text-muted-foreground">{published ? 'Your portfolio is live.' : 'Not visible to public.'}</p>
              </div>
            </div>
            <Switch checked={published} onCheckedChange={handleTogglePublish} disabled={saving} />
          </div>

          {published && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="flex items-center gap-2">
              <Input value={shareUrl} readOnly className="font-mono text-sm" />
              <Button variant="outline" onClick={copyLink}>
                {copied ? <Check className="w-4 h-4 text-success" /> : <Copy className="w-4 h-4" />}
              </Button>
              <a href={shareUrl} target="_blank" rel="noreferrer">
                <Button variant="outline"><ExternalLink className="w-4 h-4" /></Button>
              </a>
            </motion.div>
          )}
        </Card>
      </motion.div>

      {/* URL & Slug */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }}>
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl bg-primary/10">
              <Link2 className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold">Public URL</h2>
              <p className="text-sm text-muted-foreground">Choose your custom portfolio URL.</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="space-y-2">
              <Label>Portfolio URL</Label>
              <div className="flex items-center gap-1 text-sm font-mono p-3 rounded-lg bg-muted/30">
                <span className="text-muted-foreground">https://patelportfolio.ai/</span>
                <input
                  value={slug}
                  onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
                  className="bg-transparent border-none outline-none flex-1 font-mono text-primary"
                  placeholder="username"
                />
              </div>
            </div>
            <Button onClick={handleSaveSettings} disabled={saving} variant="outline" className="glow-sm">
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
              Save URL
            </Button>
          </div>
        </Card>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* SEO Metadata */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.2 }}>
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-xl bg-primary/10">
                <Search className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="font-display text-xl font-semibold">SEO Metadata</h2>
                <p className="text-sm text-muted-foreground">Optimize for search engines.</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="space-y-2">
                <Label>SEO Title</Label>
                <Input value={seoTitle} onChange={(e) => setSeoTitle(e.target.value)} placeholder="Your Name — Title" />
                <p className="text-xs text-muted-foreground">{seoTitle.length}/60</p>
              </div>
              <div className="space-y-2">
                <Label>Meta Description</Label>
                <Textarea value={seoDescription} onChange={(e) => setSeoDescription(e.target.value)} rows={2} placeholder="Brief description for search results..." />
                <p className="text-xs text-muted-foreground">{seoDescription.length}/160</p>
              </div>
              <div className="space-y-2">
                <Label>Keywords</Label>
                <Input value={seoKeywords} onChange={(e) => setSeoKeywords(e.target.value)} placeholder="developer, react, portfolio" />
              </div>
              <Button onClick={handleSaveSettings} disabled={saving} variant="outline" className="w-full">
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                Save SEO
              </Button>
            </div>
          </Card>
        </motion.div>

        {/* QR Code & Sharing */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.3 }}>
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-xl bg-primary/10">
                <Share2 className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="font-display text-xl font-semibold">Share & QR Code</h2>
                <p className="text-sm text-muted-foreground">Share your portfolio anywhere.</p>
              </div>
            </div>

            <div className="flex flex-col items-center mb-6">
              <div className="p-4 rounded-xl bg-white">
                <QRCodeSVG id="qr-code" value={shareUrl} size={160} level="M" />
              </div>
              <Button variant="outline" size="sm" onClick={downloadQR} className="mt-3">
                <Download className="w-3.5 h-3.5" /> Download QR
              </Button>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {shareLinks.map((s) => (
                <a key={s.name} href={s.url} target="_blank" rel="noreferrer">
                  <Button variant="outline" className={cn('w-full flex flex-col items-center gap-1 h-auto py-3 transition-colors', s.color)}>
                    <s.icon className="w-5 h-5" />
                    <span className="text-xs">{s.name}</span>
                  </Button>
                </a>
              ))}
            </div>

            <Button variant="outline" onClick={copyLink} className="w-full mt-3">
              {copied ? <Check className="w-4 h-4 text-success" /> : <Copy className="w-4 h-4" />}
              Copy public link
            </Button>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
