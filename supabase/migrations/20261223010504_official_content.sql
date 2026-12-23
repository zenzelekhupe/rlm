-- Tables for information that used to be fixed in the code or was missing: services, facilities,
-- the contact directory, page text, figures, tourism listings and photo albums.

create table public.services (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  name text not null check (char_length(name) between 3 and 120),
  icon text not null default 'building',
  service_group text not null default 'Community',
  department_id uuid references public.departments (id) on delete set null,
  summary text not null check (char_length(summary) between 10 and 300),
  intro text not null default '',
  body text not null default '',
  contacts jsonb not null default '[]' check (jsonb_typeof(contacts) = 'array'),
  links jsonb not null default '[]' check (jsonb_typeof(links) = 'array'),
  report_category public.complaint_category,
  image_path text,
  image_alt text,
  source_url text,
  sort_order integer not null default 0,
  status public.publish_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index services_department_id_idx on public.services (department_id);

create table public.facilities (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('library', 'community_centre', 'hall', 'sport', 'pool', 'park', 'cemetery', 'waste', 'fire_station', 'office')),
  name text not null check (char_length(name) between 3 and 160),
  area text,
  address text,
  phone text,
  email text,
  hours text,
  description text not null default '',
  features text[] not null default '{}',
  facility_status text not null default 'open' check (facility_status in ('open', 'limited', 'closed', 'unknown')),
  needs_confirmation boolean not null default false,
  confirmation_note text,
  image_path text,
  image_alt text,
  source_url text,
  sort_order integer not null default 0,
  status public.publish_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index facilities_kind_idx on public.facilities (kind, sort_order);

create table public.contacts (
  id uuid primary key default gen_random_uuid(),
  topic text not null,
  name text not null check (char_length(name) between 3 and 160),
  person text,
  phone text,
  alternative_phone text,
  email text,
  hours text,
  note text,
  is_emergency boolean not null default false,
  needs_confirmation boolean not null default false,
  source_url text,
  sort_order integer not null default 0,
  status public.publish_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint contact_has_a_channel check (num_nonnulls(phone, alternative_phone, email) > 0)
);

create table public.content_sections (
  id uuid primary key default gen_random_uuid(),
  page text not null check (page ~ '^[a-z-]+$'),
  title text not null check (char_length(title) between 3 and 160),
  body text not null default '',
  image_path text,
  image_alt text,
  links jsonb not null default '[]' check (jsonb_typeof(links) = 'array'),
  source text,
  needs_confirmation boolean not null default false,
  sort_order integer not null default 0,
  status public.publish_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (page, title)
);

create table public.statistics (
  id uuid primary key default gen_random_uuid(),
  topic text not null,
  label text not null check (char_length(label) between 2 and 200),
  value text not null check (char_length(value) between 1 and 80),
  -- Set only for figures that are drawn as bars.
  amount numeric(14, 2) check (amount >= 0),
  note text,
  source text,
  needs_confirmation boolean not null default false,
  sort_order integer not null default 0,
  status public.publish_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (topic, label)
);

create table public.tourism_listings (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('accommodation', 'tour_operator', 'information')),
  name text not null check (char_length(name) between 3 and 160),
  description text not null default '',
  location text,
  phone text,
  email text,
  website text check (website ~ '^https?://'),
  needs_confirmation boolean not null default false,
  source_url text,
  sort_order integer not null default 0,
  status public.publish_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (kind, name)
);

create table public.photos (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 3 and 160),
  album text not null,
  image_path text not null,
  image_alt text not null check (char_length(image_alt) between 10 and 300),
  width integer check (width > 0),
  height integer check (height > 0),
  credit text,
  source_url text,
  rights_confirmed boolean not null default false,
  sort_order integer not null default 0,
  status public.publish_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index photos_album_idx on public.photos (album, sort_order);

-- Additions to existing tables ------------------------------------------------

-- The admin area addresses records by id.
alter table public.wards add column id uuid not null unique default gen_random_uuid();
alter table public.councillors add column party text, add column confirmation_note text;
alter table public.leaders add column department_id uuid references public.departments (id) on delete set null,
  add column confirmation_note text;
