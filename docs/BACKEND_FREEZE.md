# Backend Freeze Record

## Project identity

DEVIRADHAMANI INSTITUTE OF FILM TECHNOLOGY

Repository area: `06-PROJECT/website-source-code`

The backend is a Next.js 16.5.0 App Router server-side implementation backed by Supabase PostgreSQL. It supports preliminary applications and contact enquiries only. It is not a final-admission, account, ERP or management-application system.

## Freeze status

**Status: Approved for integration — Backend v1.0.**

The current backend implementation and accompanying documentation are approved as the official baseline for frontend integration.

The freeze conditions are:

1. No backend architecture redesign without approval.
2. No database schema or migration changes without approval.
3. No modifications to existing API contracts without approval.
4. No changes to security or authentication mechanisms without review.
5. All future changes must be documented and tested.
6. Deferred production integrations must be completed and verified before production launch.

No baseline Git commit hash is recorded because the workspace does not currently contain an accessible Git repository. No commit, tag or branch was created.

## Completed phases

- Phase 1 — Backend Foundation: complete for the current stage.
- Phase 2 — Supabase Database Setup: complete locally/documented; live end-to-end verification remains deferred.
- Phase 3 — Core API Development: complete for local/mock verification.
- Phase 4 — Security and Submission Protection: complete for local/mock verification.
- Phase 5 — Email Notifications and Management: complete for local/mock verification.
- Phase 6 — Testing and Quality Assurance: complete for local/mock verification.
- Phase 7 — Documentation and Backend Handover: complete and approved.

## Implemented architecture

- Next.js Route Handlers.
- Zod strict request validation.
- Modular application and contact services.
- Server-only Supabase privileged client.
- PostgreSQL tables `applications` and `contact_enquiries`.
- Cloudflare Turnstile verification.
- Honeypot protection.
- HMAC-hashed, Upstash-compatible or local rate limiting.
- Resend preview/provider integration.
- Notification status tracking.
- Safe generic API error responses.

## Existing API routes

- `POST /api/applications`
- `POST /api/contact`

There is no public applicant retrieval endpoint and no contact retrieval endpoint.

## Frozen modules and files

The following backend implementation is frozen:

- `src/app/api/applications/route.ts`
- `src/app/api/contact/route.ts`
- `src/backend/validators/application.schema.ts`
- `src/backend/validators/contact.schema.ts`
- `src/backend/services/application.service.ts`
- `src/backend/services/contact.service.ts`
- `src/backend/security/request.ts`
- `src/backend/security/honeypot.ts`
- `src/backend/security/turnstile.ts`
- `src/backend/security/rate-limit.ts`
- `src/backend/database/supabase.ts`
- `src/backend/notifications/email-provider.ts`
- `src/backend/notifications/notification-status.ts`
- `src/backend/notifications/templates/application-notification.ts`
- `src/backend/notifications/templates/contact-notification.ts`
- `src/backend/http.ts`
- `src/backend/normalize.ts`
- `supabase/migrations/`
- `package.json` and dependency lockfiles

Documentation may be maintained without altering implementation. Backend changes require explicit approval.

## Supported functionality

- Preliminary application submission.
- Contact enquiry submission.
- Strict server validation and normalization.
- Under-18 guardian validation.
- Idempotent repeat handling.
- Secure application reference generation.
- 24-hour possible-duplicate application flagging.
- Turnstile and honeypot controls.
- Rate-limit protection.
- Notification preview and provider status handling.
- Safe API error responses.

## Unsupported functionality

The freeze explicitly excludes:

- Applicant or administrator accounts.
- Authentication providers.
- Google administrator authentication.
- Public applicant or enquiry retrieval APIs.
- A management dashboard.
- A private management API.
- ERP functionality.
- Payment processing.
- Prisma or Cloud SQL migration.
- Direct browser database writes.
- Automatic notification retry workflows.
- New API endpoints or changed API contracts.

## Latest local QA baseline

- 140 tests passed.
- 0 tests failed.
- Statement coverage: 87.11%.
- Branch coverage: 83.59%.
- Function coverage: 87.30%.
- Line coverage: 87.30%.
- TypeScript: passed.
- ESLint: passed.
- Production build: passed.
- npm audit: 0 vulnerabilities.

These results verify local and mocked behavior only.

## API contract rule

Frontend development must follow `API_SPECIFICATION.md` and `INTEGRATION_GUIDE.md`. If frontend integration exposes a genuine contract mismatch, it must be documented and approved before any backend change.

## Backend change rule

Any backend change requires explicit approval. A frontend requirement is not a reason to silently alter route fields, statuses, validation, security sequencing or database behavior.

## Deferred task register

### Supabase live verification

- Live application persistence.
- Live contact persistence.
- Live RLS and public-access verification.
- Live uniqueness constraint verification.
- Live idempotency testing.
- Live duplicate detection.
- Database outage handling.
- Notification status persistence.

### Cloudflare Turnstile

- Production site configuration.
- Actual website hostname registration.
- Production site and secret keys.
- Production environment configuration.
- Frontend CAPTCHA integration.
- Real token verification.
- Expired and invalid token testing.

### Upstash Redis

- Production database configuration.
- Production REST URL and token.
- Live request counting.
- TTL and expiration verification.
- Rate-limit exhaustion testing.
- Real provider outage testing.

### Resend

- Production Resend account.
- Verified sending domain.
- DNS authentication.
- Production API key.
- Approved sender address.
- Management recipient configuration.
- Actual application notification delivery.
- Actual contact notification delivery.
- Live delivery and failure verification.
- Live notification status persistence.

### Frontend integration

- Application form integration.
- Contact form integration.
- Request field mapping.
- Turnstile and honeypot integration.
- Validation error presentation.
- Loading and success states.
- Application reference presentation.
- Duplicate and idempotency behavior.
- Desktop and mobile testing.
- End-to-end browser verification.

### Domain and deployment

- Domain purchase.
- Hosting configuration.
- DNS.
- HTTPS/SSL.
- Production environment variables.
- Production external service credentials.
- Deployment.
- Live API verification.
- Live website verification.

### Final integrated QA

- End-to-end application submission.
- End-to-end contact submission.
- Live database and RLS verification.
- Real security-provider verification.
- Real email delivery.
- Failure and recovery testing.
- Secret exposure review.
- Production logging review.
- Desktop and mobile production testing.
- Final production readiness approval.

These tasks are deferred and must not be reported as complete.

## Known limitations

- Live persistence and external providers are not verified.
- The local rate-limit provider is process-local only.
- Preview mode does not send email and does not mark notifications Sent.
- Live notification status persistence is deferred.
- The frontend is not yet integrated with the APIs.
- No public management retrieval or dashboard functionality exists.

## Freeze completion condition

The backend freeze is activated by the explicit approval above. Backend v1.0 is approved for frontend integration under the documented freeze conditions.

Deferred production integrations, credentials, migrations, remote writes, email delivery and deployment remain outside the freeze approval and require separate verification before production launch.
