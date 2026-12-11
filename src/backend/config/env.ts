/**
 * Server-side environment configuration convention.
 *
 * This module is intended for Route Handlers and backend service modules only.
 * It must not be imported from Client Components or browser-bundled modules.
 *
 * Credentials are optional during Phase 1. No environment values are validated or
 * required until the corresponding later-phase feature is implemented.
 */

if (typeof window !== "undefined") {
  throw new Error("Backend environment configuration cannot be imported from browser code.");
}

export function getPublicBackendEnv() {
  return {
    supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL,
    supabasePublishableKey:
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  };
}

export function getSupabaseServerEnv() {
  return {
    secretKey: process.env.SUPABASE_SECRET_KEY,
  };
}

export function getTurnstileEnv() {
  return {
    secretKey: process.env.TURNSTILE_SECRET_KEY,
    allowedHostnames: process.env.TURNSTILE_ALLOWED_HOSTNAMES,
    expectedAction: process.env.TURNSTILE_EXPECTED_ACTION,
  };
}

export function getTurnstilePublicEnv() {
  return {
    siteKey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY,
  };
}

export function getEmailEnv() {
  return {
    mode: process.env.EMAIL_MODE,
    providerApiKey: process.env.EMAIL_PROVIDER_API_KEY,
    from: process.env.EMAIL_FROM,
    managementNotificationEmail:
      process.env.MANAGEMENT_NOTIFICATION_EMAIL,
  };
}

export function getApplicationEnv() {
  return {
    publicUrl: process.env.APP_PUBLIC_URL,
    rateLimitSecret: process.env.RATE_LIMIT_SECRET,
  };
}

export function getRateLimitEnv() {
  return {
    provider: process.env.RATE_LIMIT_PROVIDER,
    secret: process.env.RATE_LIMIT_SECRET,
    upstashRestUrl: process.env.UPSTASH_REDIS_REST_URL,
    upstashRestToken: process.env.UPSTASH_REDIS_REST_TOKEN,
    applicationLimit: process.env.RATE_LIMIT_APPLICATION_MAX,
    applicationWindowMs: process.env.RATE_LIMIT_APPLICATION_WINDOW_MS,
    contactLimit: process.env.RATE_LIMIT_CONTACT_MAX,
    contactWindowMs: process.env.RATE_LIMIT_CONTACT_WINDOW_MS,
  };
}
