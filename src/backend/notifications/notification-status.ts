import "server-only";

import { createSupabasePrivilegedClient } from "@/backend/database/supabase";

export type NotificationTable = "applications" | "contact_enquiries";

export async function updateNotificationStatus(
  table: NotificationTable,
  id: string,
  status: "Pending" | "Sent" | "Failed",
  error: string | null = null,
): Promise<boolean> {
  const now = new Date().toISOString();

  const update = status === "Sent"
    ? {
        notification_status: "Sent",
        notification_sent_at: now,
        notification_error: null,
      }
    : status === "Failed"
      ? {
          notification_status: "Failed",
          notification_sent_at: null,
          notification_error: error,
        }
      : {
          notification_status: "Pending",
          notification_sent_at: null,
          notification_error: null,
        };

  try {
    const supabase = createSupabasePrivilegedClient();

    const result = await supabase
      .from(table)
      .update(update)
      .eq("id", id);

    if (result.error) {
      console.error("Notification status update failed.");
      return false;
    }

    return true;
  } catch {
    console.error("Notification status update failed.");
    return false;
  }
}
