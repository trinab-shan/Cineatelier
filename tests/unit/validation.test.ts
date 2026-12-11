import { describe, expect, it } from "vitest";
import { applicationSchema } from "@/backend/validators/application.schema";
import { contactSchema } from "@/backend/validators/contact.schema";
import { validApplication, validContact } from "../fixtures/submission.fixtures";

describe("application validation", () => {
  it("accepts a valid adult application", () => {
    expect(applicationSchema.safeParse(validApplication).success).toBe(true);
  });

  it("requires guardian details below age 18", () => {
    const result = applicationSchema.safeParse({
      ...validApplication,
      age: 17,
      guardian_name: undefined,
      guardian_mobile: undefined,
    });
    expect(result.success).toBe(false);
  });

  it("accepts valid under-18 guardian details", () => {
    const result = applicationSchema.safeParse({
      ...validApplication,
      age: 17,
      guardian_name: "Synthetic Guardian",
      guardian_mobile: "+15550000301",
    });
    expect(result.success).toBe(true);
  });

  it("does not require guardian details at age 18", () => {
    expect(applicationSchema.safeParse({ ...validApplication, age: 18 }).success).toBe(true);
  });

  it.each([
    ["email", "invalid-email"],
    ["mobile", "not-a-mobile"],
    ["age", 0],
    ["age", 121],
    ["age", 25.5],
    ["preferred_discipline", "Invalid Discipline"],
    ["accommodation", "Sometimes"],
    ["consent", false],
  ])("rejects invalid %s", (field, value) => {
    expect(applicationSchema.safeParse({ ...validApplication, [field]: value }).success).toBe(false);
  });

  it("rejects unknown fields", () => {
    expect(applicationSchema.safeParse({ ...validApplication, status: "Closed" }).success).toBe(false);
  });

  it("rejects whitespace-only optional text", () => {
    expect(applicationSchema.safeParse({ ...validApplication, message: "   " }).success).toBe(false);
  });
});

describe("contact validation", () => {
  it("accepts a valid contact payload", () => {
    expect(contactSchema.safeParse(validContact).success).toBe(true);
  });

  it.each([
    ["name", "  "],
    ["mobile", "bad"],
    ["email", "bad"],
    ["message", "  "],
  ])("rejects invalid %s", (field, value) => {
    expect(contactSchema.safeParse({ ...validContact, [field]: value }).success).toBe(false);
  });

  it("rejects unknown fields", () => {
    expect(contactSchema.safeParse({ ...validContact, id: "test" }).success).toBe(false);
  });
});
