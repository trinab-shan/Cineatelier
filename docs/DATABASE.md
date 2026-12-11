# Database Setup — Phase 2

## Architecture

Supabase PostgreSQL is the database used by the existing Next.js application. Phase 2 creates only the two planned public-domain tables and database protections:

- `public.applications`
- `public.contact_enquiries`

No API Route Handlers, authentication, email delivery or application services are implemented in this phase.

The privileged secret key is used only by trusted server-side code through `src/backend/database/supabase.ts`. Browser and public clients must not receive it.

## Migration

The migration files:

- `supabase/migrations/202612100001_phase2_database_setup.sql`
- `supabase/migrations/202612100002_phase2_database_completion.sql`

The first migration:

- creates both tables if absent
- creates primary keys and constraints
- creates indexes
- creates the `updated_at` trigger for applications
- enables and forces RLS
- revokes table access from `anon` and `authenticated`
- grants privileged access to `service_role`

The completion migration:

- makes `experience`, `message`, and `preferred_call_time` nullable
- replaces required-only checks for those fields with optional non-empty checks
- adds `idempotency_key` and its unique constraint to `contact_enquiries`
- verifies RLS and public-role privilege restrictions

The migrations do not drop tables or delete records. They are intended to be safe against existing data and should be applied in filename order.

## Applications table

Table: `public.applications`

| Column | Type | Requirements |
|---|---|---|
| `id` | `uuid` | Primary key, database generated |
| `application_ref` | `text` | Not null, unique, non-empty |
| `status` | `text` | Not null, approved status, default `New` |
| `possible_duplicate` | `boolean` | Not null, default `false` |
| `idempotency_key` | `text` | Nullable, unique when present |
| `full_name` | `text` | Required, non-empty |
| `mobile` | `text` | Required, non-empty |
| `whatsapp` | `text` | Optional |
| `email` | `text` | Required, non-empty |
| `city` | `text` | Required, non-empty |
| `state` | `text` | Required, non-empty |
| `age` | `integer` | Between 1 and 120 |
| `guardian_name` | `text` | Required when age is under 18 |
| `guardian_mobile` | `text` | Required when age is under 18 |
| `preferred_discipline` | `text` | Required approved discipline |
| `other_interests` | `text` | Optional |
| `preferred_language` | `text` | Required flexible text value |
| `accommodation` | `text` | `Yes`, `No`, or `Not sure` |
| `qualification` | `text` | Required, non-empty |
| `experience` | `text` | Optional; non-empty if supplied |
| `message` | `text` | Optional; non-empty if supplied |
| `preferred_call_time` | `text` | Optional; non-empty if supplied |
| `consent` | `boolean` | Must be true |
| `consent_timestamp` | `timestamptz` | Required |
| `policy_version` | `text` | Required, non-empty |
| `notification_status` | `text` | `Pending`, `Sent`, or `Failed`; default `Pending` |
| `notification_sent_at` | `timestamptz` | Required for `Sent`, otherwise null |
| `notification_error` | `text` | Optional operational error summary |
| `created_at` | `timestamptz` | UTC database default |
| `updated_at` | `timestamptz` | UTC database default and update trigger |

### Approved disciplines

- Film / Movie Direction
- Latest AI Video and Audio Editing / Creations
- Acting / Modelling
- Cine Music Composing / BGM Technologies
- Dancing / Stunts
- Movie Editing, Computer Graphics and Animation
- Ad Film Creations
- Creating New Movie Concepts
- Traditional, Modern and Contemporary Dancing
- Web Series / TV Serial Productions

Languages and call-time values remain flexible text fields until approved lists are confirmed.

### Application statuses

- `New`
- `Contact Pending`
- `Contacted`
- `Counselling Scheduled`
- `Follow-up`
- `Closed`
- `Withdrawn`

The default is `New`.

## Contact enquiries table

Table: `public.contact_enquiries`

| Column | Type | Requirements |
|---|---|---|
| `id` | `uuid` | Primary key, database generated |
| `name` | `text` | Required, non-empty |
| `mobile` | `text` | Required, non-empty |
| `email` | `text` | Required, non-empty |
| `message` | `text` | Required, non-empty |
| `idempotency_key` | `text` | Nullable, unique when present |
| `notification_status` | `text` | `Pending`, `Sent`, or `Failed`; default `Pending` |
| `notification_sent_at` | `timestamptz` | Required for `Sent`, otherwise null |
| `notification_error` | `text` | Optional operational error summary |
| `created_at` | `timestamptz` | UTC database default |

