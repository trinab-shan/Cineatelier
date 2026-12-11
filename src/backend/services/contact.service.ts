import "server-only";

import { createSupabasePrivilegedClient } from "@/backend/database/supabase";
import { normalizePhone } from "@/backend/normalize";
import type { ContactInput } from "@/backend/validators/contact.schema";
import { renderContactNotification } from "@/backend/notifications/templates/contact-notification";
import { deliverNotification } from "@/backend/notifications/email-provider";
import { updateNotificationStatus } from "@/backend/notifications/notification-status";

export type ContactDataInput = Omit<ContactInput, "turnstile_token" | "website">;

export type ContactServiceResult = { outcome: "created" | "repeated" };

export class ContactDatabaseError extends Error {
  constructor() {
    super("Contact enquiry persistence failed.");
  }
}

export async function submitContact(
  input: ContactDataInput,
  idempotencyKey: string,
): Promise<ContactServiceResult> {
  const supabase = createSupabasePrivilegedClient();

  const existing = await supabase
    .from("contact_enquiries")
    .select("id")
    .eq("idempotency_key", idempotencyKey)
    .maybeSingle();

  if (existing.error) throw new ContactDatabaseError();
  if (existing.data) return { outcome: "repeated" };

  const inserted = await supabase
    .from("contact_enquiries")
    .insert({
      name: input.name.trim(),
      mobile: normalizePhone(input.mobile),
      email: input.email.trim().toLowerCase(),
      message: input.message.trim(),
      idempotency_key: idempotencyKey,
      notification_status: "Pending",
    })
    .select("id")
    .maybeSingle();

  if (!inserted.error && inserted.data?.id) {
    const template = renderContactNotification({
      name: input.name.trim(),
      email: input.email.trim().toLowerCase(),
      mobile: normalizePhone(input.mobile),
      message: input.message.trim(),
      submittedAt: new Date().toISOString(),
    });

    try {
      const delivery = await deliverNotification(template, "contact-enquiry");
      if (delivery.status === "sent") {
        const updated = await updateNotificationStatus("contact_enquiries", inserted.data.id, "Sent");
        if (!updated) console.error("Sent contact notification status could not be recorded.");
      } else if (delivery.status === "failed") {
        const updated = await updateNotificationStatus("contact_enquiries", inserted.data.id, "Failed", delivery.error);
        if (!updated) console.error("Failed contact notification status could not be recorded.");
      }
    } catch {
      console.error("Contact notification delivery could not be completed.");
    }

    return { outcome: "created" };
  }

  if (inserted.error?.code === "23505") {
    const repeated = await supabase
      .from("contact_enquiries")
      .select("id")
      .eq("idempotency_key", idempotencyKey)
      .maybeSingle();

    if (repeated.error) throw new ContactDatabaseError();
    if (repeated.data) return { outcome: "repeated" };

    throw new ContactDatabaseError();
  }

  throw new ContactDatabaseError();
}
