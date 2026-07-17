/*
# Patel Portfolio AI — Profiles, Portfolios, Projects, Skills, Analytics

## Overview
Creates the complete multi-user schema for the Patel Portfolio AI application.
Each authenticated user owns their profile, portfolio, projects, skills, and analytics events.
A database trigger automatically creates a profile row when a new auth user signs up.

## New Tables

### 1. `profiles`
Stores user profile data, one row per auth user.
- `id` (uuid, primary key, references auth.users)
- `full_name` (text)
- `avatar_url` (text)
- `bio` (text)
- `provider` (text, which auth provider was used: email, google, github)
- `created_at` (timestamptz)
- `updated_at` (timestamptz)

### 2. `portfolios`
Stores a user's portfolio profile data.
- `id` (uuid, primary key)
- `user_id` (uuid, owner, defaults to auth.uid(), references auth.users)
- `name`, `title`, `bio`, `avatar_url`, `location`, `email`, `website` (text)
- `theme` (text, default 'midnight')
- `is_published` (boolean, default false)
- `view_count` (integer, default 0)
- `created_at`, `updated_at` (timestamptz)

### 3. `projects`
Portfolio projects belonging to a portfolio.
- `id`, `portfolio_id`, `title`, `description`, `image_url`, `project_url`, `tags` (text[]), `sort_order`, `created_at`

### 4. `skills`
Skills associated with a portfolio.
- `id`, `portfolio_id`, `name`, `level` (0-100), `sort_order`

### 5. `analytics_events`
Tracks portfolio views and interactions.
- `id`, `portfolio_id`, `event_type`, `referrer`, `country`, `device`, `created_at`

## Automation
- `handle_new_user()` trigger function: SECURITY INVOKER, automatically inserts a profile row when a new user is created in auth.users. Pulls full_name and avatar_url from user_metadata.
- Trigger `on_auth_user_created` fires AFTER INSERT on auth.users.

## Security
- RLS enabled on all tables.
- profiles: owner-scoped CRUD (auth.uid() = id).
- portfolios: owner-scoped CRUD (auth.uid() = user_id).
- projects, skills, analytics_events: scoped through parent portfolio ownership.
- All policies restricted to authenticated role.
- Trigger function uses SECURITY INVOKER and EXECUTE revoked from anon/authenticated.
*/

-- PROFILES
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL DEFAULT '',
  avatar_url text NOT NULL DEFAULT '',
  bio text NOT NULL DEFAULT '',
  provider text NOT NULL DEFAULT 'email',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_profile" ON profiles;
CREATE POLICY "select_own_profile" ON profiles FOR SELECT
  TO authenticated USING (auth.uid() = id);

DROP POLICY IF EXISTS "insert_own_profile" ON profiles;
CREATE POLICY "insert_own_profile" ON profiles FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "update_own_profile" ON profiles;
CREATE POLICY "update_own_profile" ON profiles FOR UPDATE
  TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "delete_own_profile" ON profiles;
CREATE POLICY "delete_own_profile" ON profiles FOR DELETE
  TO authenticated USING (auth.uid() = id);

-- PORTFOLIOS
CREATE TABLE IF NOT EXISTS portfolios (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL DEFAULT '',
  title text NOT NULL DEFAULT '',
  bio text NOT NULL DEFAULT '',
  avatar_url text NOT NULL DEFAULT '',
  location text NOT NULL DEFAULT '',
  email text NOT NULL DEFAULT '',
  website text NOT NULL DEFAULT '',
  theme text NOT NULL DEFAULT 'midnight',
  is_published boolean NOT NULL DEFAULT false,
  view_count integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE portfolios ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_portfolios" ON portfolios;
CREATE POLICY "select_own_portfolios" ON portfolios FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_portfolios" ON portfolios;
CREATE POLICY "insert_own_portfolios" ON portfolios FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_portfolios" ON portfolios;
CREATE POLICY "update_own_portfolios" ON portfolios FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_portfolios" ON portfolios;
CREATE POLICY "delete_own_portfolios" ON portfolios FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- PROJECTS
CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  portfolio_id uuid NOT NULL REFERENCES portfolios(id) ON DELETE CASCADE,
  title text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  image_url text NOT NULL DEFAULT '',
  project_url text NOT NULL DEFAULT '',
  tags text[] NOT NULL DEFAULT '{}',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_projects" ON projects;
CREATE POLICY "select_own_projects" ON projects FOR SELECT
  TO authenticated USING (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = projects.portfolio_id AND portfolios.user_id = auth.uid())
  );

