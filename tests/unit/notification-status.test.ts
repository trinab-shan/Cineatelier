import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

const mocks = vi.hoisted(() => ({
  update: vi.fn(),
  eq: vi.fn(),
  error: null as unknown,
}));

vi.mock("@/backend/database/supabase", () => ({
  createSupabasePrivilegedClient: vi.fn(() => ({
    from: vi.fn(() => ({
      update: mocks.update,
      eq: mocks.eq,
    })),
  })),
}));

import { updateNotificationStatus } from "@/backend/notifications/notification-status";

beforeEach(() => {
  mocks.update.mockReset();
  mocks.eq.mockReset();
  mocks.error = null;
  mocks.update.mockImplementation(() => ({ eq: mocks.eq }));
  mocks.eq.mockImplementation(() => Promise.resolve({ error: mocks.error }));
});

describe("notification status tracking", () => {
  it("records Sent status with timestamp and clears error", async () => {
    const updated = await updateNotificationStatus("applications", "test-id", "Sent");
    expect(updated).toBe(true);
    expect(mocks.update).toHaveBeenCalledWith(expect.objectContaining({
      notification_status: "Sent",
      notification_sent_at: expect.any(String),
      notification_error: null,
    }));
  });

  it("records Failed status with safe diagnostic", async () => {
    const updated = await updateNotificationStatus("contact_enquiries", "test-id", "Failed", "Resend delivery attempt failed.");
    expect(updated).toBe(true);
    expect(mocks.update).toHaveBeenCalledWith(expect.objectContaining({
      notification_status: "Failed",
      notification_sent_at: null,
      notification_error: "Resend delivery attempt failed.",
    }));
  });

  it("records Pending status and clears delivery timestamps and errors", async () => {
    const updated = await updateNotificationStatus("contact_enquiries", "test-id", "Pending");
    expect(updated).toBe(true);
    expect(mocks.update).toHaveBeenCalledWith({
      notification_status: "Pending",
      notification_sent_at: null,
      notification_error: null,
    });
  });

  it("returns false when the status update database operation fails", async () => {
    mocks.error = { message: "database failure" };
    const updated = await updateNotificationStatus("applications", "test-id", "Sent");
    expect(updated).toBe(false);
  });

  it("returns false when the status update throws", async () => {
    mocks.eq.mockImplementation(() => Promise.reject(new Error("transport failure")));
    const updated = await updateNotificationStatus("applications", "test-id", "Sent");
    expect(updated).toBe(false);
  });
});
