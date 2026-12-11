# Backend Architecture — Phase 1 Foundation

## 1. Scope and status

This document defines the Phase 1 backend foundation for DEVIRADHAMANI INSTITUTE OF FILM TECHNOLOGY. Phase 1 establishes only the architecture, directory layout, environment convention and future API contracts.

Phase 1 does not implement:

- Supabase or PostgreSQL configuration
- database migrations or tables
- API Route Handlers
- Zod schemas
- Turnstile or honeypot checks
- persistent rate limiting
- idempotency or duplicate detection
- email notifications
- authentication or management access

The existing frontend, pages, components, styling and public assets remain unchanged.

## 2. Project architecture

The approved architecture is:

```text
Browser or future frontend form
  -> Next.js App Router API Route Handler
  -> server-side Zod validation
  -> security checks
  -> backend service
  -> Supabase PostgreSQL
  -> structured HTTP response
```

Email notification will be considered after successful database storage in a later phase. It must not affect or block the initial database confirmation unless the approved implementation explicitly requires it.

The project remains a single Next.js application. No separate Express, FastAPI or other backend server is part of the architecture.

## 3. Backend directory responsibilities

The dedicated foundation is located at `src/backend/`:

- `config/`: environment-variable access and server-only configuration conventions.
- `database/`: reserved for the Supabase server client and database integration in a later phase.
- `services/`: reserved for application and contact business logic.
- `validators/`: reserved for Zod request and response schemas.
- `security/`: reserved for Turnstile, honeypot and persistent rate limiting.
- `notifications/`: reserved for transactional email integration.
- `types/`: TypeScript contracts shared between backend modules where appropriate.

A module must be implemented only when its later-phase requirement is approved. Empty placeholder modules should not be created.

## 4. API Route Handler responsibilities

Future Route Handlers will be added under `src/app/api/` only. Their responsibilities are limited to:

- accept and size-limit the HTTP request
- select the correct HTTP method
- parse JSON without exposing parser internals
- invoke server-side Zod validation
- invoke security checks
- call a backend service
- map expected and unexpected failures to structured responses
- set cache, CORS and security headers where appropriate
- return no database or system details to the public client

Route Handlers must not contain database SQL or contain direct email-provider logic. Route Handlers must remain thin orchestration layers.

## 5. Backend service responsibilities

Future services will own business rules:

- `application.service.ts`: application reference generation, duplicate/idempotency coordination, database insertion and application status operations.
- `contact.service.ts`: contact enquiry validation outcome handoff and database insertion.

The database layer will be responsible for persistence. The service layer will be responsible for orchestration and domain rules. Route Handlers must not access Supabase directly.

## 6. Supabase database approach

Supabase PostgreSQL is the approved planned database. Implementation begins in a later phase.

The later implementation must:

- use versioned migrations
- enable Row Level Security on sensitive tables
- restrict public browser access
- use the service role only from server-side code
- use constraints and indexes for unique references, idempotency and duplicate protection
- keep application and enquiry records separate
- provide audit fields and timestamps
- avoid exposing Supabase keys or query errors in public responses

## 7. API request and response contracts

All future public responses must use JSON unless explicitly changed by a later approved contract.

### 7.1 Preliminary application endpoint

**Method:** `POST`

**Path:** `/api/applications`

**Purpose:** Receive a preliminary student application.

#### Request body

```json
{
  "full_name": "string",
  "mobile": "string",
  "whatsapp": "string (optional)",
  "email": "string",
  "city": "string",
  "state": "string",
  "age": 17,
  "guardian_name": "string (required when under 18)",
  "guardian_mobile": "string (required when under 18)",
  "preferred_discipline": "string",
  "other_interests": "string (optional)",
  "preferred_language": "string",
  "accommodation": "string",
  "qualification": "string",
  "experience": "string",
  "message": "string",
  "preferred_call_time": "string",
  "consent": true,
  "consent_timestamp": "ISO-8601 string",
  "policy_version": "string"
}
```

#### Field requirements

- `full_name`: required, bounded string.
- `mobile`: required, valid Indian or approved international format once the final policy is confirmed.
- `whatsapp`: optional, valid approved mobile format.
- `email`: required, bounded and syntactically valid email.
- `city`: required, bounded string.
- `state`: required, bounded string.
- `age`: required integer in an approved adult/student range.
- `guardian_name`: required when `age < 18`.
- `guardian_mobile`: required when `age < 18`, valid mobile format.
- `preferred_discipline`: required; approved values remain to be confirmed.
- `other_interests`: optional bounded string.
- `preferred_language`: required; approved values remain to be confirmed.
- `accommodation`: required; approved values remain to be confirmed.
- `qualification`: required bounded string.
- `experience`: required bounded string.
- `message`: required or optional status remains to be confirmed; maximum length must be documented before implementation.
- `preferred_call_time`: required approved value or bounded text, depending on the future frontend contract.
- `consent`: required and must be `true`.
- `consent_timestamp`: required valid ISO-8601 timestamp.
- `policy_version`: required, exact approved policy identifier.

