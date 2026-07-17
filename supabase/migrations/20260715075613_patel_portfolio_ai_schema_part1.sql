/*
# Patel Portfolio AI — Complete Database Schema (Part 1)

## Overview
Adds the shared `set_updated_at()` trigger function and the first batch of new tables:
experiences, education, certificates, resumes, and blogs.

## New Shared Function
- `set_updated_at()`: SECURITY INVOKER trigger function that auto-updates the `updated_at`
  column to `now()` on any UPDATE. Reusable across all tables.

## New Tables

### 1. experiences
Work experience entries linked to a portfolio.
- id (uuid PK), portfolio_id (FK→portfolios, CASCADE), company, position, description,
  start_date, end_date (nullable for current roles), location, is_current (boolean),
  sort_order, created_at, updated_at

### 2. education
Education entries linked to a portfolio.
- id (uuid PK), portfolio_id (FK→portfolios, CASCADE), institution, degree, field_of_study,
  start_date, end_date (nullable), grade, description, sort_order, created_at, updated_at

### 3. certificates
Certifications linked to a portfolio.
- id (uuid PK), portfolio_id (FK→portfolios, CASCADE), name, issuer, issue_date,
  expiry_date (nullable), credential_url, image_url, sort_order, created_at, updated_at

### 4. resumes
Resume files/metadata linked to a portfolio.
- id (uuid PK), portfolio_id (FK→portfolios, CASCADE), title, file_url, file_type,
  is_active (boolean), created_at, updated_at

### 5. blogs
Blog posts linked to a portfolio.
- id (uuid PK), portfolio_id (FK→portfolios, CASCADE), title, slug (unique per portfolio),
  content, excerpt, cover_image_url, tags (text[]), is_published (boolean),
  published_at, sort_order, created_at, updated_at

## Security
- RLS enabled on all new tables.
- All policies scoped to authenticated users who own the parent portfolio.
- 4 CRUD policies per table (select/insert/update/delete).
- Trigger function uses SECURITY INVOKER, EXECUTE revoked from anon/authenticated.

## Indexes
- Foreign key columns indexed for join performance.
- Frequently queried columns (slug, is_published) indexed.
*/

-- ============================================================
-- SHARED: auto-update updated_at trigger function
-- ============================================================
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY INVOKER
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.set_updated_at() FROM anon, authenticated;

-- ============================================================
-- Add missing created_at/updated_at to skills table
-- ============================================================
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'skills' AND column_name = 'created_at') THEN
    ALTER TABLE skills ADD COLUMN created_at timestamptz NOT NULL DEFAULT now();
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'skills' AND column_name = 'updated_at') THEN
    ALTER TABLE skills ADD COLUMN updated_at timestamptz NOT NULL DEFAULT now();
  END IF;
END $$;

-- ============================================================
-- Add missing updated_at to analytics_events
-- ============================================================
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'analytics_events' AND column_name = 'updated_at') THEN
    ALTER TABLE analytics_events ADD COLUMN updated_at timestamptz NOT NULL DEFAULT now();
  END IF;
END $$;

-- ============================================================
-- EXPERIENCES
-- ============================================================
CREATE TABLE IF NOT EXISTS experiences (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  portfolio_id uuid NOT NULL REFERENCES portfolios(id) ON DELETE CASCADE,
  company text NOT NULL DEFAULT '',
  position text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  start_date date,
  end_date date,
  location text NOT NULL DEFAULT '',
  is_current boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE experiences ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_experiences" ON experiences;
CREATE POLICY "select_own_experiences" ON experiences FOR SELECT
  TO authenticated USING (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = experiences.portfolio_id AND portfolios.user_id = auth.uid())
  );

DROP POLICY IF EXISTS "insert_own_experiences" ON experiences;
CREATE POLICY "insert_own_experiences" ON experiences FOR INSERT
  TO authenticated WITH CHECK (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = experiences.portfolio_id AND portfolios.user_id = auth.uid())
  );

DROP POLICY IF EXISTS "update_own_experiences" ON experiences;
CREATE POLICY "update_own_experiences" ON experiences FOR UPDATE
  TO authenticated USING (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = experiences.portfolio_id AND portfolios.user_id = auth.uid())
  ) WITH CHECK (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = experiences.portfolio_id AND portfolios.user_id = auth.uid())
  );

DROP POLICY IF EXISTS "delete_own_experiences" ON experiences;
CREATE POLICY "delete_own_experiences" ON experiences FOR DELETE
  TO authenticated USING (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = experiences.portfolio_id AND portfolios.user_id = auth.uid())
  );

