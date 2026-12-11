import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import {
  TurnstileConfigurationError,
  TurnstileVerificationError,
  verifyTurnstileToken,
} from "@/backend/security/turnstile";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("Turnstile verification", () => {
  it("accepts a successful local test verification", async () => {
    vi.stubEnv("NODE_ENV", "test");
    vi.stubEnv("TURNSTILE_SECRET_KEY", "");
    vi.stubGlobal("fetch", vi.fn(async () => new Response(
      JSON.stringify({ success: true, hostname: "localhost", action: "submit" }),
      { status: 200, headers: { "content-type": "application/json" } },
    )));

    await expect(verifyTurnstileToken("test-token", "127.0.0.1")).resolves.toBeUndefined();
  });

  it("rejects failed Siteverify responses", async () => {
    vi.stubEnv("NODE_ENV", "test");
    vi.stubGlobal("fetch", vi.fn(async () => new Response(
      JSON.stringify({ success: false }),
      { status: 200, headers: { "content-type": "application/json" } },
    )));

    await expect(verifyTurnstileToken("invalid-token")).rejects.toBeInstanceOf(TurnstileVerificationError);
  });

  it("rejects incorrect production hostname", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("TURNSTILE_SECRET_KEY", "test-production-secret");
    vi.stubEnv("TURNSTILE_ALLOWED_HOSTNAMES", "example.com");
    vi.stubGlobal("fetch", vi.fn(async () => new Response(
      JSON.stringify({ success: true, hostname: "evil.example" }),
      { status: 200, headers: { "content-type": "application/json" } },
    )));

    await expect(verifyTurnstileToken("token")).rejects.toBeInstanceOf(TurnstileVerificationError);
  });

  it("rejects incorrect configured action", async () => {
    vi.stubEnv("NODE_ENV", "test");
    vi.stubEnv("TURNSTILE_EXPECTED_ACTION", "submit_application");
    vi.stubGlobal("fetch", vi.fn(async () => new Response(
      JSON.stringify({ success: true, hostname: "localhost", action: "other" }),
      { status: 200, headers: { "content-type": "application/json" } },
    )));

    await expect(verifyTurnstileToken("token")).rejects.toBeInstanceOf(TurnstileVerificationError);
  });

  it("fails closed in production when secret or allowed hostname is missing", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("TURNSTILE_SECRET_KEY", "");
    vi.stubEnv("TURNSTILE_ALLOWED_HOSTNAMES", "");

    await expect(verifyTurnstileToken("token")).rejects.toBeInstanceOf(TurnstileConfigurationError);
  });

  it("handles malformed provider responses safely", async () => {
    vi.stubEnv("NODE_ENV", "test");
    vi.stubGlobal("fetch", vi.fn(async () => new Response("not-json", { status: 200 })));

    await expect(verifyTurnstileToken("token")).rejects.toBeInstanceOf(TurnstileVerificationError);
  });

  it("handles provider network errors safely", async () => {
    vi.stubEnv("NODE_ENV", "test");
    vi.stubGlobal("fetch", vi.fn(async () => {
      throw new Error("network timeout");
    }));

    await expect(verifyTurnstileToken("token")).rejects.toBeInstanceOf(TurnstileVerificationError);
  });

  it("rejects missing or whitespace-only tokens before provider verification", async () => {
    vi.stubEnv("NODE_ENV", "test");
    vi.stubEnv("TURNSTILE_SECRET_KEY", "test-secret");
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    await expect(verifyTurnstileToken("   ")).rejects.toBeInstanceOf(TurnstileVerificationError);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("rejects malformed hostname types safely in production", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("TURNSTILE_SECRET_KEY", "test-production-secret");
    vi.stubEnv("TURNSTILE_ALLOWED_HOSTNAMES", "example.com");
    vi.stubGlobal("fetch", vi.fn(async () => new Response(
      JSON.stringify({ success: true, hostname: 123 }),
      { status: 200, headers: { "content-type": "application/json" } },
    )));

    await expect(verifyTurnstileToken("token")).rejects.toBeInstanceOf(TurnstileVerificationError);
  });
});
