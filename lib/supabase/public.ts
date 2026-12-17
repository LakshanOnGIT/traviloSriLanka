import { createClient, type SupabaseClient } from '@supabase/supabase-js';

/**
 * Anonymous Supabase client (anon key, Row Level Security applies).
 * Returns null until NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are set,
 * so the site keeps working on bundled sample data before the project exists.
 */
export function publicClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}
