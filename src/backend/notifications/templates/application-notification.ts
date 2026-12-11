export type ApplicationNotificationData = {
  applicationReference: string;
  fullName: string;
  mobile: string;
  whatsapp: string | null;
  email: string;
  city: string;
  state: string;
  age: number;
  guardianName: string | null;
  guardianMobile: string | null;
  preferredDiscipline: string;
  preferredLanguage: string;
  accommodation: string;
  qualification: string;
  experience: string | null;
  otherInterests: string | null;
  message: string | null;
  preferredCallTime: string | null;
  submittedAt: string;
};

export type NotificationTemplate = {
  subject: string;
  html: string;
  text: string;
};

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export function renderApplicationNotification(data: ApplicationNotificationData): NotificationTemplate {
  const rows = [
    ["Applicant", data.fullName],
    ["Mobile", data.mobile],
    ["WhatsApp", data.whatsapp],
    ["Email", data.email],
    ["City", data.city],
    ["State", data.state],
    ["Age", String(data.age)],
    ["Guardian name", data.guardianName],
    ["Guardian mobile", data.guardianMobile],
    ["Preferred discipline", data.preferredDiscipline],
    ["Preferred language", data.preferredLanguage],
    ["Accommodation", data.accommodation],
    ["Qualification", data.qualification],
    ["Experience", data.experience],
    ["Other interests", data.otherInterests],
    ["Preferred call time", data.preferredCallTime],
  ].filter((entry): entry is [string, string] => Boolean(entry[1])).map(([label, value]) =>
    `<tr><th>${escapeHtml(label)}</th><td>${escapeHtml(value)}</td></tr>`,
  ).join("");

  const messageRow = data.message
    ? `<tr><th>Applicant message</th><td>${escapeHtml(data.message)}</td></tr>`
    : "";

  const html = `<!doctype html><html><body style="font-family:Arial,sans-serif;color:#202020"><h1>DEVIRADHAMANI INSTITUTE OF FILM TECHNOLOGY</h1><h2>New Admission Application</h2><p><strong>Application reference:</strong> ${escapeHtml(data.applicationReference)}</p><table cellpadding="8" cellspacing="0" border="1" style="border-collapse:collapse;border-color:#cccccc">${rows}${messageRow}<tr><th>Submission timestamp</th><td>${escapeHtml(data.submittedAt)}</td></tr></table></body></html>`;

  const textLines = [
    "DEVIRADHAMANI INSTITUTE OF FILM TECHNOLOGY",
    "New Admission Application",
    `Application reference: ${data.applicationReference}`,
    `Applicant: ${data.fullName}`,
    `Mobile: ${data.mobile}`,
    data.whatsapp ? `WhatsApp: ${data.whatsapp}` : null,
    `Email: ${data.email}`,
    `City: ${data.city}`,
    `State: ${data.state}`,
    `Age: ${data.age}`,
    data.guardianName ? `Guardian name: ${data.guardianName}` : null,
    data.guardianMobile ? `Guardian mobile: ${data.guardianMobile}` : null,
    `Preferred discipline: ${data.preferredDiscipline}`,
    `Preferred language: ${data.preferredLanguage}`,
    `Accommodation: ${data.accommodation}`,
    `Qualification: ${data.qualification}`,
    data.experience ? `Experience: ${data.experience}` : null,
    data.otherInterests ? `Other interests: ${data.otherInterests}` : null,
    data.message ? `Applicant message: ${data.message}` : null,
    data.preferredCallTime ? `Preferred call time: ${data.preferredCallTime}` : null,
    `Submission timestamp: ${data.submittedAt}`,
  ].filter((line): line is string => Boolean(line));

  return {
    subject: `New Admission Application — ${data.applicationReference}`,
    html,
    text: textLines.join("\n"),
  };
}
