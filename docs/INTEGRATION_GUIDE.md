# Frontend Integration Guide

## System architecture

```text
Visitor
  -> Frontend form
  -> Next.js POST Route Handler
  -> JSON and size validation
  -> Zod strict validation
  -> Idempotency-Key validation
  -> Honeypot rejection
  -> Turnstile verification
  -> Rate-limit check
  -> Application/contact service
  -> Supabase PostgreSQL
  -> Notification workflow
  -> Safe API response
  -> Frontend success/error state
```

The frontend may call only the public submission APIs. It must not import or call privileged server modules or insert applicant records directly.

## Application form

Submit JSON with `fetch` or equivalent to:

```text
POST /api/applications
```

### Request mapping

Required:

- `full_name`
- `mobile`
- `email`
- `city`
- `state`
- `age`
- `preferred_discipline`
- `preferred_language`
- `accommodation`
- `qualification`
- `consent`
- `turnstile_token`

Optional:

- `whatsapp`
- `guardian_name`
- `guardian_mobile`
- `other_interests`
- `experience`
- `message`
- `preferred_call_time`
- `website` as an empty neutral honeypot field

Use the exact field names and enum values documented in `API_SPECIFICATION.md`.

### Course and language fields

`preferred_discipline` must use one of the ten exact approved strings.

`preferred_language` is currently flexible text with a 1–100 character limit. The frontend may offer the institute's six language choices, but it must send the exact display value it intends and must not send an object or an ID instead of text.

### Under-18 behavior

When `age < 18`, require `guardian_name` and `guardian_mobile` in the form and include both in the request.

At age 18 or older, omit both fields or send `null`. Do not rely on browser-only validation; the API performs server validation too.

### Turnstile

Render Cloudflare Turnstile using `NEXT_PUBLIC_TURNSTILE_SITE_KEY` only in the frontend. Submit the generated response token as `turnstile_token`. Obtain a fresh or valid token as required by the widget before each submission.

Do not place `TURNSTILE_SECRET_KEY` in the frontend.

### Honeypot

Add `website` as a visually hidden form field or omit it. Always leave it empty. A populated value causes HTTP `403`.

### Idempotency key

Generate a key for each intended application submission. It must contain 16–128 ASCII letters, digits, `_`, or `-`.

Example browser-side approach:

```typescript
const idempotencyKey = crypto.randomUUID().replaceAll("-", "")
  .slice(0, 32);
```

Store the key in component state until the response for that submission is complete. Reuse it for a retry of the same request. Generate a new key after the user intentionally changes and submits a new application.

### Submission lifecycle

Before request:

- Run matching form validation.
- Confirm the Turnstile token exists.
- Confirm the user is not already submitting.
- Use an active-request guard and disable the submit button.

Success:

- HTTP `201`.
- Read `applicationReference`.
- Show `Application submitted successfully.` or the repeated-submission message exactly as returned.
- Present the reference clearly as a communication identifier.
- Do not claim email delivery was confirmed from this API response.

Repeated submission:

- HTTP `201`.
- The response is still success and includes the same `applicationReference`.
- Show that it has already been received.

### Error lifecycle

- HTTP `422`: show field errors from `errors` under matching fields.
- HTTP `400`: invalid JSON or Idempotency-Key client construction.
- HTTP `413`: request body too large.
- HTTP `415`: request Content-Type is incorrect.
- HTTP `403`: honeypot or invalid Turnstile token.
- HTTP `429`: rate limit exhausted; show the safe message and honor `Retry-After`.
- HTTP `503`: Turnstile or rate-limit provider unavailable; allow a later retry without treating it as success.
- HTTP `500`: database or unexpected server failure; allow a retry using the same idempotency key for the same intended submission.

## Contact form

Submit JSON to:

```text
POST /api/contact
```

Required:

- `name`
- `mobile`
- `email`
- `message`
- `turnstile_token`

Optional:

- `website` honeypot

Use the same headers, loading guard, idempotency behavior, Turnstile widget and response handling as the application form.

A successful response is HTTP `201`:

```json
{
  "success": true,
  "message": "Your enquiry has been submitted successfully."
}
```

A repeated response is:

```json
{
  "success": true,
  "message": "This enquiry has already been received."
}
```

## Frontend response helper

```typescript
async function readApiResponse(response: Response) {
  const body = await response.json();

  if (response.ok) {
    return { success: true as const, body };
  }

  return { success: false as const, body };
}
```

Do not interpret every `500` or `503` as the same user action. Handle 422 field details, 429 retry timing, 403 security rejection and generic temporary failures separately.

## Loading and retry behavior

- Disable submit while the request is pending.
- Do not create a second idempotency key for an automatic retry.
- Do not expose internal error details.
- For a network interruption, let the user retry with the same idempotency key.
- For changed form data, generate a new idempotency key.
- Do not promise email receipt or delivery.

## Frontend security boundaries

The frontend must:

- Never import `createSupabasePrivilegedClient()`.
- Never use `SUPABASE_SECRET_KEY`.
- Never place server secrets in `NEXT_PUBLIC_*` variables.
- Never insert applicant or enquiry records directly.
- Never call Supabase from browser code for submission storage.
- Never bypass the API's Zod, Turnstile or honeypot checks.
- Never manufacture a success response without a real HTTP `201` API response.
- Never display provider credentials or database diagnostics.

## Integration boundaries

Frontend responsibilities:

- Form layout and accessible labels.
- Matching client-side validation and user feedback.
- Turnstile widget rendering.
- Honeypot field placement.
- Idempotency key lifecycle.
- Loading, success and error states.
- Mobile and desktop presentation.

Backend responsibilities:

- JSON and size enforcement.
- Strict server validation.
- Normalization.
- Security verification.
- Rate limiting.
- Database persistence.
- Application reference generation.
- Idempotency and duplicate behavior.
- Notification workflow.
- Safe response bodies.

The frontend must adapt to the existing contract. The backend is frozen and must not be modified merely to accept frontend-specific field names or invented response formats.
