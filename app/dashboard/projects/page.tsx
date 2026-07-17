'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  Trash2,
  Save,
  Loader2,
  Star,
  X,
  Image as ImageIcon,
  Github,
  ExternalLink,
  GripVertical,
  FolderGit2,
  Camera,
} from 'lucide-react';
import Image from 'next/image';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useAuth } from '@/lib/auth-context';
import { supabase, type Portfolio, type Project } from '@/lib/supabase';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

const CATEGORIES = [
  { id: 'web', label: 'Web App' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'ai', label: 'AI/ML' },
  { id: 'design', label: 'Design' },
  { id: 'game', label: 'Game' },
  { id: 'other', label: 'Other' },
];

export default function ProjectsManagerPage() {
  const { user } = useAuth();
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Project | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [tagInput, setTagInput] = useState('');

  const [form, setForm] = useState({
    title: '',
    description: '',
    image_url: '',
    project_url: '',
    github_url: '',
    tags: [] as string[],
    category: 'web',
    featured: false,
  });

  const load = useCallback(async () => {
    if (!user) return;
    const { data: pf } = await supabase.from('portfolios').select('*').eq('user_id', user.id).maybeSingle();
    if (pf) {
      setPortfolio(pf as Portfolio);
      const { data: pr } = await supabase
        .from('projects')
        .select('*')
        .eq('portfolio_id', pf.id)
        .order('sort_order');
      setProjects((pr as Project[]) || []);
    }
    setLoading(false);
  }, [user]);

  useEffect(() => {
    load();
  }, [load]);

  const openNew = () => {
    setEditing(null);
    setForm({ title: '', description: '', image_url: '', project_url: '', github_url: '', tags: [], category: 'web', featured: false });
    setTagInput('');
    setDialogOpen(true);
  };

  const openEdit = (p: Project) => {
    setEditing(p);
    setForm({
      title: p.title,
      description: p.description,
      image_url: p.image_url,
      project_url: p.project_url,
      github_url: p.github_url || '',
      tags: p.tags || [],
      category: p.category || 'web',
      featured: p.featured || false,
    });
    setTagInput('');
    setDialogOpen(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image must be less than 5MB');
      return;
    }
    setUploading(true);
    const ext = file.name.split('.').pop();
    const filePath = `${user.id}/${Date.now()}.${ext}`;
    const { error: upErr } = await supabase.storage.from('project-images').upload(filePath, file);
    if (upErr) {
      toast.error('Upload failed');
      setUploading(false);
      return;
    }
    const { data: urlData } = supabase.storage.from('project-images').getPublicUrl(filePath);
    setForm((prev) => ({ ...prev, image_url: urlData.publicUrl }));
    setUploading(false);
    toast.success('Image uploaded');
  };

  const addTag = () => {
    const t = tagInput.trim();
    if (t && !form.tags.includes(t)) {
      setForm({ ...form, tags: [...form.tags, t] });
      setTagInput('');
    }
  };

  const removeTag = (tag: string) => {
    setForm({ ...form, tags: form.tags.filter((t) => t !== tag) });
  };

  const handleSave = async () => {
    if (!portfolio) return;
    if (!form.title.trim()) {
      toast.error('Title is required');
      return;
    }
    setSaving(true);

    if (editing) {
      const { error } = await supabase
        .from('projects')
        .update({
          title: form.title,
          description: form.description,
          image_url: form.image_url,
          project_url: form.project_url,
          github_url: form.github_url,
          tags: form.tags,
          category: form.category,
          featured: form.featured,
          updated_at: new Date().toISOString(),
        })
        .eq('id', editing.id);
      if (error) {
        toast.error('Failed to save project');
      } else {
        toast.success('Project updated');
        setDialogOpen(false);
        load();
      }
    } else {
      const { error } = await supabase.from('projects').insert({
        portfolio_id: portfolio.id,
        title: form.title,
        description: form.description,
        image_url: form.image_url,
        project_url: form.project_url,
        github_url: form.github_url,
        tags: form.tags,
        category: form.category,
        featured: form.featured,
        sort_order: projects.length,
      });
      if (error) {
        toast.error('Failed to add project');
      } else {
        toast.success('Project added');
        setDialogOpen(false);
        load();
      }
    }
    setSaving(false);
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from('projects').delete().eq('id', id);
    if (error) {
      toast.error('Failed to delete');
      return;
    }
    setProjects(projects.filter((p) => p.id !== id));
    toast.success('Project deleted');
  };

  const toggleFeatured = async (p: Project) => {
    const { error } = await supabase
      .from('projects')
      .update({ featured: !p.featured, updated_at: new Date().toISOString() })
      .eq('id', p.id);
    if (error) {
      toast.error('Failed to update');
      return;
    }
    setProjects(projects.map((pr) => (pr.id === p.id ? { ...pr, featured: !pr.featured } : pr)));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const featuredCount = projects.filter((p) => p.featured).length;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">Projects</h1>
          <p className="text-muted-foreground mt-1">
            {projects.length} projects · {featuredCount} featured
          </p>
        </div>
        <Button onClick={openNew} className="glow-sm">
          <Plus className="w-4 h-4" /> Add project
        </Button>
      </div>

      {projects.length === 0 ? (
        <Card className="p-16 text-center">
          <FolderGit2 className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="font-display text-lg font-semibold mb-2">No projects yet</h3>
          <p className="text-sm text-muted-foreground mb-6">Add your first project to showcase your work.</p>
          <Button onClick={openNew} className="glow-sm">
            <Plus className="w-4 h-4" /> Add your first project
          </Button>
        </Card>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
            >
              <Card className="overflow-hidden group hover:border-primary/40 transition-colors">
                <div className="relative h-40 bg-muted overflow-hidden">
                  {p.image_url ? (
                    <Image src={p.image_url} alt={p.title} fill className="object-cover group-hover:scale-105 transition-transform duration-300" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <ImageIcon className="w-8 h-8 text-muted-foreground" />
                    </div>
                  )}
                  {p.featured && (
                    <div className="absolute top-2 right-2">
                      <Badge className="bg-warning text-warning-foreground">
                        <Star className="w-3 h-3 mr-1 fill-current" /> Featured
                      </Badge>
                    </div>
                  )}
                  <div className="absolute top-2 left-2">
                    <Badge variant="secondary" className="capitalize">{CATEGORIES.find((c) => c.id === p.category)?.label || p.category}</Badge>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-sm mb-1 truncate">{p.title}</h3>
                  <p className="text-xs text-muted-foreground line-clamp-2 mb-3">{p.description}</p>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {p.tags?.slice(0, 3).map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                    ))}
                    {p.tags?.length > 3 && <Badge variant="secondary" className="text-xs">+{p.tags.length - 3}</Badge>}
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {p.github_url && (
                        <a href={p.github_url} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground">
                          <Github className="w-4 h-4" />
                        </a>
                      )}
                      {p.project_url && (
                        <a href={p.project_url} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground">
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                    <div className="flex items-center gap-1">
                      <Button variant="ghost" size="sm" onClick={() => toggleFeatured(p)} className="h-7 w-7 p-0">
                        <Star className={cn('w-3.5 h-3.5', p.featured && 'fill-warning text-warning')} />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => openEdit(p)} className="text-xs h-7">Edit</Button>
                      <Button variant="ghost" size="sm" onClick={() => handleDelete(p.id)} className="text-destructive h-7 w-7 p-0">
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      {/* Add/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editing ? 'Edit Project' : 'Add New Project'}</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            {/* Image upload */}
            <div className="space-y-2">
              <Label>Project Image</Label>
              <div className="relative group">
                <div className="h-40 rounded-xl border-2 border-dashed border-border overflow-hidden bg-muted/30">
                  {form.image_url ? (
                    <Image src={form.image_url} alt="Preview" fill className="object-cover" />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-muted-foreground">
                      <ImageIcon className="w-8 h-8 mb-2" />
                      <p className="text-xs">Upload an image</p>
                    </div>
                  )}
                </div>
                <label className="absolute inset-0 flex items-center justify-center bg-background/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer rounded-xl">
                  {uploading ? (
                    <Loader2 className="w-6 h-6 animate-spin text-primary" />
                  ) : (
                    <div className="flex items-center gap-2 text-sm">
                      <Camera className="w-4 h-4 text-primary" /> Upload image
                    </div>
                  )}
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                </label>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Title</Label>
                <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="My Awesome Project" />
              </div>
              <div className="space-y-2">
                <Label>Category</Label>
                <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map((c) => <SelectItem key={c.id} value={c.id}>{c.label}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} placeholder="Describe your project..." />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>GitHub URL</Label>
                <div className="relative">
                  <Github className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input value={form.github_url} onChange={(e) => setForm({ ...form, github_url: e.target.value })} placeholder="https://github.com/..." className="pl-10" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Live Demo URL</Label>
                <div className="relative">
                  <ExternalLink className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input value={form.project_url} onChange={(e) => setForm({ ...form, project_url: e.target.value })} placeholder="https://..." className="pl-10" />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Technologies / Tags</Label>
              <div className="flex flex-wrap gap-2 mb-2">
                {form.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="gap-1">
                    {tag}
                    <button onClick={() => removeTag(tag)}><X className="w-3 h-3" /></button>
                  </Badge>
                ))}
              </div>
              <div className="flex gap-2">
                <Input value={tagInput} onChange={(e) => setTagInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())} placeholder="Add a technology..." className="flex-1" />
                <Button variant="outline" size="sm" onClick={addTag}>Add</Button>
              </div>
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
              <div>
                <p className="text-sm font-medium">Featured project</p>
                <p className="text-xs text-muted-foreground">Show this project prominently in your portfolio.</p>
              </div>
              <Switch checked={form.featured} onCheckedChange={(v) => setForm({ ...form, featured: v })} />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
              <Button onClick={handleSave} disabled={saving || uploading} className="glow-sm">
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                {editing ? 'Save changes' : 'Add project'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
