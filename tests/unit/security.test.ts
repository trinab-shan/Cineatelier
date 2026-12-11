import { NextRequest } from "next/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { normalizeIdempotencyKey, normalizePhone } from "@/backend/normalize";
import { isHoneypotPopulated } from "@/backend/security/honeypot";
import {
  APPLICATION_JSON_LIMIT_BYTES,
  CONTACT_JSON_LIMIT_BYTES,
  MalformedJsonError,
  PayloadTooLargeError,
  readJsonBody,
  UnsupportedMediaTypeError,
} from "@/backend/security/request";

afterEach(() => vi.unstubAllGlobals());

describe("normalization", () => {
  it("normalizes plus-prefixed international mobile numbers without prepending a country code", () => {
    expect(normalizePhone("+1 (555) 000-0101")).toBe("+15550000101");
  });

  it("normalizes domestic-style numbers to digits", () => {
    expect(normalizePhone(" 555 000 0101 ")).toBe("5550000101");
  });

  it("validates idempotency key format", () => {
    expect(normalizeIdempotencyKey("VALIDKEY123456789")).toBe("VALIDKEY123456789");
    expect(normalizeIdempotencyKey("short")).toBeNull();
    expect(normalizeIdempotencyKey("contains invalid spaces")).toBeNull();
  });
});

describe("honeypot", () => {
  it("accepts empty or missing honeypot values", () => {
    expect(isHoneypotPopulated("")).toBe(false);
    expect(isHoneypotPopulated(undefined)).toBe(false);
  });

  it("rejects populated honeypot values", () => {
    expect(isHoneypotPopulated("bot-value")).toBe(true);
  });
});

describe("request parsing", () => {
  it("rejects unsupported content types", async () => {
    const request = new NextRequest("http://localhost/api/test", {
      method: "POST",
      headers: { "content-type": "text/plain" },
      body: "{}",
    });
    await expect(readJsonBody(request, APPLICATION_JSON_LIMIT_BYTES)).rejects.toBeInstanceOf(UnsupportedMediaTypeError);
  });

  it("rejects malformed JSON", async () => {
    const request = new NextRequest("http://localhost/api/test", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: "{",
    });
    await expect(readJsonBody(request, APPLICATION_JSON_LIMIT_BYTES)).rejects.toBeInstanceOf(MalformedJsonError);
  });

  it("rejects application bodies over 32 KiB", async () => {
    const request = new NextRequest("http://localhost/api/test", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ value: "x".repeat(APPLICATION_JSON_LIMIT_BYTES) }),
    });
    await expect(readJsonBody(request, APPLICATION_JSON_LIMIT_BYTES)).rejects.toBeInstanceOf(PayloadTooLargeError);
  });

  it("rejects contact bodies over 16 KiB", async () => {
    const request = new NextRequest("http://localhost/api/test", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ value: "x".repeat(CONTACT_JSON_LIMIT_BYTES) }),
    });
    await expect(readJsonBody(request, CONTACT_JSON_LIMIT_BYTES)).rejects.toBeInstanceOf(PayloadTooLargeError);
  });
});
