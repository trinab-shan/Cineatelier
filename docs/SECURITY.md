# Backend Security

## Privileged server access

Supabase access is created only in server-only backend modules. `createSupabasePrivilegedClient()` uses `SUPABASE_SECRET_KEY` and must never be imported into browser code or exposed through API responses.

Public Data API access is protected by RLS, forced RLS and revoked `anon`/`authenticated` privileges. Submission writes use the server-only privileged client.

## Request parsing

Both POST Route Handlers:

- Require `Content-Type: application/json`.
- Reject declared or streamed bodies above route-specific limits.
- Application limit: 32 KiB.
- Contact limit: 16 KiB.
- Reject empty bodies and malformed UTF-8 JSON with HTTP `400`.
- Reject unsupported media types with HTTP `415`.
- Reject oversized bodies with HTTP `413`.

Parsing is completed before Zod validation and database access.

## Zod validation

Both schemas are strict. Unknown fields are rejected. Required fields are checked, text is trimmed, email is normalized lowercase and phone values are validated and normalized in the service layer.

Application guardrails include:

- Age 1–120.
- Under-18 guardian name and mobile.
- Approved discipline list.
- Flexible 1–100 character preferred language.
- Approved accommodation values.
- Explicit `consent: true`.

Contact guardrails require name, mobile, email and message.

## Honeypot

Both schemas accept an optional neutral `website` field. If it is a non-whitespace string after trimming, the route returns HTTP `403` before Turnstile, rate limiting or database service calls.

The honeypot value is never stored.

## Cloudflare Turnstile

The routes require `turnstile_token` in the JSON body. The server sends it to Cloudflare Siteverify with optional remote IP information.

- Missing or whitespace-only tokens are rejected locally.
- Invalid or failed provider responses return HTTP `403`.
- Provider network, timeout or malformed-response behavior returns verification failure.
- In production, the payload hostname must match `TURNSTILE_ALLOWED_HOSTNAMES`.
- If `TURNSTILE_EXPECTED_ACTION` is set, the payload action must match exactly.
- Missing production secret or allowed-hostname configuration returns HTTP `503` and fails closed.
- Local/test environments may use Cloudflare's official local test secret only for mock-compatible local verification.

## Rate limiting

The server derives an endpoint/IP key and HMAC-SHA256 hashes it using `RATE_LIMIT_SECRET`. The raw IP is not written to the rate-limit key or returned publicly.

Trusted client IPs come only from recognized Cloudflare or Vercel platform forwarding markers. Production requests without recognized markers use `unknown`. Local development uses loopback.

The local provider uses process memory and is not persistent or production-safe. Production refuses `local` provider configuration and defaults to `upstash` unless a provider is explicitly selected.

Upstash provider behavior:

- Redis REST calls are bounded by a 3-second timeout.
- HTTP and malformed JSON failures return an unavailable error.
- Malformed pipeline payloads fail closed.
- Exhaustion returns HTTP `429` with `Retry-After`.
- Provider outage returns HTTP `503`.

## Idempotency

The routes require a valid `Idempotency-Key` header containing 16–128 letters, digits, underscores or hyphens.

The database stores the key and unique constraints prevent duplicate inserts. Repeated keys retrieve the existing result and do not trigger duplicate notification delivery.

## Database security

RLS is enabled and forced on both submission tables. Public roles have no table privileges or public policies. The privileged server client is used only by server modules.

Submission services:

- Validate database lookup errors and insert errors.
- Handle PostgreSQL unique constraint code `23505` safely.
- Recover existing idempotent results when possible.
- Never report raw Supabase error details.
- Never claim success without inserted ID/reference data.

## Notification privacy

Email templates contain only submission details intended for management review. Provider credentials and recipient addresses are server-only. API responses do not expose provider data or database internals.

Failed or successful database submissions remain independent from notification delivery.

## Safe API errors

The route handlers return generic JSON messages for database, provider and unexpected server failures. Server logs contain only short operational messages and do not include credentials or raw personal input.

## Secrets

Never add real Supabase, Turnstile, Upstash or Resend values to source control or `NEXT_PUBLIC_*` variables. Use `.env.local` locally or the hosting platform's secret environment storage.

## Test isolation

Vitest removes external environment variables, sets preview/local test defaults and blocks unexpected external `fetch` calls. Supabase, Turnstile, Upstash and Resend are mocked in tests.

## Locally verified

Locally verified through source review and mocks:

- Request limits and parsing
- Strict validation
- Honeypot rejection
- Turnstile success/failure/configuration behavior
- HMAC rate-limit key generation
- Local and mocked Upstash behavior
- Safe API error responses
- Notification failure independence

## Deferred live verification

Live verification remains deferred for:

- Cloudflare production hostname and secret configuration
- Real Turnstile widget/token behavior
- Upstash REST and TTL behavior
- Supabase RLS and public privilege behavior
- Live duplicate and idempotency behavior
- Real database outage behavior
- Production logging and secret exposure review
