/*
# Patel Portfolio AI — Complete Database Schema (Part 2)

## Overview
Adds the remaining 5 tables: social_links, analytics, ai_conversations, notifications,
and settings. Completes the 14-table schema.

## New Tables

### 6. social_links
Social media links for a portfolio.
- id (uuid PK), portfolio_id (FK→portfolios, CASCADE), platform (text: github, linkedin,
  twitter, etc.), url, sort_order, created_at, updated_at
- Unique constraint on (platform, portfolio_id) — one link per platform per portfolio

### 7. analytics
Portfolio analytics events (views, clicks, etc.). Distinct from the existing
analytics_events table — this is the canonical analytics table requested.
- id (uuid PK), portfolio_id (FK→portfolios, CASCADE), event_type (text), visitor_id (text),
  referrer, country, device, browser, session_duration (integer seconds), created_at, updated_at

### 8. ai_conversations
AI chat conversations for portfolio AI assistant.
- id (uuid PK), user_id (FK→auth.users, CASCADE), portfolio_id (FK→portfolios, CASCADE),
  title, messages (jsonb array), model (text), created_at, updated_at

### 9. notifications
User notifications.
- id (uuid PK), user_id (FK→auth.users, CASCADE), type (text), title, message,
  is_read (boolean), action_url, created_at, updated_at

### 10. settings
User-level application settings (per user, not per portfolio).
- id (uuid PK), user_id (FK→auth.users, CASCADE, unique), email_notifications (boolean),
  push_notifications (boolean), analytics_tracking (boolean), public_profile (boolean),
  theme (text), language (text), created_at, updated_at

## Security
- RLS enabled on all new tables.
- portfolio_id tables: scoped through parent portfolio ownership.
- user_id tables (ai_conversations, notifications, settings): direct auth.uid() = user_id check.
- 4 CRUD policies per table.
- Trigger function SECURITY INVOKER, EXECUTE revoked from anon/authenticated.

## Indexes
- All foreign key columns indexed.
- Frequently queried columns (is_read, event_type) indexed.
*/

-- ============================================================
-- SOCIAL_LINKS
-- ============================================================
CREATE TABLE IF NOT EXISTS social_links (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  portfolio_id uuid NOT NULL REFERENCES portfolios(id) ON DELETE CASCADE,
  platform text NOT NULL DEFAULT '',
  url text NOT NULL DEFAULT '',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- One link per platform per portfolio
CREATE UNIQUE INDEX IF NOT EXISTS idx_social_links_platform_portfolio
  ON social_links(platform, portfolio_id);

ALTER TABLE social_links ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_social_links" ON social_links;
CREATE POLICY "select_own_social_links" ON social_links FOR SELECT
  TO authenticated USING (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = social_links.portfolio_id AND portfolios.user_id = auth.uid())
  );

DROP POLICY IF EXISTS "insert_own_social_links" ON social_links;
CREATE POLICY "insert_own_social_links" ON social_links FOR INSERT
  TO authenticated WITH CHECK (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = social_links.portfolio_id AND portfolios.user_id = auth.uid())
  );

DROP POLICY IF EXISTS "update_own_social_links" ON social_links;
CREATE POLICY "update_own_social_links" ON social_links FOR UPDATE
  TO authenticated USING (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = social_links.portfolio_id AND portfolios.user_id = auth.uid())
  ) WITH CHECK (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = social_links.portfolio_id AND portfolios.user_id = auth.uid())
  );

DROP POLICY IF EXISTS "delete_own_social_links" ON social_links;
CREATE POLICY "delete_own_social_links" ON social_links FOR DELETE
  TO authenticated USING (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = social_links.portfolio_id AND portfolios.user_id = auth.uid())
  );

CREATE INDEX IF NOT EXISTS idx_social_links_portfolio_id ON social_links(portfolio_id);
CREATE INDEX IF NOT EXISTS idx_social_links_sort_order ON social_links(sort_order);

DROP TRIGGER IF EXISTS trg_social_links_updated_at ON social_links;
CREATE TRIGGER trg_social_links_updated_at
  BEFORE UPDATE ON social_links
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ============================================================
-- ANALYTICS
-- ============================================================
CREATE TABLE IF NOT EXISTS analytics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  portfolio_id uuid NOT NULL REFERENCES portfolios(id) ON DELETE CASCADE,
  event_type text NOT NULL DEFAULT 'view',
  visitor_id text NOT NULL DEFAULT '',
  referrer text NOT NULL DEFAULT '',
  country text NOT NULL DEFAULT '',
  device text NOT NULL DEFAULT '',
  browser text NOT NULL DEFAULT '',
  session_duration integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE analytics ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_analytics_new" ON analytics;
CREATE POLICY "select_own_analytics_new" ON analytics FOR SELECT
  TO authenticated USING (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = analytics.portfolio_id AND portfolios.user_id = auth.uid())
  );

