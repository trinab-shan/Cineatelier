import { NextRequest, NextResponse } from "next/server";
import {
  malformedJsonResponse,
  idempotencyHeaderResponse,
  payloadTooLargeResponse,
  rateLimitResponse,
  safeServerErrorResponse,
  securityRejectedResponse,
  securityUnavailableResponse,
  unsupportedMediaTypeResponse,
  validationResponse,
} from "@/backend/http";
import { normalizeIdempotencyKey } from "@/backend/normalize";
import {
  ApplicationDatabaseError,
  ApplicationReferenceExhaustedError,
  submitApplication,
} from "@/backend/services/application.service";
import { applicationSchema } from "@/backend/validators/application.schema";
import {
  APPLICATION_JSON_LIMIT_BYTES,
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
    body = await readJsonBody(request, APPLICATION_JSON_LIMIT_BYTES);
  } catch (error) {
    if (error instanceof PayloadTooLargeError) return payloadTooLargeResponse();
    if (error instanceof UnsupportedMediaTypeError) return unsupportedMediaTypeResponse();
    if (error instanceof MalformedJsonError) return malformedJsonResponse();
    return malformedJsonResponse();
  }

  const parsed = applicationSchema.safeParse(body);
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
    const rateLimit = await checkSubmissionRateLimit(request, "applications");
    if (!rateLimit.allowed) return rateLimitResponse(rateLimit.retryAfterSeconds);
  } catch (error) {
    if (error instanceof RateLimitExceededError) {
      return rateLimitResponse(error.retryAfterSeconds);
    }
    if (error instanceof RateLimitUnavailableError) return securityUnavailableResponse();
    return securityUnavailableResponse();
  }

  try {
    const result = await submitApplication(
      {
        full_name: parsed.data.full_name,
        mobile: parsed.data.mobile,
        whatsapp: parsed.data.whatsapp,
        email: parsed.data.email,
        city: parsed.data.city,
        state: parsed.data.state,
        age: parsed.data.age,
        guardian_name: parsed.data.guardian_name,
        guardian_mobile: parsed.data.guardian_mobile,
        preferred_discipline: parsed.data.preferred_discipline,
        other_interests: parsed.data.other_interests,
        preferred_language: parsed.data.preferred_language,
        accommodation: parsed.data.accommodation,
        qualification: parsed.data.qualification,
        experience: parsed.data.experience,
        message: parsed.data.message,
        preferred_call_time: parsed.data.preferred_call_time,
        consent: parsed.data.consent,
      },
      idempotencyKey,
    );

    return NextResponse.json(
      {
        success: true,
        message:
          result.outcome === "repeated"
            ? "This application has already been received."
            : "Application submitted successfully.",
        applicationReference: result.applicationReference,
      },
      { status: 201 },
    );
  } catch (error) {
    if (error instanceof ApplicationReferenceExhaustedError) {
      console.error("Application reference generation exhausted.");
      return safeServerErrorResponse();
    }

    if (error instanceof ApplicationDatabaseError) {
      console.error("Application database operation failed.");
      return safeServerErrorResponse();
    }

    console.error("Unexpected application API error.");
    return safeServerErrorResponse();
  }
}
