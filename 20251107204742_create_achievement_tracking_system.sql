/*
  # Reward System for Addiction Recovery - Database Schema

  ## Overview
  This migration creates a comprehensive tracking system for daily achievements,
  points accumulation, and reward management for addiction recovery.

  ## New Tables
  
  ### 1. `profiles`
    - `id` (uuid, primary key) - User identifier
    - `username` (text) - Display name
    - `created_at` (timestamptz) - Account creation timestamp
    
  ### 2. `achievements`
    - `id` (uuid, primary key) - Achievement identifier
    - `name_greek` (text) - Achievement name in Greek
    - `points` (integer) - Points awarded for this achievement
    - `category` (text) - Type of achievement
    - `sort_order` (integer) - Display order
    - `created_at` (timestamptz) - Creation timestamp

  ### 3. `daily_logs`
    - `id` (uuid, primary key) - Log entry identifier
    - `user_id` (uuid, foreign key) - References profiles
    - `log_date` (date) - Date of the log entry
    - `is_free_day` (boolean) - Whether this day is marked as a free day
    - `created_at` (timestamptz) - Creation timestamp
    - Unique constraint on (user_id, log_date)

  ### 4. `daily_achievements`
    - `id` (uuid, primary key) - Entry identifier
    - `daily_log_id` (uuid, foreign key) - References daily_logs
    - `achievement_id` (uuid, foreign key) - References achievements
    - `completed` (boolean) - Whether achievement was completed
    - `created_at` (timestamptz) - Creation timestamp
    - Unique constraint on (daily_log_id, achievement_id)

  ## Security
    - Enable RLS on all tables
    - Users can only access their own data
    - Authenticated users required for all operations
    - Achievements table is readable by all authenticated users
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Create achievements table (reference data)
CREATE TABLE IF NOT EXISTS achievements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name_greek text NOT NULL,
  points integer NOT NULL,
  category text NOT NULL DEFAULT 'daily',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Achievements are viewable by authenticated users"
  ON achievements FOR SELECT
  TO authenticated
  USING (true);

-- Create daily_logs table
CREATE TABLE IF NOT EXISTS daily_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  log_date date NOT NULL,
  is_free_day boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, log_date)
);

ALTER TABLE daily_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own daily logs"
  ON daily_logs FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own daily logs"
  ON daily_logs FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own daily logs"
  ON daily_logs FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own daily logs"
  ON daily_logs FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create daily_achievements table
CREATE TABLE IF NOT EXISTS daily_achievements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  daily_log_id uuid NOT NULL REFERENCES daily_logs(id) ON DELETE CASCADE,
  achievement_id uuid NOT NULL REFERENCES achievements(id) ON DELETE CASCADE,
  completed boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  UNIQUE(daily_log_id, achievement_id)
);

ALTER TABLE daily_achievements ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own daily achievements"
  ON daily_achievements FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM daily_logs
      WHERE daily_logs.id = daily_achievements.daily_log_id
      AND daily_logs.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert own daily achievements"
  ON daily_achievements FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM daily_logs
      WHERE daily_logs.id = daily_achievements.daily_log_id
      AND daily_logs.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update own daily achievements"
  ON daily_achievements FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM daily_logs
      WHERE daily_logs.id = daily_achievements.daily_log_id
      AND daily_logs.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM daily_logs
      WHERE daily_logs.id = daily_achievements.daily_log_id
      AND daily_logs.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete own daily achievements"
  ON daily_achievements FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM daily_logs
      WHERE daily_logs.id = daily_achievements.daily_log_id
      AND daily_logs.user_id = auth.uid()
    )
  );

-- Insert default achievements
INSERT INTO achievements (name_greek, points, category, sort_order) VALUES
  ('Δεν άναψε τίποτα πριν 21:00', 3, 'daily', 1),
  ('2 Blaze μόνο βράδυ', 2, 'daily', 2),
  ('Χωρίς μπύρα', 2, 'daily', 3),
  ('Μαστορέματα/Ασκήσεις', 2, 'daily', 4),
  ('Μουσική/Ντοκιμαντέρ', 1, 'daily', 5),
  ('Όχι σκρολ 30''', 2, 'daily', 6),
  ('Ύπνος πριν 00:00', 1, 'daily', 7),
  ('Μόνο 2 μπύρες στο Free Day', 3, 'free_day', 8),
  ('Καθαρή Κυριακή', 5, 'sunday', 9)
ON CONFLICT DO NOTHING;

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_daily_logs_user_date ON daily_logs(user_id, log_date DESC);
CREATE INDEX IF NOT EXISTS idx_daily_achievements_log ON daily_achievements(daily_log_id);
CREATE INDEX IF NOT EXISTS idx_achievements_category ON achievements(category, sort_order);