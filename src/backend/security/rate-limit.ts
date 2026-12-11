import "server-only";

import { createHmac } from "crypto";
import type { NextRequest } from "next/server";
import { getRateLimitEnv } from "@/backend/config/env";

export type SubmissionEndpoint = "applications" | "contact";

export type RateLimitResult = {
  allowed: boolean;
  retryAfterSeconds: number;
};

export class RateLimitUnavailableError extends Error {}
export class RateLimitExceededError extends Error {
  constructor(public readonly retryAfterSeconds: number) {
    super("Submission rate limit exceeded.");
  }
}

const localCounters = new Map<string, { count: number; resetAt: number }>();

function positiveInteger(value: string | undefined, fallback: number): number {
  const parsed = value ? Number(value) : Number.NaN;
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : fallback;
}

function getLimits(endpoint: SubmissionEndpoint, env: ReturnType<typeof getRateLimitEnv>) {
  if (endpoint === "applications") {
    return {
      limit: positiveInteger(env.applicationLimit, 10),
      windowMs: positiveInteger(env.applicationWindowMs, 60_000),
    };
  }

  return {
    limit: positiveInteger(env.contactLimit, 10),
    windowMs: positiveInteger(env.contactWindowMs, 60_000),
  };
}

export function getTrustedClientIp(request: NextRequest): string {
  const cfConnectingIp = request.headers.get("cf-connecting-ip")?.trim();
  const cfRay = request.headers.get("cf-ray")?.trim();
  if (cfConnectingIp && cfRay) return cfConnectingIp;

  const vercelForwarded = request.headers.get("x-vercel-forwarded-for")?.trim();
  const vercelId = request.headers.get("x-vercel-id")?.trim();
  if (vercelForwarded && vercelId) {
    return vercelForwarded.split(",", 1)[0].trim();
  }

  if (process.env.NODE_ENV === "production") return "unknown";
  return "127.0.0.1";
}

function getCounterKey(request: NextRequest, endpoint: SubmissionEndpoint, secret: string): string {
  const ip = getTrustedClientIp(request);
  return createHmac("sha256", secret).update(`${endpoint}:${ip}`).digest("hex");
}

async function checkUpstash(
  key: string,
  limit: number,
  windowMs: number,
  restUrl: string,
  restToken: string,
): Promise<RateLimitResult> {
  let response: Response;
  try {
    response = await fetch(`${restUrl.replace(/\/$/, "")}/pipeline`, {
      method: "POST",
      headers: {
        authorization: `Bearer ${restToken}`,
        "content-type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", key],
        ["PEXPIRE", key, String(windowMs), "NX"],
        ["PTTL", key],
      ]),
      signal: AbortSignal.timeout(3000),
    });
  } catch {
    throw new RateLimitUnavailableError();
  }

  if (!response.ok) throw new RateLimitUnavailableError();

  let pipeline: unknown;
  try {
    pipeline = await response.json();
  } catch {
    throw new RateLimitUnavailableError();
  }

  if (!Array.isArray(pipeline) || pipeline.length < 3) {
    throw new RateLimitUnavailableError();
  }

  const countResult = pipeline[0];
  const ttlResult = pipeline[2];
  const count =
    countResult && typeof countResult === "object" && "result" in countResult
      ? (countResult as { result?: unknown }).result
      : undefined;
  const ttl =
    ttlResult && typeof ttlResult === "object" && "result" in ttlResult
      ? (ttlResult as { result?: unknown }).result
      : undefined;

  if (typeof count !== "number" || !Number.isFinite(count)) {
    throw new RateLimitUnavailableError();
  }

  const ttlMs = typeof ttl === "number" && Number.isFinite(ttl) && ttl > 0 ? ttl : windowMs;
  const retryMs = ttlMs;
  return {
    allowed: count <= limit,
    retryAfterSeconds: Math.max(1, Math.ceil(retryMs / 1000)),
  };
}

function checkLocal(key: string, limit: number, windowMs: number): RateLimitResult {
  const now = Date.now();

  for (const [counterKey, counter] of localCounters) {
    if (counter.resetAt <= now) localCounters.delete(counterKey);
  }

  const existing = localCounters.get(key);

  if (!existing || existing.resetAt <= now) {
    localCounters.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSeconds: Math.ceil(windowMs / 1000) };
  }

  existing.count += 1;
  if (existing.count > limit) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }

  return {
    allowed: true,
    retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
  };
}

export async function checkSubmissionRateLimit(
  request: NextRequest,
  endpoint: SubmissionEndpoint,
): Promise<RateLimitResult> {
  const env = getRateLimitEnv();
  const isProduction = process.env.NODE_ENV === "production";
  const provider = env.provider?.trim().toLowerCase() || (isProduction ? "upstash" : "local");
  const limits = getLimits(endpoint, env);

  const secret = env.secret?.trim() || (isProduction ? "" : "local-development-rate-limit-secret");
  if (!secret) throw new RateLimitUnavailableError();

  const key = getCounterKey(request, endpoint, secret);

  if (provider === "local") {
    if (isProduction) throw new RateLimitUnavailableError();
    return checkLocal(key, limits.limit, limits.windowMs);
  }

  if (provider === "upstash") {
    if (!env.upstashRestUrl?.trim() || !env.upstashRestToken?.trim()) {
      throw new RateLimitUnavailableError();
    }

    return checkUpstash(
      key,
      limits.limit,
      limits.windowMs,
      env.upstashRestUrl.trim(),
      env.upstashRestToken.trim(),
    );
  }

  throw new RateLimitUnavailableError();
}