CREATE INDEX IF NOT EXISTS idx_experiences_portfolio_id ON experiences(portfolio_id);
CREATE INDEX IF NOT EXISTS idx_experiences_sort_order ON experiences(sort_order);

-- Trigger: auto-update updated_at
DROP TRIGGER IF EXISTS trg_experiences_updated_at ON experiences;
CREATE TRIGGER trg_experiences_updated_at
  BEFORE UPDATE ON experiences
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ============================================================
-- EDUCATION
-- ============================================================
CREATE TABLE IF NOT EXISTS education (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  portfolio_id uuid NOT NULL REFERENCES portfolios(id) ON DELETE CASCADE,
  institution text NOT NULL DEFAULT '',
  degree text NOT NULL DEFAULT '',
  field_of_study text NOT NULL DEFAULT '',
  start_date date,
  end_date date,
  grade text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE education ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_education" ON education;
CREATE POLICY "select_own_education" ON education FOR SELECT
  TO authenticated USING (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = education.portfolio_id AND portfolios.user_id = auth.uid())
  );

DROP POLICY IF EXISTS "insert_own_education" ON education;
CREATE POLICY "insert_own_education" ON education FOR INSERT
  TO authenticated WITH CHECK (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = education.portfolio_id AND portfolios.user_id = auth.uid())
  );

DROP POLICY IF EXISTS "update_own_education" ON education;
CREATE POLICY "update_own_education" ON education FOR UPDATE
  TO authenticated USING (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = education.portfolio_id AND portfolios.user_id = auth.uid())
  ) WITH CHECK (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = education.portfolio_id AND portfolios.user_id = auth.uid())
  );

DROP POLICY IF EXISTS "delete_own_education" ON education;
CREATE POLICY "delete_own_education" ON education FOR DELETE
  TO authenticated USING (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = education.portfolio_id AND portfolios.user_id = auth.uid())
  );

CREATE INDEX IF NOT EXISTS idx_education_portfolio_id ON education(portfolio_id);
CREATE INDEX IF NOT EXISTS idx_education_sort_order ON education(sort_order);

DROP TRIGGER IF EXISTS trg_education_updated_at ON education;
CREATE TRIGGER trg_education_updated_at
  BEFORE UPDATE ON education
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ============================================================
-- CERTIFICATES
-- ============================================================
CREATE TABLE IF NOT EXISTS certificates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  portfolio_id uuid NOT NULL REFERENCES portfolios(id) ON DELETE CASCADE,
  name text NOT NULL DEFAULT '',
  issuer text NOT NULL DEFAULT '',
  issue_date date,
  expiry_date date,
  credential_url text NOT NULL DEFAULT '',
  image_url text NOT NULL DEFAULT '',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE certificates ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_certificates" ON certificates;
CREATE POLICY "select_own_certificates" ON certificates FOR SELECT
  TO authenticated USING (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = certificates.portfolio_id AND portfolios.user_id = auth.uid())
  );

DROP POLICY IF EXISTS "insert_own_certificates" ON certificates;
CREATE POLICY "insert_own_certificates" ON certificates FOR INSERT
  TO authenticated WITH CHECK (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = certificates.portfolio_id AND portfolios.user_id = auth.uid())
  );

DROP POLICY IF EXISTS "update_own_certificates" ON certificates;
CREATE POLICY "update_own_certificates" ON certificates FOR UPDATE
  TO authenticated USING (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = certificates.portfolio_id AND portfolios.user_id = auth.uid())
  ) WITH CHECK (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = certificates.portfolio_id AND portfolios.user_id = auth.uid())
  );

DROP POLICY IF EXISTS "delete_own_certificates" ON certificates;
CREATE POLICY "delete_own_certificates" ON certificates FOR DELETE
  TO authenticated USING (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = certificates.portfolio_id AND portfolios.user_id = auth.uid())
  );

CREATE INDEX IF NOT EXISTS idx_certificates_portfolio_id ON certificates(portfolio_id);
CREATE INDEX IF NOT EXISTS idx_certificates_sort_order ON certificates(sort_order);

DROP TRIGGER IF EXISTS trg_certificates_updated_at ON certificates;
CREATE TRIGGER trg_certificates_updated_at
  BEFORE UPDATE ON certificates
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ============================================================
-- RESUMES
-- ============================================================
CREATE TABLE IF NOT EXISTS resumes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  portfolio_id uuid NOT NULL REFERENCES portfolios(id) ON DELETE CASCADE,
  title text NOT NULL DEFAULT '',
  file_url text NOT NULL DEFAULT '',
  file_type text NOT NULL DEFAULT 'pdf',
  is_active boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE resumes ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_resumes" ON resumes;
