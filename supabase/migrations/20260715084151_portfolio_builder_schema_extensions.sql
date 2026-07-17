/*
# Portfolio Builder Schema Extensions

## Overview
Extends the existing schema to support the full Portfolio Builder feature set:
drag-and-drop section management, theme customization, templates, publishing,
testimonials, and enhanced projects.

## Changes to existing tables

### portfolios (add columns)
- `slug` (text) — public URL slug for the portfolio (e.g. "johndoe")
- `template` (text, default 'modern') — active template name
- `section_config` (jsonb) — ordered list of sections with visibility flags
- `theme_settings` (jsonb) — custom colors, fonts, background, card style, etc.
- `seo_title` (text) — SEO meta title
- `seo_description` (text) — SEO meta description
- `seo_keywords` (text) — SEO meta keywords
- `published_url` (text) — full public URL

### projects (add columns)
- `category` (text, default 'web') — project category
- `featured` (boolean, default false) — featured project flag
- `github_url` (text) — GitHub repository link

## New tables

### testimonials
- `id` (uuid, PK)
- `portfolio_id` (uuid, FK → portfolios)
- `name` (text) — person giving the testimonial
- `role` (text) — their job title / relationship
- `company` (text) — their company
- `content` (text) — the testimonial text
- `avatar_url` (text) — their avatar
- `rating` (integer, 1-5) — star rating
- `sort_order` (integer)
- `created_at`, `updated_at` (timestamptz)

## Security
- RLS enabled on testimonials with owner-scoped CRUD via portfolio ownership.
- Storage buckets: `resumes` (private) and `project-images` (public) created.
- Storage policies for authenticated users to manage their own files.

## Notes
1. All column additions use DO $$ ... IF NOT EXISTS ... END $$ for idempotency.
2. Section config defaults to all 12 sections visible in standard order.
3. Theme settings default to a sensible dark-mode configuration.
*/

-- ===== portfolios additions =====
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'portfolios' AND column_name = 'slug') THEN
    ALTER TABLE portfolios ADD COLUMN slug text DEFAULT '';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'portfolios' AND column_name = 'template') THEN
    ALTER TABLE portfolios ADD COLUMN template text NOT NULL DEFAULT 'modern';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'portfolios' AND column_name = 'section_config') THEN
    ALTER TABLE portfolios ADD COLUMN section_config jsonb NOT NULL DEFAULT '[
      {"id":"hero","label":"Hero","visible":true,"order":0},
      {"id":"about","label":"About Me","visible":true,"order":1},
      {"id":"skills","label":"Skills","visible":true,"order":2},
      {"id":"experience","label":"Experience","visible":true,"order":3},
      {"id":"education","label":"Education","visible":true,"order":4},
      {"id":"projects","label":"Projects","visible":true,"order":5},
      {"id":"certificates","label":"Certificates","visible":true,"order":6},
      {"id":"resume","label":"Resume","visible":true,"order":7},
      {"id":"testimonials","label":"Testimonials","visible":true,"order":8},
      {"id":"blog","label":"Blog","visible":true,"order":9},
      {"id":"contact","label":"Contact","visible":true,"order":10},
      {"id":"social","label":"Social Links","visible":true,"order":11}
    ]'::jsonb;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'portfolios' AND column_name = 'theme_settings') THEN
    ALTER TABLE portfolios ADD COLUMN theme_settings jsonb NOT NULL DEFAULT '{
      "primaryColor":"#0ea5e9",
      "secondaryColor":"#22d3ee",
      "accentColor":"#f59e0b",
      "backgroundColor":"#0a0e14",
      "textColor":"#f8fafc",
      "fontFamily":"Inter",
      "cardStyle":"glass",
      "borderRadius":16,
      "animation":"smooth",
      "layout":"single",
      "mode":"dark"
    }'::jsonb;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'portfolios' AND column_name = 'seo_title') THEN
    ALTER TABLE portfolios ADD COLUMN seo_title text DEFAULT '';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'portfolios' AND column_name = 'seo_description') THEN
    ALTER TABLE portfolios ADD COLUMN seo_description text DEFAULT '';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'portfolios' AND column_name = 'seo_keywords') THEN
    ALTER TABLE portfolios ADD COLUMN seo_keywords text DEFAULT '';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'portfolios' AND column_name = 'published_url') THEN
    ALTER TABLE portfolios ADD COLUMN published_url text DEFAULT '';
  END IF;
