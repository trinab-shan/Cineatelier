import { beforeEach, describe, expect, it, vi } from "vitest";
import { validApplication } from "../fixtures/submission.fixtures";

vi.mock("server-only", () => ({}));
vi.mock("crypto", () => ({ randomInt: vi.fn(() => 0) }));

const mocks = vi.hoisted(() => ({
  existing: null as null | { application_ref: string },
  existingError: null as unknown,
  duplicateData: [] as unknown[],
  duplicateError: null as unknown,
  insertResults: [] as Array<{ data: unknown; error: unknown }>,
  insertRows: [] as unknown[],
  repeatedLookup: null as null | { application_ref: string },
  repeatedLookupError: null as unknown,
  deliverNotification: vi.fn(),
  updateNotificationStatus: vi.fn(),
}));

vi.mock("@/backend/notifications/email-provider", () => ({
  deliverNotification: mocks.deliverNotification,
}));
vi.mock("@/backend/notifications/notification-status", () => ({
  updateNotificationStatus: mocks.updateNotificationStatus,
}));

function createSupabaseMock() {
  let insertIndex = 0;

  const query = {
    operation: "select" as "select" | "insert",
    insert(row: unknown) {
      this.operation = "insert";
      mocks.insertRows.push(row);
      return this;
    },
    select() {
      return this;
    },
    eq() {
      return this;
    },
    gte() {
      return this;
    },
    limit() {
      return Promise.resolve({ data: mocks.duplicateData, error: mocks.duplicateError });
    },
    maybeSingle() {
      if (this.operation === "insert") {
        const result = mocks.insertResults[insertIndex++] ?? { data: null, error: null };
        return Promise.resolve(result);
      }

      if (mocks.insertRows.length === 0 && mocks.repeatedLookup) {
        return Promise.resolve({ data: mocks.repeatedLookup, error: mocks.repeatedLookupError });
      }
      if (mocks.insertRows.length === 0) {
        return Promise.resolve({ data: mocks.existing, error: mocks.existingError });
      }
      return Promise.resolve({ data: mocks.repeatedLookup, error: mocks.repeatedLookupError });
    },
  };

  return {
    from: vi.fn(() => {
      query.operation = "select";
      return query;
    }),
  };
}

vi.mock("@/backend/database/supabase", () => ({
  createSupabasePrivilegedClient: vi.fn(() => createSupabaseMock()),
}));

import {
  ApplicationDatabaseError,
  ApplicationReferenceExhaustedError,
  generateApplicationReference,
  submitApplication,
} from "@/backend/services/application.service";

beforeEach(() => {
  mocks.existing = null;
  mocks.existingError = null;
  mocks.duplicateData = [];
  mocks.duplicateError = null;
  mocks.insertResults = [];
  mocks.insertRows = [];
  mocks.repeatedLookup = null;
  mocks.repeatedLookupError = null;
  mocks.deliverNotification.mockReset();
  mocks.deliverNotification.mockResolvedValue({ status: "preview" });
  mocks.updateNotificationStatus.mockReset();
  mocks.updateNotificationStatus.mockResolvedValue(true);
});

describe("application reference generator", () => {
  it("uses the APP-YYYY-XXXXXX format and approved character set", () => {
    const reference = generateApplicationReference();
    expect(reference).toMatch(/^APP-\d{4}-[23456789ABCDEFGHJKMNPQRSTUVWXYZ]{6}$/);
  });
});

