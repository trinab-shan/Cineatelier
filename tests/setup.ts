import { afterEach, vi } from "vitest";

const isolatedEnvironmentNames = [
  "NEXT_PUBLIC_SUPABASE_URL",
  "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
  "SUPABASE_SECRET_KEY",
  "TURNSTILE_SECRET_KEY",
  "NEXT_PUBLIC_TURNSTILE_SITE_KEY",
  "TURNSTILE_ALLOWED_HOSTNAMES",
  "TURNSTILE_EXPECTED_ACTION",
  "RATE_LIMIT_SECRET",
  "RATE_LIMIT_PROVIDER",
  "UPSTASH_REDIS_REST_URL",
  "UPSTASH_REDIS_REST_TOKEN",
  "EMAIL_PROVIDER_API_KEY",
  "EMAIL_FROM",
  "MANAGEMENT_NOTIFICATION_EMAIL",
  "EMAIL_MODE",
];

for (const name of isolatedEnvironmentNames) {
  delete process.env[name];
}

vi.stubEnv("NODE_ENV", "test");
vi.stubEnv("EMAIL_MODE", "preview");
vi.stubEnv("RATE_LIMIT_PROVIDER", "local");
vi.stubEnv("RATE_LIMIT_SECRET", "test-only-rate-limit-secret");

vi.stubGlobal(
  "fetch",
  vi.fn(async () => {
    throw new Error("External service calls are blocked in the test environment.");
  }),
);

afterEach(() => {
  vi.clearAllMocks();
});
