import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

const fsMocks = vi.hoisted(() => ({
  mkdir: vi.fn(async () => undefined),
  writeFile: vi.fn(async () => undefined),
}));

vi.mock("node:fs/promises", () => fsMocks);

const resendMocks = vi.hoisted(() => ({
  send: vi.fn(),
}));

vi.mock("resend", () => ({
  Resend: class {
    emails = { send: resendMocks.send };
  },
}));

import { deliverNotification } from "@/backend/notifications/email-provider";

const template = {
  subject: "Test subject",
  html: "<p>Synthetic</p>",
  text: "Synthetic",
};

beforeEach(() => {
  fsMocks.mkdir.mockClear();
  fsMocks.writeFile.mockClear();
  resendMocks.send.mockReset();
});

describe("email provider", () => {
  it("generates preview files without sending email", async () => {
    vi.stubEnv("NODE_ENV", "test");
    vi.stubEnv("EMAIL_MODE", "preview");

    await expect(deliverNotification(template, "APP-2026-ABC234")).resolves.toEqual({ status: "preview" });
    expect(fsMocks.mkdir).toHaveBeenCalledOnce();
    expect(fsMocks.writeFile).toHaveBeenCalledTimes(2);
    expect(resendMocks.send).not.toHaveBeenCalled();
  });

  it("does not use preview mode in production", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("EMAIL_MODE", "preview");

    await expect(deliverNotification(template, "APP-2026-ABC234")).resolves.toEqual({ status: "pending" });
    expect(fsMocks.writeFile).not.toHaveBeenCalled();
  });

  it("returns pending when Resend mode lacks configuration", async () => {
    vi.stubEnv("NODE_ENV", "test");
    vi.stubEnv("EMAIL_MODE", "resend");
    vi.stubEnv("EMAIL_PROVIDER_API_KEY", "");
    vi.stubEnv("EMAIL_FROM", "");
    vi.stubEnv("MANAGEMENT_NOTIFICATION_EMAIL", "");

    await expect(deliverNotification(template, "APP-2026-ABC234")).resolves.toEqual({ status: "pending" });
  });

  it("reports provider success safely", async () => {
    vi.stubEnv("NODE_ENV", "test");
    vi.stubEnv("EMAIL_MODE", "resend");
    vi.stubEnv("EMAIL_PROVIDER_API_KEY", "test-key");
    vi.stubEnv("EMAIL_FROM", "sender@example.test");
    vi.stubEnv("MANAGEMENT_NOTIFICATION_EMAIL", "recipient@example.test");
    resendMocks.send.mockResolvedValue({ data: { id: "email-id" }, error: null });

    await expect(deliverNotification(template, "APP-2026-ABC234")).resolves.toEqual({ status: "sent" });
  });

  it("reports provider rejection safely", async () => {
    vi.stubEnv("NODE_ENV", "test");
    vi.stubEnv("EMAIL_MODE", "resend");
    vi.stubEnv("EMAIL_PROVIDER_API_KEY", "test-key");
    vi.stubEnv("EMAIL_FROM", "sender@example.test");
    vi.stubEnv("MANAGEMENT_NOTIFICATION_EMAIL", "recipient@example.test");
    resendMocks.send.mockResolvedValue({ data: null, error: { message: "rejected" } });

    await expect(deliverNotification(template, "APP-2026-ABC234")).resolves.toEqual({
      status: "failed",
      error: "Resend delivery attempt failed.",
    });
  });

  it("reports provider exceptions safely", async () => {
    vi.stubEnv("NODE_ENV", "test");
    vi.stubEnv("EMAIL_MODE", "resend");
    vi.stubEnv("EMAIL_PROVIDER_API_KEY", "test-key");
    vi.stubEnv("EMAIL_FROM", "sender@example.test");
    vi.stubEnv("MANAGEMENT_NOTIFICATION_EMAIL", "recipient@example.test");
    resendMocks.send.mockRejectedValue(new Error("network timeout"));

    await expect(deliverNotification(template, "APP-2026-ABC234")).resolves.toEqual({
      status: "failed",
      error: "Resend delivery attempt failed.",
    });
  });

  it("returns pending for invalid Resend sender or recipient addresses", async () => {
    vi.stubEnv("NODE_ENV", "test");
    vi.stubEnv("EMAIL_MODE", "resend");
    vi.stubEnv("EMAIL_PROVIDER_API_KEY", "test-key");
    vi.stubEnv("EMAIL_FROM", "not-an-email");
    vi.stubEnv("MANAGEMENT_NOTIFICATION_EMAIL", "also-invalid");

    await expect(deliverNotification(template, "APP-2026-ABC234")).resolves.toEqual({ status: "pending" });
    expect(resendMocks.send).not.toHaveBeenCalled();
  });

  it("reports missing provider acceptance data safely", async () => {
    vi.stubEnv("NODE_ENV", "test");
    vi.stubEnv("EMAIL_MODE", "resend");
    vi.stubEnv("EMAIL_PROVIDER_API_KEY", "test-key");
    vi.stubEnv("EMAIL_FROM", "sender@example.test");
    vi.stubEnv("MANAGEMENT_NOTIFICATION_EMAIL", "recipient@example.test");
    resendMocks.send.mockResolvedValue({ data: null, error: null });

    await expect(deliverNotification(template, "APP-2026-ABC234")).resolves.toEqual({
      status: "failed",
      error: "Resend delivery attempt failed.",
    });
  });
});