CREATE POLICY "select_own_resumes" ON resumes FOR SELECT
  TO authenticated USING (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = resumes.portfolio_id AND portfolios.user_id = auth.uid())
  );

DROP POLICY IF EXISTS "insert_own_resumes" ON resumes;
CREATE POLICY "insert_own_resumes" ON resumes FOR INSERT
  TO authenticated WITH CHECK (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = resumes.portfolio_id AND portfolios.user_id = auth.uid())
  );

DROP POLICY IF EXISTS "update_own_resumes" ON resumes;
CREATE POLICY "update_own_resumes" ON resumes FOR UPDATE
  TO authenticated USING (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = resumes.portfolio_id AND portfolios.user_id = auth.uid())
  ) WITH CHECK (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = resumes.portfolio_id AND portfolios.user_id = auth.uid())
  );

DROP POLICY IF EXISTS "delete_own_resumes" ON resumes;
CREATE POLICY "delete_own_resumes" ON resumes FOR DELETE
  TO authenticated USING (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = resumes.portfolio_id AND portfolios.user_id = auth.uid())
  );

CREATE INDEX IF NOT EXISTS idx_resumes_portfolio_id ON resumes(portfolio_id);

DROP TRIGGER IF EXISTS trg_resumes_updated_at ON resumes;
CREATE TRIGGER trg_resumes_updated_at
  BEFORE UPDATE ON resumes
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ============================================================
-- BLOGS
-- ============================================================
CREATE TABLE IF NOT EXISTS blogs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  portfolio_id uuid NOT NULL REFERENCES portfolios(id) ON DELETE CASCADE,
  title text NOT NULL DEFAULT '',
  slug text NOT NULL DEFAULT '',
  content text NOT NULL DEFAULT '',
  excerpt text NOT NULL DEFAULT '',
  cover_image_url text NOT NULL DEFAULT '',
  tags text[] NOT NULL DEFAULT '{}',
  is_published boolean NOT NULL DEFAULT false,
  published_at timestamptz,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Unique slug per portfolio (not globally — two portfolios can both have "hello-world")
CREATE UNIQUE INDEX IF NOT EXISTS idx_blogs_slug_portfolio
  ON blogs(slug, portfolio_id);

ALTER TABLE blogs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_blogs" ON blogs;
CREATE POLICY "select_own_blogs" ON blogs FOR SELECT
  TO authenticated USING (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = blogs.portfolio_id AND portfolios.user_id = auth.uid())
  );

DROP POLICY IF EXISTS "insert_own_blogs" ON blogs;
CREATE POLICY "insert_own_blogs" ON blogs FOR INSERT
  TO authenticated WITH CHECK (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = blogs.portfolio_id AND portfolios.user_id = auth.uid())
  );

DROP POLICY IF EXISTS "update_own_blogs" ON blogs;
CREATE POLICY "update_own_blogs" ON blogs FOR UPDATE
  TO authenticated USING (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = blogs.portfolio_id AND portfolios.user_id = auth.uid())
  ) WITH CHECK (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = blogs.portfolio_id AND portfolios.user_id = auth.uid())
  );

DROP POLICY IF EXISTS "delete_own_blogs" ON blogs;
CREATE POLICY "delete_own_blogs" ON blogs FOR DELETE
  TO authenticated USING (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = blogs.portfolio_id AND portfolios.user_id = auth.uid())
  );

CREATE INDEX IF NOT EXISTS idx_blogs_portfolio_id ON blogs(portfolio_id);
CREATE INDEX IF NOT EXISTS idx_blogs_published ON blogs(is_published);

DROP TRIGGER IF EXISTS trg_blogs_updated_at ON blogs;
CREATE TRIGGER trg_blogs_updated_at
  BEFORE UPDATE ON blogs
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ============================================================
-- Add updated_at triggers to existing tables
-- ============================================================
DROP TRIGGER IF EXISTS trg_profiles_updated_at ON profiles;
CREATE TRIGGER trg_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_portfolios_updated_at ON portfolios;
CREATE TRIGGER trg_portfolios_updated_at
  BEFORE UPDATE ON portfolios
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_skills_updated_at ON skills;
CREATE TRIGGER trg_skills_updated_at
  BEFORE UPDATE ON skills
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ============================================================
-- Add updated_at trigger to analytics_events
-- ============================================================
DROP TRIGGER IF EXISTS trg_analytics_events_updated_at ON analytics_events;
CREATE TRIGGER trg_analytics_events_updated_at
  BEFORE UPDATE ON analytics_events
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
