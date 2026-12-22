-- Core schema for the Rustenburg Local Municipality platform.
-- Every table lives in `public`; helpers that must bypass RLS live in `private`,
-- which is never exposed through the Data API.

create schema if not exists private;
revoke all on schema private from public;

create type public.app_role as enum (
  'super_admin', 'municipal_manager', 'communications_officer', 'hr_officer',
  'scm_officer', 'department_manager', 'customer_care_agent'
);
create type public.publish_status as enum ('draft', 'published', 'archived');
create type public.tender_status as enum ('open', 'closed', 'under_evaluation', 'awarded', 'cancelled');
create type public.complaint_status as enum ('submitted', 'received', 'assigned', 'in_progress', 'resolved', 'closed');
create type public.complaint_category as enum (
  'water', 'electricity', 'roads', 'waste', 'sewerage', 'streetlights',
  'illegal_dumping', 'municipal_property', 'other'
);
create type public.complaint_priority as enum ('low', 'normal', 'high', 'urgent');
create type public.document_category as enum (
  'annual_report', 'budget', 'adjustment_budget', 'idp', 'sdbip', 'policy', 'by_law',
  'council_document', 'public_notice', 'performance_report', 'procurement', 'strategic_plan'
);
create type public.alert_severity as enum ('information', 'planned', 'disruption', 'emergency');

-- Organisation ---------------------------------------------------------------

create table public.departments (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  name text not null check (char_length(name) between 2 and 160),
  code text not null unique check (char_length(code) between 2 and 12),
  summary text not null default '',
  functions text[] not null default '{}',
  units jsonb not null default '[]'::jsonb check (jsonb_typeof(units) = 'array'),
  head_name text,
  head_title text,
  phone text,
  email text,
  location text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null check (char_length(full_name) between 2 and 120),
  email text not null unique,
  role public.app_role not null,
  department_id uuid references public.departments (id) on delete set null,
  is_active boolean not null default true,
  must_change_password boolean not null default true,
  last_sign_in_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint department_manager_needs_department
    check (role <> 'department_manager' or department_id is not null)
);
create index profiles_department_id_idx on public.profiles (department_id);

create table public.role_permissions (
  role public.app_role not null,
  module text not null,
  can_write boolean not null default false,
  primary key (role, module)
);
comment on table public.role_permissions is
  'A row grants read access to a module; can_write adds create, update and delete.';

create table public.wards (
  number integer primary key check (number between 1 and 100),
  areas text
);

create table public.councillors (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  seat text not null check (seat in ('ward', 'proportional')),
  ward_number integer references public.wards (number) on delete set null,
  phone text,
  email text,
  needs_confirmation boolean not null default false,
  source_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint ward_seat_has_ward check (seat <> 'ward' or ward_number is not null)
);
create index councillors_ward_number_idx on public.councillors (ward_number);