## Constraints and indexes

Applications constraints include:

- unique application reference
- unique non-null idempotency key
- valid age range
- guardian details for applicants under 18
- approved discipline values
- approved accommodation values
- affirmative consent
- approved status values
- approved notification status values

Contact constraints include required non-empty text fields and notification status consistency.

Indexes:

- applications: mobile, email, status, descending created timestamp
- contact enquiries: mobile, email, descending created timestamp

## Row Level Security

RLS is enabled and forced on both tables. No anonymous or authenticated SELECT, INSERT, UPDATE or DELETE policy is created.

Privileges are revoked from `anon` and `authenticated`. The `service_role` is granted table access for trusted server-side operations.

The migration itself does not expose applicant or enquiry records through the public Data API.

## Migration application

Recommended CLI workflow after linking and authenticating:

```powershell
npx supabase link --project-ref <project-ref>
npx supabase db push
npx supabase migration list
```

Do not place a project reference, access token or database password in source code.

Migration application and remote verification are deployment actions and remain deferred. This Phase 7 documentation pass performs no database operations.

## Remote verification status

Live remote database verification is deferred. The migration files themselves and local static/mock tests are documented, but no live RLS metadata, remote write, uniqueness or end-to-end persistence result is claimed by Phase 7.

Do not use a production-intended project for test inserts. Use an isolated local or test project only after its environment is explicitly selected.

## Remote migration status

The repository contains the migration filenames and implementation. Applying migrations to any environment is a deployment action and is not performed by this documentation phase.

## Synthetic testing

Testing should use synthetic names and values only, then remove all test rows using a server-side privileged transaction or dedicated test project.

No real student or contact personal data should be inserted.

## Phase 3 API database usage

`POST /api/applications` writes to `public.applications` using the privileged server-side Supabase client. Server-controlled fields include `application_ref`, `consent_timestamp`, `policy_version`, `status`, `possible_duplicate`, `idempotency_key`, and `notification_status`. Database-generated UUID and timestamps remain database-controlled.

`POST /api/contact` writes to `public.contact_enquiries` using the same privileged client. It stores `name`, `mobile`, normalized lowercase `email`, `message`, `idempotency_key`, and the initial `Pending` notification status.

Idempotency uses the existing unique nullable columns. A repeated key retrieves the existing result and does not insert a second row. Application references are generated in the service and retried on unique-reference collisions.

Possible duplicate detection compares the normalized mobile and a 24-hour creation window. It sets `possible_duplicate` only and never rejects the valid submission.

No public read, update, or delete operations are implemented. RLS and revoked public privileges remain in force.

## Phase 4 submission protection

Phase 4 does not alter migrations or database objects. The existing unique constraints, RLS, forced RLS, and public-role revocations remain unchanged.

CAPTCHA tokens and honeypot values are not inserted into Supabase. Only existing approved application or enquiry columns are submitted to the database.

Idempotency remains database-backed through `applications.idempotency_key` and `contact_enquiries.idempotency_key`. Security verification occurs before service/database persistence. Phase 3 live persistence verification remains deferred.

## Phase 5 notification status tracking

Application and contact submissions retain the existing notification columns:

- `Pending`: saved in local preview mode, not yet attempted, or awaiting production configuration.
- `Sent`: Resend accepted the real delivery attempt and the status update succeeded.
- `Failed`: a real Resend attempt failed or was rejected.

`notification_sent_at` is set only for `Sent`. `notification_error` contains only a safe short diagnostic, never credentials or provider payloads.

Notification delivery occurs only after successful new-row insertion. Idempotent repeats do not insert or notify again. Preview output does not mark notifications as sent.

Existing migrations, constraints, RLS, public-role revocations and table objects are unchanged.

## Phase 6 database and RLS verification

Migration static verification passes for both tables: unique application reference/idempotency constraints, contact idempotency uniqueness, RLS enablement and forcing, public privilege revocation and service-role grants are present.

Mocked database tests cover insert success, insert failure, lookup failure, unique-key conflict recovery and notification status update failure. Live API-to-Supabase persistence was not executed because no isolated local/test Supabase database or explicitly approved disposable test project is configured. Live remote writes and destructive cleanup were not performed.

No migration, schema object, RLS policy or existing record was changed during Phase 6.