#### Success response

```json
{
  "success": true,
  "message": "Application submitted successfully.",
  "applicationReference": "APP-YYYYMMDD-XXXXX"
}
```

The exact reference prefix and format require a final decision. The sample is illustrative only.

#### Validation failure

HTTP `422`:

```json
{
  "success": false,
  "message": "Please correct the highlighted fields.",
  "errors": [
    {
      "field": "email",
      "message": "Enter a valid email address."
    }
  ]
}
```

#### Proposed status codes

- `200` or `201`: application stored successfully.
- `400`: malformed JSON or unsupported content type.
- `422`: Zod validation failure.
- `409`: duplicate or idempotency conflict where the same operation cannot be replayed safely.
- `429`: persistent rate limit exceeded.
- `403`: Turnstile or other security verification failure.
- `500`: unexpected server-side failure with a safe public message.

### 7.2 Contact enquiry endpoint

**Method:** `POST`

**Path:** `/api/contact`

**Purpose:** Receive a general contact enquiry.

#### Request body

```json
{
  "name": "string",
  "mobile": "string",
  "email": "string",
  "message": "string"
}
```

#### Field requirements

- `name`: required bounded string.
- `mobile`: required, valid approved mobile format.
- `email`: required, bounded and valid email format.
- `message`: required bounded string.

#### Success response

```json
{
  "success": true,
  "message": "Your enquiry has been submitted successfully."
}
```

Contact validation, security, duplicate and rate-limit behavior will use the same structured conventions as application submission.

#### Proposed status codes

- `200` or `201`: enquiry stored successfully.
- `400`: malformed JSON or unsupported content type.
- `422`: validation failure.
- `429`: persistent rate limit exceeded.
- `403`: security verification failure.
- `500`: unexpected server-side failure with a safe public message.

## 8. Validation conventions

All public API inputs must be validated server-side. Zod should be the final implementation library, but no Zod schemas are implemented in Phase 1.

Future schemas must:

- reject unexpected fields
- distinguish required and optional fields
- use bounded strings and clearly documented maximum lengths
- validate email syntax
- validate mobile format through an agreed implementation
- enforce guardian fields when applicant age is under 18
- constrain approved discipline and language values once confirmed
- constrain approved accommodation and call-time values once confirmed
- require affirmative consent and a valid consent timestamp
- map Zod issues to safe field-level public errors
- never expose raw database, service or stack-trace details

Recommended initial maximums require confirmation, but typical candidates should be defined before implementation. No field should accept unbounded text.

The HTTP JSON body should also be bounded using the hosting/runtime's request-body controls. No endpoint should accept a large payload or unknown content type.

## 9. Duplicate, idempotency and reference behavior

These mechanisms are future-phase requirements and are not implemented here.

The approved blueprint requires:

- normalized duplicate detection rules
- database constraints to prevent unsafe duplicates
- idempotency keys for safe retries
- unique application references
- a conflict response when replaying a different payload under the same idempotency key
- a single successful response for replaying the same accepted submission

The exact duplicate match fields and retention period are unresolved decisions.

## 10. Security architecture

Phase 1 establishes boundaries only. Future implementation must include:

- Cloudflare Turnstile verification server-side
- optional honeypot field rejection
- persistent cross-instance rate limiting
- no secrets in browser code
- secure Supabase service-role access
- Supabase Row Level Security
- management authentication
- generic public error responses
- audit and operational logging

Future security checks should occur after Zod validation and before database writes.

## 11. Environment variable handling

`src/backend/config/env.ts` provides grouped server-side accessors and deliberately does not validate or require future credentials during Phase 1.

The `.env.example` file is the documented placeholder-only template. It contains:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_SECRET_KEY`
- `TURNSTILE_SECRET_KEY`
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY`
- `EMAIL_PROVIDER_API_KEY`
- `EMAIL_FROM`
- `MANAGEMENT_NOTIFICATION_EMAIL`
- `APP_PUBLIC_URL`
- `RATE_LIMIT_SECRET`

Only Supabase public URL/key and the Turnstile public site key may be exposed to browser code. `SUPABASE_SECRET_KEY`, Turnstile secret, email credentials and rate-limit secret must remain server-only.

