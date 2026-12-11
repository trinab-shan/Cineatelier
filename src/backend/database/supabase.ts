import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import {
  getPublicBackendEnv,
  getSupabaseServerEnv,
} from "@/backend/config/env";

/**
 * Server-only Supabase client factory.
 *
 * Import this module only from Route Handlers or server-side backend modules.
 * The browser guard and throw below prevent accidental Client Component usage.
 */

if (typeof window !== "undefined") {
  throw new Error("Supabase server client cannot be imported from browser code.");
}

function requireServerEnvValue(name: string, value: string | undefined) {
  if (!value) {
    throw new Error(`Missing required server environment configuration: ${name}`);
  }

  return value;
}

/**
 * Creates a server-side client using the public publishable key.
 * Use this only for operations that do not require privileged database access.
 */
export function createSupabasePublicClient(): SupabaseClient {
  const { supabaseUrl, supabasePublishableKey } = getPublicBackendEnv();

  return createClient(
    requireServerEnvValue("NEXT_PUBLIC_SUPABASE_URL", supabaseUrl),
    requireServerEnvValue(
      "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
      supabasePublishableKey,
    ),
    {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    },
  );
}

/**
 * Creates a privileged server-side client using SUPABASE_SECRET_KEY.
 * This key must never be passed to browser code or public API responses.
 */
export function createSupabasePrivilegedClient(): SupabaseClient {
  const { supabaseUrl } = getPublicBackendEnv();
  const { secretKey } = getSupabaseServerEnv();

  const url = requireServerEnvValue(
    "NEXT_PUBLIC_SUPABASE_URL",
    supabaseUrl,
  );

  return createClient(
    url,
    requireServerEnvValue("SUPABASE_SECRET_KEY", secretKey),
    {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    },
  );
}
