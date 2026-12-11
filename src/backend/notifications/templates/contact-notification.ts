import { escapeHtml, type NotificationTemplate } from "./application-notification";

export type ContactNotificationData = {
  name: string;
  email: string;
  mobile: string;
  message: string;
  submittedAt: string;
};

export function renderContactNotification(data: ContactNotificationData): NotificationTemplate {
  const html = `<!doctype html><html><body style="font-family:Arial,sans-serif;color:#202020"><h1>DEVIRADHAMANI INSTITUTE OF FILM TECHNOLOGY</h1><h2>New Contact Enquiry</h2><table cellpadding="8" cellspacing="0" border="1" style="border-collapse:collapse;border-color:#cccccc"><tr><th>Sender name</th><td>${escapeHtml(data.name)}</td></tr><tr><th>Email</th><td>${escapeHtml(data.email)}</td></tr><tr><th>Mobile</th><td>${escapeHtml(data.mobile)}</td></tr><tr><th>Enquiry message</th><td>${escapeHtml(data.message)}</td></tr><tr><th>Submission timestamp</th><td>${escapeHtml(data.submittedAt)}</td></tr></table></body></html>`;

  return {
    subject: "New Contact Enquiry",
    html,
    text: [
      "DEVIRADHAMANI INSTITUTE OF FILM TECHNOLOGY",
      "New Contact Enquiry",
      `Sender name: ${data.name}`,
      `Email: ${data.email}`,
      `Mobile: ${data.mobile}`,
      `Enquiry message: ${data.message}`,
      `Submission timestamp: ${data.submittedAt}`,
    ].join("\n"),
  };
}