No real `.env` file is created or modified in Phase 1.

## 12. Server/client security boundaries

- Browser code may submit through public API routes.
- Browser code must not contain Supabase service credentials.
- Browser code must not receive direct privileged database access.
- Backend environment accessors must be imported only from server modules.
- Supabase Row Level Security must remain enabled even if Route Handler authorization is present.
- Public API responses must not include internal IDs unless explicitly necessary.
- Management data access requires separate authenticated authorization in a later phase.

## 13. Dependencies

Verified dependencies include Next.js, React, TypeScript, Tailwind CSS, GSAP, Motion, Lucide React and Zod. Zod is declared in `package.json` for Phase 3 validation.

Phase 3 dependencies:

- Zod: public API request validation.
- `@supabase/supabase-js`: privileged server-side database access.

Later-phase dependencies are not introduced by Phase 3.

## 14. Development phases

- **Phase 1:** Backend foundation. Complete.
- **Phase 2:** Supabase migrations and database protections. Complete for repository implementation; live verification deferred.
- **Phase 3:** Zod, POST Route Handlers, idempotency and duplicate flagging. Complete for local/mocked verification.
- **Phase 4:** Turnstile, honeypot and rate limiting. Complete for local/mocked verification.
- **Phase 5:** transactional email notifications and resilient delivery handling. Complete for local/mocked verification.
- **Phase 6:** testing and quality assurance. Complete for local/mocked verification.
- **Phase 7:** documentation, frontend handover and backend freeze. Complete for documentation and handover, subject to review approval.

## 15. Confirmation needed before later implementation

- final hosting platform
- Supabase environments and region
- management authentication model
- application field and status enums
- approved Indian/international mobile validation policy
- under-18 guardian policy
- duplicate detection fields and retention
- idempotency key and expiration policy
- application reference format
- discipline, language, accommodation and call-time approved values
- Turnstile policy by environment
- persistent rate-limit provider and limits
- email provider and management recipients
- request-size and field-length limits
- data retention and privacy policy

## 16. Phase 3 implementation status

Phase 3 implements the two server-side POST Route Handlers:

- `POST /api/applications`
- `POST /api/contact`

Both routes use Zod validation, server-side normalization, modular backend services, and the existing privileged Supabase server client. There are no public read endpoints.

### Application API contract

Required fields are `full_name`, `mobile`, `email`, `city`, `state`, `age`, `preferred_discipline`, `preferred_language`, `accommodation`, `qualification`, and `consent`. Optional fields are `whatsapp`, `other_interests`, `experience`, `message`, `preferred_call_time`, `guardian_name`, and `guardian_mobile`.

Unknown fields are rejected. Consent must be `true`. Ages 1–120 are accepted. Guardian name and mobile are required below age 18. Accommodation is limited to `Yes`, `No`, and `Not sure`. Preferred discipline is limited to the ten database-approved values. Preferred language remains open-ended text.

Application references use `APP-YYYY-XXXXXX`. The suffix uses six cryptographically random characters from `23456789ABCDEFGHJKMNPQRSTUVWXYZ`. Database-unique collisions are retried up to eight attempts.

The `Idempotency-Key` header is required and must contain 16–128 characters from letters, digits, underscore, or hyphen. Replays retrieve only the original application reference. A new intentional submission must use a new key.

Normalized mobile numbers are compared against applications created within the previous 24 hours. Matches set `possible_duplicate=true`; the new application is still stored.

### Contact API contract

The contact API requires `name`, `mobile`, `email`, and `message`. Unknown fields are rejected. It requires the same `Idempotency-Key` header format and stores that key in `contact_enquiries.idempotency_key`. Repeated keys return a successful minimal response without inserting another row.

### Responses

Successful creation returns HTTP `201` with `success`, `message`, and, for applications, `applicationReference`. Repeated idempotency keys also return a successful response. Invalid JSON returns `400`; Zod validation and guardian failures return `422`; missing or invalid idempotency headers return `400`; database or reference-generation failures return a generic `500` response.

Raw Supabase errors, credentials, SQL details, stack traces, and applicant or enquiry records are not returned publicly.

### Deferred Phase 3 exclusions

Turnstile, honeypot checks, persistent rate limiting, email notifications and notification status tracking are implemented. Live external verification and production credentials remain deferred. Authentication, management APIs and public read operations are intentionally unsupported.

## 17. Phase 4 security implementation

Both public submission POST endpoints enforce the following controls:

