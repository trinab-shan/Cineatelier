import { NextRequest, NextResponse } from "next/server";
import {
  idempotencyHeaderResponse,
  malformedJsonResponse,
  payloadTooLargeResponse,
  rateLimitResponse,
  safeServerErrorResponse,
  securityRejectedResponse,
  securityUnavailableResponse,
  unsupportedMediaTypeResponse,
  validationResponse,
} from "@/backend/http";
import { normalizeIdempotencyKey } from "@/backend/normalize";
import { ContactDatabaseError, submitContact } from "@/backend/services/contact.service";
import { contactSchema } from "@/backend/validators/contact.schema";
import {
  CONTACT_JSON_LIMIT_BYTES,
  MalformedJsonError,
  PayloadTooLargeError,
  readJsonBody,
  UnsupportedMediaTypeError,
} from "@/backend/security/request";
import { isHoneypotPopulated } from "@/backend/security/honeypot";
import {
  TurnstileConfigurationError,
  TurnstileVerificationError,
  verifyTurnstileToken,
} from "@/backend/security/turnstile";
import {
  checkSubmissionRateLimit,
  getTrustedClientIp,
  RateLimitExceededError,
  RateLimitUnavailableError,
} from "@/backend/security/rate-limit";

export async function POST(request: NextRequest) {
  let body: unknown;

  try {
    body = await readJsonBody(request, CONTACT_JSON_LIMIT_BYTES);
  } catch (error) {
    if (error instanceof PayloadTooLargeError) return payloadTooLargeResponse();
    if (error instanceof UnsupportedMediaTypeError) return unsupportedMediaTypeResponse();
    if (error instanceof MalformedJsonError) return malformedJsonResponse();
    return malformedJsonResponse();
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) return validationResponse(parsed.error);

  const idempotencyKey = normalizeIdempotencyKey(request.headers.get("Idempotency-Key"));
  if (!idempotencyKey) return idempotencyHeaderResponse();

  if (isHoneypotPopulated(parsed.data.website)) {
    return securityRejectedResponse();
  }

  try {
    await verifyTurnstileToken(parsed.data.turnstile_token, getTrustedClientIp(request));
  } catch (error) {
    if (error instanceof TurnstileConfigurationError) return securityUnavailableResponse();
    if (error instanceof TurnstileVerificationError) return securityRejectedResponse();
    return securityUnavailableResponse();
  }

  try {
    const rateLimit = await checkSubmissionRateLimit(request, "contact");
    if (!rateLimit.allowed) return rateLimitResponse(rateLimit.retryAfterSeconds);
  } catch (error) {
    if (error instanceof RateLimitExceededError) {
      return rateLimitResponse(error.retryAfterSeconds);
    }
    if (error instanceof RateLimitUnavailableError) return securityUnavailableResponse();
    return securityUnavailableResponse();
  }

  try {
    const result = await submitContact(
      {
        name: parsed.data.name,
        mobile: parsed.data.mobile,
        email: parsed.data.email,
        message: parsed.data.message,
      },
      idempotencyKey,
    );

    return NextResponse.json(
      {
        success: true,
        message:
          result.outcome === "repeated"
            ? "This enquiry has already been received."
            : "Your enquiry has been submitted successfully.",
      },
      { status: 201 },
    );
  } catch (error) {
    if (error instanceof ContactDatabaseError) {
      console.error("Contact database operation failed.");
      return safeServerErrorResponse();
    }

    console.error("Unexpected contact API error.");
    return safeServerErrorResponse();
  }
}
