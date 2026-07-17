/*
# Admin Override RLS Policies for All 14 Data Tables

## Overview
Adds a second set of RLS policies to every data table so that admin users
(role = 'admin' in JWT app_metadata) can manage everything. The existing
owner-scoped policies remain — these are additive OR conditions.

## How it works
Each table gets one new policy per CRUD verb that uses `public.is_admin()`.
Combined with the existing ownership policies, the effective rule is:
  "owner can access their own data" OR "admin can access all data"

Admins are identified by `app_metadata.role = 'admin'` in their JWT,
which is set via the Supabase Auth admin API and is user-immutable.

## Tables updated (14)
profiles, portfolios, projects, skills, experiences, education,
certificates, resumes, blogs, social_links, analytics,
ai_conversations, notifications, settings
*/

-- ============================================================
-- profiles — admin override
-- ============================================================
DROP POLICY IF EXISTS "admin_select_profiles" ON profiles;
CREATE POLICY "admin_select_profiles" ON profiles FOR SELECT
  TO authenticated USING (public.is_admin());

DROP POLICY IF EXISTS "admin_insert_profiles" ON profiles;
CREATE POLICY "admin_insert_profiles" ON profiles FOR INSERT
  TO authenticated WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admin_update_profiles" ON profiles;
CREATE POLICY "admin_update_profiles" ON profiles FOR UPDATE
  TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admin_delete_profiles" ON profiles;
CREATE POLICY "admin_delete_profiles" ON profiles FOR DELETE
  TO authenticated USING (public.is_admin());

-- ============================================================
-- portfolios — admin override
-- ============================================================
DROP POLICY IF EXISTS "admin_select_portfolios" ON portfolios;
CREATE POLICY "admin_select_portfolios" ON portfolios FOR SELECT
  TO authenticated USING (public.is_admin());

DROP POLICY IF EXISTS "admin_insert_portfolios" ON portfolios;
CREATE POLICY "admin_insert_portfolios" ON portfolios FOR INSERT
  TO authenticated WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admin_update_portfolios" ON portfolios;
CREATE POLICY "admin_update_portfolios" ON portfolios FOR UPDATE
  TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admin_delete_portfolios" ON portfolios;
CREATE POLICY "admin_delete_portfolios" ON portfolios FOR DELETE
  TO authenticated USING (public.is_admin());

-- ============================================================
-- projects — admin override
-- ============================================================
DROP POLICY IF EXISTS "admin_select_projects" ON projects;
CREATE POLICY "admin_select_projects" ON projects FOR SELECT
  TO authenticated USING (public.is_admin());

DROP POLICY IF EXISTS "admin_insert_projects" ON projects;
CREATE POLICY "admin_insert_projects" ON projects FOR INSERT
  TO authenticated WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admin_update_projects" ON projects;
CREATE POLICY "admin_update_projects" ON projects FOR UPDATE
  TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admin_delete_projects" ON projects;
CREATE POLICY "admin_delete_projects" ON projects FOR DELETE
  TO authenticated USING (public.is_admin());

-- ============================================================
-- skills — admin override
-- ============================================================
DROP POLICY IF EXISTS "admin_select_skills" ON skills;
CREATE POLICY "admin_select_skills" ON skills FOR SELECT
  TO authenticated USING (public.is_admin());

DROP POLICY IF EXISTS "admin_insert_skills" ON skills;
CREATE POLICY "admin_insert_skills" ON skills FOR INSERT
  TO authenticated WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admin_update_skills" ON skills;
CREATE POLICY "admin_update_skills" ON skills FOR UPDATE
  TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admin_delete_skills" ON skills;
CREATE POLICY "admin_delete_skills" ON skills FOR DELETE
  TO authenticated USING (public.is_admin());

-- ============================================================
-- experiences — admin override
-- ============================================================
DROP POLICY IF EXISTS "admin_select_experiences" ON experiences;
CREATE POLICY "admin_select_experiences" ON experiences FOR SELECT
  TO authenticated USING (public.is_admin());

DROP POLICY IF EXISTS "admin_insert_experiences" ON experiences;
CREATE POLICY "admin_insert_experiences" ON experiences FOR INSERT
  TO authenticated WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admin_update_experiences" ON experiences;
CREATE POLICY "admin_update_experiences" ON experiences FOR UPDATE
  TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admin_delete_experiences" ON experiences;
CREATE POLICY "admin_delete_experiences" ON experiences FOR DELETE
  TO authenticated USING (public.is_admin());

-- ============================================================
-- education — admin override
-- ============================================================
DROP POLICY IF EXISTS "admin_select_education" ON education;
CREATE POLICY "admin_select_education" ON education FOR SELECT
  TO authenticated USING (public.is_admin());

DROP POLICY IF EXISTS "admin_insert_education" ON education;
CREATE POLICY "admin_insert_education" ON education FOR INSERT
  TO authenticated WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admin_update_education" ON education;
CREATE POLICY "admin_update_education" ON education FOR UPDATE
  TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admin_delete_education" ON education;
CREATE POLICY "admin_delete_education" ON education FOR DELETE
  TO authenticated USING (public.is_admin());

-- ============================================================
-- certificates — admin override
-- ============================================================
DROP POLICY IF EXISTS "admin_select_certificates" ON certificates;
CREATE POLICY "admin_select_certificates" ON certificates FOR SELECT
  TO authenticated USING (public.is_admin());

DROP POLICY IF EXISTS "admin_insert_certificates" ON certificates;
CREATE POLICY "admin_insert_certificates" ON certificates FOR INSERT
  TO authenticated WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admin_update_certificates" ON certificates;