- JSON-only requests.
- Maximum application body size of 32 KiB.
- Maximum contact body size of 16 KiB.
- Actual streamed byte-count enforcement before JSON parsing is completed.
- HTTP `413` for oversized bodies and `415` for unsupported content types.
- Strict Zod unknown-field rejection.
- A required `turnstile_token` request field.
- An optional neutral honeypot field named `website`.
- A populated honeypot is rejected with HTTP `403` and no Supabase write.
- Server-side Cloudflare Turnstile verification with hostname/action checks when configured.
- Persistent Upstash Redis REST rate limiting for production, with endpoint-specific limits and `Retry-After` headers.
- A local-only provider for development. It is not enabled or permitted in production.

The security check order is: bounded JSON and content-type parsing, Zod validation, idempotency-header validation, honeypot rejection, Turnstile verification, rate-limit enforcement, then the Phase 3 service/idempotency/database operation.

Turnstile is real server-side verification. In local development, an unconfigured secret uses Cloudflare's official always-pass test secret. A real Turnstile widget/test site key must still be used by a future frontend integration. In production, missing `TURNSTILE_SECRET_KEY` or `TURNSTILE_ALLOWED_HOSTNAMES` fails closed with HTTP `503`.

No CAPTCHA token or honeypot value is stored in Supabase.

### Persistent rate limiting

The production provider is an abstraction for Upstash Redis REST:

- `UPSTASH_REDIS_REST_URL`
- `UPSTASH_REDIS_REST_TOKEN`
- `RATE_LIMIT_SECRET`
- `RATE_LIMIT_APPLICATION_MAX`
- `RATE_LIMIT_APPLICATION_WINDOW_MS`
- `RATE_LIMIT_CONTACT_MAX`
- `RATE_LIMIT_CONTACT_WINDOW_MS`

Upstash requires an account and REST database. It is a managed paid/free-tier external provider; no account or credentials are created by this implementation. Provider failure in production returns HTTP `503` rather than silently disabling protection. Provider selection is `upstash` in production by default.

Local development defaults to `RATE_LIMIT_PROVIDER=local`. This local provider is explicitly process-local and is not persistent or production-safe. It is only for development testing. A production deployment must configure `RATE_LIMIT_PROVIDER=upstash` and both Upstash credentials.

Client IP identification uses Cloudflare or Vercel trusted forwarding headers only when their corresponding platform marker is present. Local development uses loopback; production without a recognized forwarding marker uses a shared `unknown` identity. A request secret hashes the endpoint/IP key and is never returned publicly.

### Deferred items

The following remain deferred: production hosting, domain and allowed-hostname selection, real Turnstile production widgets/secrets, Upstash account setup, email notifications, authentication and live Phase 3 Supabase persistence verification through both APIs.

## 18. Phase 5 notification architecture

Phase 5 uses Resend through a server-only reusable provider module. It is isolated from routes and database services.

Environment names:

- `EMAIL_MODE=preview|resend`
- `EMAIL_PROVIDER_API_KEY`
- `EMAIL_FROM`
- `MANAGEMENT_NOTIFICATION_EMAIL`

No real credentials or recipient addresses are committed. Local development defaults safely to preview mode.

### Delivery sequence

1. Phase 3/4 validation and security checks complete.
2. Idempotency is recovered or a new database row is inserted.
3. Only a newly inserted row triggers notification generation.
4. The application or enquiry is stored before delivery is attempted.
5. Resend success updates notification status to `Sent`.
6. Resend failure updates notification status to `Failed` with a safe diagnostic.
7. Preview or incomplete production configuration leaves status `Pending`.

Email delivery never invalidates a successful database submission. A repeated idempotency key returns the existing result and does not send another email.

### Local preview

In local preview mode, HTML and text templates are written below `.notifications-preview/`, which is gitignored. No email is sent and no database notification status is changed to `Sent`. Preview output is inaccessible through public API routes and production mode does not write previews.

In `resend` mode, valid `EMAIL_FROM` and `MANAGEMENT_NOTIFICATION_EMAIL` values are required. Invalid or missing addresses leave the status `Pending` without contacting the provider. A provider rejection or exception sets `Failed`. A row is marked `Sent` only after provider acceptance with a successful provider data response.

### Templates

Application notifications contain the institute name, reference, applicant details, guardian details when applicable, discipline, language, accommodation, qualification, optional fields and submission timestamp. Contact notifications contain the sender name, email, mobile, message and submission timestamp. HTML output escapes user-controlled content; matching plain-text versions are generated.

### Management and limitations

The existing Supabase dashboard is the management review method. Applicant/contact records remain protected by RLS and private server privileges. No management dashboard or public read API is introduced.

Failed notifications are recorded but are not automatically retried, preventing duplicate emails. Any future retry workflow must be added explicitly and safely.
