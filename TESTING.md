# Backend Testing — Phase 6

## Framework

Vitest runs backend unit and integration tests in a Node.js environment. The project uses TypeScript path alias `@/*` and Vitest resolves it to `src/`.

## Directory structure

- `tests/unit/` — isolated helper and module tests.
- `tests/integration/` — API and service workflow tests.
- `tests/fixtures/` — synthetic test fixtures.
- `tests/mocks/` — reusable Supabase, Turnstile, Upstash and Resend mocks.
- `tests/helpers/` — reusable test utilities.
- `tests/env/` — isolated test environment directory.
- `tests/setup.ts` — test environment isolation and mock cleanup.

## Commands

```powershell
npm run test
npm run test:watch
npm run test:coverage
npm run typecheck
npm run lint
npm run build
```

## External-service isolation

Tests do not load `.env.local`. Secret variables are removed by `tests/setup.ts` and safe placeholder values are assigned only where needed. Unexpected global `fetch` calls fail instead of reaching Cloudflare, Upstash or any other provider.

Supabase, Turnstile, Upstash and Resend tests use mocks. No test suite is permitted to send real emails or connect to production services unless a later explicitly isolated integration test is separately approved.

## Database isolation

Live database testing will use an explicitly isolated local or test database. The production Supabase project must not be silently used by tests. No migration or destructive database command is part of the testing environment setup.

## Coverage

Coverage output is written to `coverage/` and is ignored by Git.

## Generated email previews

Local preview files are written to `.notifications-preview/`. This directory is ignored by Git and must not be used as a public endpoint.

## Phase 6 Stages 3–8 coverage

Automated tests cover:

- Application and contact route success responses and validation failures.
- Malformed JSON, unsupported content types and request-size boundaries.
- Under-18 guardian validation and adult applications.
- Strict unknown-field rejection.
- Application and contact idempotency, conflict recovery and notification suppression.
- 24-hour possible-duplicate service behavior.
- Application reference format, collision retry and exhaustion.
- Honeypot rejection.
- Turnstile success, failure, timeout-style network errors, malformed responses, hostname/action and production fail-closed behavior.
- Local and Upstash-compatible rate-limit behavior.
- Database insertion and lookup failure handling through mocked Supabase responses.

External providers and database operations are mocked. Stages 3–8 do not contact Cloudflare, Upstash, Resend or the remote Supabase database.

## Phase 6 Stage 3–8 final verification

- Total automated tests: 96.
- Test result: 96 passed, 0 failed.
- V8 statement coverage: 76.69% for backend/API source scope.
- Coverage run: passed.
- Database persistence: mocked only; no remote records or migrations were used.
- Cloudflare Turnstile: mocked only.
- Upstash: mocked only.
- Resend: provider infrastructure remains outside the Stage 3–8 mock suite.

## Phase 6 Stages 9–13 final verification

### Database testing

- Mocked database insert, select, unique conflict, lookup failure and connection-failure behavior is covered in service/route tests.
- Migration SQL static tests verify application/reference and idempotency uniqueness, RLS enablement/forcing, public privilege revocation and service-role grants.
- No live remote Supabase writes were executed.
- Actual remote persistence, live RLS metadata and live anonymous/authenticated permission probes remain BLOCKED without a dedicated isolated database/test project or an explicitly approved controlled synthetic remote test.
- No migration, remote schema, RLS policy or existing record was changed.

### Email and notifications

- Application and contact HTML/text templates pass escaping tests.
- Preview mode tests verify no Send call and no Sent status.
- Resend success, rejection, missing configuration and exception behavior pass mocked tests.
- Sent/Failed/Pending status payloads are tested with mocked Supabase updates.
- Notification status update failure returns a safe false result and submission services preserve successful database submissions.
- No real email was sent and no production sender was configured.

### Integration and security

- Complete route validation, honeypot, Turnstile and rate-limit sequencing is covered with mocks.
- Database and notification failure propagation is covered.
- Notification failures do not invalidate successful database inserts.
- Idempotent repeats do not trigger duplicate notifications in service tests.

### Dependency blocker remediation

- Vitest upgraded from 3.2.7/3.2.4 to 5.1.2.
- `@vitest/coverage-v8` upgraded to 5.1.2.
- `@types/node` upgraded to 22.20.8.
- Vite resolved to 8.4.2 through the compatible Vitest dependency graph.
- Full `npm audit`: 0 vulnerabilities.
- `npm audit --omit=dev`: 0 vulnerabilities.
- No `--force`, `--legacy-peer-deps`, or unrelated application dependency upgrade was used.
- All 140 tests pass under Vitest 5.1.2.
- Final statement coverage: 87.11%; branch coverage: 83.59%; function coverage: 87.30%; line coverage: 87.30%.

## Setup and dependencies

From `06-PROJECT/website-source-code`, install dependencies with `npm install` or use the existing lockfile reproducibly with `npm ci`.

Run the QA commands:

```powershell
npm test
npm run test:coverage
npm run typecheck
npm run lint
npm run build
npm audit
```

## Phase 6 final local QA record

- Test files: 13.
- Tests: 140 passed, 0 failed, 0 skipped.
- Statement coverage: 87.11%.
- Branch coverage: 83.59%.
- Function coverage: 87.30%.
- Line coverage: 87.30%.
- TypeScript: PASS.
- ESLint: PASS.
- Production build: PASS.

Supabase, Turnstile, Upstash and Resend calls are mocked or isolated for these tests. No production credentials are loaded. No remote database writes, real email delivery or external security-provider calls were performed.

Live Supabase persistence/RLS/uniqueness, live Cloudflare Turnstile, live Upstash behavior and real Resend/sender-domain delivery remain deferred until an explicitly isolated integration environment is available.