create index leaders_department_id_idx on public.leaders (department_id);
alter table public.departments add column description text not null default '', add column image_path text, add column image_alt text;
alter table public.documents add column source_title text;
alter table public.projects add column ward_number integer, add column financial_year text;
create index documents_title_idx on public.documents (title);

alter table public.participation_events drop constraint participation_events_kind_check;
alter table public.participation_events add constraint participation_events_kind_check
  check (kind in ('council_meeting', 'idp_forum', 'public_comment', 'community_meeting', 'municipal_event'));

-- Access ----------------------------------------------------------------------

insert into public.role_permissions (role, module, can_write) values
  ('super_admin', 'pages', true), ('communications_officer', 'pages', true), ('municipal_manager', 'pages', true);

do $$
declare spec record;
begin
  for spec in
    select * from (values ('services', 'pages'), ('facilities', 'pages'), ('contacts', 'pages'), ('content_sections', 'pages'),
      ('statistics', 'pages'), ('photos', 'pages'), ('tourism_listings', 'tourism')) as s(tbl, module)
  loop
    execute format('alter table public.%I enable row level security', spec.tbl);
    execute format('revoke all on public.%I from anon, authenticated', spec.tbl);
    execute format('grant select on public.%I to anon', spec.tbl);
    execute format('grant select, insert, update, delete on public.%I to authenticated, service_role', spec.tbl);
    execute format('create policy "Public reads published" on public.%I for select to anon using (status = ''published'')', spec.tbl);
    execute format('create policy "Staff read" on public.%I for select to authenticated using (status = ''published'' or (select private.can(%L)))', spec.tbl, spec.module);
    execute format('create policy "Staff create" on public.%I for insert to authenticated with check ((select private.can(%L, true)))', spec.tbl, spec.module);
    execute format('create policy "Staff update" on public.%I for update to authenticated using ((select private.can(%L, true))) with check ((select private.can(%L, true)))', spec.tbl, spec.module, spec.module);
    execute format('create policy "Staff delete" on public.%I for delete to authenticated using ((select private.can(%L, true)))', spec.tbl, spec.module);
    execute format('create trigger touch_updated_at before update on public.%I for each row execute function private.touch_updated_at()', spec.tbl);
    execute format('create trigger write_audit after insert or update or delete on public.%I for each row execute function private.write_audit()', spec.tbl);
  end loop;
end $$;

create or replace function private.can_write_file(p_bucket text, p_name text) returns boolean
language sql stable security definer set search_path = '' as $$
  select case
    when p_bucket = 'media' then
      case split_part(p_name, '/', 1)
        when 'news' then private.can('news', true)
        when 'tourism' then private.can('tourism', true)
        when 'leadership' then private.can('leadership', true)
        when 'pages' then private.can('pages', true)
        when 'departments' then private.can('departments', true)
        else false end
    when p_bucket = 'documents' then
      case split_part(p_name, '/', 1)
        when 'library' then private.can('documents', true)
        when 'notices' then private.can('notices', true)
        when 'tenders' then private.can('tenders', true)
        when 'vacancies' then private.can('vacancies', true)
        else false end
    else false end;
$$;

-- Search ----------------------------------------------------------------------

