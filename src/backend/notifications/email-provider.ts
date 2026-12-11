import "server-only";

import { mkdir, writeFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import path from "node:path";
import { Resend } from "resend";
import { getEmailEnv } from "@/backend/config/env";
import type { NotificationTemplate } from "@/backend/notifications/templates/application-notification";

export type EmailDeliveryResult =
  | { status: "preview" }
  | { status: "sent" }
  | { status: "pending" }
  | { status: "failed"; error: "Resend delivery attempt failed." };

function isValidEmailAddress(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function deliverNotification(
  template: NotificationTemplate,
  referencePrefix: string,
): Promise<EmailDeliveryResult> {
  const env = getEmailEnv();
  const mode = env.mode?.trim().toLowerCase() || "preview";
  const isProduction = process.env.NODE_ENV === "production";

  if (mode === "preview") {
    if (isProduction) return { status: "pending" };

    const previewDirectory = path.join(process.cwd(), ".notifications-preview");
    await mkdir(previewDirectory, { recursive: true });
    const safePrefix = referencePrefix.replace(/[^A-Za-z0-9_-]/g, "-").slice(0, 80);
    const previewId = `${safePrefix}-${randomUUID()}`;

    await writeFile(
      path.join(previewDirectory, `${previewId}.html`),
      template.html,
      "utf8",
    );
    await writeFile(
      path.join(previewDirectory, `${previewId}.txt`),
      template.text,
      "utf8",
    );

    console.info("Email notification preview generated.");
    return { status: "preview" };
  }

  if (mode !== "resend") return { status: "pending" };

  if (!env.providerApiKey?.trim() || !env.from?.trim() || !env.managementNotificationEmail?.trim()) {
    return { status: "pending" };
  }

  if (!isValidEmailAddress(env.from.trim()) || !isValidEmailAddress(env.managementNotificationEmail.trim())) {
    return { status: "pending" };
  }

  try {
    const resend = new Resend(env.providerApiKey.trim());
    const sent = await resend.emails.send({
      from: env.from.trim(),
      to: env.managementNotificationEmail.trim(),
      subject: template.subject,
      html: template.html,
      text: template.text,
    });

    if (sent.error || !sent.data) {
      return { status: "failed", error: "Resend delivery attempt failed." };
    }
    return { status: "sent" };
  } catch {
    return { status: "failed", error: "Resend delivery attempt failed." };
  }
}
