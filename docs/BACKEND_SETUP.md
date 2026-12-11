# Backend Setup

## Runtime requirements

- Node.js 22.19.0
- npm 10.9.3
- A local or isolated test environment
- Docker only if you choose to run an isolated local Supabase stack

## Installation

```powershell
cd 06-PROJECT\website-source-code
npm install
```

Use the existing `package-lock.json` when available.

## Environment setup

1. Copy `.env.example` to `.env.local`.
2. Add only values required for the environment you are using.
3. Never commit `.env.local` or credentials.
4. Never expose `SUPABASE_SECRET_KEY`, Turnstile secret, Upstash token or Resend API key in browser variables or API responses.

See `ENVIRONMENT.md` for the exact variable reference.

## Local development

```powershell
npm run dev
```

Open `http://localhost:3000`. The local defaults are:

- Email mode: `preview`
- Rate limiting: process-local `local` provider
- External provider calls in Vitest: blocked by default

Preview email files are written to `.notifications-preview/` and are gitignored.

## Supabase configuration prerequisites

For API persistence, configure:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_SECRET_KEY`

Use an isolated database environment for integrated testing. Do not point tests at the production-intended project.

The actual migrations are in `supabase/migrations/`:

- `202612100001_phase2_database_setup.sql`
- `202612100002_phase2_database_completion.sql`

Do not run migrations or database write commands unless an isolated database is explicitly selected.

## API testing

The two submission endpoints are:

- `POST /api/applications`
- `POST /api/contact`

See `API_SPECIFICATION.md` for exact headers, fields, security requirements and responses.

Example local application call shape:

```http
POST /api/applications
Content-Type: application/json
Idempotency-Key: LOCALAPPKEY2026A

{
  "full_name": "Synthetic Applicant",
  "mobile": "+15550000101",
  "email": "synthetic@example.com",
  "city": "Synthetic City",
  "state": "Synthetic State",
  "age": 25,
  "preferred_discipline": "Film / Movie Direction",
  "preferred_language": "English",
  "accommodation": "No",
  "qualification": "Synthetic qualification",
  "consent": true,
  "turnstile_token": "test-token"
}
```

Turnstile and the selected database must be test-capable in any real integrated request. The repository test suite mocks these dependencies.

## Test execution

```powershell
npm test
npm run test:coverage
npm run typecheck
npm run lint
npm run build
npm audit
```

Tests use `tests/setup.ts` to remove external credentials and block unexpected `fetch` calls. Supabase, Resend, Turnstile and Upstash behavior is mocked.

## Troubleshooting

### Missing server environment configuration

API database operations fail closed or return a generic server error. Add isolated server environment values only if live persistence is intentionally being tested.

### Turnstile unavailable

The API returns HTTP `503` with `Submission protection is temporarily unavailable.` Production requires secret, hostname and optionally action configuration.

### Rate limit unavailable

The API returns HTTP `503`. Production must select a working Upstash-compatible provider and supply URL, token and HMAC secret.

### Email remains Pending

Expected behavior for preview mode or incomplete Resend configuration. Preview output does not mark a notification Sent.

### Database table or column mismatch

Stop and verify the migration set against an isolated database. Do not alter migrations or add a frontend workaround without explicit approval.

## Safe local practices

- Use synthetic personal data.
- Do not connect test commands to the production-intended database.
- Do not send real email.
- Do not commit preview files.
- Do not create or expose external production credentials.
- Do not bypass Zod, Turnstile, honeypot or idempotency handling.

## Verification status

Local mocked QA is complete. Live Supabase persistence, RLS, unique constraints, idempotency, Cloudflare Turnstile, Upstash, Resend and end-to-end browser testing remain deferred.
