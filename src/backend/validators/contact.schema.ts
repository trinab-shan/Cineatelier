import { z } from "zod";

const phoneNumber = z
  .string()
  .trim()
  .max(32)
  .regex(/^[+]?[-\d\s().]+$/, "Enter a valid mobile number.")
  .refine((value) => {
    const digits = value.replace(/\D/g, "");
    return digits.length >= 8 && digits.length <= 15;
  }, "Enter a valid mobile number.");

export const contactSchema = z
  .object({
    name: z.string().trim().min(1, "Name is required.").max(100),
    mobile: phoneNumber,
    email: z.string().trim().email("Enter a valid email address.").max(254).transform((value) => value.toLowerCase()),
    message: z.string().trim().min(1, "Message is required.").max(3000),
    turnstile_token: z.string().trim().min(1, "Turnstile verification is required.").max(2048),
    website: z.string().trim().max(200).nullish().transform((value) => value || null),
  })
  .strict();

export type ContactInput = z.infer<typeof contactSchema>;
