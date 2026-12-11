import { describe, expect, it } from "vitest";

describe("Phase 6 test infrastructure", () => {
  it("runs in the Node test environment without external service access", () => {
    expect(process.env.NODE_ENV).toBe("test");
    expect(process.env.SUPABASE_SECRET_KEY).toBeUndefined();
    expect(process.env.EMAIL_PROVIDER_API_KEY).toBeUndefined();
    expect(process.env.UPSTASH_REDIS_REST_TOKEN).toBeUndefined();
  });

  it("blocks unexpected external fetch calls", async () => {
    await expect(fetch("https://example.invalid/test")).rejects.toThrow(
      "External service calls are blocked",
    );
  });
});
