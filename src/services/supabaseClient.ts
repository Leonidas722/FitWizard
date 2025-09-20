// src/services/supabaseClient.ts
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

/**
 * Expo bundles only envs that start with EXPO_PUBLIC_
 * Add these to your .env (then `npx expo start -c`):
 *
 * EXPO_PUBLIC_SUPABASE_URL=https://YOURPROJECT.supabase.co
 * EXPO_PUBLIC_SUPABASE_ANON_KEY=YOUR-ANON-KEY
 */
const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const anon = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

/** Nullable client: never undefined at runtime */
export const supabase: SupabaseClient | null =
  url && anon ? createClient(url, anon) : null;

/** Optional helper: throws a clear error if misconfigured */
export function requireSupabase(): SupabaseClient {
  if (!supabase) {
    throw new Error(
      'Supabase not configured. Set EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY in .env, then run `npx expo start -c`.'
    );
  }
  return supabase;
}

// One concise warning so you notice during dev
if (!url || !anon) {
  // eslint-disable-next-line no-console
  console.warn('⚠️ Supabase env missing (EXPO_PUBLIC_SUPABASE_URL / EXPO_PUBLIC_SUPABASE_ANON_KEY)');
}
