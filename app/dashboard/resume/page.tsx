'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  FileText,
  Upload,
  Download,
  Trash2,
  Loader2,
  CheckCircle2,
  Eye,
  RefreshCw,
  FileCheck,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/lib/auth-context';
import { supabase, type Portfolio, type Resume } from '@/lib/supabase';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

export default function ResumeManagerPage() {
  const { user } = useAuth();
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null);
  const [resume, setResume] = useState<Resume | null>(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [enableDownload, setEnableDownload] = useState(true);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!user) return;
    const { data: pf } = await supabase.from('portfolios').select('*').eq('user_id', user.id).maybeSingle();
    if (pf) {
      setPortfolio(pf as Portfolio);
      const { data: rs } = await supabase
        .from('resumes')
        .select('*')
        .eq('portfolio_id', pf.id)
        .eq('is_active', true)
        .maybeSingle();
      if (rs) {
        setResume(rs as Resume);
        if (rs.file_url) {
          const { data: signed } = await supabase.storage.from('resumes').createSignedUrl(rs.file_url, 3600);
          if (signed) setPreviewUrl(signed.signedUrl);
        }
      }
    }
    setLoading(false);
  }, [user]);

  useEffect(() => {
    load();
  }, [load]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>, replace: boolean = false) => {
    const file = e.target.files?.[0];
    if (!file || !user || !portfolio) return;

    if (file.type !== 'application/pdf') {
      toast.error('Only PDF files are allowed');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      toast.error('File must be less than 10MB');
      return;
    }

    setUploading(true);

    const filePath = `${user.id}/resume.pdf`;

    if (resume && replace) {
      const { error: upErr } = await supabase.storage.from('resumes').upload(filePath, file, { upsert: true });
      if (upErr) {
        toast.error('Upload failed');
        setUploading(false);
        return;
      }
      const { error: updErr } = await supabase
        .from('resumes')
        .update({ updated_at: new Date().toISOString() })
        .eq('id', resume.id);
      if (updErr) toast.error('Failed to update record');
      else toast.success('Resume replaced');
    } else {
      const { error: upErr } = await supabase.storage.from('resumes').upload(filePath, file, { upsert: true });
      if (upErr) {
        toast.error('Upload failed');
        setUploading(false);
        return;
      }
      if (resume) {
        await supabase.from('resumes').update({ is_active: false }).eq('id', resume.id);
      }
      const { data: newResume, error: insErr } = await supabase
        .from('resumes')
        .insert({
          portfolio_id: portfolio.id,
          title: file.name.replace(/\.pdf$/i, ''),
          file_url: filePath,
          file_type: 'pdf',
          is_active: true,
        })
        .select()
        .single();
      if (insErr) {
        toast.error('Failed to save resume');
      } else {
        setResume(newResume as Resume);
        toast.success('Resume uploaded');
      }
    }

    const { data: signed } = await supabase.storage.from('resumes').createSignedUrl(filePath, 3600);
    if (signed) setPreviewUrl(signed.signedUrl);

    setUploading(false);
    load();
  };

  const handleDownload = async () => {
    if (!resume) return;
    const { data, error } = await supabase.storage.from('resumes').download(resume.file_url);
    if (error || !data) {
      toast.error('Download failed');
      return;
    }
    const url = URL.createObjectURL(data);
    const a = document.createElement('a');
    a.href = url;
    a.download = resume.title || 'resume.pdf';
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Download started');
  };

  const handleDelete = async () => {
    if (!resume) return;
    const { error: delErr } = await supabase.storage.from('resumes').remove([resume.file_url]);
    const { error: dbErr } = await supabase.from('resumes').delete().eq('id', resume.id);
    if (dbErr) {
      toast.error('Failed to delete');
      return;
    }
    setResume(null);
    setPreviewUrl(null);
    toast.success('Resume deleted');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="font-display text-3xl font-bold tracking-tight">Resume Manager</h1>
        <p className="text-muted-foreground mt-1">Upload, preview, and manage your resume PDF.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Upload / Status Card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-xl bg-primary/10">
                <FileText className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="font-display text-xl font-semibold">Resume File</h2>
                <p className="text-sm text-muted-foreground">PDF format, up to 10MB.</p>
              </div>
            </div>

            {!resume ? (
              <div className="space-y-4">
                <label className="block">
                  <div className="border-2 border-dashed border-border rounded-xl p-12 text-center hover:border-primary/40 transition-colors cursor-pointer">
                    {uploading ? (
                      <Loader2 className="w-10 h-10 animate-spin text-primary mx-auto mb-3" />
                    ) : (
                      <>
                        <Upload className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                        <p className="text-sm font-medium">Click to upload your resume</p>
                        <p className="text-xs text-muted-foreground mt-1">PDF files only, max 10MB</p>
                      </>
                    )}
                  </div>
                  <input type="file" accept="application/pdf" onChange={(e) => handleUpload(e)} className="hidden" disabled={uploading} />
                </label>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-4 rounded-xl bg-muted/30">
                  <div className="w-12 h-12 rounded-lg bg-destructive/10 flex items-center justify-center flex-shrink-0">
                    <FileCheck className="w-6 h-6 text-destructive" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">{resume.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="secondary">PDF</Badge>
                      <Badge variant="default" className="bg-success text-success-foreground">
                        <CheckCircle2 className="w-3 h-3 mr-1" /> Active
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Button variant="outline" onClick={handleDownload}>
                    <Download className="w-4 h-4" /> Download
                  </Button>
                  <label>
                    <Button variant="outline" className="w-full" disabled={uploading}>
                      {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
                      Replace
                    </Button>
                    <input type="file" accept="application/pdf" onChange={(e) => handleUpload(e, true)} className="hidden" disabled={uploading} />
                  </label>
                </div>

                <Button variant="outline" onClick={handleDelete} className="w-full text-destructive hover:text-destructive">
                  <Trash2 className="w-4 h-4" /> Delete resume
                </Button>
              </div>
            )}
          </Card>
        </motion.div>

        {/* Download Settings */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }}>
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-xl bg-primary/10">
                <Eye className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="font-display text-xl font-semibold">Visibility</h2>
                <p className="text-sm text-muted-foreground">Control resume download on your portfolio.</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30">
                <div>
                  <p className="font-medium text-sm">Enable download button</p>
                  <p className="text-xs text-muted-foreground mt-0.5">Show a download button on your portfolio.</p>
                </div>
                <Switch checked={enableDownload} onCheckedChange={setEnableDownload} />
              </div>

              <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30">
                <div>
                  <p className="font-medium text-sm">Show in resume section</p>
                  <p className="text-xs text-muted-foreground mt-0.5">Display resume section in builder.</p>
                </div>
                <Switch checked={true} disabled />
              </div>

              <div className="p-4 rounded-lg bg-muted/30">
                <p className="text-sm font-medium mb-2">Public URL</p>
                <p className="text-xs text-muted-foreground">
                  When your portfolio is published, visitors can download your resume directly.
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Resume Preview */}
      {previewUrl && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.2 }}>
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-primary/10">
                <Eye className="w-5 h-5 text-primary" />
              </div>
              <h2 className="font-display text-xl font-semibold">Resume Preview</h2>
            </div>
            <div className="w-full rounded-xl overflow-hidden border border-border bg-background">
              <iframe src={previewUrl} className="w-full h-[600px]" title="Resume Preview" />
            </div>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
