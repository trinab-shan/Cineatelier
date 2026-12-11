# API Specification

This document describes the currently implemented Next.js Route Handlers. It is the frontend integration contract.

## Common behavior

- Content-Type must be `application/json`.
- JSON bodies are stream-size limited before parsing.
- Unknown fields are rejected by strict Zod schemas.
- The `Idempotency-Key` header is required for both routes.
- API responses contain no Supabase records, credentials, SQL details or raw provider diagnostics.
- No public applicant or enquiry retrieval endpoint exists.

## Common error shape

Validation, security, limit and server errors use:

```json
{
  "success": false,
  "message": "Human-readable safe message",
  "errors": [
    {
      "field": "field_name",
      "message": "Field-specific message"
    }
  ]
}
```

`errors` is present only for Zod validation failures.

## POST /api/applications

### Purpose

Submit a preliminary application enquiry and create or retrieve an application record.

### URL

```text
/api/applications
```

### Required headers

| Header | Requirement | Validation |
|---|---|---|
| `Content-Type` | Required | Must be `application/json` |
| `Idempotency-Key` | Required | 16–128 characters; ASCII letters, digits, `_`, or `-` |

The header name is case-insensitive at HTTP level.

### Optional request headers

No optional application-specific header is required.

### Request body

```json
{
  "full_name": "Synthetic Applicant",
  "mobile": "+15550000101",
  "whatsapp": "+15550000102",
  "email": "synthetic.applicant@example.com",
  "city": "Synthetic City",
  "state": "Synthetic State",
  "age": 25,
  "guardian_name": null,
  "guardian_mobile": null,
  "preferred_discipline": "Film / Movie Direction",
  "other_interests": "Synthetic interests",
  "preferred_language": "English",
  "accommodation": "No",
  "qualification": "Synthetic qualification",
  "experience": "Synthetic experience",
  "message": "Synthetic message",
  "preferred_call_time": "Morning",
  "consent": true,
  "turnstile_token": "turnstile-response-token",
  "website": ""
}
```

### Fields

| Field | Type | Required | Validation or normalization |
|---|---|---|---|
| `full_name` | string | Yes | Trimmed; 1–100 characters |
| `mobile` | string | Yes | Trimmed; 8–15 digits after removing formatting; allowed characters are `+`, digits, spaces, `-`, `.`, `(`, `)` |
| `whatsapp` | string or null | No | Trimmed and normalized to digits, with leading `+` preserved if supplied |
| `email` | string | Yes | Trimmed, valid email, maximum 254 characters, stored lowercase |
| `city` | string | Yes | Trimmed; 1–100 characters |
| `state` | string | Yes | Trimmed; 1–100 characters |
| `age` | integer | Yes | 1–120 |
| `guardian_name` | string or null | Conditional | Required below age 18; trimmed; maximum 100 characters |
| `guardian_mobile` | string or null | Conditional | Required below age 18 and validated with mobile rules |
| `preferred_discipline` | string enum | Yes | One of the ten approved database discipline values listed below |
| `other_interests` | string or null | No | Trimmed; maximum 500; whitespace-only text becomes `null` |
| `preferred_language` | string | Yes | Trimmed; 1–100 characters; flexible text, not an enforced enum |
| `accommodation` | enum | Yes | `Yes`, `No`, or `Not sure` |
| `qualification` | string | Yes | Trimmed; 1–500 characters |
| `experience` | string or null | No | Trimmed; maximum 1000; whitespace-only text becomes `null` |
| `message` | string or null | No | Trimmed; maximum 3000; whitespace-only text becomes `null` |
| `preferred_call_time` | string or null | No | Trimmed; maximum 100; whitespace-only text becomes `null` |
| `consent` | boolean literal | Yes | Must be exactly `true` |
| `turnstile_token` | string | Yes | Trimmed; 1–2048 characters |
| `website` | string or null | No | Neutral honeypot field; maximum 200; must remain empty or be omitted |

### Approved disciplines

- `Film / Movie Direction`
- `Latest AI Video and Audio Editing / Creations`
- `Acting / Modelling`
- `Cine Music Composing / BGM Technologies`
- `Dancing / Stunts`
- `Movie Editing, Computer Graphics and Animation`
- `Ad Film Creations`
- `Creating New Movie Concepts`
- `Traditional, Modern and Contemporary Dancing`
- `Web Series / TV Serial Productions`

### Under-18 validation

At ages below 18, both `guardian_name` and `guardian_mobile` are required. At age 18 or older, guardian fields are not required. If supplied for an adult, guardian fields are not used in the application row.

### Size and strictness

