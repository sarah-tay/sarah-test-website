/*
  # Future Fertility Hub Analytics Schema

  ## Overview
  Tracks clinic engagement with the content hub to measure:
  - Page visits and navigation patterns
  - Resource engagement and downloads
  - Return visitor behavior
  - Content usage across products

  ## Tables

  ### 1. page_views
  Tracks every page view in the hub
  - `id` (uuid, primary key)
  - `session_id` (text) - Anonymous browser session identifier
  - `page_path` (text) - Which page was viewed
  - `product` (text, nullable) - VIOLET, MAGENTA, or null for homepage
  - `referrer` (text, nullable) - Where the user came from
  - `viewed_at` (timestamptz) - When the page was viewed

  ### 2. resource_interactions
  Tracks clicks and interactions with specific resources
  - `id` (uuid, primary key)
  - `session_id` (text) - Anonymous browser session identifier
  - `resource_name` (text) - Name of the resource
  - `resource_type` (text) - PDF, Video, Template, Guide
  - `product` (text) - VIOLET or MAGENTA
  - `section` (text) - Clinical understanding, Talking to patients, etc.
  - `action` (text) - view, download, open
  - `interacted_at` (timestamptz) - When the interaction occurred

  ### 3. sessions
  Tracks unique sessions for understanding return visitors
  - `id` (uuid, primary key)
  - `session_id` (text, unique) - Anonymous browser session identifier
  - `first_seen` (timestamptz) - First time this session was seen
  - `last_seen` (timestamptz) - Most recent activity
  - `total_page_views` (integer) - Count of page views in this session
  - `total_resource_interactions` (integer) - Count of resource clicks

  ## Security
  - RLS enabled on all tables
  - Public read/write access for analytics (anonymous usage tracking)
*/

-- Create page_views table
CREATE TABLE IF NOT EXISTS page_views (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id text NOT NULL,
  page_path text NOT NULL,
  product text,
  referrer text,
  viewed_at timestamptz DEFAULT now()
);

ALTER TABLE page_views ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public insert on page_views"
  ON page_views
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow public read on page_views"
  ON page_views
  FOR SELECT
  TO anon
  USING (true);

-- Create resource_interactions table
CREATE TABLE IF NOT EXISTS resource_interactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id text NOT NULL,
  resource_name text NOT NULL,
  resource_type text NOT NULL,
  product text NOT NULL,
  section text NOT NULL,
  action text DEFAULT 'view',
  interacted_at timestamptz DEFAULT now()
);

ALTER TABLE resource_interactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public insert on resource_interactions"
  ON resource_interactions
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow public read on resource_interactions"
  ON resource_interactions
  FOR SELECT
  TO anon
  USING (true);

-- Create sessions table
CREATE TABLE IF NOT EXISTS sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id text UNIQUE NOT NULL,
  first_seen timestamptz DEFAULT now(),
  last_seen timestamptz DEFAULT now(),
  total_page_views integer DEFAULT 0,
  total_resource_interactions integer DEFAULT 0
);

ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public insert on sessions"
  ON sessions
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow public read on sessions"
  ON sessions
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public update on sessions"
  ON sessions
  FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_page_views_session_id ON page_views(session_id);
CREATE INDEX IF NOT EXISTS idx_page_views_viewed_at ON page_views(viewed_at);
CREATE INDEX IF NOT EXISTS idx_page_views_product ON page_views(product);

CREATE INDEX IF NOT EXISTS idx_resource_interactions_session_id ON resource_interactions(session_id);
CREATE INDEX IF NOT EXISTS idx_resource_interactions_product ON resource_interactions(product);
CREATE INDEX IF NOT EXISTS idx_resource_interactions_section ON resource_interactions(section);
CREATE INDEX IF NOT EXISTS idx_resource_interactions_interacted_at ON resource_interactions(interacted_at);

CREATE INDEX IF NOT EXISTS idx_sessions_session_id ON sessions(session_id);
CREATE INDEX IF NOT EXISTS idx_sessions_last_seen ON sessions(last_seen);
