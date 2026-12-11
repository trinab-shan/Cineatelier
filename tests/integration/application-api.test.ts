import { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { validApplication } from "../fixtures/submission.fixtures";

const mocks = vi.hoisted(() => ({
  submitApplication: vi.fn(),
  verifyTurnstileToken: vi.fn(),
  checkSubmissionRateLimit: vi.fn(),
  ApplicationDatabaseError: class ApplicationDatabaseError extends Error {},
  ApplicationReferenceExhaustedError: class ApplicationReferenceExhaustedError extends Error {},
  TurnstileConfigurationError: class TurnstileConfigurationError extends Error {},
  TurnstileVerificationError: class TurnstileVerificationError extends Error {},
  RateLimitUnavailableError: class RateLimitUnavailableError extends Error {},
  RateLimitExceededError: class RateLimitExceededError extends Error {
    constructor(public readonly retryAfterSeconds: number) {
      super("Rate limit exceeded");
    }
  },
}));

vi.mock("@/backend/services/application.service", () => ({
  submitApplication: mocks.submitApplication,
  ApplicationDatabaseError: mocks.ApplicationDatabaseError,
  ApplicationReferenceExhaustedError: mocks.ApplicationReferenceExhaustedError,
}));

vi.mock("@/backend/security/turnstile", () => ({
  verifyTurnstileToken: mocks.verifyTurnstileToken,
  TurnstileConfigurationError: mocks.TurnstileConfigurationError,
  TurnstileVerificationError: mocks.TurnstileVerificationError,
}));

vi.mock("@/backend/security/rate-limit", () => ({
  checkSubmissionRateLimit: mocks.checkSubmissionRateLimit,
  getTrustedClientIp: vi.fn(() => "127.0.0.1"),
  RateLimitUnavailableError: mocks.RateLimitUnavailableError,
  RateLimitExceededError: mocks.RateLimitExceededError,
}));

import { POST } from "@/app/api/applications/route";

function request(body: unknown, headers: Record<string, string> = {}) {
  return new NextRequest("http://localhost/api/applications", {
    method: "POST",
    headers: { "content-type": "application/json", "idempotency-key": "VALIDAPPKEY2026A1", ...headers },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

beforeEach(() => {
  mocks.submitApplication.mockReset();
  mocks.verifyTurnstileToken.mockReset();
  mocks.checkSubmissionRateLimit.mockReset();
  mocks.verifyTurnstileToken.mockResolvedValue(undefined);
  mocks.checkSubmissionRateLimit.mockResolvedValue({ allowed: true, retryAfterSeconds: 60 });
  mocks.submitApplication.mockResolvedValue({ outcome: "created", applicationReference: "APP-2026-ABC234" });
});

describe("POST /api/applications", () => {
  it("returns a minimal successful response and invokes persistence", async () => {
    const response = await POST(request(validApplication));
    expect(response.status).toBe(201);
    await expect(response.json()).resolves.toEqual({
      success: true,
      message: "Application submitted successfully.",
      applicationReference: "APP-2026-ABC234",
    });
    expect(mocks.submitApplication).toHaveBeenCalledOnce();
  });

  it("returns the existing reference for an idempotent repeat", async () => {
    mocks.submitApplication.mockResolvedValue({ outcome: "repeated", applicationReference: "APP-2026-ABC234" });
    const response = await POST(request(validApplication));
    expect(response.status).toBe(201);
    const body = await response.json();
    expect(body.applicationReference).toBe("APP-2026-ABC234");
  });

  it.each([
    ["full_name", "  "],
    ["mobile", "bad"],
    ["email", "bad"],
    ["age", 121],
    ["age", 25.5],
    ["preferred_discipline", "Invalid Discipline"],
    ["accommodation", "Sometimes"],
    ["consent", false],
  ])("rejects invalid %s before persistence", async (field, value) => {
    const response = await POST(request({ ...validApplication, [field]: value }));
    expect(response.status).toBe(422);
    expect(mocks.submitApplication).not.toHaveBeenCalled();
  });

  it("requires guardian data below age 18", async () => {
    const response = await POST(request({ ...validApplication, age: 17 }));
    expect(response.status).toBe(422);
    expect(mocks.submitApplication).not.toHaveBeenCalled();
  });

  it("accepts an adult application without guardian data", async () => {
    const response = await POST(request({ ...validApplication, age: 18 }));
    expect(response.status).toBe(201);
  });

  it("rejects unknown fields", async () => {
    const response = await POST(request({ ...validApplication, status: "Closed" }));
    expect(response.status).toBe(422);
    expect(mocks.submitApplication).not.toHaveBeenCalled();
  });

  it("rejects malformed JSON", async () => {
    const response = await POST(request("{"));
    expect(response.status).toBe(400);
  });

  it("rejects unsupported content types", async () => {
    const requestObject = new NextRequest("http://localhost/api/applications", {
      method: "POST",
      headers: { "content-type": "text/plain", "idempotency-key": "VALIDAPPKEY2026A1" },
      body: JSON.stringify(validApplication),
    });
    const response = await POST(requestObject);
    expect(response.status).toBe(415);
  });

  it("rejects oversized application bodies", async () => {
    const response = await POST(request({ ...validApplication, message: "x".repeat(40_000) }));
    expect(response.status).toBe(413);
    expect(mocks.submitApplication).not.toHaveBeenCalled();
  });

  it("rejects missing and malformed idempotency keys", async () => {
    const missing = new NextRequest("http://localhost/api/applications", {
      method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(validApplication),
    });
    expect((await POST(missing)).status).toBe(400);

    const malformed = await POST(request(validApplication, { "idempotency-key": "short" }));
    expect(malformed.status).toBe(400);
  });

  it("rejects a populated honeypot before Turnstile or persistence", async () => {
    const response = await POST(request({ ...validApplication, website: "bot" }));
    expect(response.status).toBe(403);
    expect(mocks.verifyTurnstileToken).not.toHaveBeenCalled();
    expect(mocks.submitApplication).not.toHaveBeenCalled();
  });

  it("rejects failed Turnstile verification before persistence", async () => {
    mocks.verifyTurnstileToken.mockRejectedValue(new mocks.TurnstileVerificationError());
    const response = await POST(request(validApplication));
    expect(response.status).toBe(403);
    expect(mocks.submitApplication).not.toHaveBeenCalled();
  });

  it("returns 429 for an exceeded rate limit", async () => {
    mocks.checkSubmissionRateLimit.mockResolvedValue({ allowed: false, retryAfterSeconds: 30 });
    const response = await POST(request(validApplication));
    expect(response.status).toBe(429);
    expect(response.headers.get("Retry-After")).toBe("30");
    expect(mocks.submitApplication).not.toHaveBeenCalled();
  });

  it("does not trigger persistence after database insertion failure", async () => {
    mocks.submitApplication.mockRejectedValue(new mocks.ApplicationDatabaseError());
    const response = await POST(request(validApplication));
    expect(response.status).toBe(500);
  });

  it("does not expose database internals in errors", async () => {
    mocks.submitApplication.mockRejectedValue(new Error("postgres://secret@host/table"));
    const response = await POST(request(validApplication));
    const body = await response.json();
    expect(response.status).toBe(500);
    expect(JSON.stringify(body)).not.toContain("postgres://");
  });

  it("rejects a missing Turnstile token before verification", async () => {
    const response = await POST(request({ ...validApplication, turnstile_token: "" }));
    expect(response.status).toBe(422);
    expect(mocks.verifyTurnstileToken).not.toHaveBeenCalled();
  });

  it("returns 503 when Turnstile configuration is unavailable", async () => {
    mocks.verifyTurnstileToken.mockRejectedValue(new mocks.TurnstileConfigurationError());
    const response = await POST(request(validApplication));
    expect(response.status).toBe(503);
    expect(mocks.submitApplication).not.toHaveBeenCalled();
  });

  it("returns 503 when the rate-limit provider is unavailable", async () => {
    mocks.checkSubmissionRateLimit.mockRejectedValue(new mocks.RateLimitUnavailableError());
    const response = await POST(request(validApplication));
    expect(response.status).toBe(503);
    expect(mocks.submitApplication).not.toHaveBeenCalled();
  });
});