The maximum application JSON body is 32 KiB. Strict Zod parsing rejects unknown fields.

### Idempotency and duplicate behavior

- A repeat of the same valid `Idempotency-Key` returns the existing application reference.
- A repeat does not trigger a second database insert or duplicate notification.
- A new intentional submission must generate and send a new idempotency key.
- Reference format is `APP-YYYY-XXXXXX`, where `YYYY` is the UTC year and `XXXXXX` is six characters from `23456789ABCDEFGHJKMNPQRSTUVWXYZ`.
- The application reference is a communication identifier, not an authentication credential.
- Within 24 hours, normalized mobile matches set `possible_duplicate=true`; the submission is still stored.

### Successful created response

HTTP `201`:

```json
{
  "success": true,
  "message": "Application submitted successfully.",
  "applicationReference": "APP-2026-ABC234"
}
```

### Successful repeated response

HTTP `201`:

```json
{
  "success": true,
  "message": "This application has already been received.",
  "applicationReference": "APP-2026-ABC234"
}
```

### Error responses

| Status | Exact response condition |
|---|---|
| `400` | Missing or malformed `Idempotency-Key`, or malformed JSON |
| `413` | JSON body exceeds 32 KiB |
| `415` | Content-Type is not `application/json` |
| `422` | Zod validation failure, including required fields, invalid values or unknown fields |
| `403` | Populated honeypot or invalid Turnstile verification |
| `429` | Rate-limit exhausted; includes `Retry-After` |
| `503` | Turnstile or rate-limit provider unavailable or configuration failure |
| `500` | Database failure or reference-generation exhaustion |

Validation response example:

```json
{
  "success": false,
  "message": "Please correct the highlighted fields.",
  "errors": [
    {
      "field": "guardian_mobile",
      "message": "Guardian mobile is required for applicants under 18."
    }
  ]
}
```

Security, rate-limit and server-error examples:

```json
{
  "success": false,
  "message": "The submission could not be verified."
}
```

```json
{
  "success": false,
  "message": "Too many submission attempts. Please try again later."
}
```

```json
{
  "success": false,
  "message": "Submission protection is temporarily unavailable."
}
```

```json
{
  "success": false,
  "message": "The request could not be completed. Please try again."
}
```

## POST /api/contact

### Purpose

Submit a contact enquiry.

### URL

```text
/api/contact
```

### Required headers

| Header | Requirement | Validation |
|---|---|---|
| `Content-Type` | Required | Must be `application/json` |
| `Idempotency-Key` | Required | 16–128 characters; ASCII letters, digits, `_`, or `-` |

### Request body

```json
{
  "name": "Synthetic Contact",
  "mobile": "+15550000201",
  "email": "synthetic.contact@example.com",
  "message": "Synthetic contact message",
  "turnstile_token": "turnstile-response-token",
  "website": ""
}
```

### Fields

| Field | Type | Required | Validation or normalization |
|---|---|---|---|
| `name` | string | Yes | Trimmed; 1–100 characters |
| `mobile` | string | Yes | Trimmed; 8–15 digits after formatting; allowed characters are `+`, digits, spaces, `-`, `.`, `(`, `)` |
| `email` | string | Yes | Trimmed, valid email, maximum 254 characters, stored lowercase |
| `message` | string | Yes | Trimmed; 1–3000 characters |
| `turnstile_token` | string | Yes | Trimmed; 1–2048 characters |
| `website` | string or null | No | Neutral honeypot; maximum 200; must remain empty or be omitted |

Unknown fields are rejected and the maximum contact JSON body is 16 KiB.

### Successful created response

HTTP `201`:

```json
{
  "success": true,
  "message": "Your enquiry has been submitted successfully."
}
```

### Successful repeated response

HTTP `201`:

```json
{
  "success": true,
  "message": "This enquiry has already been received."
}
```

A repeated idempotency key does not insert or notify again.

### Error responses

The contact endpoint uses the same HTTP classes and response shapes as the application endpoint:

- `400` malformed JSON or invalid/missing idempotency key
- `413` body exceeds 16 KiB
- `415` unsupported Content-Type
- `422` Zod validation failure
- `403` honeypot or invalid Turnstile token
- `429` rate-limit exhaustion, with `Retry-After`
- `503` Turnstile or rate-limit provider unavailable
- `500` database or unexpected server failure

## Frontend timing requirements

- Prevent duplicate active submissions in the UI.
- Disable or guard the submit action while a request is in progress.
- Generate a stable idempotency key for the intended submission.
- Reuse that key only for an actual retry of the same form submission.
- Generate a new key after the user intentionally edits and submits a new submission.
