/*
# Storage Buckets + is_admin() Helper + Storage RLS Policies

## Overview
1. Creates `is_admin()` SQL function for admin role detection via JWT.
2. Creates 7 storage buckets (6 public, 1 private).
3. Creates 28 storage RLS policies (4 per bucket: SELECT/INSERT/UPDATE/DELETE).

## is_admin() Function
- Reads `app_metadata.role` from the JWT.
- Returns true if role = 'admin', false otherwise.
- SECURITY INVOKER, STABLE — safe to call from RLS policies.
- Returns false for unauthenticated (anon) users.

## Storage Buckets
| Bucket | Public | Purpose |
|---|---|---|
| avatars | yes | User profile avatars |
| portfolio-images | yes | Portfolio header/hero images |
| project-images | yes | Project thumbnail/screenshot images |
| blog-images | yes | Blog post cover images |
| certificates | yes | Certificate badge images |
| assets | yes | General static assets |
| resume-files | no | Private resume PDFs (owner-only read) |

## Storage Policies
- Public buckets: anon + authenticated SELECT; authenticated INSERT; owner + admin UPDATE/DELETE.
- Private bucket (resume-files): owner + admin SELECT; authenticated INSERT; owner + admin UPDATE/DELETE.
- Admins (`is_admin()`) get full access to all buckets via OR override in every policy.
*/

-- ============================================================
-- is_admin() helper function
-- ============================================================
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
SECURITY INVOKER
STABLE
AS $$
  SELECT COALESCE(
    (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin',
    false
  );
$$;

-- ============================================================
-- Storage buckets
-- ============================================================
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types) VALUES
  ('avatars', 'avatars', true, 5242880, ARRAY['image/jpeg','image/png','image/webp','image/gif']),
  ('portfolio-images', 'portfolio-images', true, 10485760, ARRAY['image/jpeg','image/png','image/webp']),
  ('project-images', 'project-images', true, 10485760, ARRAY['image/jpeg','image/png','image/webp','image/gif']),
  ('blog-images', 'blog-images', true, 10485760, ARRAY['image/jpeg','image/png','image/webp']),
  ('certificates', 'certificates', true, 5242880, ARRAY['image/jpeg','image/png','image/webp','application/pdf']),
  ('assets', 'assets', true, 10485760, ARRAY['image/jpeg','image/png','image/webp','image/svg+xml','application/pdf','text/css','application/javascript']),
  ('resume-files', 'resume-files', false, 10485760, ARRAY['application/pdf','application/msword','application/vnd.openxmlformats-officedocument.wordprocessingml.document'])
ON CONFLICT (id) DO NOTHING;

-- ============================================================
-- Storage RLS policies: avatars (public read)
-- ============================================================
DROP POLICY IF EXISTS "st_avatars_select" ON storage.objects;
CREATE POLICY "st_avatars_select" ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'avatars' OR public.is_admin());

DROP POLICY IF EXISTS "st_avatars_insert" ON storage.objects;
CREATE POLICY "st_avatars_insert" ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'avatars' OR public.is_admin());

DROP POLICY IF EXISTS "st_avatars_update" ON storage.objects;
CREATE POLICY "st_avatars_update" ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id = 'avatars' AND owner = auth.uid() OR public.is_admin())
  WITH CHECK (bucket_id = 'avatars' AND owner = auth.uid() OR public.is_admin());

DROP POLICY IF EXISTS "st_avatars_delete" ON storage.objects;
CREATE POLICY "st_avatars_delete" ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'avatars' AND owner = auth.uid() OR public.is_admin());

-- ============================================================
-- Storage RLS policies: portfolio-images (public read)
-- ============================================================
DROP POLICY IF EXISTS "st_portfolio_images_select" ON storage.objects;
CREATE POLICY "st_portfolio_images_select" ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'portfolio-images' OR public.is_admin());

DROP POLICY IF EXISTS "st_portfolio_images_insert" ON storage.objects;
CREATE POLICY "st_portfolio_images_insert" ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'portfolio-images' OR public.is_admin());

DROP POLICY IF EXISTS "st_portfolio_images_update" ON storage.objects;
CREATE POLICY "st_portfolio_images_update" ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id = 'portfolio-images' AND owner = auth.uid() OR public.is_admin())
  WITH CHECK (bucket_id = 'portfolio-images' AND owner = auth.uid() OR public.is_admin());

DROP POLICY IF EXISTS "st_portfolio_images_delete" ON storage.objects;
CREATE POLICY "st_portfolio_images_delete" ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'portfolio-images' AND owner = auth.uid() OR public.is_admin());

