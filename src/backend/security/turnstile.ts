import "server-only";

import { getTurnstileEnv } from "@/backend/config/env";

export class TurnstileConfigurationError extends Error {}
export class TurnstileVerificationError extends Error {}

const LOCAL_TEST_SECRET = "1x0000000000000000000000000000000AA";

export async function verifyTurnstileToken(
  token: string,
  remoteIp?: string,
): Promise<void> {
  const { secretKey, allowedHostnames, expectedAction } = getTurnstileEnv();
  const isProduction = process.env.NODE_ENV === "production";

  if (typeof token !== "string" || token.trim().length === 0) {
    throw new TurnstileVerificationError();
  }

  const effectiveSecret = secretKey || (isProduction ? "" : LOCAL_TEST_SECRET);
  if (!effectiveSecret) throw new TurnstileConfigurationError();

  if (isProduction && !allowedHostnames?.trim()) {
    throw new TurnstileConfigurationError();
  }

  const form = new URLSearchParams();
  form.set("secret", effectiveSecret);
  form.set("response", token);
  if (remoteIp) form.set("remoteip", remoteIp);

  let response: Response;
  try {
    response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: form,
      signal: AbortSignal.timeout(5000),
    });
  } catch {
    throw new TurnstileVerificationError();
  }

  if (!response.ok) throw new TurnstileVerificationError();

  let payload: unknown;

  try {
    payload = await response.json();
  } catch {
    throw new TurnstileVerificationError();
  }

  if (!payload || typeof payload !== "object") {
    throw new TurnstileVerificationError();
  }

  const result = payload as {
    success?: unknown;
    hostname?: unknown;
    action?: unknown;
  };

  if (result.success !== true) throw new TurnstileVerificationError();

  if (isProduction) {
    const allowed = allowedHostnames!
      .split(",")
      .map((hostname) => hostname.trim().toLowerCase())
      .filter(Boolean);

    if (
      typeof result.hostname !== "string" ||
      !allowed.includes(result.hostname.toLowerCase())
    ) {
      throw new TurnstileVerificationError();
    }
  }

  if (expectedAction?.trim()) {
    if (
      typeof result.action !== "string" ||
      result.action !== expectedAction.trim()
    ) {
      throw new TurnstileVerificationError();
    }
  }
}
