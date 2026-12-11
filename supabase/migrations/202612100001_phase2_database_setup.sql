begin;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  application_ref text not null,
  status text not null default 'New',
  possible_duplicate boolean not null default false,
  idempotency_key text,

  full_name text not null,
  mobile text not null,
  whatsapp text,
  email text not null,
  city text not null,
  state text not null,
  age integer not null,

  guardian_name text,
  guardian_mobile text,

  preferred_discipline text not null,
  other_interests text,
  preferred_language text not null,
  accommodation text not null,

  qualification text not null,
  experience text not null,
  message text not null,
  preferred_call_time text not null,

  consent boolean not null,
  consent_timestamp timestamptz not null,
  policy_version text not null,

  notification_status text not null default 'Pending',
  notification_sent_at timestamptz,
  notification_error text,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint applications_application_ref_unique unique (application_ref),
  constraint applications_idempotency_key_unique unique (idempotency_key),

  constraint applications_application_ref_required
    check (char_length(btrim(application_ref)) > 0),
  constraint applications_full_name_required
    check (char_length(btrim(full_name)) > 0),
  constraint applications_mobile_required
    check (char_length(btrim(mobile)) > 0),
  constraint applications_email_required
    check (char_length(btrim(email)) > 0),
  constraint applications_city_required
    check (char_length(btrim(city)) > 0),
  constraint applications_state_required
    check (char_length(btrim(state)) > 0),
  constraint applications_age_valid
    check (age between 1 and 120),
  constraint applications_guardian_required_under_18
    check (
      age >= 18
      or (
        guardian_name is not null
        and char_length(btrim(guardian_name)) > 0
        and guardian_mobile is not null
        and char_length(btrim(guardian_mobile)) > 0
      )
    ),
  constraint applications_discipline_allowed
    check (preferred_discipline in (
      'Film / Movie Direction',
      'Latest AI Video and Audio Editing / Creations',
      'Acting / Modelling',
      'Cine Music Composing / BGM Technologies',
      'Dancing / Stunts',
      'Movie Editing, Computer Graphics and Animation',
      'Ad Film Creations',
      'Creating New Movie Concepts',
      'Traditional, Modern and Contemporary Dancing',
      'Web Series / TV Serial Productions'
    )),
  constraint applications_preferred_language_required
    check (char_length(btrim(preferred_language)) > 0),
  constraint applications_accommodation_allowed
    check (accommodation in ('Yes', 'No', 'Not sure')),
  constraint applications_qualification_required
    check (char_length(btrim(qualification)) > 0),
  constraint applications_experience_required
    check (char_length(btrim(experience)) > 0),
  constraint applications_message_required
    check (char_length(btrim(message)) > 0),
  constraint applications_preferred_call_time_required
    check (char_length(btrim(preferred_call_time)) > 0),
  constraint applications_consent_true
    check (consent = true),
  constraint applications_consent_timestamp_required
    check (consent_timestamp is not null),
  constraint applications_policy_version_required
    check (char_length(btrim(policy_version)) > 0),
  constraint applications_status_allowed
    check (status in (
      'New',
      'Contact Pending',
      'Contacted',
      'Counselling Scheduled',
      'Follow-up',
      'Closed',
      'Withdrawn'
    )),
  constraint applications_notification_status_allowed
    check (notification_status in ('Pending', 'Sent', 'Failed')),
  constraint applications_notification_sent_consistency
    check (
      (notification_status = 'Sent' and notification_sent_at is not null)
      or (notification_status <> 'Sent' and notification_sent_at is null)
    )
);

create table if not exists public.contact_enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  mobile text not null,
  email text not null,
  message text not null,

  notification_status text not null default 'Pending',
  notification_sent_at timestamptz,
  notification_error text,

  created_at timestamptz not null default now(),

  constraint contact_enquiries_name_required
    check (char_length(btrim(name)) > 0),
  constraint contact_enquiries_mobile_required
    check (char_length(btrim(mobile)) > 0),
  constraint contact_enquiries_email_required
    check (char_length(btrim(email)) > 0),
  constraint contact_enquiries_message_required
    check (char_length(btrim(message)) > 0),
  constraint contact_enquiries_notification_status_allowed
    check (notification_status in ('Pending', 'Sent', 'Failed')),
  constraint contact_enquiries_notification_sent_consistency
    check (
      (notification_status = 'Sent' and notification_sent_at is not null)
      or (notification_status <> 'Sent' and notification_sent_at is null)
    )
);

drop trigger if exists applications_set_updated_at on public.applications;
create trigger applications_set_updated_at
before update on public.applications
for each row
execute function public.set_updated_at();

create index if not exists applications_mobile_idx
  on public.applications (mobile);
create index if not exists applications_email_idx
  on public.applications (email);
create index if not exists applications_status_idx
  on public.applications (status);
create index if not exists applications_created_at_idx
  on public.applications (created_at desc);

create index if not exists contact_enquiries_created_at_idx
  on public.contact_enquiries (created_at desc);
create index if not exists contact_enquiries_mobile_idx
  on public.contact_enquiries (mobile);
create index if not exists contact_enquiries_email_idx
  on public.contact_enquiries (email);

alter table public.applications enable row level security;
alter table public.applications force row level security;

alter table public.contact_enquiries enable row level security;
alter table public.contact_enquiries force row level security;

revoke all on table public.applications from anon, authenticated;
revoke all on table public.contact_enquiries from anon, authenticated;

grant all on table public.applications to service_role;
grant all on table public.contact_enquiries to service_role;

commit;
