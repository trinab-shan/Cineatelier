import "server-only";

import { randomInt } from "crypto";
import { createSupabasePrivilegedClient } from "@/backend/database/supabase";
import { normalizeOptionalText, normalizePhone } from "@/backend/normalize";
import type { ApplicationInput } from "@/backend/validators/application.schema";
import { renderApplicationNotification } from "@/backend/notifications/templates/application-notification";
import { deliverNotification } from "@/backend/notifications/email-provider";
import { updateNotificationStatus } from "@/backend/notifications/notification-status";

export type ApplicationDataInput = Omit<ApplicationInput, "turnstile_token" | "website">;

export type ApplicationServiceResult =
  | { outcome: "created"; applicationReference: string }
  | { outcome: "repeated"; applicationReference: string };

export class ApplicationDatabaseError extends Error {
  constructor() {
    super("Application persistence failed.");
  }
}

export class ApplicationReferenceExhaustedError extends Error {
  constructor() {
    super("Application reference generation exhausted.");
  }
}

const REFERENCE_ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";

export function generateApplicationReference(): string {
  const year = new Date().getUTCFullYear();
  let suffix = "";

  for (let index = 0; index < 6; index += 1) {
    suffix += REFERENCE_ALPHABET[randomInt(0, REFERENCE_ALPHABET.length)];
  }

  return `APP-${year}-${suffix}`;
}

export async function submitApplication(
  input: ApplicationDataInput,
  idempotencyKey: string,
): Promise<ApplicationServiceResult> {
  const supabase = createSupabasePrivilegedClient();

  const existing = await supabase
    .from("applications")
    .select("application_ref")
    .eq("idempotency_key", idempotencyKey)
    .maybeSingle();

  if (existing.error) throw new ApplicationDatabaseError();
  if (existing.data?.application_ref) {
    return { outcome: "repeated", applicationReference: existing.data.application_ref };
  }

  const mobile = normalizePhone(input.mobile);
  const cutoff = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
  const duplicateLookup = await supabase
    .from("applications")
    .select("id")
    .eq("mobile", mobile)
    .gte("created_at", cutoff)
    .limit(1);

  if (duplicateLookup.error) throw new ApplicationDatabaseError();

  const row = {
    application_ref: "",
    full_name: input.full_name.trim(),
    mobile,
    whatsapp: input.whatsapp ? normalizePhone(input.whatsapp) : null,
    email: input.email.trim().toLowerCase(),
    city: input.city.trim(),
    state: input.state.trim(),
    age: input.age,
    guardian_name: input.age < 18 ? normalizeOptionalText(input.guardian_name) : null,
    guardian_mobile: input.age < 18 && input.guardian_mobile
      ? normalizePhone(input.guardian_mobile)
      : null,
    preferred_discipline: input.preferred_discipline,
    other_interests: normalizeOptionalText(input.other_interests),
    preferred_language: input.preferred_language.trim(),
    accommodation: input.accommodation,
    qualification: input.qualification.trim(),
    experience: normalizeOptionalText(input.experience),
    message: normalizeOptionalText(input.message),
    preferred_call_time: normalizeOptionalText(input.preferred_call_time),
    consent: true,
    consent_timestamp: new Date().toISOString(),
    policy_version: "1.0",
    status: "New",
    possible_duplicate: (duplicateLookup.data?.length ?? 0) > 0,
    idempotency_key: idempotencyKey,
    notification_status: "Pending",
  };

  for (let attempt = 0; attempt < 8; attempt += 1) {
    row.application_ref = generateApplicationReference();

    const inserted = await supabase
      .from("applications")
      .insert(row)
      .select("id,application_ref")
      .maybeSingle();

    if (!inserted.error && (!inserted.data?.id || !inserted.data.application_ref)) {
      throw new ApplicationDatabaseError();
    }

    if (!inserted.error && inserted.data?.application_ref && inserted.data.id) {
      const template = renderApplicationNotification({
        applicationReference: inserted.data.application_ref,
        fullName: row.full_name,
        mobile: row.mobile,
        whatsapp: row.whatsapp,
        email: row.email,
        city: row.city,
        state: row.state,
        age: row.age,
        guardianName: row.guardian_name,
        guardianMobile: row.guardian_mobile,
        preferredDiscipline: row.preferred_discipline,
        preferredLanguage: row.preferred_language,
        accommodation: row.accommodation,
        qualification: row.qualification,
        experience: row.experience,
        otherInterests: row.other_interests,
        message: row.message,
        preferredCallTime: row.preferred_call_time,
        submittedAt: row.consent_timestamp,
      });

      try {
        const delivery = await deliverNotification(template, inserted.data.application_ref);
        if (delivery.status === "sent") {
          const updated = await updateNotificationStatus("applications", inserted.data.id, "Sent");
          if (!updated) console.error("Sent notification status could not be recorded.");
        } else if (delivery.status === "failed") {
          const updated = await updateNotificationStatus("applications", inserted.data.id, "Failed", delivery.error);
          if (!updated) console.error("Failed notification status could not be recorded.");
        }
      } catch {
        console.error("Application notification delivery could not be completed.");
      }

      return { outcome: "created", applicationReference: inserted.data.application_ref };
    }

    if (inserted.error?.code === "23505") {
      const repeated = await supabase
        .from("applications")
        .select("application_ref")
        .eq("idempotency_key", idempotencyKey)
        .maybeSingle();

      if (repeated.error) throw new ApplicationDatabaseError();
      if (repeated.data?.application_ref) {
        return { outcome: "repeated", applicationReference: repeated.data.application_ref };
      }

      // No row owns this idempotency key, so the conflict is assumed to be a reference collision.
      continue;
    }

    if (inserted.error) throw new ApplicationDatabaseError();
  }

  throw new ApplicationReferenceExhaustedError();
}
