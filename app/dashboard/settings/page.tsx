'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Globe, Eye, Palette, Bell, Shield, LogOut, Loader2, Save, User } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/lib/auth-context';
import { supabase, type Portfolio, type Profile } from '@/lib/supabase';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

const themes = [
  { id: 'midnight', name: 'Midnight', color: 'from-blue-600 to-cyan-500' },
  { id: 'aurora', name: 'Aurora', color: 'from-emerald-500 to-teal-400' },
  { id: 'sunset', name: 'Sunset', color: 'from-orange-500 to-rose-500' },
  { id: 'cosmic', name: 'Cosmic', color: 'from-fuchsia-500 to-purple-500' },
  { id: 'forest', name: 'Forest', color: 'from-green-600 to-lime-400' },
  { id: 'ocean', name: 'Ocean', color: 'from-sky-600 to-blue-400' },
];

export default function SettingsPage() {
  const { user, signOut } = useAuth();
  const router = useRouter();
  const { profile, refreshProfile } = useAuth();
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);

  const [profileForm, setProfileForm] = useState({
    full_name: '',
    bio: '',
    avatar_url: '',
  });

  const [settings, setSettings] = useState({
    is_published: false,
    theme: 'midnight',
    email_notifications: true,
    analytics_tracking: true,
    public_profile: true,
  });

  useEffect(() => {
    if (!user) return;
    supabase
      .from('portfolios')
      .select('*')
      .eq('user_id', user.id)
      .maybeSingle()
      .then(({ data }) => {
        if (data) {
          const p = data as Portfolio;
          setPortfolio(p);
          setSettings({
            is_published: p.is_published,
            theme: p.theme,
            email_notifications: true,
            analytics_tracking: true,
            public_profile: true,
          });
        }
        setLoading(false);
      });
  }, [user]);

  // Sync profile form when profile loads
  useEffect(() => {
    if (profile) {
      setProfileForm({
        full_name: profile.full_name,
        bio: profile.bio,
        avatar_url: profile.avatar_url,
      });
    }
  }, [profile]);

  const saveProfileForm = async () => {
    if (!user) return;
    setSavingProfile(true);
    const { error } = await supabase
      .from('profiles')
      .update({
        full_name: profileForm.full_name,
        bio: profileForm.bio,
        avatar_url: profileForm.avatar_url,
        updated_at: new Date().toISOString(),
      })
      .eq('id', user.id);
    setSavingProfile(false);
    if (error) {
      toast.error('Failed to save profile');
    } else {
      toast.success('Profile updated');
      refreshProfile();
    }
  };

  const saveSettings = async () => {
    if (!portfolio) return;
    setSaving(true);
    const { error } = await supabase
      .from('portfolios')
      .update({
        is_published: settings.is_published,
        theme: settings.theme,
        updated_at: new Date().toISOString(),
      })
      .eq('id', portfolio.id);
    setSaving(false);
    if (error) toast.error('Failed to save settings');
    else toast.success('Settings saved');
  };

  const handleSignOut = async () => {
    await signOut();
    router.push('/');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-3xl">
      <div>
        <h1 className="font-display text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your account and portfolio preferences.</p>
      </div>

      {/* Publishing */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl bg-primary/10">
              <Globe className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold">Publishing</h2>
              <p className="text-sm text-muted-foreground">Control your portfolio's visibility.</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30">
              <div>
                <p className="font-medium">Publish portfolio</p>
                <p className="text-sm text-muted-foreground mt-0.5">
                  Make your portfolio visible to the public.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant={settings.is_published ? 'default' : 'secondary'}>
                  {settings.is_published ? 'Live' : 'Draft'}
                </Badge>
                <Switch
                  checked={settings.is_published}
                  onCheckedChange={(v) => setSettings({ ...settings, is_published: v })}
                />
              </div>
            </div>

            <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30">
              <div>
                <p className="font-medium">Public profile</p>
                <p className="text-sm text-muted-foreground mt-0.5">Allow your profile to be indexed.</p>
              </div>
              <Switch
                checked={settings.public_profile}
                onCheckedChange={(v) => setSettings({ ...settings, public_profile: v })}
              />
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Theme */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }}>
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl bg-primary/10">
              <Palette className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold">Theme</h2>
              <p className="text-sm text-muted-foreground">Choose the visual style of your portfolio.</p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {themes.map((t) => (
              <button
                key={t.id}
                onClick={() => setSettings({ ...settings, theme: t.id })}
                className={cn(
                  'relative p-4 rounded-xl border transition-all text-left',
                  settings.theme === t.id
                    ? 'border-primary glow-sm'
                    : 'border-border hover:border-muted-foreground/50'
                )}
              >
                <div className={`w-full h-16 rounded-lg bg-gradient-to-br ${t.color} mb-3`} />
                <p className="text-sm font-medium">{t.name}</p>
                {settings.theme === t.id && (
                  <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                    <svg className="w-3 h-3 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
              </button>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Notifications */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.2 }}>
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl bg-primary/10">
              <Bell className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold">Notifications</h2>
              <p className="text-sm text-muted-foreground">Choose what you want to be notified about.</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30">
              <div>
                <p className="font-medium">Email notifications</p>
                <p className="text-sm text-muted-foreground mt-0.5">Weekly summary of your portfolio performance.</p>
              </div>
              <Switch
                checked={settings.email_notifications}
                onCheckedChange={(v) => setSettings({ ...settings, email_notifications: v })}
              />
            </div>
            <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30">
              <div>
                <p className="font-medium">Analytics tracking</p>
                <p className="text-sm text-muted-foreground mt-0.5">Collect visitor data for your analytics dashboard.</p>
              </div>
              <Switch
                checked={settings.analytics_tracking}
                onCheckedChange={(v) => setSettings({ ...settings, analytics_tracking: v })}
              />
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Profile info */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.25 }}>
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl bg-primary/10">
              <User className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold">Profile Information</h2>
              <p className="text-sm text-muted-foreground">Update your personal details.</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="full_name">Full name</Label>
              <Input
                id="full_name"
                value={profileForm.full_name}
                onChange={(e) => setProfileForm({ ...profileForm, full_name: e.target.value })}
                placeholder="Your name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="bio">Bio</Label>
              <Textarea
                id="bio"
                rows={3}
                value={profileForm.bio}
                onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
                placeholder="Tell visitors about yourself..."
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="avatar_url">Avatar URL</Label>
              <Input
                id="avatar_url"
                value={profileForm.avatar_url}
                onChange={(e) => setProfileForm({ ...profileForm, avatar_url: e.target.value })}
                placeholder="https://..."
              />
            </div>
            <Button onClick={saveProfileForm} disabled={savingProfile} className="w-fit glow-sm">
              {savingProfile ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              Save profile
            </Button>
          </div>
        </Card>
      </motion.div>

      {/* Account */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.3 }}>
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl bg-primary/10">
              <Shield className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold">Account</h2>
              <p className="text-sm text-muted-foreground">Your account information.</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Email</Label>
              <Input value={user?.email || ''} disabled />
            </div>
            <div className="space-y-2">
              <Label>Account ID</Label>
              <Input value={user?.id || ''} disabled className="font-mono text-xs" />
            </div>
          </div>

          <div className="flex items-center justify-between mt-6 pt-6 border-t border-border">
            <Button onClick={saveSettings} disabled={saving} className="glow-sm">
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              Save changes
            </Button>
            <Button variant="outline" onClick={handleSignOut} className="text-destructive hover:text-destructive">
              <LogOut className="w-4 h-4 mr-1" />
              Sign out
            </Button>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
