/*
# Seed Demo Data — Analytics, Social Links, Resume, Notifications, Settings, AI Conversation

## Overview
Completes the demo dataset for Aarav Patel's portfolio with supporting tables.

## Data created
- 20 analytics events (views, clicks, downloads across 30 days)
- 5 social links (GitHub, LinkedIn, Twitter, YouTube, website)
- 1 resume (active PDF)
- 4 notifications (welcome, comment, analytics milestone, new follower)
- 1 settings row (default preferences)
- 1 AI conversation (portfolio optimization chat)
*/

-- ============================================================
-- ANALYTICS (20 events across 30 days)
-- ============================================================
INSERT INTO analytics (id, portfolio_id, event_type, visitor_id, referrer, country, device, browser, session_duration, created_at) VALUES
  ('100a0000-0000-0000-0000-000000000001', 'f0e1d2c3-b4a5-6789-0abc-def123456789', 'view', 'v001', 'https://google.com', 'United States', 'Desktop', 'Chrome', 184, now() - interval '28 days'),
  ('100a0000-0000-0000-0000-000000000002', 'f0e1d2c3-b4a5-6789-0abc-def123456789', 'view', 'v002', 'https://linkedin.com', 'United States', 'Desktop', 'Firefox', 92, now() - interval '27 days'),
  ('100a0000-0000-0000-0000-000000000003', 'f0e1d2c3-b4a5-6789-0abc-def123456789', 'click', 'v001', 'https://google.com', 'United States', 'Desktop', 'Chrome', 245, now() - interval '28 days'),
  ('100a0000-0000-0000-0000-000000000004', 'f0e1d2c3-b4a5-6789-0abc-def123456789', 'view', 'v003', 'https://twitter.com', 'United Kingdom', 'Mobile', 'Safari', 67, now() - interval '25 days'),
  ('100a0000-0000-0000-0000-000000000005', 'f0e1d2c3-b4a5-6789-0abc-def123456789', 'view', 'v004', 'direct', 'India', 'Desktop', 'Chrome', 312, now() - interval '24 days'),
  ('100a0000-0000-0000-0000-000000000006', 'f0e1d2c3-b4a5-6789-0abc-def123456789', 'download', 'v004', 'direct', 'India', 'Desktop', 'Chrome', 178, now() - interval '24 days'),
  ('100a0000-0000-0000-0000-000000000007', 'f0e1d2c3-b4a5-6789-0abc-def123456789', 'view', 'v005', 'https://github.com', 'Germany', 'Desktop', 'Chrome', 156, now() - interval '22 days'),
  ('100a0000-0000-0000-0000-000000000008', 'f0e1d2c3-b4a5-6789-0abc-def123456789', 'view', 'v006', 'https://reddit.com', 'Canada', 'Mobile', 'Chrome', 89, now() - interval '20 days'),
  ('100a0000-0000-0000-0000-000000000009', 'f0e1d2c3-b4a5-6789-0abc-def123456789', 'click', 'v006', 'https://reddit.com', 'Canada', 'Mobile', 'Chrome', 203, now() - interval '20 days'),
  ('100a0000-0000-0000-0000-000000000010', 'f0e1d2c3-b4a5-6789-0abc-def123456789', 'view', 'v007', 'https://google.com', 'United States', 'Desktop', 'Edge', 134, now() - interval '18 days'),
  ('100a0000-0000-0000-0000-000000000011', 'f0e1d2c3-b4a5-6789-0abc-def123456789', 'view', 'v008', 'https://linkedin.com', 'Australia', 'Desktop', 'Chrome', 198, now() - interval '15 days'),
  ('100a0000-0000-0000-0000-000000000012', 'f0e1d2c3-b4a5-6789-0abc-def123456789', 'view', 'v009', 'direct', 'Japan', 'Mobile', 'Safari', 45, now() - interval '14 days'),
  ('100a0000-0000-0000-0000-000000000013', 'f0e1d2c3-b4a5-6789-0abc-def123456789', 'click', 'v008', 'https://linkedin.com', 'Australia', 'Desktop', 'Chrome', 267, now() - interval '15 days'),
  ('100a0000-0000-0000-0000-000000000014', 'f0e1d2c3-b4a5-6789-0abc-def123456789', 'view', 'v010', 'https://twitter.com', 'United States', 'Mobile', 'Safari', 78, now() - interval '12 days'),
  ('100a0000-0000-0000-0000-000000000015', 'f0e1d2c3-b4a5-6789-0abc-def123456789', 'view', 'v011', 'https://google.com', 'France', 'Desktop', 'Firefox', 112, now() - interval '10 days'),
  ('100a0000-0000-0000-0000-000000000016', 'f0e1d2c3-b4a5-6789-0abc-def123456789', 'download', 'v011', 'https://google.com', 'France', 'Desktop', 'Firefox', 89, now() - interval '10 days'),
  ('100a0000-0000-0000-0000-000000000017', 'f0e1d2c3-b4a5-6789-0abc-def123456789', 'view', 'v012', 'direct', 'United States', 'Desktop', 'Chrome', 345, now() - interval '7 days'),
  ('100a0000-0000-0000-0000-000000000018', 'f0e1d2c3-b4a5-6789-0abc-def123456789', 'view', 'v013', 'https://github.com', 'Brazil', 'Desktop', 'Chrome', 167, now() - interval '5 days'),
  ('100a0000-0000-0000-0000-000000000019', 'f0e1d2c3-b4a5-6789-0abc-def123456789', 'click', 'v012', 'direct', 'United States', 'Desktop', 'Chrome', 289, now() - interval '7 days'),
  ('100a0000-0000-0000-0000-000000000020', 'f0e1d2c3-b4a5-6789-0abc-def123456789', 'view', 'v014', 'https://google.com', 'United States', 'Mobile', 'Chrome', 56, now() - interval '2 days')
