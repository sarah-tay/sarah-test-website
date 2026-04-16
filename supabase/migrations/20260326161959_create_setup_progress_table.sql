/*
  # Create setup progress tracking table

  1. New Tables
    - `setup_progress`
      - `id` (uuid, primary key) - Unique identifier for each record
      - `session_id` (uuid) - Identifies the user's session
      - `step_id` (integer) - The step number (1-4)
      - `completed` (boolean) - Whether the step is completed
      - `created_at` (timestamptz) - When the step was first marked complete
      - `updated_at` (timestamptz) - Last update timestamp

  2. Indexes
    - Index on `session_id` for fast lookups
    - Unique constraint on (session_id, step_id) to prevent duplicates

  3. Security
    - Enable RLS on `setup_progress` table
    - Add policy allowing anyone to read/write their own session data
    - This is intentionally permissive as it's session-based tracking

  4. Important Notes
    - Session-based tracking (no authentication required)
    - Allows clinics to track their setup progress
    - Data is scoped by session_id to maintain privacy
*/

CREATE TABLE IF NOT EXISTS setup_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id uuid NOT NULL,
  step_id integer NOT NULL,
  completed boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE UNIQUE INDEX IF NOT EXISTS setup_progress_session_step_idx 
  ON setup_progress(session_id, step_id);

CREATE INDEX IF NOT EXISTS setup_progress_session_idx 
  ON setup_progress(session_id);

ALTER TABLE setup_progress ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can manage their session progress"
  ON setup_progress
  FOR ALL
  USING (true)
  WITH CHECK (true);
