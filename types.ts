import { User as SupabaseUser, Session as SupabaseSession } from '@supabase/supabase-js';

export interface User extends SupabaseUser {}
export interface Session extends SupabaseSession {}

export interface Task {
  id: string;
  user_id: string;
  title: string;
  description?: string | null;
  is_completed: boolean;
  created_at: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant?: 'default' | 'destructive';
}

// Utility type for cn function
// Changed to be non-directly-recursive to avoid TS errors
export type ClassValue = string | number | null | undefined | boolean | Array<string | number | null | undefined | boolean>;