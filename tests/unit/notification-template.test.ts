import { describe, expect, it } from "vitest";
import { renderApplicationNotification } from "@/backend/notifications/templates/application-notification";
import { renderContactNotification } from "@/backend/notifications/templates/contact-notification";

describe("notification templates", () => {
  it("renders and escapes application notification HTML", () => {
    const template = renderApplicationNotification({
      applicationReference: "APP-2026-ABC234",
      fullName: "<script>Synthetic</script>",
      mobile: "+15550000101",
      whatsapp: null,
      email: "synthetic@example.com",
      city: "Test & City",
      state: "Test State",
      age: 17,
      guardianName: "Guardian <One>",
      guardianMobile: "+15550000102",
      preferredDiscipline: "Film / Movie Direction",
      preferredLanguage: "English",
      accommodation: "No",
      qualification: "Synthetic qualification",
      experience: null,
      otherInterests: null,
      message: "Hello <b>world</b> & goodbye",
      preferredCallTime: null,
      submittedAt: "2026-12-11T00:00:00.000Z",
    });

    expect(template.subject).toContain("APP-2026-ABC234");
    expect(template.html).toContain("&lt;script&gt;Synthetic&lt;/script&gt;");
    expect(template.html).toContain("Test &amp; City");
    expect(template.html).not.toContain("<script>Synthetic</script>");
    expect(template.text).toContain("APP-2026-ABC234");
  });

  it("renders and escapes contact notification HTML", () => {
    const template = renderContactNotification({
      name: "<img src=x onerror=alert(1)>",
      email: "quote@example.com",
      mobile: "+15550000201",
      message: "Message <script>alert(1)</script> & \"quoted\"",
      submittedAt: "2026-12-11T00:00:00.000Z",
    });

    expect(template.subject).toBe("New Contact Enquiry");
    expect(template.html).not.toContain("<script>");
    expect(template.html).toContain("&lt;script&gt;");
    expect(template.html).toContain("&amp;");
    expect(template.text).toContain("New Contact Enquiry");
  });
});
