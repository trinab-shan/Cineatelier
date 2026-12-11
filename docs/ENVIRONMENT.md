# Environment Variable Reference

Values must be placed in `.env.local` for local development or in the hosting platform's server environment. Never commit real values.

## Supabase

| Name | Purpose | Required | Classification | Current behavior |
|---|---|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL | Yes for database operations | Browser-exposed by name but Supabase URL is not a secret | Used by public and privileged server client factories |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Publishable Supabase key | Yes for public client factory | Browser-exposed key; not a database secret | Used by `createSupabasePublicClient()` |
| `SUPABASE_SECRET_KEY` | Privileged Supabase server key | Yes for API persistence | Server-only secret | Used only by `createSupabasePrivilegedClient()` |

No browser code may import or use `createSupabasePrivilegedClient()` or `SUPABASE_SECRET_KEY`.

## Cloudflare Turnstile

| Name | Purpose | Required | Classification | Behavior |
|---|---|---|---|---|
| `TURNSTILE_SECRET_KEY` | Server siteverify secret | Production: yes | Server-only secret | Missing in non-production: official local always-pass test secret is used; missing in production: fail closed |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Browser widget site key | Frontend integration: yes | Browser-exposed | No server route inserts or validates this value; it is for the future frontend widget |
| `TURNSTILE_ALLOWED_HOSTNAMES` | Comma-separated production hostnames | Production: yes | Server-only configuration | Payload hostname must match one listed value in production |
| `TURNSTILE_EXPECTED_ACTION` | Optional expected Turnstile action | Optional | Server-only configuration | If set, provider action must match exactly |

Never expose `TURNSTILE_SECRET_KEY`. `NEXT_PUBLIC_TURNSTILE_SITE_KEY` is not a secret.

## Rate limiting

| Name | Purpose | Required | Classification | Behavior |
|---|---|---|---|---|
| `RATE_LIMIT_PROVIDER` | `local` or `upstash` | Optional | Server-only configuration | Defaults to local outside production and upstash in production |
| `RATE_LIMIT_SECRET` | HMAC key for hashed endpoint/IP identifiers | Production: yes | Server-only secret | Missing production secret fails closed |
| `UPSTASH_REDIS_REST_URL` | Upstash Redis REST base URL | Production Upstash: yes | Server-only configuration | Missing production Upstash URL fails closed |
| `UPSTASH_REDIS_REST_TOKEN` | Upstash Redis REST token | Production Upstash: yes | Server-only secret | Missing production token fails closed |
| `RATE_LIMIT_APPLICATION_MAX` | Application requests per window | Optional | Server-only | Positive integer; default 10 |
| `RATE_LIMIT_APPLICATION_WINDOW_MS` | Application window milliseconds | Optional | Server-only | Positive integer; default 60000 |
| `RATE_LIMIT_CONTACT_MAX` | Contact requests per window | Optional | Server-only | Positive integer; default 10 |
| `RATE_LIMIT_CONTACT_WINDOW_MS` | Contact window milliseconds | Optional | Server-only | Positive integer; default 60000 |

## Email notifications

| Name | Purpose | Required | Classification | Behavior |
|---|---|---|---|---|
| `EMAIL_MODE` | `preview` or `resend` | Optional | Server-only | Defaults to preview; production preview mode remains Pending, it never writes preview files |
| `EMAIL_PROVIDER_API_KEY` | Resend API key | Real delivery: yes | Server-only secret | Missing or invalid delivery configuration leaves notification Pending |
| `EMAIL_FROM` | Verified sender address | Real delivery: yes | Server-only configuration | Must be a valid email address |
| `MANAGEMENT_NOTIFICATION_EMAIL` | Approved management recipient | Real delivery: yes | Server-only configuration; personal data | Must be a valid email address |

No actual management recipient is configured or committed in this repository.

## Application configuration

| Name | Purpose | Required | Classification | Behavior |
|---|---|---|---|---|
| `APP_PUBLIC_URL` | Optional public application URL | Optional | Server-only or future use | Read by application environment helper; it is not required by the current submission routes |

## Development and production behavior

- Tests remove external credentials and set safe test values.
- Tests block unexpected external `fetch` calls.
- `.env.local` must be used only locally and is gitignored.
- `.env.example` contains placeholders only.
- The production deployment must supply isolated production-appropriate values.
- Missing production Turnstile or rate-limit configuration fails closed.
- Missing Resend configuration leaves notification status Pending and does not make a provider call.

## Placeholder `.env.example`

The repository example file contains empty values or safe development defaults. It must never be replaced with real URLs, keys, tokens or addresses.
