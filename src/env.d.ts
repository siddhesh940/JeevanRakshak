/// <reference types="vite/client" />

// ==========================================
// Environment Variable Type Declarations
// ==========================================

interface ImportMetaEnv {
  // Supabase
  readonly VITE_SUPABASE_URL: string;
  readonly VITE_SUPABASE_ANON_KEY: string;

  // App Config
  readonly VITE_APP_NAME: string;
  readonly VITE_APP_VERSION: string;

  // Emergency Config
  readonly VITE_EMERGENCY_NUMBER: string;

  // Feature Flags
  readonly VITE_ENABLE_ANALYTICS: string;
  readonly VITE_ENABLE_PUSH_NOTIFICATIONS: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
