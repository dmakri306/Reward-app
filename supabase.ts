import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Achievement = {
  id: string;
  name_greek: string;
  points: number;
  category: string;
  sort_order: number;
};

export type DailyLog = {
  id: string;
  user_id: string;
  log_date: string;
  is_free_day: boolean;
  created_at: string;
};

export type DailyAchievement = {
  id: string;
  daily_log_id: string;
  achievement_id: string;
  completed: boolean;
  created_at: string;
};