ON CONFLICT (id) DO NOTHING;

-- ============================================================
-- SOCIAL LINKS (5)
-- ============================================================
INSERT INTO social_links (id, portfolio_id, platform, url, sort_order) VALUES
  ('200a0000-0000-0000-0000-000000000001', 'f0e1d2c3-b4a5-6789-0abc-def123456789', 'github', 'https://github.com/aaravpatel', 0),
  ('200a0000-0000-0000-0000-000000000002', 'f0e1d2c3-b4a5-6789-0abc-def123456789', 'linkedin', 'https://linkedin.com/in/aaravpatel', 1),
  ('200a0000-0000-0000-0000-000000000003', 'f0e1d2c3-b4a5-6789-0abc-def123456789', 'twitter', 'https://twitter.com/aaravpatel', 2),
  ('200a0000-0000-0000-0000-000000000004', 'f0e1d2c3-b4a5-6789-0abc-def123456789', 'youtube', 'https://youtube.com/@aaravpatel', 3),
  ('200a0000-0000-0000-0000-000000000005', 'f0e1d2c3-b4a5-6789-0abc-def123456789', 'website', 'https://aaravpatel.dev', 4)
ON CONFLICT (id) DO NOTHING;

-- ============================================================
-- RESUMES (1)
-- ============================================================
INSERT INTO resumes (id, portfolio_id, title, file_url, file_type, is_active) VALUES
  ('300a0000-0000-0000-0000-000000000001', 'f0e1d2c3-b4a5-6789-0abc-def123456789',
   'Aarav Patel - Resume 2024',
   'https://example.com/resumes/aarav-patel-2024.pdf',
   'pdf', true)
ON CONFLICT (id) DO NOTHING;

-- ============================================================
-- NOTIFICATIONS (4)
-- ============================================================
INSERT INTO notifications (id, user_id, type, title, message, is_read, action_url) VALUES
  ('400a0000-0000-0000-0000-000000000001', 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
   'welcome', 'Welcome to Patel Portfolio AI!',
   'Your portfolio is now live. Start adding projects and customize your theme to make it stand out.',
   false, '/dashboard/editor'),
  ('400a0000-0000-0000-0000-000000000002', 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
   'comment', 'New comment on your portfolio',
   'Someone left feedback on your NeuroChat AI project. "This is exactly what I was looking for!"',
   false, '/dashboard/projects'),
  ('400a0000-0000-0000-0000-000000000003', 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
   'milestone', 'Milestone reached: 15,000 portfolio views!',
   'Your portfolio has been viewed 15,000 times. Keep up the great work!',
   true, '/dashboard/analytics'),
  ('400a0000-0000-0000-0000-000000000004', 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
   'follower', 'New follower',
   'You have a new follower from LinkedIn. They found your portfolio through your shared post about RAG systems.',
   false, '/dashboard/analytics')
ON CONFLICT (id) DO NOTHING;

-- ============================================================
-- SETTINGS (1)
-- ============================================================
INSERT INTO settings (id, user_id, email_notifications, push_notifications, analytics_tracking, public_profile, theme, language) VALUES
  ('500a0000-0000-0000-0000-000000000001', 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
   true, true, true, true, 'midnight', 'en')
ON CONFLICT (id) DO NOTHING;

-- ============================================================
-- AI CONVERSATIONS (1)
-- ============================================================
INSERT INTO ai_conversations (id, user_id, portfolio_id, title, messages, model) VALUES
  ('600a0000-0000-0000-0000-000000000001',
   'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
   'f0e1d2c3-b4a5-6789-0abc-def123456789',
   'Portfolio Optimization Chat',
   $json$[
     {"role":"user","content":"How can I improve my portfolio bio?"},
     {"role":"assistant","content":"Your current bio is strong, but consider adding a specific achievement metric. For example: 'I build intelligent web applications that blend clean design with powerful AI. Shipped 12+ production ML models serving 500K+ users.' This gives visitors a concrete sense of your impact."},
     {"role":"user","content":"What about my project descriptions?"},
     {"role":"assistant","content":"Your NeuroChat AI description is excellent -- it includes scale (10k+ daily), performance (sub-200ms), and tech stack. Apply the same pattern to DataFlow: add the number of models monitored and the data volume processed. Quantified impact is what sets a senior developer portfolio apart."}
   ]$json$::jsonb,
   'gpt-4')
ON CONFLICT (id) DO NOTHING;