create or replace function public.search_site(p_query text, p_limit integer default 40)
returns table (kind text, title text, summary text, href text, dated date, rank real)
language sql stable security invoker set search_path = '' as $$
  with q as (select websearch_to_tsquery('english', left(p_query, 120)) as ts, '%' || replace(replace(left(p_query, 120), '%', ''), '_', '\_') || '%' as pattern),
  items as (
    select 'Service' as kind, s.name as title, s.summary, '/services/' || s.slug as href, null::date as dated, s.intro || ' ' || s.body as extra, 0.6 as weight from public.services s where s.status = 'published'
    union all select 'News', n.title, n.summary, '/news/' || n.slug, n.published_at::date, n.body, 0.2 from public.news n where n.status = 'published'
    union all select 'Notice', n.title, n.summary, '/notices/' || n.slug, n.published_on, n.body, 0.2 from public.notices n where n.status = 'published'
    union all select 'Tender', t.title, t.reference, '/tenders/' || t.id, t.published_on, t.description || ' ' || t.reference, 0.2 from public.tenders t where t.status = 'published'
    union all select 'Vacancy', v.title, v.reference, '/vacancies/' || v.slug, v.published_on, v.description || ' ' || v.reference, 0.2 from public.vacancies v where v.status = 'published'
    union all select case when d.category in ('tender_advert', 'quotation', 'opening_register', 'bid_award') then 'Tender archive' else 'Document' end,
      d.title, d.description, '/documents/' || d.slug, d.published_on, replace(d.category::text, '_', ' ') || ' ' || coalesce(d.financial_year, '') || ' ' || coalesce(d.source_title, ''),
      case when d.category in ('tender_advert', 'quotation', 'opening_register', 'bid_award') then -0.4 else 0 end from public.documents d where d.status = 'published'
    union all select 'Department', d.name, d.summary, '/departments/' || d.slug, null, array_to_string(d.functions, ' ') || ' ' || d.units::text || ' ' || d.description, 0.4 from public.departments d where d.is_active
    union all select 'Facility', f.name, concat_ws(', ', f.address, f.phone), '/facilities?kind=' || f.kind, null, concat_ws(' ', f.area, f.description, replace(f.kind, '_', ' ')), 0.3 from public.facilities f where f.status = 'published'
    union all select 'Contact', c.name, concat_ws(', ', c.phone, c.email), '/contact/directory?topic=' || replace(replace(c.topic, '&', '%26'), ' ', '+'), null, concat_ws(' ', c.topic, c.note), 0.3 from public.contacts c where c.status = 'published'
    union all select 'Councillor', c.full_name, case when c.ward_number is null then 'Proportional representation councillor' else 'Ward ' || c.ward_number || ' councillor' end, '/about/council?q=' || replace(c.full_name, ' ', '+'), null, coalesce(w.areas, ''), 0.1 from public.councillors c left join public.wards w on w.number = c.ward_number
    union all select 'Leadership', l.full_name, l.position, case when l.leadership_group = 'administration' then '/about/municipal-manager' else '/about/leadership' end, null, coalesce(l.biography, ''), 0.3 from public.leaders l where l.status = 'published'
    union all select 'Project', p.title, p.summary, '/projects', null, coalesce(p.location, ''), 0 from public.projects p where p.status = 'published'
    union all select 'Attraction', a.name, a.summary, '/tourism/' || a.slug, null, a.description, 0.2 from public.attractions a where a.status = 'published'
    union all select 'Visitor information', l.name, concat_ws(', ', l.location, l.phone), '/tourism/plan-your-visit?kind=' || l.kind, null, l.description, 0 from public.tourism_listings l where l.status = 'published'
  )
  select i.kind, i.title, i.summary, i.href, i.dated,
    (ts_rank(setweight(to_tsvector('english', i.title), 'A') || setweight(to_tsvector('english', coalesce(i.summary, '')), 'B') || to_tsvector('english', i.extra), q.ts)
      + case when i.title ilike q.pattern then 0.5 else 0 end + i.weight)::real as rank
  from items i, q
  where to_tsvector('english', i.title || ' ' || coalesce(i.summary, '') || ' ' || i.extra) @@ q.ts
     or i.title ilike q.pattern or i.extra ilike q.pattern
  order by rank desc, i.dated desc nulls last
  limit least(p_limit, 100);
$$;

-- Number of published documents per category and year. The API returns at most 1 000 rows,
-- so the website cannot count the library by reading it.
create or replace function public.document_counts()
returns table (category public.document_category, year integer, total bigint)
language sql stable security invoker set search_path = '' as $$
  select d.category, coalesce(left(d.financial_year, 4)::integer, extract(year from d.published_on)::integer), count(*)
  from public.documents d where d.status = 'published' group by 1, 2;
$$;
grant execute on function public.document_counts() to anon, authenticated, service_role;
