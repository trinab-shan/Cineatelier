import { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { validContact } from "../fixtures/submission.fixtures";

const mocks = vi.hoisted(() => ({
  submitContact: vi.fn(),
  verifyTurnstileToken: vi.fn(),
  checkSubmissionRateLimit: vi.fn(),
  ContactDatabaseError: class ContactDatabaseError extends Error {},
  TurnstileConfigurationError: class TurnstileConfigurationError extends Error {},
  TurnstileVerificationError: class TurnstileVerificationError extends Error {},
  RateLimitUnavailableError: class RateLimitUnavailableError extends Error {},
  RateLimitExceededError: class RateLimitExceededError extends Error {
    constructor(public readonly retryAfterSeconds: number) {
      super("Rate limit exceeded");
    }
  },
}));

vi.mock("@/backend/services/contact.service", () => ({
  submitContact: mocks.submitContact,
  ContactDatabaseError: mocks.ContactDatabaseError,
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

import { POST } from "@/app/api/contact/route";

function request(body: unknown, headers: Record<string, string> = {}) {
  return new NextRequest("http://localhost/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json", "idempotency-key": "VALIDCONKEY2026A1", ...headers },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

beforeEach(() => {
  mocks.submitContact.mockReset();
  mocks.verifyTurnstileToken.mockReset();
  mocks.checkSubmissionRateLimit.mockReset();
  mocks.verifyTurnstileToken.mockResolvedValue(undefined);
  mocks.checkSubmissionRateLimit.mockResolvedValue({ allowed: true, retryAfterSeconds: 60 });
  mocks.submitContact.mockResolvedValue({ outcome: "created" });
});

describe("POST /api/contact", () => {
  it("returns a minimal successful response and invokes persistence", async () => {
    const response = await POST(request(validContact));
    expect(response.status).toBe(201);
    await expect(response.json()).resolves.toEqual({
      success: true,
      message: "Your enquiry has been submitted successfully.",
    });
    expect(mocks.submitContact).toHaveBeenCalledOnce();
  });

  it("returns repeated success without a duplicate insert", async () => {
    mocks.submitContact.mockResolvedValue({ outcome: "repeated" });
    const response = await POST(request(validContact));
    expect(response.status).toBe(201);
    await expect(response.json()).resolves.toMatchObject({ success: true });
  });

  it.each([
    ["name", "  "],
    ["mobile", "bad"],
    ["email", "bad"],
    ["message", "  "],
  ])("rejects invalid %s before persistence", async (field, value) => {
    const response = await POST(request({ ...validContact, [field]: value }));
    expect(response.status).toBe(422);
    expect(mocks.submitContact).not.toHaveBeenCalled();
  });

  it("rejects unknown fields", async () => {
    const response = await POST(request({ ...validContact, unexpected: true }));
    expect(response.status).toBe(422);
  });

  it("rejects malformed JSON", async () => {
    const response = await POST(request("{"));
    expect(response.status).toBe(400);
  });

  it("rejects unsupported content types", async () => {
    const requestObject = new NextRequest("http://localhost/api/contact", {
      method: "POST",
      headers: { "content-type": "text/plain", "idempotency-key": "VALIDCONKEY2026A1" },
      body: JSON.stringify(validContact),
    });
    const response = await POST(requestObject);
    expect(response.status).toBe(415);
  });

  it("rejects oversized contact bodies", async () => {
    const response = await POST(request({ ...validContact, message: "x".repeat(20_000) }));
    expect(response.status).toBe(413);
  });

  it("rejects missing or malformed idempotency keys", async () => {
    const missing = new NextRequest("http://localhost/api/contact", {
      method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(validContact),
    });
    expect((await POST(missing)).status).toBe(400);

    const malformed = await POST(request(validContact, { "idempotency-key": "short" }));
    expect(malformed.status).toBe(400);
  });

  it("rejects populated honeypot before Turnstile or persistence", async () => {
    const response = await POST(request({ ...validContact, website: "bot" }));
    expect(response.status).toBe(403);
    expect(mocks.verifyTurnstileToken).not.toHaveBeenCalled();
    expect(mocks.submitContact).not.toHaveBeenCalled();
  });

  it("rejects failed Turnstile verification", async () => {
    mocks.verifyTurnstileToken.mockRejectedValue(new mocks.TurnstileVerificationError());
    const response = await POST(request(validContact));
    expect(response.status).toBe(403);
  });

  it("returns 429 for an exceeded rate limit", async () => {
    mocks.checkSubmissionRateLimit.mockResolvedValue({ allowed: false, retryAfterSeconds: 30 });
    const response = await POST(request(validContact));
    expect(response.status).toBe(429);
    expect(response.headers.get("Retry-After")).toBe("30");
  });

  it("returns safe database failure errors", async () => {
    mocks.submitContact.mockRejectedValue(new mocks.ContactDatabaseError());
    const response = await POST(request(validContact));
    expect(response.status).toBe(500);
  });

  it("rejects a missing Turnstile token before verification", async () => {
    const response = await POST(request({ ...validContact, turnstile_token: "" }));
    expect(response.status).toBe(422);
    expect(mocks.verifyTurnstileToken).not.toHaveBeenCalled();
  });

  it("returns 503 when Turnstile configuration is unavailable", async () => {
    mocks.verifyTurnstileToken.mockRejectedValue(new mocks.TurnstileConfigurationError());
    const response = await POST(request(validContact));
    expect(response.status).toBe(503);
    expect(mocks.submitContact).not.toHaveBeenCalled();
  });

  it("returns 503 when the rate-limit provider is unavailable", async () => {
    mocks.checkSubmissionRateLimit.mockRejectedValue(new mocks.RateLimitUnavailableError());
    const response = await POST(request(validContact));
    expect(response.status).toBe(503);
    expect(mocks.submitContact).not.toHaveBeenCalled();
  });
});
