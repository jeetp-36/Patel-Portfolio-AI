'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  FolderGit2,
  Plus,
  Trash2,
  Save,
  Loader2,
  GripVertical,
  X,
  Star,
  Globe,
  MapPin,
  Mail,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/lib/auth-context';
import { supabase, type Portfolio, type Project, type Skill } from '@/lib/supabase';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

type Tab = 'profile' | 'projects' | 'skills';

export default function PortfolioEditor() {
  const { user } = useAuth();
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [tab, setTab] = useState<Tab>('profile');

  const [form, setForm] = useState({
    name: '',
    title: '',
    bio: '',
    avatar_url: '',
    location: '',
    email: '',
    website: '',
  });

  const load = useCallback(async () => {
    if (!user) return;
    const { data: pf } = await supabase
      .from('portfolios')
      .select('*')
      .eq('user_id', user.id)
      .maybeSingle();
    if (pf) {
      const p = pf as Portfolio;
      setPortfolio(p);
      setForm({
        name: p.name,
        title: p.title,
        bio: p.bio,
        avatar_url: p.avatar_url,
        location: p.location,
        email: p.email,
        website: p.website,
      });
      const [pr, sk] = await Promise.all([
        supabase.from('projects').select('*').eq('portfolio_id', p.id).order('sort_order'),
        supabase.from('skills').select('*').eq('portfolio_id', p.id).order('sort_order'),
      ]);
      setProjects(pr.data as Project[]);
      setSkills(sk.data as Skill[]);
    }
    setLoading(false);
  }, [user]);

  useEffect(() => {
    load();
  }, [load]);

  const saveProfile = async () => {
    if (!portfolio) return;
    setSaving(true);
    const { error } = await supabase
      .from('portfolios')
      .update({ ...form, updated_at: new Date().toISOString() })
      .eq('id', portfolio.id);
    setSaving(false);
    if (error) toast.error('Failed to save');
    else toast.success('Profile saved');
  };

  const addProject = async () => {
    if (!portfolio) return;
    const { data, error } = await supabase
      .from('projects')
      .insert({
        portfolio_id: portfolio.id,
        title: 'New Project',
        description: 'Describe your project...',
        sort_order: projects.length,
      })
      .select()
      .single();
    if (error) {
      toast.error('Failed to add project');
      return;
    }
    setProjects([...projects, data as Project]);
    toast.success('Project added');
  };

  const updateProject = async (id: string, field: keyof Project, value: string | string[]) => {
    setProjects(projects.map((p) => (p.id === id ? { ...p, [field]: value } : p)));
  };

  const saveProject = async (p: Project) => {
    const { error } = await supabase
      .from('projects')
      .update({
        title: p.title,
        description: p.description,
        image_url: p.image_url,
        project_url: p.project_url,
        tags: p.tags,
      })
      .eq('id', p.id);
    if (error) toast.error('Failed to save project');
    else toast.success('Project saved');
  };

  const deleteProject = async (id: string) => {
    const { error } = await supabase.from('projects').delete().eq('id', id);
    if (error) {
      toast.error('Failed to delete');
      return;
    }
    setProjects(projects.filter((p) => p.id !== id));
    toast.success('Project deleted');
  };

  const addSkill = async () => {
    if (!portfolio) return;
    const { data, error } = await supabase
      .from('skills')
      .insert({ portfolio_id: portfolio.id, name: 'New Skill', level: 80, sort_order: skills.length })
      .select()
      .single();
    if (error) {
      toast.error('Failed to add skill');
      return;
    }
    setSkills([...skills, data as Skill]);
  };

  const updateSkill = async (id: string, field: keyof Skill, value: string | number) => {
    setSkills(skills.map((s) => (s.id === id ? { ...s, [field]: value } : s)));
  };

  const saveSkill = async (s: Skill) => {
    const { error } = await supabase
      .from('skills')
      .update({ name: s.name, level: s.level })
      .eq('id', s.id);
    if (error) toast.error('Failed to save skill');
    else toast.success('Skill saved');
  };

  const deleteSkill = async (id: string) => {
    const { error } = await supabase.from('skills').delete().eq('id', id);
    if (error) {
      toast.error('Failed to delete');
      return;
    }
    setSkills(skills.filter((s) => s.id !== id));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const tabs: { id: Tab; label: string; icon: typeof User }[] = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'projects', label: 'Projects', icon: FolderGit2 },
    { id: 'skills', label: 'Skills', icon: Star },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold tracking-tight">Portfolio Editor</h1>
        <p className="text-muted-foreground mt-1">Craft your portfolio. Changes save to your live site.</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 rounded-xl bg-card border border-border w-fit">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all relative',
              tab === t.id ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
            )}
          >
            {tab === t.id && (
              <motion.div
                layoutId="editor-tab"
                className="absolute inset-0 bg-primary/10 rounded-lg"
              />
            )}
            <t.icon className="w-4 h-4 relative z-10" />
            <span className="relative z-10">{t.label}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {tab === 'profile' && (
          <motion.div
            key="profile"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="p-6 lg:p-8 max-w-2xl">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-chart-3 flex items-center justify-center text-2xl font-bold text-primary-foreground">
                  {form.name?.charAt(0).toUpperCase() || 'U'}
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Profile Preview</p>
                  <p className="font-medium">{form.name || 'Your name'}</p>
                </div>
              </div>

              <div className="grid gap-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full name</Label>
                    <Input
                      id="name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="title">Professional title</Label>
                    <Input
                      id="title"
                      value={form.title}
                      onChange={(e) => setForm({ ...form, title: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bio">Bio</Label>
                  <Textarea
                    id="bio"
                    rows={4}
                    value={form.bio}
                    onChange={(e) => setForm({ ...form, bio: e.target.value })}
                    placeholder="Tell visitors about yourself..."
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="avatar">Avatar URL</Label>
                    <Input
                      id="avatar"
                      value={form.avatar_url}
                      onChange={(e) => setForm({ ...form, avatar_url: e.target.value })}
                      placeholder="https://..."
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      value={form.location}
                      onChange={(e) => setForm({ ...form, location: e.target.value })}
                      placeholder="San Francisco, CA"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="email">Contact email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="website">Website</Label>
                    <Input
                      id="website"
                      value={form.website}
                      onChange={(e) => setForm({ ...form, website: e.target.value })}
                      placeholder="https://..."
                    />
                  </div>
                </div>

                <Button onClick={saveProfile} disabled={saving} className="w-fit glow-sm">
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  Save profile
                </Button>
              </div>
            </Card>
          </motion.div>
        )}

        {tab === 'projects' && (
          <motion.div
            key="projects"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="space-y-4"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">{projects.length} projects</p>
              <Button onClick={addProject} size="sm" className="glow-sm">
                <Plus className="w-4 h-4" /> Add project
              </Button>
            </div>

            {projects.length === 0 ? (
              <Card className="p-12 text-center">
                <FolderGit2 className="w-10 h-10 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No projects yet. Add your first one!</p>
              </Card>
            ) : (
              <div className="grid gap-4">
                {projects.map((p, i) => (
                  <ProjectCard
                    key={p.id}
                    project={p}
                    index={i}
                    onUpdate={updateProject}
                    onSave={saveProject}
                    onDelete={deleteProject}
                  />
                ))}
              </div>
            )}
          </motion.div>
        )}

        {tab === 'skills' && (
          <motion.div
            key="skills"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="space-y-4"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">{skills.length} skills</p>
              <Button onClick={addSkill} size="sm" className="glow-sm">
                <Plus className="w-4 h-4" /> Add skill
              </Button>
            </div>

            {skills.length === 0 ? (
              <Card className="p-12 text-center">
                <Star className="w-10 h-10 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No skills yet. Add your first one!</p>
              </Card>
            ) : (
              <Card className="p-6 space-y-4">
                {skills.map((s) => (
                  <div key={s.id} className="flex items-center gap-4 group">
                    <GripVertical className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                    <Input
                      value={s.name}
                      onChange={(e) => updateSkill(s.id, 'name', e.target.value)}
                      className="flex-1"
                    />
                    <div className="flex items-center gap-3 w-48">
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={s.level}
                        onChange={(e) => updateSkill(s.id, 'level', parseInt(e.target.value))}
                        className="flex-1 accent-primary"
                      />
                      <span className="text-sm text-muted-foreground w-10 text-right">{s.level}%</span>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => saveSkill(s)}>
                      <Save className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => deleteSkill(s.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </Card>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ProjectCard({
  project,
  index,
  onUpdate,
  onSave,
  onDelete,
}: {
  project: Project;
  index: number;
  onUpdate: (id: string, field: keyof Project, value: string | string[]) => void;
  onSave: (p: Project) => void;
  onDelete: (id: string) => void;
}) {
  const [tagInput, setTagInput] = useState('');

  const addTag = () => {
    if (!tagInput.trim()) return;
    onUpdate(project.id, 'tags', [...project.tags, tagInput.trim()]);
    setTagInput('');
  };

  const removeTag = (tag: string) => {
    onUpdate(project.id, 'tags', project.tags.filter((t) => t !== tag));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <Card className="p-5">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <GripVertical className="w-4 h-4" />
            Project #{index + 1}
          </div>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="sm" onClick={() => onSave(project)}>
              <Save className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(project.id)}
              className="text-destructive hover:text-destructive"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Title</Label>
            <Input
              value={project.title}
              onChange={(e) => onUpdate(project.id, 'title', e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label>Project URL</Label>
            <Input
              value={project.project_url}
              onChange={(e) => onUpdate(project.id, 'project_url', e.target.value)}
              placeholder="https://..."
            />
          </div>
        </div>

        <div className="space-y-2 mt-4">
          <Label>Description</Label>
          <Textarea
            rows={2}
            value={project.description}
            onChange={(e) => onUpdate(project.id, 'description', e.target.value)}
          />
        </div>

        <div className="space-y-2 mt-4">
          <Label>Image URL</Label>
          <Input
            value={project.image_url}
            onChange={(e) => onUpdate(project.id, 'image_url', e.target.value)}
            placeholder="https://..."
          />
        </div>

        <div className="space-y-2 mt-4">
          <Label>Tags</Label>
          <div className="flex flex-wrap gap-2 mb-2">
            {project.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="gap-1">
                {tag}
                <button onClick={() => removeTag(tag)}>
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            ))}
          </div>
          <div className="flex gap-2">
            <Input
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addTag()}
              placeholder="Add a tag..."
              className="flex-1"
            />
            <Button variant="outline" size="sm" onClick={addTag}>
              Add
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
