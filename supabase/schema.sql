-- Supabase Database Schema for Farhad's Portfolio & Dynamic CMS
-- Run this in your Supabase SQL Editor (https://supabase.com/dashboard/project/_/sql)
-- Security model:
--   - Public (anon) users can only READ published portfolio content.
--   - Admin mutations require an authenticated user with app_metadata.role = 'admin'
--     OR execution via server-side functions using SUPABASE_SERVICE_ROLE_KEY.

-- Helper: Check if the current JWT belongs to an admin user
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COALESCE(
    (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin',
    false
  );
$$;

-- 1. Blogs Table
CREATE TABLE IF NOT EXISTS public.blogs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  cover_image TEXT,
  video_url TEXT,
  category TEXT DEFAULT 'Tech',
  tags TEXT[] DEFAULT '{}',
  author_name TEXT DEFAULT 'Md. Farhadul Islam',
  author_role TEXT DEFAULT 'CSE Student & Frontend Developer',
  author_avatar TEXT DEFAULT '',
  read_time TEXT DEFAULT '3 min read',
  likes INTEGER DEFAULT 0 CHECK (likes >= 0),
  views INTEGER DEFAULT 0 CHECK (views >= 0),
  claps INTEGER DEFAULT 0 CHECK (claps >= 0),
  reactions JSONB DEFAULT '{"like":0,"love":0,"insightful":0,"celebrate":0}'::jsonb,
  comments JSONB DEFAULT '[]'::jsonb,
  featured BOOLEAN DEFAULT false,
  published BOOLEAN DEFAULT true,
  status TEXT DEFAULT 'published' CHECK (status IN ('draft', 'published', 'scheduled')),
  publish_at TIMESTAMPTZ,
  meta_title TEXT,
  meta_description TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 2. Projects Table
CREATE TABLE IF NOT EXISTS public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  tagline TEXT,
  category TEXT DEFAULT 'Full Stack',
  description TEXT NOT NULL,
  image TEXT,
  tech TEXT[] DEFAULT '{}',
  stack TEXT[] DEFAULT '{}',
  features TEXT[] DEFAULT '{}',
  challenges TEXT,
  live TEXT,
  github TEXT,
  github2 JSONB,
  featured BOOLEAN DEFAULT false,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 3. Skills Table
CREATE TABLE IF NOT EXISTS public.skills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category TEXT NOT NULL,
  icon TEXT DEFAULT 'terminal',
  accent TEXT DEFAULT 'cyan',
  name TEXT NOT NULL,
  level TEXT DEFAULT 'Intermediate',
  value INTEGER DEFAULT 75 CHECK (value >= 0 AND value <= 100),
  note TEXT,
  logo TEXT DEFAULT '',
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 4. Experience Table
CREATE TABLE IF NOT EXISTS public.experience (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  org TEXT NOT NULL,
  period TEXT NOT NULL,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'completed')),
  image TEXT,
  tags TEXT[] DEFAULT '{}',
  body TEXT NOT NULL,
  highlight TEXT,
  extra TEXT,
  live TEXT,
  github TEXT,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 5. Education Table
CREATE TABLE IF NOT EXISTS public.education (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  year TEXT NOT NULL,
  title TEXT NOT NULL,
  org TEXT NOT NULL,
  body TEXT NOT NULL,
  tags TEXT[] DEFAULT '{}',
  highlight TEXT,
  status TEXT DEFAULT 'done' CHECK (status IN ('active', 'done')),
  kind TEXT DEFAULT 'Academic' CHECK (kind IN ('Academic', 'Training')),
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 6. Services Table
CREATE TABLE IF NOT EXISTS public.services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  icon TEXT DEFAULT 'layout',
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 7. Testimonials & Certifications
CREATE TABLE IF NOT EXISTS public.testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  quote TEXT NOT NULL,
  rating INTEGER DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
  avatar TEXT,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.certificates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  issuer TEXT NOT NULL,
  date TEXT NOT NULL,
  icon TEXT DEFAULT 'award',
  link TEXT,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 8. Home Sections Config Table
CREATE TABLE IF NOT EXISTS public.home_sections (
  id TEXT PRIMARY KEY,
  config JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 9. Achievements Table
CREATE TABLE IF NOT EXISTS public.achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  short_message TEXT NOT NULL,
  type TEXT DEFAULT 'Certificate' CHECK (type IN ('Competition', 'Certificate', 'Award', 'Other')),
  icon_type TEXT DEFAULT 'certificate' CHECK (icon_type IN ('trophy', 'certificate', 'medal', 'star')),
  stamp_text TEXT,
  image TEXT,
  date TEXT NOT NULL,
  issuer TEXT NOT NULL,
  details TEXT NOT NULL,
  link TEXT,
  enabled BOOLEAN DEFAULT true,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 10. Achievement Settings Table
CREATE TABLE IF NOT EXISTS public.achievement_settings (
  id TEXT PRIMARY KEY DEFAULT 'global',
  enabled BOOLEAN DEFAULT true,
  duration_seconds INTEGER DEFAULT 6 CHECK (duration_seconds >= 1 AND duration_seconds <= 60),
  start_delay_seconds NUMERIC DEFAULT 2.5 CHECK (start_delay_seconds >= 0),
  sound_enabled BOOLEAN DEFAULT false,
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 11. Guestbook Entries Table
CREATE TABLE IF NOT EXISTS public.guestbook_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'Peer / Visitor',
  message TEXT NOT NULL,
  avatar_color TEXT DEFAULT '#06b6d4',
  approved BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 12. Direct Messages Table (Admin-only read/write; insert via server function)
CREATE TABLE IF NOT EXISTS public.direct_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  topic TEXT DEFAULT 'General Inquiry',
  message TEXT NOT NULL,
  read BOOLEAN DEFAULT false,
  replied BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 13. Now Page Data & Case Studies & Profile Config
CREATE TABLE IF NOT EXISTS public.now_data (
  id TEXT PRIMARY KEY DEFAULT 'global',
  data JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.case_studies (
  slug TEXT PRIMARY KEY,
  data JSONB NOT NULL,
  sort_order INTEGER DEFAULT 0,
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.profile_config (
  id TEXT PRIMARY KEY DEFAULT 'global',
  data JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- ==============================================================================
-- Indexes for Query Performance
-- ==============================================================================
CREATE INDEX IF NOT EXISTS idx_blogs_published_created ON public.blogs (published, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_blogs_category ON public.blogs (category);
CREATE INDEX IF NOT EXISTS idx_projects_sort_order ON public.projects (sort_order ASC, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_projects_featured ON public.projects (featured) WHERE featured = true;
CREATE INDEX IF NOT EXISTS idx_skills_category_sort ON public.skills (category, sort_order ASC);
CREATE INDEX IF NOT EXISTS idx_experience_sort ON public.experience (sort_order ASC);
CREATE INDEX IF NOT EXISTS idx_education_sort ON public.education (sort_order ASC);
CREATE INDEX IF NOT EXISTS idx_services_sort ON public.services (sort_order ASC);
CREATE INDEX IF NOT EXISTS idx_testimonials_sort ON public.testimonials (sort_order ASC);
CREATE INDEX IF NOT EXISTS idx_certificates_sort ON public.certificates (sort_order ASC);
CREATE INDEX IF NOT EXISTS idx_achievements_enabled_sort ON public.achievements (enabled, sort_order ASC);
CREATE INDEX IF NOT EXISTS idx_guestbook_approved_created ON public.guestbook_entries (approved, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_direct_messages_read_created ON public.direct_messages (read, created_at DESC);

-- ==============================================================================
-- Row Level Security (RLS)
-- ==============================================================================
ALTER TABLE public.blogs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.experience ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.education ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.certificates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.home_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.achievement_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.guestbook_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.direct_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.now_data ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.case_studies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profile_config ENABLE ROW LEVEL SECURITY;

-- Public Read Policies (only published / approved / enabled public content)
CREATE POLICY "Public Read Published Blogs" ON public.blogs
  FOR SELECT USING (published = true OR public.is_admin());

CREATE POLICY "Public Read Projects" ON public.projects FOR SELECT USING (true);
CREATE POLICY "Public Read Skills" ON public.skills FOR SELECT USING (true);
CREATE POLICY "Public Read Experience" ON public.experience FOR SELECT USING (true);
CREATE POLICY "Public Read Education" ON public.education FOR SELECT USING (true);
CREATE POLICY "Public Read Services" ON public.services FOR SELECT USING (true);
CREATE POLICY "Public Read Testimonials" ON public.testimonials FOR SELECT USING (true);
CREATE POLICY "Public Read Certificates" ON public.certificates FOR SELECT USING (true);
CREATE POLICY "Public Read Home Sections" ON public.home_sections FOR SELECT USING (true);
CREATE POLICY "Public Read Enabled Achievements" ON public.achievements
  FOR SELECT USING (enabled = true OR public.is_admin());
CREATE POLICY "Public Read Achievement Settings" ON public.achievement_settings FOR SELECT USING (true);
CREATE POLICY "Public Read Approved Guestbook" ON public.guestbook_entries
  FOR SELECT USING (approved = true OR public.is_admin());
CREATE POLICY "Public Read Now Data" ON public.now_data FOR SELECT USING (true);
CREATE POLICY "Public Read Case Studies" ON public.case_studies FOR SELECT USING (true);
CREATE POLICY "Public Read Profile Config" ON public.profile_config FOR SELECT USING (true);

-- Admin-Only Write Policies (all mutations require admin role or service_role)
CREATE POLICY "Admin Write Blogs" ON public.blogs
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "Admin Write Projects" ON public.projects
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "Admin Write Skills" ON public.skills
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "Admin Write Experience" ON public.experience
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "Admin Write Education" ON public.education
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "Admin Write Services" ON public.services
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "Admin Write Testimonials" ON public.testimonials
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "Admin Write Certificates" ON public.certificates
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "Admin Write Home Sections" ON public.home_sections
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "Admin Write Achievements" ON public.achievements
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "Admin Write Achievement Settings" ON public.achievement_settings
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "Admin Write Guestbook" ON public.guestbook_entries
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "Admin Manage Direct Messages" ON public.direct_messages
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "Admin Write Now Data" ON public.now_data
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "Admin Write Case Studies" ON public.case_studies
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "Admin Write Profile Config" ON public.profile_config
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());