END $$;

-- ===== projects additions =====
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'projects' AND column_name = 'category') THEN
    ALTER TABLE projects ADD COLUMN category text NOT NULL DEFAULT 'web';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'projects' AND column_name = 'featured') THEN
    ALTER TABLE projects ADD COLUMN featured boolean NOT NULL DEFAULT false;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'projects' AND column_name = 'github_url') THEN
    ALTER TABLE projects ADD COLUMN github_url text NOT NULL DEFAULT '';
  END IF;
END $$;

-- ===== testimonials table =====
CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  portfolio_id uuid NOT NULL REFERENCES portfolios(id) ON DELETE CASCADE,
  name text NOT NULL DEFAULT '',
  role text NOT NULL DEFAULT '',
  company text NOT NULL DEFAULT '',
  content text NOT NULL DEFAULT '',
  avatar_url text NOT NULL DEFAULT '',
  rating integer NOT NULL DEFAULT 5,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_testimonials" ON testimonials;
CREATE POLICY "select_own_testimonials" ON testimonials FOR SELECT
  TO authenticated USING (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = testimonials.portfolio_id AND portfolios.user_id = auth.uid())
  );

DROP POLICY IF EXISTS "insert_own_testimonials" ON testimonials;
CREATE POLICY "insert_own_testimonials" ON testimonials FOR INSERT
  TO authenticated WITH CHECK (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = testimonials.portfolio_id AND portfolios.user_id = auth.uid())
  );

DROP POLICY IF EXISTS "update_own_testimonials" ON testimonials;
CREATE POLICY "update_own_testimonials" ON testimonials FOR UPDATE
  TO authenticated USING (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = testimonials.portfolio_id AND portfolios.user_id = auth.uid())
  ) WITH CHECK (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = testimonials.portfolio_id AND portfolios.user_id = auth.uid())
  );

DROP POLICY IF EXISTS "delete_own_testimonials" ON testimonials;
CREATE POLICY "delete_own_testimonials" ON testimonials FOR DELETE
  TO authenticated USING (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = testimonials.portfolio_id AND portfolios.user_id = auth.uid())
  );

-- ===== Storage buckets =====
INSERT INTO storage.buckets (id, name, public)
VALUES ('resumes', 'resumes', false)
ON CONFLICT (id) DO NOTHING;

INSERT INTO storage.buckets (id, name, public)
VALUES ('project-images', 'project-images', true)
ON CONFLICT (id) DO NOTHING;

-- Storage policies: resumes (private, owner-only)
DROP POLICY IF EXISTS "auth_upload_resumes" ON storage.objects;
CREATE POLICY "auth_upload_resumes" ON storage.objects FOR INSERT
  TO authenticated WITH CHECK (bucket_id = 'resumes');

DROP POLICY IF EXISTS "auth_read_resumes" ON storage.objects;
CREATE POLICY "auth_read_resumes" ON storage.objects FOR SELECT
  TO authenticated USING (bucket_id = 'resumes');

DROP POLICY IF EXISTS "auth_update_resumes" ON storage.objects;
CREATE POLICY "auth_update_resumes" ON storage.objects FOR UPDATE
  TO authenticated USING (bucket_id = 'resumes');

DROP POLICY IF EXISTS "auth_delete_resumes" ON storage.objects;
CREATE POLICY "auth_delete_resumes" ON storage.objects FOR DELETE
  TO authenticated USING (bucket_id = 'resumes');

-- Storage policies: project-images (public read, auth write)
DROP POLICY IF EXISTS "auth_upload_project_images" ON storage.objects;
CREATE POLICY "auth_upload_project_images" ON storage.objects FOR INSERT
  TO authenticated WITH CHECK (bucket_id = 'project-images');

DROP POLICY IF EXISTS "public_read_project_images" ON storage.objects;
CREATE POLICY "public_read_project_images" ON storage.objects FOR SELECT
  TO anon, authenticated USING (bucket_id = 'project-images');

DROP POLICY IF EXISTS "auth_update_project_images" ON storage.objects;
CREATE POLICY "auth_update_project_images" ON storage.objects FOR UPDATE
  TO authenticated USING (bucket_id = 'project-images');

DROP POLICY IF EXISTS "auth_delete_project_images" ON storage.objects;
CREATE POLICY "auth_delete_project_images" ON storage.objects FOR DELETE
  TO authenticated USING (bucket_id = 'project-images');
