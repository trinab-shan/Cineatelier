# DEVIRADHAMANI INSTITUTE OF FILM TECHNOLOGY

## Project overview

This repository contains the Next.js website and preliminary-submission backend for DEVIRADHAMANI INSTITUTE OF FILM TECHNOLOGY. The website presents the institute, filmmaking disciplines and learning opportunities. It also accepts preliminary applications and contact enquiries through server-side API Route Handlers.

An application is a preliminary enquiry, not final admission. The system does not provide applicant accounts or sign-in.

## Technology stack

- Next.js 16.5.0 App Router
- React 19.3.1
- TypeScript strict mode
- Tailwind CSS 4.3.3
- GSAP 3.15.1
- Motion 15.0.1
- Node.js 22.19.0
- npm 10.9.3
- Supabase PostgreSQL
- Zod
- Cloudflare Turnstile
- Upstash-compatible Redis REST rate limiting
- Resend notification integration
- Vitest 5.1.2 and @vitest/coverage-v8 5.1.2

## Backend architecture

The implemented backend uses Next.js Route Handlers and server-only backend modules:

- `src/app/api/applications/route.ts`
- `src/app/api/contact/route.ts`
- Zod schemas in `src/backend/validators/`
- Application and contact service logic in `src/backend/services/`
- Server-only Supabase access in `src/backend/database/supabase.ts`
- Security modules in `src/backend/security/`
- Notification providers and templates in `src/backend/notifications/`

The browser must use the public API routes. It must not directly access the privileged Supabase client or secrets.

## Repository structure

- `src/app/` — Next.js pages and API Route Handlers
- `src/components/` — frontend components
- `src/backend/` — server-only backend modules
- `src/data/` — website data
- `supabase/migrations/` — database migrations
- `tests/unit/` — unit tests
- `tests/integration/` — API and service integration tests
- `tests/mocks/` — reusable external-provider mocks
- `tests/fixtures/` — synthetic test fixtures
- `docs/` — backend and handover documentation

## Installation

Use Node.js 22.19.0 and npm 10.9.3 when possible.

```powershell
cd 06-PROJECT\website-source-code
npm install
```

Copy `.env.example` to `.env.local` and populate only the values needed for local development. Never commit real credentials.

## Local development

```powershell
npm run dev
```

Open `http://localhost:3000`.

Submission endpoints require local or test security configuration. Local defaults use preview email mode and an isolated local process-memory rate limiter. External production services are not required for the local test suite.

## Available scripts

- `npm run dev` — start Next.js development mode
- `npm run build` — create a production build
- `npm run start` — run the built application
- `npm run lint` — run ESLint
- `npm run typecheck` — run TypeScript checking
- `npm test` — run Vitest once
- `npm run test:watch` — run Vitest in watch mode
- `npm run test:coverage` — run tests and generate coverage
- `npm audit` — audit installed dependencies

## Testing

```powershell
npm test
npm run test:coverage
npm run typecheck
npm run lint
npm run build
npm audit
```

Tests isolate Supabase, Resend, Turnstile and Upstash behavior. They do not load `.env.local`, send real email or connect to the production Supabase project.

Latest local QA baseline: 140 tests passed, 0 failed; statement 87.11%, branch 83.59%, function 87.30%, line 87.30%; TypeScript, ESLint and build passed; npm audit found 0 vulnerabilities.

## Documentation index

- `docs/BACKEND_SETUP.md` — environment and local setup
- `docs/API_SPECIFICATION.md` — exact API contract
- `docs/DATABASE.md` — actual Supabase schema and migrations
- `docs/SECURITY.md` — implemented security controls
- `docs/INTEGRATION_GUIDE.md` — frontend integration guide
- `docs/ENVIRONMENT.md` — environment-variable reference
- `docs/BACKEND_FREEZE.md` — backend freeze and deferred tasks
- `TESTING.md` — test environment and QA record
- `docs/BACKEND_ARCHITECTURE.md` — backend architecture reference

## Current development status

**Approved for frontend integration — Backend v1.0.**

Phases 1–7 are accepted for the current development scope. The backend is frozen under the conditions recorded in `docs/BACKEND_FREEZE.md`.

Live Supabase persistence, RLS/uniqueness verification, Cloudflare Turnstile production verification, Upstash production behavior, real Resend delivery, domain setup and end-to-end production testing remain deferred and are not authorized by this freeze approval.