CREATE POLICY "admin_update_certificates" ON certificates FOR UPDATE
  TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admin_delete_certificates" ON certificates;
CREATE POLICY "admin_delete_certificates" ON certificates FOR DELETE
  TO authenticated USING (public.is_admin());

-- ============================================================
-- resumes — admin override
-- ============================================================
DROP POLICY IF EXISTS "admin_select_resumes" ON resumes;
CREATE POLICY "admin_select_resumes" ON resumes FOR SELECT
  TO authenticated USING (public.is_admin());

DROP POLICY IF EXISTS "admin_insert_resumes" ON resumes;
CREATE POLICY "admin_insert_resumes" ON resumes FOR INSERT
  TO authenticated WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admin_update_resumes" ON resumes;
CREATE POLICY "admin_update_resumes" ON resumes FOR UPDATE
  TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admin_delete_resumes" ON resumes;
CREATE POLICY "admin_delete_resumes" ON resumes FOR DELETE
  TO authenticated USING (public.is_admin());

-- ============================================================
-- blogs — admin override
-- ============================================================
DROP POLICY IF EXISTS "admin_select_blogs" ON blogs;
CREATE POLICY "admin_select_blogs" ON blogs FOR SELECT
  TO authenticated USING (public.is_admin());

DROP POLICY IF EXISTS "admin_insert_blogs" ON blogs;
CREATE POLICY "admin_insert_blogs" ON blogs FOR INSERT
  TO authenticated WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admin_update_blogs" ON blogs;
CREATE POLICY "admin_update_blogs" ON blogs FOR UPDATE
  TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admin_delete_blogs" ON blogs;
CREATE POLICY "admin_delete_blogs" ON blogs FOR DELETE
  TO authenticated USING (public.is_admin());

-- ============================================================
-- social_links — admin override
-- ============================================================
DROP POLICY IF EXISTS "admin_select_social_links" ON social_links;
CREATE POLICY "admin_select_social_links" ON social_links FOR SELECT
  TO authenticated USING (public.is_admin());

DROP POLICY IF EXISTS "admin_insert_social_links" ON social_links;
CREATE POLICY "admin_insert_social_links" ON social_links FOR INSERT
  TO authenticated WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admin_update_social_links" ON social_links;
CREATE POLICY "admin_update_social_links" ON social_links FOR UPDATE
  TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admin_delete_social_links" ON social_links;
CREATE POLICY "admin_delete_social_links" ON social_links FOR DELETE
  TO authenticated USING (public.is_admin());

-- ============================================================
-- analytics — admin override
-- ============================================================
DROP POLICY IF EXISTS "admin_select_analytics" ON analytics;
CREATE POLICY "admin_select_analytics" ON analytics FOR SELECT
  TO authenticated USING (public.is_admin());

DROP POLICY IF EXISTS "admin_insert_analytics" ON analytics;
CREATE POLICY "admin_insert_analytics" ON analytics FOR INSERT
  TO authenticated WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admin_update_analytics" ON analytics;
CREATE POLICY "admin_update_analytics" ON analytics FOR UPDATE
  TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admin_delete_analytics" ON analytics;
CREATE POLICY "admin_delete_analytics" ON analytics FOR DELETE
  TO authenticated USING (public.is_admin());

-- ============================================================
-- ai_conversations — admin override
-- ============================================================
DROP POLICY IF EXISTS "admin_select_ai_conversations" ON ai_conversations;
CREATE POLICY "admin_select_ai_conversations" ON ai_conversations FOR SELECT
  TO authenticated USING (public.is_admin());

DROP POLICY IF EXISTS "admin_insert_ai_conversations" ON ai_conversations;
CREATE POLICY "admin_insert_ai_conversations" ON ai_conversations FOR INSERT
  TO authenticated WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admin_update_ai_conversations" ON ai_conversations;
CREATE POLICY "admin_update_ai_conversations" ON ai_conversations FOR UPDATE
  TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admin_delete_ai_conversations" ON ai_conversations;
CREATE POLICY "admin_delete_ai_conversations" ON ai_conversations FOR DELETE
  TO authenticated USING (public.is_admin());

-- ============================================================
-- notifications — admin override
-- ============================================================
DROP POLICY IF EXISTS "admin_select_notifications" ON notifications;
CREATE POLICY "admin_select_notifications" ON notifications FOR SELECT
  TO authenticated USING (public.is_admin());

DROP POLICY IF EXISTS "admin_insert_notifications" ON notifications;
CREATE POLICY "admin_insert_notifications" ON notifications FOR INSERT
  TO authenticated WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admin_update_notifications" ON notifications;
CREATE POLICY "admin_update_notifications" ON notifications FOR UPDATE
  TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admin_delete_notifications" ON notifications;
CREATE POLICY "admin_delete_notifications" ON notifications FOR DELETE
  TO authenticated USING (public.is_admin());

-- ============================================================
-- settings — admin override
-- ============================================================
DROP POLICY IF EXISTS "admin_select_settings" ON settings;
CREATE POLICY "admin_select_settings" ON settings FOR SELECT
  TO authenticated USING (public.is_admin());

DROP POLICY IF EXISTS "admin_insert_settings" ON settings;
CREATE POLICY "admin_insert_settings" ON settings FOR INSERT
  TO authenticated WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admin_update_settings" ON settings;
CREATE POLICY "admin_update_settings" ON settings FOR UPDATE
  TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admin_delete_settings" ON settings;
CREATE POLICY "admin_delete_settings" ON settings FOR DELETE
  TO authenticated USING (public.is_admin());