create table public.leaders (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  position text not null,
  leadership_group text not null check (leadership_group in ('political', 'mayoral_committee', 'administration')),
  biography text,
  phone text,
  email text,
  image_path text,
  sort_order integer not null default 0,
  needs_confirmation boolean not null default false,
  source_url text,
  status public.publish_status not null default 'published',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Communications --------------------------------------------------------------

create table public.news (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  title text not null check (char_length(title) between 5 and 200),
  summary text not null check (char_length(summary) between 10 and 500),
  body text not null default '',
  category text not null default 'Municipal news',
  image_path text,
  image_alt text,
  is_featured boolean not null default false,
  status public.publish_status not null default 'draft',
  published_at timestamptz,
  source_url text,
  is_demo boolean not null default false,
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint published_news_has_date check (status <> 'published' or published_at is not null)
);
create index news_published_idx on public.news (published_at desc) where status = 'published';
create index news_created_by_idx on public.news (created_by);

create table public.notices (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  title text not null check (char_length(title) between 5 and 240),
  notice_number text,
  category text not null default 'General',
  summary text not null default '',
  body text not null default '',
  file_path text,
  external_url text,
  published_on date not null default current_date,
  expires_on date,
  status public.publish_status not null default 'draft',
  is_demo boolean not null default false,
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint notice_expiry_after_publication check (expires_on is null or expires_on >= published_on)
);
create index notices_published_idx on public.notices (published_on desc) where status = 'published';
create index notices_created_by_idx on public.notices (created_by);

create table public.service_alerts (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 5 and 160),
  message text not null check (char_length(message) between 10 and 1200),
  service text not null check (service in ('water', 'electricity', 'roads', 'waste', 'sewerage', 'transport', 'offices', 'other')),
  severity public.alert_severity not null default 'information',
  affected_areas text,
  starts_at timestamptz not null default now(),
  ends_at timestamptz,
  status public.publish_status not null default 'draft',
  source_url text,
  is_demo boolean not null default false,
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint alert_ends_after_start check (ends_at is null or ends_at > starts_at)
);
create index service_alerts_active_idx on public.service_alerts (starts_at desc) where status = 'published';
create index service_alerts_created_by_idx on public.service_alerts (created_by);

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  title text not null,
  summary text not null default '',
  sector text not null check (sector in ('water', 'sanitation', 'electricity', 'roads', 'transport', 'community', 'other')),
  location text,
  budget_rand numeric(14, 2) check (budget_rand >= 0),
  starts_on date,
  ends_on date,
  progress text not null default 'planned' check (progress in ('planned', 'in_progress', 'completed')),
  source_url text,
  status public.publish_status not null default 'draft',
  is_demo boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.attractions (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  name text not null,
  category text not null default 'Nature',
  summary text not null check (char_length(summary) between 10 and 400),
  description text not null default '',
  location text,
  website text,
  image_path text,
  image_alt text,
  image_credit text,
  within_municipality boolean not null default true,
  sort_order integer not null default 0,
  status public.publish_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.participation_events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  kind text not null check (kind in ('council_meeting', 'idp_forum', 'public_comment', 'community_meeting')),
  description text not null default '',
  venue text,
  starts_at timestamptz not null,
  ends_at timestamptz,
  external_url text,
  status public.publish_status not null default 'draft',
  is_demo boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index participation_events_starts_at_idx on public.participation_events (starts_at desc);

-- Supply chain ----------------------------------------------------------------

create table public.tenders (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique check (char_length(reference) between 3 and 60),
  title text not null check (char_length(title) between 5 and 400),
  description text not null default '',
  department_id uuid references public.departments (id) on delete set null,
  category text not null default 'Services' check (category in ('Services', 'Goods', 'Construction', 'Consulting', 'Quotation')),
  tender_status public.tender_status not null default 'open',
  published_on date not null default current_date,
  closing_at timestamptz not null,
  briefing_at timestamptz,
  briefing_venue text,
  briefing_compulsory boolean not null default false,
  contract_period text,
  cidb_grade text,
  submission_details text not null default '',
  contact_technical text,
  contact_scm text,
  source_url text,
  status public.publish_status not null default 'draft',
  is_demo boolean not null default false,
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint tender_closes_after_publication check ((closing_at at time zone 'Africa/Johannesburg')::date >= published_on)
);
create index tenders_closing_idx on public.tenders (closing_at) where status = 'published';
create index tenders_department_id_idx on public.tenders (department_id);
create index tenders_created_by_idx on public.tenders (created_by);

-- Careers ---------------------------------------------------------------------

create table public.vacancies (
  id uuid primary key default gen_random_uuid(),
  reference text not null check (char_length(reference) between 2 and 60),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  title text not null check (char_length(title) between 3 and 200),
  department_id uuid references public.departments (id) on delete set null,
  employment_type text not null default 'Permanent' check (employment_type in ('Permanent', 'Fixed term', 'Temporary', 'Internship', 'Learnership')),
  positions integer not null default 1 check (positions between 1 and 500),
  location text,
  description text not null default '',
  responsibilities text[] not null default '{}',
  requirements text[] not null default '{}',
  qualifications text[] not null default '{}',
  salary_text text,
  salary_authorised boolean not null default false,
  -- The only salary column the public can read. It stays empty until the salary is authorised.
  public_salary text generated always as (case when salary_authorised then salary_text end) stored,
  how_to_apply text not null default '',
  enquiries text,
  published_on date not null default current_date,
  closing_at timestamptz not null,
  source_url text,
  status public.publish_status not null default 'draft',
  is_demo boolean not null default false,
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index vacancies_closing_idx on public.vacancies (closing_at) where status = 'published';
create index vacancies_department_id_idx on public.vacancies (department_id);
create index vacancies_created_by_idx on public.vacancies (created_by);

-- Files attached to tenders and vacancies.
create table public.attachments (
  id uuid primary key default gen_random_uuid(),
  tender_id uuid references public.tenders (id) on delete cascade,
  vacancy_id uuid references public.vacancies (id) on delete cascade,
  title text not null check (char_length(title) between 2 and 200),
  file_path text,
  external_url text check (external_url ~ '^https://'),
  mime_type text,
  size_bytes bigint check (size_bytes >= 0),
  created_at timestamptz not null default now(),
  constraint attachment_has_one_parent check (num_nonnulls(tender_id, vacancy_id) = 1),
  constraint attachment_has_one_source check (num_nonnulls(file_path, external_url) = 1)
);
create index attachments_tender_id_idx on public.attachments (tender_id);
create index attachments_vacancy_id_idx on public.attachments (vacancy_id);

-- Document library ------------------------------------------------------------

create table public.documents (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  title text not null check (char_length(title) between 3 and 240),
  description text not null default '',
  category public.document_category not null,
  financial_year text check (financial_year ~ '^\d{4}/\d{2}$'),
  published_on date,
  status public.publish_status not null default 'draft',
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index documents_category_idx on public.documents (category, published_on desc nulls last) where status = 'published';
create index documents_created_by_idx on public.documents (created_by);

create table public.document_versions (
  id uuid primary key default gen_random_uuid(),
  document_id uuid not null references public.documents (id) on delete cascade,
  version integer not null check (version > 0),
  is_current boolean not null default true,
  file_path text,
  external_url text check (external_url ~ '^https://'),
  mime_type text,
  size_bytes bigint check (size_bytes >= 0),
  change_note text,
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  unique (document_id, version),
  constraint version_has_one_source check (num_nonnulls(file_path, external_url) = 1)
);
create unique index document_versions_one_current_idx on public.document_versions (document_id) where is_current;
create index document_versions_created_by_idx on public.document_versions (created_by);

-- Customer care ---------------------------------------------------------------

create table public.complaints (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  category public.complaint_category not null,
  ward_number integer references public.wards (number) on delete set null,
  location text not null check (char_length(location) between 3 and 300),
  latitude numeric(9, 6) check (latitude between -90 and 90),
  longitude numeric(9, 6) check (longitude between -180 and 180),
  description text not null check (char_length(description) between 10 and 4000),
  contact_name text not null check (char_length(contact_name) between 2 and 120),
  contact_phone text not null check (contact_phone ~ '^\+?[0-9]{9,15}$'),
  contact_email text,
  consent_at timestamptz not null default now(),
  status public.complaint_status not null default 'submitted',
  priority public.complaint_priority not null default 'normal',
  department_id uuid references public.departments (id) on delete set null,
  assigned_to uuid references public.profiles (id) on delete set null,
  resolution_details text,
  resolved_at timestamptz,
  closed_at timestamptz,
  is_demo boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint resolution_required
    check (status not in ('resolved', 'closed') or char_length(coalesce(resolution_details, '')) >= 5)
);
create index complaints_status_created_idx on public.complaints (status, created_at desc);
create index complaints_created_idx on public.complaints (created_at desc);
create index complaints_department_id_idx on public.complaints (department_id);
create index complaints_assigned_to_idx on public.complaints (assigned_to);
create index complaints_ward_number_idx on public.complaints (ward_number);

create table public.complaint_events (
  id uuid primary key default gen_random_uuid(),
  complaint_id uuid not null references public.complaints (id) on delete cascade,
  status public.complaint_status not null,
  public_message text,
  internal_summary text,
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now()
);
comment on column public.complaint_events.internal_summary is 'Never returned by the public tracking function.';
create index complaint_events_complaint_id_idx on public.complaint_events (complaint_id, created_at);
create index complaint_events_created_by_idx on public.complaint_events (created_by);

create table public.complaint_notes (
  id uuid primary key default gen_random_uuid(),
  complaint_id uuid not null references public.complaints (id) on delete cascade,
  body text not null check (char_length(body) between 2 and 4000),
  created_by uuid references public.profiles (id) on delete set null default auth.uid(),
  created_at timestamptz not null default now()
);
create index complaint_notes_complaint_id_idx on public.complaint_notes (complaint_id, created_at);
create index complaint_notes_created_by_idx on public.complaint_notes (created_by);

create table public.complaint_photos (
  id uuid primary key default gen_random_uuid(),
  complaint_id uuid not null references public.complaints (id) on delete cascade,
  file_path text not null unique,
  mime_type text not null check (mime_type in ('image/jpeg', 'image/png', 'image/webp')),
  size_bytes bigint not null check (size_bytes > 0),
  created_at timestamptz not null default now()
);
create index complaint_photos_complaint_id_idx on public.complaint_photos (complaint_id);

create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 2 and 120),
  email text not null,
  phone text,
  subject text not null check (char_length(subject) between 3 and 160),
  message text not null check (char_length(message) between 10 and 4000),
  is_handled boolean not null default false,
  created_at timestamptz not null default now()
);
create index contact_messages_created_idx on public.contact_messages (created_at desc);

-- Platform --------------------------------------------------------------------

create table public.site_settings (
  key text primary key check (key ~ '^[a-z_]+$'),
  value text not null default '',
  label text not null,
  help text,
  setting_group text not null default 'General',
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);
comment on table public.site_settings is 'Public content only. Never store secrets here.';

create table public.audit_logs (
  id bigint generated always as identity primary key,
  actor_id uuid,
  actor_name text not null default 'System',
  actor_role text,
  action text not null,
  entity text not null,
  entity_id text,
  summary text,
  changes jsonb,
  created_at timestamptz not null default now()
);
create index audit_logs_created_idx on public.audit_logs (created_at desc);
create index audit_logs_entity_idx on public.audit_logs (entity, entity_id);

create table private.rate_limits (
  bucket text not null,
  window_start timestamptz not null,
  hits integer not null default 1,
  primary key (bucket, window_start)
);

-- updated_at ------------------------------------------------------------------

create function private.touch_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end $$;

do $$
declare t text;
begin
  foreach t in array array['departments', 'profiles', 'councillors', 'leaders', 'news', 'notices',
    'service_alerts', 'projects', 'attractions', 'participation_events', 'tenders', 'vacancies',
    'documents', 'complaints', 'site_settings']
  loop
    execute format('create trigger touch_updated_at before update on public.%I for each row execute function private.touch_updated_at()', t);
  end loop;
end $$;
