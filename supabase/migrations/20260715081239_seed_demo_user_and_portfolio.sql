/*
# Seed Demo User, Profile, Portfolio

## Overview
Creates a demo auth user with email/password credentials, which fires the
handle_new_user trigger to auto-create a profile row. Then inserts a
portfolio for the demo user.

## Demo credentials
- Email: demo@patelportfolio.ai
- Password: demodemo123
- Name: Aarav Patel
- Role: Full-Stack Developer & AI Engineer
*/

-- Create demo auth user (trigger auto-creates profile)
INSERT INTO auth.users (
  instance_id,
  id,
  aud,
  role,
  email,
  email_confirmed_at,
  encrypted_password,
  raw_app_meta_data,
  raw_user_meta_data,
  created_at,
  updated_at,
  last_sign_in_at
) VALUES (
  '00000000-0000-0000-0000-000000000000',
  'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
  'authenticated',
  'authenticated',
  'demo@patelportfolio.ai',
  now(),
  crypt('demodemo123', gen_salt('bf')),
  '{"provider":"email","providers":["email"]}',
  '{"name":"Aarav Patel","full_name":"Aarav Patel","avatar_url":""}',
  now(),
  now(),
  now()
)
ON CONFLICT (id) DO NOTHING;

-- Ensure profile exists (in case trigger didn't fire on conflict)
INSERT INTO profiles (id, full_name, avatar_url, bio, provider)
VALUES (
  'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
  'Aarav Patel',
  '',
  'Full-Stack Developer & AI Engineer passionate about building intelligent web experiences. I specialize in React, Node.js, and machine learning applications.',
  'email'
)
ON CONFLICT (id) DO UPDATE SET
  full_name = EXCLUDED.full_name,
  bio = EXCLUDED.bio;

-- Create demo portfolio
INSERT INTO portfolios (
  id,
  user_id,
  name,
  title,
  bio,
  avatar_url,
  location,
  email,
  website,
  theme,
  is_published,
  view_count
) VALUES (
  'f0e1d2c3-b4a5-6789-0abc-def123456789',
  'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
  'Aarav Patel',
  'Full-Stack Developer & AI Engineer',
  'I build intelligent web applications that blend clean design with powerful AI. 5+ years of experience across startups and enterprise teams.',
  '',
  'San Francisco, CA',
  'demo@patelportfolio.ai',
  'https://aaravpatel.dev',
  'midnight',
  true,
  15420
)
ON CONFLICT (id) DO NOTHING;

-- Create identity row for the demo user (email is a generated column — omit it)
INSERT INTO auth.identities (
  id,
  provider_id,
  user_id,
  identity_data,
  provider,
  last_sign_in_at,
  created_at,
  updated_at
) VALUES (
  gen_random_uuid(),
  'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
  'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
  '{"sub":"a1b2c3d4-e5f6-7890-abcd-ef1234567890","email":"demo@patelportfolio.ai"}',
  'email',
  now(),
  now(),
  now()
)
ON CONFLICT DO NOTHING;
