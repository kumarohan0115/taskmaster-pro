import { createClient } from '@supabase/supabase-js';

// For development debugging: shows if environment variables are being loaded

const supabaseUrl = "https://zfmugwgovwvcqmkytlaq.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpmbXVnd2dvdnd2Y3Fta3l0bGFxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDg4NTg1NjksImV4cCI6MjA2NDQzNDU2OX0.7LZiugBeL4vubbctYPez72-VQpGWu2qZaqVMjKHuk7k";

if (supabaseUrl === "https://zfmugwgovwvcqmkytlaq.supabase.co" || supabaseAnonKey === "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpmbXVnd2dvdnd2Y3Fta3l0bGFxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDg4NTg1NjksImV4cCI6MjA2NDQzNDU2OX0.7LZiugBeL4vubbctYPez72-VQpGWu2qZaqVMjKHuk7k") {
  console.warn(
    "You're currently using the default Supabase credentials. Please replace these with your actual Supabase credentials or set up appropriate environment variables (e.g., REACT_APP_SUPABASE_URL, REACT_APP_SUPABASE_ANON_KEY)."
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
