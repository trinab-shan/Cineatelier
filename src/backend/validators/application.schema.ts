import { z } from "zod";

export const APPROVED_DISCIPLINES = [
  "Film / Movie Direction",
  "Latest AI Video and Audio Editing / Creations",
  "Acting / Modelling",
  "Cine Music Composing / BGM Technologies",
  "Dancing / Stunts",
  "Movie Editing, Computer Graphics and Animation",
  "Ad Film Creations",
  "Creating New Movie Concepts",
  "Traditional, Modern and Contemporary Dancing",
  "Web Series / TV Serial Productions",
] as const;

export const ACCOMMODATION_VALUES = ["Yes", "No", "Not sure"] as const;

const requiredText = (max: number) =>
  z.string().trim().min(1, "This field is required.").max(max);

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .refine((value) => value.length > 0, "This field must not be whitespace-only.")
    .nullish()
    .transform((value) => (value ? value : null));

const phoneNumber = z
  .string()
  .trim()
  .max(32)
  .regex(/^[+]?[-\d\s().]+$/, "Enter a valid mobile number.")
  .refine((value) => {
    const digits = value.replace(/\D/g, "");
    return digits.length >= 8 && digits.length <= 15;
  }, "Enter a valid mobile number.");

export const applicationSchema = z
  .object({
    full_name: requiredText(100),
    mobile: phoneNumber,
    whatsapp: phoneNumber.nullish(),
    email: z.string().trim().email("Enter a valid email address.").max(254).transform((value) => value.toLowerCase()),
    city: requiredText(100),
    state: requiredText(100),
    age: z.number().int().min(1).max(120),
    guardian_name: optionalText(100),
    guardian_mobile: phoneNumber.nullish(),
    preferred_discipline: z.enum(APPROVED_DISCIPLINES),
    other_interests: optionalText(500),
    preferred_language: requiredText(100),
    accommodation: z.enum(ACCOMMODATION_VALUES),
    qualification: requiredText(500),
    experience: optionalText(1000),
    message: optionalText(3000),
    preferred_call_time: optionalText(100),
    consent: z.literal(true, { error: "Consent must be explicitly accepted." }),
    turnstile_token: z.string().trim().min(1, "Turnstile verification is required.").max(2048),
    website: z.string().trim().max(200).nullish().transform((value) => value || null),
  })
  .strict()
  .superRefine((value, context) => {
    if (value.age < 18) {
      if (!value.guardian_name) {
        context.addIssue({ code: "custom", path: ["guardian_name"], message: "Guardian name is required for applicants under 18." });
      }
      if (!value.guardian_mobile) {
        context.addIssue({ code: "custom", path: ["guardian_mobile"], message: "Guardian mobile is required for applicants under 18." });
      }
    }
  });

export type ApplicationInput = z.infer<typeof applicationSchema>;
