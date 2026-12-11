import { beforeEach, describe, expect, it, vi } from "vitest";
import { validContact } from "../fixtures/submission.fixtures";

vi.mock("server-only", () => ({}));

const mocks = vi.hoisted(() => ({
  existing: null as null | { id: string },
  existingError: null as unknown,
  insertResult: { data: null as null | { id: string }, error: null as unknown },
  repeatedLookup: null as null | { id: string },
  repeatedLookupError: null as unknown,
  insertRows: [] as unknown[],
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
    maybeSingle() {
      if (this.operation === "insert") {
        return Promise.resolve(mocks.insertResult);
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

import { ContactDatabaseError, submitContact } from "@/backend/services/contact.service";

beforeEach(() => {
  mocks.existing = null;
  mocks.existingError = null;
  mocks.insertResult = { data: null, error: null };
  mocks.repeatedLookup = null;
  mocks.repeatedLookupError = null;
  mocks.insertRows = [];
  mocks.deliverNotification.mockReset();
  mocks.deliverNotification.mockResolvedValue({ status: "preview" });
  mocks.updateNotificationStatus.mockReset();
  mocks.updateNotificationStatus.mockResolvedValue(true);
});

describe("contact service idempotency", () => {
  it("inserts a new enquiry and triggers one notification", async () => {
    mocks.insertResult = { data: { id: "contact-id" }, error: null };
    const result = await submitContact({
      name: validContact.name,
      mobile: validContact.mobile,
      email: validContact.email,
      message: validContact.message,
    }, "VALIDCONKEY2026A1");

    expect(result).toEqual({ outcome: "created" });
    expect(mocks.insertRows).toHaveLength(1);
    expect(mocks.deliverNotification).toHaveBeenCalledOnce();
  });

  it("returns repeated without inserting or notifying", async () => {
    mocks.existing = { id: "existing-id" };
    const result = await submitContact({
      name: validContact.name,
      mobile: validContact.mobile,
      email: validContact.email,
      message: validContact.message,
    }, "VALIDCONKEY2026A2");

    expect(result).toEqual({ outcome: "repeated" });
    expect(mocks.insertRows).toHaveLength(0);
    expect(mocks.deliverNotification).not.toHaveBeenCalled();
  });

  it("recovers an existing enquiry after a concurrent unique-key conflict", async () => {
    mocks.insertResult = { data: null, error: { code: "23505" } };
    mocks.repeatedLookup = { id: "existing-id" };

    await expect(submitContact({
      name: validContact.name,
      mobile: validContact.mobile,
      email: validContact.email,
      message: validContact.message,
    }, "VALIDCONKEY2026A3")).resolves.toEqual({ outcome: "repeated" });
  });

  it("fails safely when conflict recovery lookup fails", async () => {
    mocks.insertResult = { data: null, error: { code: "23505" } };
    mocks.repeatedLookupError = { message: "lookup failed" };

    await expect(submitContact({
      name: validContact.name,
      mobile: validContact.mobile,
      email: validContact.email,
      message: validContact.message,
    }, "VALIDCONKEY2026A4")).rejects.toBeInstanceOf(ContactDatabaseError);
  });

  it("does not notify on database insert failure", async () => {
    mocks.insertResult = { data: null, error: { code: "XX000" } };

    await expect(submitContact({
      name: validContact.name,
      mobile: validContact.mobile,
      email: validContact.email,
      message: validContact.message,
    }, "VALIDCONKEY2026A5")).rejects.toBeInstanceOf(ContactDatabaseError);
    expect(mocks.deliverNotification).not.toHaveBeenCalled();
  });

  it("keeps a successful enquiry stored when notification delivery fails", async () => {
    mocks.insertResult = { data: { id: "contact-id" }, error: null };
    mocks.deliverNotification.mockResolvedValue({ status: "failed", error: "Resend delivery attempt failed." });

    const result = await submitContact({
      name: validContact.name,
      mobile: validContact.mobile,
      email: validContact.email,
      message: validContact.message,
    }, "VALIDCONKEY2026A6");

    expect(result).toEqual({ outcome: "created" });
    expect(mocks.updateNotificationStatus).toHaveBeenCalledWith(
      "contact_enquiries",
      "contact-id",
      "Failed",
      "Resend delivery attempt failed.",
    );
  });

  it("fails safely when the initial idempotency lookup returns a database error", async () => {
    mocks.existingError = { message: "lookup failed" };

    await expect(submitContact({
      name: validContact.name,
      mobile: validContact.mobile,
      email: validContact.email,
      message: validContact.message,
    }, "VALIDCONKEY2026A7")).rejects.toBeInstanceOf(ContactDatabaseError);
    expect(mocks.insertRows).toHaveLength(0);
  });

  it("fails safely when an insert returns null data without an error", async () => {
    mocks.insertResult = { data: null, error: null };

    await expect(submitContact({
      name: validContact.name,
      mobile: validContact.mobile,
      email: validContact.email,
      message: validContact.message,
    }, "VALIDCONKEY2026A8")).rejects.toBeInstanceOf(ContactDatabaseError);
    expect(mocks.deliverNotification).not.toHaveBeenCalled();
  });

  it("marks provider-accepted contact notification as Sent", async () => {
    mocks.insertResult = { data: { id: "contact-id" }, error: null };
    mocks.deliverNotification.mockResolvedValue({ status: "sent" });

    await submitContact({
      name: validContact.name,
      mobile: validContact.mobile,
      email: validContact.email,
      message: validContact.message,
    }, "VALIDCONKEY2026A9");

    expect(mocks.updateNotificationStatus).toHaveBeenCalledWith("contact_enquiries", "contact-id", "Sent");
  });

  it("preserves the enquiry when notification status update fails", async () => {
    mocks.insertResult = { data: { id: "contact-id" }, error: null };
    mocks.deliverNotification.mockResolvedValue({ status: "sent" });
    mocks.updateNotificationStatus.mockResolvedValue(false);

    const result = await submitContact({
      name: validContact.name,
      mobile: validContact.mobile,
      email: validContact.email,
      message: validContact.message,
    }, "VALIDCONKEY2026A10");

    expect(result).toEqual({ outcome: "created" });
  });

  it("keeps a preview contact notification Pending without changing status", async () => {
    mocks.insertResult = { data: { id: "contact-id" }, error: null };

    const result = await submitContact({
      name: validContact.name,
      mobile: validContact.mobile,
      email: validContact.email,
      message: validContact.message,
    }, "VALIDCONKEY2026A11");

    expect(result).toEqual({ outcome: "created" });
    expect(mocks.updateNotificationStatus).not.toHaveBeenCalled();
  });
});
