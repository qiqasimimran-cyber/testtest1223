/*
# Create projects table for portfolio

1. New Tables
- `projects`
  - `id` (uuid, primary key)
  - `title` (text, not null) - project name
  - `description` (text, not null) - what the project is about
  - `image_url` (text) - cover image URL
  - `demo_url` (text) - link to live demo
  - `category` (text) - e.g. "E-commerce", "Landing Page", "Web App"
  - `tags` (text[]) - tech stack tags
  - `featured` (boolean, default false) - highlight on homepage
  - `sort_order` (integer, default 0) - manual ordering
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

2. Security
- Enable RLS on `projects`.
- Public can read all projects (SELECT for anon, authenticated).
- Only authenticated admin can create, update, delete projects.
*/

CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  image_url text,
  demo_url text,
  category text,
  tags text[] DEFAULT '{}',
  featured boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

-- Public read access
DROP POLICY IF EXISTS "public_read_projects" ON projects;
CREATE POLICY "public_read_projects" ON projects FOR SELECT
  TO anon, authenticated USING (true);

-- Admin write access (authenticated only)
DROP POLICY IF EXISTS "admin_insert_projects" ON projects;
CREATE POLICY "admin_insert_projects" ON projects FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_update_projects" ON projects;
CREATE POLICY "admin_update_projects" ON projects FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_delete_projects" ON projects;
CREATE POLICY "admin_delete_projects" ON projects FOR DELETE
  TO authenticated USING (true);

-- Index for ordering
CREATE INDEX IF NOT EXISTS idx_projects_sort_order ON projects (sort_order);
CREATE INDEX IF NOT EXISTS idx_projects_featured ON projects (featured);
