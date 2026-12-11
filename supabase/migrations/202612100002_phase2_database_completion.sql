begin;

-- Make fields marked optional in the Phase 2 contract nullable.
alter table public.applications
  alter column experience drop not null,
  alter column message drop not null,
  alter column preferred_call_time drop not null;

-- Preserve required-text checks only when an optional value is supplied.
alter table public.applications
  drop constraint if exists applications_experience_required,
  drop constraint if exists applications_message_required,
  drop constraint if exists applications_preferred_call_time_required;

alter table public.applications
  add constraint applications_experience_optional
    check (experience is null or char_length(btrim(experience)) > 0),
  add constraint applications_message_optional
    check (message is null or char_length(btrim(message)) > 0),
  add constraint applications_preferred_call_time_optional
    check (preferred_call_time is null or char_length(btrim(preferred_call_time)) > 0);

-- Keep optional idempotency keys non-empty and unique when supplied.
alter table public.applications
  drop constraint if exists applications_idempotency_key_required,
  add constraint applications_idempotency_key_required
    check (idempotency_key is null or char_length(btrim(idempotency_key)) > 0);

alter table public.contact_enquiries
  add column if not exists idempotency_key text;

alter table public.contact_enquiries
  drop constraint if exists contact_enquiries_idempotency_key_required,
  add constraint contact_enquiries_idempotency_key_required
    check (idempotency_key is null or char_length(btrim(idempotency_key)) > 0);

alter table public.contact_enquiries
  drop constraint if exists contact_enquiries_idempotency_key_unique;
alter table public.contact_enquiries
  add constraint contact_enquiries_idempotency_key_unique
    unique (idempotency_key);

-- Ensure RLS remains enabled and public roles cannot access private records.
alter table public.applications enable row level security;
alter table public.applications force row level security;
alter table public.contact_enquiries enable row level security;
alter table public.contact_enquiries force row level security;

revoke all on table public.applications from anon, authenticated;
revoke all on table public.contact_enquiries from anon, authenticated;

grant all on table public.applications to service_role;
grant all on table public.contact_enquiries to service_role;

commit;
