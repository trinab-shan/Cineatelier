import { NextRequest } from "next/server";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.resetModules();
});

function request(headers: Record<string, string> = {}) {
  return new NextRequest("http://localhost/api/test", {
    method: "POST",
    headers: { "content-type": "application/json", ...headers },
  });
}

describe("persistent rate-limit provider abstraction", () => {
  it("allows requests below the local development threshold", async () => {
    vi.stubEnv("NODE_ENV", "test");
    vi.stubEnv("RATE_LIMIT_PROVIDER", "local");
    vi.stubEnv("RATE_LIMIT_APPLICATION_MAX", "2");
    vi.stubEnv("RATE_LIMIT_APPLICATION_WINDOW_MS", "60000");

    const { checkSubmissionRateLimit } = await import("@/backend/security/rate-limit");
    const first = await checkSubmissionRateLimit(request(), "applications");
    expect(first.allowed).toBe(true);
  });

  it("returns 429 state above the local development threshold", async () => {
    vi.stubEnv("NODE_ENV", "test");
    vi.stubEnv("RATE_LIMIT_PROVIDER", "local");
    vi.stubEnv("RATE_LIMIT_APPLICATION_MAX", "1");
    vi.stubEnv("RATE_LIMIT_APPLICATION_WINDOW_MS", "60000");

    const { checkSubmissionRateLimit } = await import("@/backend/security/rate-limit");
    await checkSubmissionRateLimit(request(), "applications");
    const second = await checkSubmissionRateLimit(request(), "applications");
    expect(second.allowed).toBe(false);
  });

  it("rejects local-only provider in production", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("RATE_LIMIT_PROVIDER", "local");

    const { checkSubmissionRateLimit, RateLimitUnavailableError } = await import("@/backend/security/rate-limit");
    await expect(checkSubmissionRateLimit(request(), "applications")).rejects.toBeInstanceOf(RateLimitUnavailableError);
  });

  it("accepts a successful Upstash pipeline response", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("RATE_LIMIT_PROVIDER", "upstash");
    vi.stubEnv("RATE_LIMIT_SECRET", "test-secret");
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "https://example.test");
    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "test-token");
    vi.stubGlobal("fetch", vi.fn(async () => new Response(
      JSON.stringify([{ result: 1 }, { result: 1 }, { result: 30000 }]),
      { status: 200, headers: { "content-type": "application/json" } },
    )));

    const { checkSubmissionRateLimit } = await import("@/backend/security/rate-limit");
    const result = await checkSubmissionRateLimit(request(), "applications");
    expect(result.allowed).toBe(true);
  });

  it("marks an exceeded Upstash count as disallowed", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("RATE_LIMIT_PROVIDER", "upstash");
    vi.stubEnv("RATE_LIMIT_SECRET", "test-secret");
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "https://example.test");
    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "test-token");
    vi.stubEnv("RATE_LIMIT_APPLICATION_MAX", "1");
    vi.stubGlobal("fetch", vi.fn(async () => new Response(
      JSON.stringify([{ result: 2 }, { result: 1 }, { result: 30000 }]),
      { status: 200, headers: { "content-type": "application/json" } },
    )));

    const { checkSubmissionRateLimit } = await import("@/backend/security/rate-limit");
    const result = await checkSubmissionRateLimit(request(), "applications");
    expect(result.allowed).toBe(false);
  });

  it("fails safely when Upstash is unavailable", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("RATE_LIMIT_PROVIDER", "upstash");
    vi.stubEnv("RATE_LIMIT_SECRET", "test-secret");
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "https://example.test");
    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "test-token");
    vi.stubGlobal("fetch", vi.fn(async () => new Response("unavailable", { status: 503 })));

    const { checkSubmissionRateLimit, RateLimitUnavailableError } = await import("@/backend/security/rate-limit");
    await expect(checkSubmissionRateLimit(request(), "applications")).rejects.toBeInstanceOf(RateLimitUnavailableError);
  });

  it("uses an HMAC-hashed identifier and does not send the raw IP in the pipeline body", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("RATE_LIMIT_PROVIDER", "upstash");
    vi.stubEnv("RATE_LIMIT_SECRET", "test-secret");
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "https://example.test");
    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "test-token");

    const fetchMock = vi.fn(async (_url: string | URL | Request, init?: RequestInit) => {
      const body = String(init?.body ?? "");
      expect(body).not.toContain("203.0.113.10");
      expect(body).toMatch(/applications:[A-Fa-f0-9]+|[A-Fa-f0-9]{64}/);
      return new Response(
        JSON.stringify([{ result: 1 }, { result: 1 }, { result: 30000 }]),
        { status: 200, headers: { "content-type": "application/json" } },
      );
    });
    vi.stubGlobal("fetch", fetchMock);

    const { checkSubmissionRateLimit } = await import("@/backend/security/rate-limit");
    const result = await checkSubmissionRateLimit(request({
      "cf-connecting-ip": "203.0.113.10",
      "cf-ray": "test-ray",
    }), "applications");

    expect(result.allowed).toBe(true);
  });

  it("fails safely when production Upstash configuration is missing", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("RATE_LIMIT_PROVIDER", "upstash");
    vi.stubEnv("RATE_LIMIT_SECRET", "test-secret");
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "");
    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "");

    const { checkSubmissionRateLimit, RateLimitUnavailableError } = await import("@/backend/security/rate-limit");
    await expect(checkSubmissionRateLimit(request(), "applications"))
      .rejects
      .toBeInstanceOf(RateLimitUnavailableError);
  });

  it("fails safely on malformed Upstash pipeline responses", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("RATE_LIMIT_PROVIDER", "upstash");
    vi.stubEnv("RATE_LIMIT_SECRET", "test-secret");
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "https://example.test");
    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "test-token");
    vi.stubGlobal("fetch", vi.fn(async () => new Response(
      JSON.stringify(null),
      { status: 200, headers: { "content-type": "application/json" } },
    )));

    const { checkSubmissionRateLimit, RateLimitUnavailableError } = await import("@/backend/security/rate-limit");
    await expect(checkSubmissionRateLimit(request(), "applications"))
      .rejects
      .toBeInstanceOf(RateLimitUnavailableError);
  });
});
