import { NextResponse } from "next/server";
import type { ZodError } from "zod";

export type ApiError = {
  success: false;
  message: string;
  errors?: Array<{ field: string; message: string }>;
};

export function validationResponse(error: ZodError) {
  const errors = error.issues.map((issue) => ({
    field: issue.path.length > 0 ? issue.path.join(".") : "body",
    message: issue.message,
  }));

  return NextResponse.json<ApiError>(
    {
      success: false,
      message: "Please correct the highlighted fields.",
      errors,
    },
    { status: 422 },
  );
}

export function malformedJsonResponse() {
  return NextResponse.json<ApiError>(
    { success: false, message: "Request body must be valid JSON." },
    { status: 400 },
  );
}

export function idempotencyHeaderResponse() {
  return NextResponse.json<ApiError>(
    { success: false, message: "A valid Idempotency-Key header is required." },
    { status: 400 },
  );
}

export function payloadTooLargeResponse() {
  return NextResponse.json<ApiError>(
    { success: false, message: "The request body is too large." },
    { status: 413 },
  );
}

export function unsupportedMediaTypeResponse() {
  return NextResponse.json<ApiError>(
    { success: false, message: "Request content type must be application/json." },
    { status: 415 },
  );
}

export function securityRejectedResponse() {
  return NextResponse.json<ApiError>(
    { success: false, message: "The submission could not be verified." },
    { status: 403 },
  );
}

export function rateLimitResponse(retryAfterSeconds: number) {
  return NextResponse.json<ApiError>(
    { success: false, message: "Too many submission attempts. Please try again later." },
    { status: 429, headers: { "Retry-After": String(retryAfterSeconds) } },
  );
}

export function securityUnavailableResponse() {
  return NextResponse.json<ApiError>(
    { success: false, message: "Submission protection is temporarily unavailable." },
    { status: 503 },
  );
}

export function safeServerErrorResponse() {
  return NextResponse.json<ApiError>(
    { success: false, message: "The request could not be completed. Please try again." },
    { status: 500 },
  );
}