-- ============================================================
-- Storage RLS policies: project-images (public read)
-- ============================================================
DROP POLICY IF EXISTS "st_project_images_select" ON storage.objects;
CREATE POLICY "st_project_images_select" ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'project-images' OR public.is_admin());

DROP POLICY IF EXISTS "st_project_images_insert" ON storage.objects;
CREATE POLICY "st_project_images_insert" ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'project-images' OR public.is_admin());

DROP POLICY IF EXISTS "st_project_images_update" ON storage.objects;
CREATE POLICY "st_project_images_update" ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id = 'project-images' AND owner = auth.uid() OR public.is_admin())
  WITH CHECK (bucket_id = 'project-images' AND owner = auth.uid() OR public.is_admin());

DROP POLICY IF EXISTS "st_project_images_delete" ON storage.objects;
CREATE POLICY "st_project_images_delete" ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'project-images' AND owner = auth.uid() OR public.is_admin());

-- ============================================================
-- Storage RLS policies: blog-images (public read)
-- ============================================================
DROP POLICY IF EXISTS "st_blog_images_select" ON storage.objects;
CREATE POLICY "st_blog_images_select" ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'blog-images' OR public.is_admin());

DROP POLICY IF EXISTS "st_blog_images_insert" ON storage.objects;
CREATE POLICY "st_blog_images_insert" ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'blog-images' OR public.is_admin());

DROP POLICY IF EXISTS "st_blog_images_update" ON storage.objects;
CREATE POLICY "st_blog_images_update" ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id = 'blog-images' AND owner = auth.uid() OR public.is_admin())
  WITH CHECK (bucket_id = 'blog-images' AND owner = auth.uid() OR public.is_admin());

DROP POLICY IF EXISTS "st_blog_images_delete" ON storage.objects;
CREATE POLICY "st_blog_images_delete" ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'blog-images' AND owner = auth.uid() OR public.is_admin());

-- ============================================================
-- Storage RLS policies: certificates (public read)
-- ============================================================
DROP POLICY IF EXISTS "st_certificates_select" ON storage.objects;
CREATE POLICY "st_certificates_select" ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'certificates' OR public.is_admin());

DROP POLICY IF EXISTS "st_certificates_insert" ON storage.objects;
CREATE POLICY "st_certificates_insert" ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'certificates' OR public.is_admin());

DROP POLICY IF EXISTS "st_certificates_update" ON storage.objects;
CREATE POLICY "st_certificates_update" ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id = 'certificates' AND owner = auth.uid() OR public.is_admin())
  WITH CHECK (bucket_id = 'certificates' AND owner = auth.uid() OR public.is_admin());

DROP POLICY IF EXISTS "st_certificates_delete" ON storage.objects;
CREATE POLICY "st_certificates_delete" ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'certificates' AND owner = auth.uid() OR public.is_admin());

-- ============================================================
-- Storage RLS policies: assets (public read)
-- ============================================================
DROP POLICY IF EXISTS "st_assets_select" ON storage.objects;
CREATE POLICY "st_assets_select" ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'assets' OR public.is_admin());

DROP POLICY IF EXISTS "st_assets_insert" ON storage.objects;
CREATE POLICY "st_assets_insert" ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'assets' OR public.is_admin());

DROP POLICY IF EXISTS "st_assets_update" ON storage.objects;
CREATE POLICY "st_assets_update" ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id = 'assets' AND owner = auth.uid() OR public.is_admin())
  WITH CHECK (bucket_id = 'assets' AND owner = auth.uid() OR public.is_admin());

DROP POLICY IF EXISTS "st_assets_delete" ON storage.objects;
CREATE POLICY "st_assets_delete" ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'assets' AND owner = auth.uid() OR public.is_admin());

-- ============================================================
-- Storage RLS policies: resume-files (PRIVATE — owner-only read)
-- ============================================================
DROP POLICY IF EXISTS "st_resume_files_select" ON storage.objects;
CREATE POLICY "st_resume_files_select" ON storage.objects FOR SELECT
  TO authenticated
  USING (bucket_id = 'resume-files' AND owner = auth.uid() OR public.is_admin());

DROP POLICY IF EXISTS "st_resume_files_insert" ON storage.objects;
CREATE POLICY "st_resume_files_insert" ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'resume-files' OR public.is_admin());

DROP POLICY IF EXISTS "st_resume_files_update" ON storage.objects;
CREATE POLICY "st_resume_files_update" ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id = 'resume-files' AND owner = auth.uid() OR public.is_admin())
  WITH CHECK (bucket_id = 'resume-files' AND owner = auth.uid() OR public.is_admin());

DROP POLICY IF EXISTS "st_resume_files_delete" ON storage.objects;
CREATE POLICY "st_resume_files_delete" ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'resume-files' AND owner = auth.uid() OR public.is_admin());
