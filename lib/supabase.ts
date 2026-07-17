'use client';

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

export type Profile = {
  id: string;
  full_name: string;
  avatar_url: string;
  bio: string;
  provider: string;
  created_at: string;
  updated_at: string;
};

export type SectionConfig = {
  id: string;
  label: string;
  visible: boolean;
  order: number;
};

export type ThemeSettings = {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  backgroundColor: string;
  textColor: string;
  fontFamily: string;
  cardStyle: 'glass' | 'solid' | 'bordered' | 'minimal';
  borderRadius: number;
  animation: 'smooth' | 'fade' | 'slide' | 'none';
  layout: 'single' | 'sidebar' | 'grid';
  mode: 'dark' | 'light';
};

export const DEFAULT_THEME_SETTINGS: ThemeSettings = {
  primaryColor: '#0ea5e9',
  secondaryColor: '#22d3ee',
  accentColor: '#f59e0b',
  backgroundColor: '#0a0e14',
  textColor: '#f8fafc',
  fontFamily: 'Inter',
  cardStyle: 'glass',
  borderRadius: 16,
  animation: 'smooth',
  layout: 'single',
  mode: 'dark',
};

export const DEFAULT_SECTION_CONFIG: SectionConfig[] = [
  { id: 'hero', label: 'Hero', visible: true, order: 0 },
  { id: 'about', label: 'About Me', visible: true, order: 1 },
  { id: 'skills', label: 'Skills', visible: true, order: 2 },
  { id: 'experience', label: 'Experience', visible: true, order: 3 },
  { id: 'education', label: 'Education', visible: true, order: 4 },
  { id: 'projects', label: 'Projects', visible: true, order: 5 },
  { id: 'certificates', label: 'Certificates', visible: true, order: 6 },
  { id: 'resume', label: 'Resume', visible: true, order: 7 },
  { id: 'testimonials', label: 'Testimonials', visible: true, order: 8 },
  { id: 'blog', label: 'Blog', visible: true, order: 9 },
  { id: 'contact', label: 'Contact', visible: true, order: 10 },
  { id: 'social', label: 'Social Links', visible: true, order: 11 },
];

export const TEMPLATES = [
  { id: 'modern', name: 'Modern', description: 'Clean and contemporary' },
  { id: 'developer', name: 'Developer', description: 'Code-focused layout' },
  { id: 'minimal', name: 'Minimal', description: 'Less is more' },
  { id: 'creative', name: 'Creative', description: 'Bold and expressive' },
  { id: 'luxury', name: 'Luxury', description: 'Premium and elegant' },
  { id: 'startup', name: 'Startup', description: 'Fast and energetic' },
  { id: 'darkglass', name: 'Dark Glass', description: 'Glassmorphism dark' },
  { id: 'cyberpunk', name: 'Cyberpunk', description: 'Neon and futuristic' },
  { id: 'animated', name: 'Animated', description: 'Motion-rich experience' },
  { id: 'apple', name: 'Apple Style', description: 'Apple-inspired minimal' },
] as const;

export type Portfolio = {
  id: string;
  user_id: string;
  name: string;
  title: string;
  bio: string;
  avatar_url: string;
  location: string;
  email: string;
  website: string;
  theme: string;
  is_published: boolean;
  view_count: number;
  slug: string;
  template: string;
  section_config: SectionConfig[];
  theme_settings: ThemeSettings;
  seo_title: string;
  seo_description: string;
  seo_keywords: string;
  published_url: string;
  created_at: string;
  updated_at: string;
};

export type Project = {
  id: string;
  portfolio_id: string;
  title: string;
  description: string;
  image_url: string;
  project_url: string;
  github_url: string;
  tags: string[];
  category: string;
  featured: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export type Skill = {
  id: string;
  portfolio_id: string;
  name: string;
  level: number;
  sort_order: number;
};

export type Experience = {
  id: string;
  portfolio_id: string;
  company: string;
  position: string;
  description: string;
  start_date: string;
  end_date: string;
  location: string;
  is_current: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export type Education = {
  id: string;
  portfolio_id: string;
  institution: string;
  degree: string;
  field_of_study: string;
  start_date: string;
  end_date: string;
  grade: string;
  description: string;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export type Certificate = {
  id: string;
  portfolio_id: string;
  name: string;
  issuer: string;
  issue_date: string;
  expiry_date: string;
  credential_url: string;
  image_url: string;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export type Testimonial = {
  id: string;
  portfolio_id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar_url: string;
  rating: number;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export type BlogPost = {
  id: string;
  portfolio_id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  cover_image_url: string;
  tags: string[];
  is_published: boolean;
  published_at: string;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export type Resume = {
  id: string;
  portfolio_id: string;
  title: string;
  file_url: string;
  file_type: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type SocialLink = {
  id: string;
  portfolio_id: string;
  platform: string;
  url: string;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export type AnalyticsEvent = {
  id: string;
  portfolio_id: string;
  event_type: string;
  visitor_id: string;
  referrer: string;
  country: string;
  device: string;
  browser: string;
  session_duration: number;
  created_at: string;
  updated_at: string;
};