DROP POLICY IF EXISTS "insert_own_analytics_new" ON analytics;
CREATE POLICY "insert_own_analytics_new" ON analytics FOR INSERT
  TO authenticated WITH CHECK (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = analytics.portfolio_id AND portfolios.user_id = auth.uid())
  );

DROP POLICY IF EXISTS "update_own_analytics_new" ON analytics;
CREATE POLICY "update_own_analytics_new" ON analytics FOR UPDATE
  TO authenticated USING (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = analytics.portfolio_id AND portfolios.user_id = auth.uid())
  ) WITH CHECK (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = analytics.portfolio_id AND portfolios.user_id = auth.uid())
  );

DROP POLICY IF EXISTS "delete_own_analytics_new" ON analytics;
CREATE POLICY "delete_own_analytics_new" ON analytics FOR DELETE
  TO authenticated USING (
    EXISTS (SELECT 1 FROM portfolios WHERE portfolios.id = analytics.portfolio_id AND portfolios.user_id = auth.uid())
  );

CREATE INDEX IF NOT EXISTS idx_analytics_new_portfolio_id ON analytics(portfolio_id);
CREATE INDEX IF NOT EXISTS idx_analytics_new_event_type ON analytics(event_type);
CREATE INDEX IF NOT EXISTS idx_analytics_new_created_at ON analytics(created_at);

DROP TRIGGER IF EXISTS trg_analytics_updated_at ON analytics;
CREATE TRIGGER trg_analytics_updated_at
  BEFORE UPDATE ON analytics
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ============================================================
-- AI_CONVERSATIONS
-- ============================================================
CREATE TABLE IF NOT EXISTS ai_conversations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  portfolio_id uuid REFERENCES portfolios(id) ON DELETE CASCADE,
  title text NOT NULL DEFAULT '',
  messages jsonb NOT NULL DEFAULT '[]',
  model text NOT NULL DEFAULT 'gpt-4',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE ai_conversations ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_ai_conversations" ON ai_conversations;
CREATE POLICY "select_own_ai_conversations" ON ai_conversations FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_ai_conversations" ON ai_conversations;
CREATE POLICY "insert_own_ai_conversations" ON ai_conversations FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_ai_conversations" ON ai_conversations;
CREATE POLICY "update_own_ai_conversations" ON ai_conversations FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_ai_conversations" ON ai_conversations;
CREATE POLICY "delete_own_ai_conversations" ON ai_conversations FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_ai_conversations_user_id ON ai_conversations(user_id);
CREATE INDEX IF NOT EXISTS idx_ai_conversations_portfolio_id ON ai_conversations(portfolio_id);

DROP TRIGGER IF EXISTS trg_ai_conversations_updated_at ON ai_conversations;
CREATE TRIGGER trg_ai_conversations_updated_at
  BEFORE UPDATE ON ai_conversations
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ============================================================
-- NOTIFICATIONS
-- ============================================================
CREATE TABLE IF NOT EXISTS notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  type text NOT NULL DEFAULT 'info',
  title text NOT NULL DEFAULT '',
  message text NOT NULL DEFAULT '',
  is_read boolean NOT NULL DEFAULT false,
  action_url text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_notifications" ON notifications;
CREATE POLICY "select_own_notifications" ON notifications FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_notifications" ON notifications;
CREATE POLICY "insert_own_notifications" ON notifications FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_notifications" ON notifications;
CREATE POLICY "update_own_notifications" ON notifications FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_notifications" ON notifications;
CREATE POLICY "delete_own_notifications" ON notifications FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON notifications(user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_is_read ON notifications(is_read);
CREATE INDEX IF NOT EXISTS idx_notifications_created_at ON notifications(created_at);

DROP TRIGGER IF EXISTS trg_notifications_updated_at ON notifications;
CREATE TRIGGER trg_notifications_updated_at
  BEFORE UPDATE ON notifications
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ============================================================
-- SETTINGS
-- ============================================================
CREATE TABLE IF NOT EXISTS settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  email_notifications boolean NOT NULL DEFAULT true,
  push_notifications boolean NOT NULL DEFAULT true,
  analytics_tracking boolean NOT NULL DEFAULT true,
  public_profile boolean NOT NULL DEFAULT true,
  theme text NOT NULL DEFAULT 'midnight',
  language text NOT NULL DEFAULT 'en',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- One settings row per user
CREATE UNIQUE INDEX IF NOT EXISTS idx_settings_user_id ON settings(user_id);

ALTER TABLE settings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_settings" ON settings;
CREATE POLICY "select_own_settings" ON settings FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_settings" ON settings;
CREATE POLICY "insert_own_settings" ON settings FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_settings" ON settings;
CREATE POLICY "update_own_settings" ON settings FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_settings" ON settings;
CREATE POLICY "delete_own_settings" ON settings FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

DROP TRIGGER IF EXISTS trg_settings_updated_at ON settings;
CREATE TRIGGER trg_settings_updated_at
  BEFORE UPDATE ON settings
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
