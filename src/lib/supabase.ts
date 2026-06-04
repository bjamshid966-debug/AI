import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type SubscriptionPlan = 'free' | 'monthly' | 'yearly';

export interface Profile {
  id: string;
  email: string;
  full_name: string;
  subscription_plan: SubscriptionPlan;
  subscription_expires_at: string | null;
  daily_usage_streak: number;
  first_usage_at: string | null;
  blocked_until: string | null;
  stripe_customer_id: string | null;
  created_at: string;
}

export interface Generation {
  id: string;
  user_id: string;
  user_description: string;
  generated_prompt: string;
  image_url: string;
  design_type: string;
  status: string;
  created_at: string;
}

export interface DailyUsage {
  id: string;
  user_id: string;
  usage_date: string;
  count: number;
}