DROP POLICY IF EXISTS "insert_own_projects" ON projects;
CREATE POLICY "insert_own_projects" ON projects FOR INSERT
  TO authenticated WITH CHECK (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = projects.portfolio_id AND portfolios.user_id = auth.uid())
  );

DROP POLICY IF EXISTS "update_own_projects" ON projects;
CREATE POLICY "update_own_projects" ON projects FOR UPDATE
  TO authenticated USING (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = projects.portfolio_id AND portfolios.user_id = auth.uid())
  ) WITH CHECK (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = projects.portfolio_id AND portfolios.user_id = auth.uid())
  );

DROP POLICY IF EXISTS "delete_own_projects" ON projects;
CREATE POLICY "delete_own_projects" ON projects FOR DELETE
  TO authenticated USING (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = projects.portfolio_id AND portfolios.user_id = auth.uid())
  );

-- SKILLS
CREATE TABLE IF NOT EXISTS skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  portfolio_id uuid NOT NULL REFERENCES portfolios(id) ON DELETE CASCADE,
  name text NOT NULL DEFAULT '',
  level integer NOT NULL DEFAULT 80,
  sort_order integer NOT NULL DEFAULT 0
);

ALTER TABLE skills ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_skills" ON skills;
CREATE POLICY "select_own_skills" ON skills FOR SELECT
  TO authenticated USING (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = skills.portfolio_id AND portfolios.user_id = auth.uid())
  );

DROP POLICY IF EXISTS "insert_own_skills" ON skills;
CREATE POLICY "insert_own_skills" ON skills FOR INSERT
  TO authenticated WITH CHECK (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = skills.portfolio_id AND portfolios.user_id = auth.uid())
  );

DROP POLICY IF EXISTS "update_own_skills" ON skills;
CREATE POLICY "update_own_skills" ON skills FOR UPDATE
  TO authenticated USING (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = skills.portfolio_id AND portfolios.user_id = auth.uid())
  ) WITH CHECK (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = skills.portfolio_id AND portfolios.user_id = auth.uid())
  );

DROP POLICY IF EXISTS "delete_own_skills" ON skills;
CREATE POLICY "delete_own_skills" ON skills FOR DELETE
  TO authenticated USING (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = skills.portfolio_id AND portfolios.user_id = auth.uid())
  );

-- ANALYTICS EVENTS
CREATE TABLE IF NOT EXISTS analytics_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  portfolio_id uuid NOT NULL REFERENCES portfolios(id) ON DELETE CASCADE,
  event_type text NOT NULL DEFAULT 'view',
  referrer text NOT NULL DEFAULT '',
  country text NOT NULL DEFAULT '',
  device text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE analytics_events ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_analytics" ON analytics_events;
CREATE POLICY "select_own_analytics" ON analytics_events FOR SELECT
  TO authenticated USING (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = analytics_events.portfolio_id AND portfolios.user_id = auth.uid())
  );

DROP POLICY IF EXISTS "insert_own_analytics" ON analytics_events;
CREATE POLICY "insert_own_analytics" ON analytics_events FOR INSERT
  TO authenticated WITH CHECK (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = analytics_events.portfolio_id AND portfolios.user_id = auth.uid())
  );

DROP POLICY IF EXISTS "delete_own_analytics" ON analytics_events;
CREATE POLICY "delete_own_analytics" ON analytics_events FOR DELETE
  TO authenticated USING (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = analytics_events.portfolio_id AND portfolios.user_id = auth.uid())
  );

-- INDEXES
CREATE INDEX IF NOT EXISTS idx_projects_portfolio_id ON projects(portfolio_id);
CREATE INDEX IF NOT EXISTS idx_skills_portfolio_id ON skills(portfolio_id);
CREATE INDEX IF NOT EXISTS idx_analytics_portfolio_id ON analytics_events(portfolio_id);
CREATE INDEX IF NOT EXISTS idx_analytics_created_at ON analytics_events(created_at);

-- AUTO-CREATE PROFILE TRIGGER
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY INVOKER
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, avatar_url, provider)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'name', NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'user_name', ''),
    COALESCE(NEW.raw_user_meta_data->>'avatar_url', ''),
    COALESCE(NEW.raw_app_meta_data->>'provider', 'email')
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Revoke public execute on the trigger function
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM anon, authenticated;
