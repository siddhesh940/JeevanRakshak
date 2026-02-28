// ==========================================
// Supabase Client Service (Production)
// ==========================================

import { createClient } from "@supabase/supabase-js";

// ── Environment Variables ────────────────
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || "";
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || "";

// ── Validation ───────────────────────────
const isConfigured =
  supabaseUrl.length > 0 &&
  supabaseAnonKey.length > 0 &&
  supabaseUrl.includes("supabase.co");

if (!isConfigured && import.meta.env.DEV) {
  console.warn(
    "[JeevanRakshak] Supabase not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file.\n" +
      "Get keys from: https://supabase.com/dashboard/project/YOUR_PROJECT/settings/api\n" +
      "App will work offline, but cloud sync/auth will be disabled.",
  );
}

// ── Client ───────────────────────────────
export const supabase = createClient(
  supabaseUrl || "https://placeholder.supabase.co",
  supabaseAnonKey || "placeholder-key",
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
      storage: localStorage,
    },
    realtime: {
      params: {
        eventsPerSecond: 2,
      },
    },
  },
);

/**
 * Check if Supabase is properly configured with real keys.
 * Use this to conditionally enable cloud features.
 */
export function isSupabaseConfigured(): boolean {
  return isConfigured;
}