describe("application service", () => {
  it("stores a first application as not duplicate", async () => {
    mocks.insertResults = [{ data: { id: "test-id", application_ref: "APP-2026-222222" }, error: null }];
    const result = await submitApplication({
      ...validApplication,
      guardian_name: null,
      guardian_mobile: null,
      whatsapp: null,
      other_interests: null,
      experience: null,
      message: null,
      preferred_call_time: null,
    }, "VALIDAPPKEY2026A1");

    expect(result).toEqual({ outcome: "created", applicationReference: "APP-2026-222222" });
    expect((mocks.insertRows[0] as { possible_duplicate: boolean }).possible_duplicate).toBe(false);
  });

  it("flags a normalized 24-hour mobile match as possible duplicate without rejecting it", async () => {
    mocks.duplicateData = [{ id: "existing-id" }];
    mocks.insertResults = [{ data: { id: "test-id", application_ref: "APP-2026-222222" }, error: null }];

    const result = await submitApplication({
      ...validApplication,
      guardian_name: null,
      guardian_mobile: null,
      whatsapp: null,
      other_interests: null,
      experience: null,
      message: null,
      preferred_call_time: null,
    }, "VALIDAPPKEY2026A2");

    expect(result.outcome).toBe("created");
    expect((mocks.insertRows[0] as { possible_duplicate: boolean }).possible_duplicate).toBe(true);
  });

  it("returns an existing reference for repeated idempotency keys", async () => {
    mocks.existing = { application_ref: "APP-2026-OLD222" };
    const result = await submitApplication(validApplication as never, "VALIDAPPKEY2026A3");
    expect(result).toEqual({ outcome: "repeated", applicationReference: "APP-2026-OLD222" });
    expect(mocks.deliverNotification).not.toHaveBeenCalled();
  });

  it("recovers an existing reference after a concurrent unique-key conflict", async () => {
    mocks.insertResults = [{ data: null, error: { code: "23505" } }];
    mocks.repeatedLookup = { application_ref: "APP-2026-WINNER" };

    await expect(submitApplication(validApplication as never, "VALIDAPPKEY2026A4")).resolves.toEqual({
      outcome: "repeated",
      applicationReference: "APP-2026-WINNER",
    });
  });

  it("fails safely when conflict recovery lookup fails", async () => {
    mocks.insertResults = [{ data: null, error: { code: "23505" } }];
    mocks.repeatedLookupError = { message: "lookup failed" };

    await expect(submitApplication(validApplication as never, "VALIDAPPKEY2026A5")).rejects.toBeInstanceOf(ApplicationDatabaseError);
  });

  it("retries after a reference collision and does not notify for the collision", async () => {
    mocks.insertResults = [
      { data: null, error: { code: "23505" } },
      { data: { id: "test-id", application_ref: "APP-2026-333333" }, error: null },
    ];

    await expect(submitApplication(validApplication as never, "VALIDAPPKEY2026A6")).resolves.toEqual({
      outcome: "created",
      applicationReference: "APP-2026-333333",
    });
    expect(mocks.insertRows).toHaveLength(2);
  });

  it("does not send duplicate notification for an idempotent repeat", async () => {
    mocks.existing = { application_ref: "APP-2026-OLD222" };
    await submitApplication(validApplication as never, "VALIDAPPKEY2026A7");
    expect(mocks.deliverNotification).not.toHaveBeenCalled();
  });

  it("triggers notification after a successful database insertion", async () => {
    mocks.insertResults = [{ data: { id: "test-id", application_ref: "APP-2026-444444" }, error: null }];
    await submitApplication(validApplication as never, "VALIDAPPKEY2026A8");
    expect(mocks.deliverNotification).toHaveBeenCalledOnce();
  });

  it("fails safely after all reference collision retries are exhausted", async () => {
    mocks.insertResults = Array.from({ length: 8 }, () => ({
      data: null,
      error: { code: "23505" },
    }));

    await expect(submitApplication(validApplication as never, "VALIDAPPKEY2026A7X"))
      .rejects
      .toBeInstanceOf(ApplicationReferenceExhaustedError);
    expect(mocks.insertRows).toHaveLength(8);
  });

  it("keeps a successful application stored when notification delivery fails", async () => {
    mocks.insertResults = [{ data: { id: "test-id", application_ref: "APP-2026-555555" }, error: null }];
    mocks.deliverNotification.mockResolvedValue({ status: "failed", error: "Resend delivery attempt failed." });

    const result = await submitApplication(validApplication as never, "VALIDAPPKEY2026A10");

    expect(result).toEqual({ outcome: "created", applicationReference: "APP-2026-555555" });
    expect(mocks.updateNotificationStatus).toHaveBeenCalledWith(
      "applications",
      "test-id",
      "Failed",
      "Resend delivery attempt failed.",
    );
  });

  it("fails safely when the initial idempotency lookup returns a database error", async () => {
    mocks.existingError = { message: "lookup failed" };

    await expect(submitApplication(validApplication as never, "VALIDAPPKEY2026A11"))
      .rejects
      .toBeInstanceOf(ApplicationDatabaseError);
    expect(mocks.insertRows).toHaveLength(0);
  });

  it("fails safely when the duplicate mobile lookup returns a database error", async () => {
    mocks.duplicateError = { message: "duplicate lookup failed" };

    await expect(submitApplication(validApplication as never, "VALIDAPPKEY2026A12"))
      .rejects
      .toBeInstanceOf(ApplicationDatabaseError);
    expect(mocks.insertRows).toHaveLength(0);
  });

  it("fails safely for a generic application insert failure", async () => {
    mocks.insertResults = [{ data: null, error: { code: "XX000", message: "insert failed" } }];

    await expect(submitApplication(validApplication as never, "VALIDAPPKEY2026A13"))
      .rejects
      .toBeInstanceOf(ApplicationDatabaseError);
    expect(mocks.deliverNotification).not.toHaveBeenCalled();
  });

  it("fails safely when an insert returns null data without an error", async () => {
    mocks.insertResults = [{ data: null, error: null }];

    await expect(submitApplication(validApplication as never, "VALIDAPPKEY2026A14"))
      .rejects
      .toBeInstanceOf(ApplicationDatabaseError);
    expect(mocks.insertRows).toHaveLength(1);
    expect(mocks.deliverNotification).not.toHaveBeenCalled();
  });

  it("keeps a preview notification Pending without changing the database status", async () => {
    mocks.insertResults = [{ data: { id: "test-id", application_ref: "APP-2026-PREV55" }, error: null }];

    const result = await submitApplication(validApplication as never, "VALIDAPPKEY2026A15");

    expect(result).toEqual({ outcome: "created", applicationReference: "APP-2026-PREV55" });
    expect(mocks.updateNotificationStatus).not.toHaveBeenCalled();
  });

  it("marks provider-accepted application notification as Sent", async () => {
    mocks.insertResults = [{ data: { id: "test-id", application_ref: "APP-2026-SENT55" }, error: null }];
    mocks.deliverNotification.mockResolvedValue({ status: "sent" });

    await submitApplication(validApplication as never, "VALIDAPPKEY2026A16");

    expect(mocks.updateNotificationStatus).toHaveBeenCalledWith("applications", "test-id", "Sent");
  });

  it("preserves the application when notification status update fails", async () => {
    mocks.insertResults = [{ data: { id: "test-id", application_ref: "APP-2026-STATUS" }, error: null }];
    mocks.deliverNotification.mockResolvedValue({ status: "sent" });
    mocks.updateNotificationStatus.mockResolvedValue(false);

    const result = await submitApplication(validApplication as never, "VALIDAPPKEY2026A17");

    expect(result).toEqual({ outcome: "created", applicationReference: "APP-2026-STATUS" });
  });
});
