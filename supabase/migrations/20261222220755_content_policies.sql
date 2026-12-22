-- Row Level Security. Visitors (anon) read published content only. Staff read and write
-- according to role_permissions. Writes by residents go through the server, never the Data API.

do $$
declare t text;
begin
  for t in select tablename from pg_tables where schemaname = 'public' loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
    execute format('grant select, insert, update, delete on public.%I to service_role', t);
  end loop;
end $$;
alter table private.rate_limits enable row level security;
revoke update, delete, truncate on public.audit_logs from service_role;

-- Published content: one read policy per role plus one policy per write action.
do $$
declare
  spec record;
  visible text;
begin
  for spec in
    select * from (values
      ('news', 'news', 'status = ''published'' and published_at <= now()'),
      ('notices', 'notices', 'status = ''published'' and published_on <= (now() at time zone ''Africa/Johannesburg'')::date'),
      ('service_alerts', 'alerts', 'status = ''published'''),
      ('projects', 'projects', 'status = ''published'''),
      ('attractions', 'tourism', 'status = ''published'''),
      ('participation_events', 'participation', 'status = ''published'''),
      ('tenders', 'tenders', 'status = ''published'' and published_on <= (now() at time zone ''Africa/Johannesburg'')::date'),
      ('vacancies', 'vacancies', 'status = ''published'' and published_on <= (now() at time zone ''Africa/Johannesburg'')::date'),
      ('documents', 'documents', 'status = ''published'''),
      ('leaders', 'leadership', 'status = ''published'''),
      ('councillors', 'leadership', 'true')
    ) as s(tbl, module, visible)
  loop
    execute format('grant select on public.%I to anon', spec.tbl);
    execute format('grant select, insert, update, delete on public.%I to authenticated', spec.tbl);
    execute format('create policy "Public reads published" on public.%I for select to anon using (%s)', spec.tbl, spec.visible);
    execute format('create policy "Staff read" on public.%I for select to authenticated using ((%s) or (select private.can(%L)))', spec.tbl, spec.visible, spec.module);
    execute format('create policy "Staff create" on public.%I for insert to authenticated with check ((select private.can(%L, true)))', spec.tbl, spec.module);
    execute format('create policy "Staff update" on public.%I for update to authenticated using ((select private.can(%L, true))) with check ((select private.can(%L, true)))', spec.tbl, spec.module, spec.module);
    execute format('create policy "Staff delete" on public.%I for delete to authenticated using ((select private.can(%L, true)))', spec.tbl, spec.module);
  end loop;
end $$;

-- A salary that has not been authorised must not leave the database.
revoke select on public.vacancies from anon;
grant select (id, reference, slug, title, department_id, employment_type, positions, location, description,
  responsibilities, requirements, qualifications, public_salary, how_to_apply, enquiries, published_on,
  closing_at, source_url, status, is_demo, updated_at) on public.vacancies to anon;

-- Tender and vacancy files follow their parent.
grant select on public.attachments to anon;
grant select, insert, update, delete on public.attachments to authenticated;
create policy "Public reads files of visible records" on public.attachments for select to anon, authenticated
  using (exists (select 1 from public.tenders t where t.id = tender_id)
      or exists (select 1 from public.vacancies v where v.id = vacancy_id));
create policy "Staff create" on public.attachments for insert to authenticated
  with check ((tender_id is not null and (select private.can('tenders', true)))
           or (vacancy_id is not null and (select private.can('vacancies', true))));
create policy "Staff update" on public.attachments for update to authenticated
  using ((tender_id is not null and (select private.can('tenders', true)))
      or (vacancy_id is not null and (select private.can('vacancies', true))))
  with check ((tender_id is not null and (select private.can('tenders', true)))
           or (vacancy_id is not null and (select private.can('vacancies', true))));
create policy "Staff delete" on public.attachments for delete to authenticated
  using ((tender_id is not null and (select private.can('tenders', true)))
      or (vacancy_id is not null and (select private.can('vacancies', true))));

-- The public sees the current version only; staff see the full history.
grant select on public.document_versions to anon;
grant select, insert, update, delete on public.document_versions to authenticated;
create policy "Public reads current version" on public.document_versions for select to anon
  using (is_current and exists (select 1 from public.documents d where d.id = document_id));
create policy "Staff read" on public.document_versions for select to authenticated
  using ((is_current and exists (select 1 from public.documents d where d.id = document_id))
      or (select private.can('documents')));
create policy "Staff create" on public.document_versions for insert to authenticated with check ((select private.can('documents', true)));
create policy "Staff update" on public.document_versions for update to authenticated
  using ((select private.can('documents', true))) with check ((select private.can('documents', true)));
create policy "Staff delete" on public.document_versions for delete to authenticated using ((select private.can('documents', true)));

-- Departments: a department manager may edit only their own.
grant select on public.departments, public.wards, public.site_settings to anon;
grant select, insert, update, delete on public.departments, public.wards to authenticated;
grant select, update on public.site_settings to authenticated;
create policy "Everyone reads active departments" on public.departments for select to anon using (is_active);
create policy "Staff read" on public.departments for select to authenticated using (is_active or (select private.can('departments')));
create policy "Staff create" on public.departments for insert to authenticated
  with check ((select private.can('departments', true)) and (select private.current_role()) <> 'department_manager');
create policy "Staff update" on public.departments for update to authenticated
  using ((select private.can('departments', true))
    and ((select private.current_role()) <> 'department_manager' or id = (select private.current_department())))
  with check ((select private.can('departments', true))
    and ((select private.current_role()) <> 'department_manager' or id = (select private.current_department())));
create policy "Staff delete" on public.departments for delete to authenticated
  using ((select private.can('departments', true)) and (select private.current_role()) <> 'department_manager');

create policy "Everyone reads wards" on public.wards for select to anon, authenticated using (true);
create policy "Staff create" on public.wards for insert to authenticated with check ((select private.can('leadership', true)));
create policy "Staff update" on public.wards for update to authenticated
  using ((select private.can('leadership', true))) with check ((select private.can('leadership', true)));

create policy "Everyone reads settings" on public.site_settings for select to anon, authenticated using (true);
create policy "Administrators update" on public.site_settings for update to authenticated
  using ((select private.can('settings', true))) with check ((select private.can('settings', true)));

-- Staff accounts. Creation, role changes and deactivation run on the server after a
-- users/write check, so there is no insert, update or delete policy here.
grant select on public.profiles, public.role_permissions to authenticated;
create policy "Staff read own profile" on public.profiles for select to authenticated
  using (id = (select auth.uid()) or (select private.can('users')) or (select private.can('complaints')));
create policy "Staff read permissions" on public.role_permissions for select to authenticated
  using ((select private.current_role()) is not null);

-- Complaints: department managers are confined to their own department.
grant select, update, delete on public.complaints to authenticated;
create policy "Staff read" on public.complaints for select to authenticated
  using ((select private.can('complaints'))
    and ((select private.current_role()) <> 'department_manager' or department_id = (select private.current_department())));
create policy "Staff update" on public.complaints for update to authenticated
  using ((select private.can('complaints', true))
    and ((select private.current_role()) <> 'department_manager' or department_id = (select private.current_department())))
  with check ((select private.can('complaints', true))
    and ((select private.current_role()) <> 'department_manager' or department_id = (select private.current_department())));
create policy "Super administrators delete" on public.complaints for delete to authenticated
  using ((select private.current_role()) = 'super_admin');

-- Child rows inherit the visibility of the complaint they belong to.
grant select on public.complaint_events, public.complaint_photos to authenticated;
grant select, insert on public.complaint_notes to authenticated;
create policy "Staff read" on public.complaint_events for select to authenticated
  using (exists (select 1 from public.complaints c where c.id = complaint_id));
create policy "Staff read" on public.complaint_photos for select to authenticated
  using (exists (select 1 from public.complaints c where c.id = complaint_id));
create policy "Staff read" on public.complaint_notes for select to authenticated
  using (exists (select 1 from public.complaints c where c.id = complaint_id));
create policy "Staff create" on public.complaint_notes for insert to authenticated
  with check ((select private.can('complaints', true)) and created_by = (select auth.uid())
    and exists (select 1 from public.complaints c where c.id = complaint_id));

grant select, update, delete on public.contact_messages to authenticated;
create policy "Staff read" on public.contact_messages for select to authenticated using ((select private.can('messages')));
create policy "Staff update" on public.contact_messages for update to authenticated
  using ((select private.can('messages', true))) with check ((select private.can('messages', true)));
create policy "Staff delete" on public.contact_messages for delete to authenticated using ((select private.can('messages', true)));

grant select on public.audit_logs to authenticated;
create policy "Auditors read" on public.audit_logs for select to authenticated using ((select private.can('audit')));

-- Site search over published content. SECURITY INVOKER keeps RLS in force.
create function public.search_site(p_query text, p_limit integer default 40)
returns table (kind text, title text, summary text, href text, dated date, rank real)
language sql stable security invoker set search_path = '' as $$
  with q as (select websearch_to_tsquery('english', left(p_query, 120)) as ts, '%' || replace(replace(left(p_query, 120), '%', ''), '_', '\_') || '%' as pattern),
  items as (
    select 'News' as kind, n.title, n.summary, '/news/' || n.slug as href, n.published_at::date as dated, n.body as extra from public.news n where n.status = 'published'
    union all select 'Notice', n.title, n.summary, '/notices/' || n.slug, n.published_on, n.body from public.notices n where n.status = 'published'
    union all select 'Tender', t.title, t.reference, '/tenders/' || t.id, t.published_on, t.description || ' ' || t.reference from public.tenders t where t.status = 'published'
    union all select 'Vacancy', v.title, v.reference, '/vacancies/' || v.slug, v.published_on, v.description || ' ' || v.reference from public.vacancies v where v.status = 'published'
    union all select 'Document', d.title, d.description, '/documents/' || d.slug, d.published_on, replace(d.category::text, '_', ' ') || ' ' || coalesce(d.financial_year, '') from public.documents d where d.status = 'published'
    union all select 'Department', d.name, d.summary, '/departments/' || d.slug, null, array_to_string(d.functions, ' ') || ' ' || d.units::text from public.departments d where d.is_active
    union all select 'Attraction', a.name, a.summary, '/tourism/' || a.slug, null, a.description from public.attractions a where a.status = 'published'
  )
  select i.kind, i.title, i.summary, i.href, i.dated,
    (ts_rank(setweight(to_tsvector('english', i.title), 'A') || setweight(to_tsvector('english', coalesce(i.summary, '')), 'B') || to_tsvector('english', i.extra), q.ts)
      + case when i.title ilike q.pattern then 0.5 else 0 end)::real as rank
  from items i, q
  where to_tsvector('english', i.title || ' ' || coalesce(i.summary, '') || ' ' || i.extra) @@ q.ts
     or i.title ilike q.pattern or i.extra ilike q.pattern
  order by rank desc, i.dated desc nulls last
  limit least(p_limit, 100);
$$;
revoke execute on function public.search_site(text, integer) from public;
grant execute on function public.search_site(text, integer) to anon, authenticated;

-- Staff functions. SECURITY INVOKER: the caller's own policies decide what they can touch.

create function public.add_document_version(
  p_document_id uuid, p_file_path text, p_mime_type text, p_size_bytes bigint, p_change_note text
) returns integer
language plpgsql security invoker set search_path = '' as $$
declare
  next_version integer;
begin
  perform 1 from public.documents where id = p_document_id for update;
  if not found then raise exception 'Document not found, or you do not have access to it'; end if;
  select coalesce(max(version), 0) + 1 into next_version from public.document_versions where document_id = p_document_id;
  update public.document_versions set is_current = false where document_id = p_document_id and is_current;
  insert into public.document_versions (document_id, version, file_path, mime_type, size_bytes, change_note, created_by)
  values (p_document_id, next_version, p_file_path, p_mime_type, p_size_bytes, nullif(trim(p_change_note), ''), auth.uid());
  return next_version;
end $$;

create function public.restore_document_version(p_version_id uuid) returns void
language plpgsql security invoker set search_path = '' as $$
declare
  parent uuid;
begin
  select document_id into parent from public.document_versions where id = p_version_id;
  if parent is null then raise exception 'Version not found, or you do not have access to it'; end if;
  perform 1 from public.documents where id = parent for update;
  update public.document_versions set is_current = false where document_id = parent and is_current;
  update public.document_versions set is_current = true where id = p_version_id;
end $$;

-- Totals for the dashboard and reports. Department managers get their own department only.
create function public.complaint_report(p_from date, p_to date) returns jsonb
language sql stable security invoker set search_path = '' as $$
  with c as (
    select * from public.complaints
    where created_at >= (p_from::timestamp at time zone 'Africa/Johannesburg')
      and created_at < ((p_to + 1)::timestamp at time zone 'Africa/Johannesburg')
  )
  select jsonb_build_object(
    'total', (select count(*) from c),
    'open', (select count(*) from c where status not in ('resolved', 'closed')),
    'resolved', (select count(*) from c where status in ('resolved', 'closed')),
    'unassigned', (select count(*) from c where assigned_to is null and status not in ('resolved', 'closed')),
    'urgent', (select count(*) from c where priority in ('high', 'urgent') and status not in ('resolved', 'closed')),
    'median_days', (select round((percentile_cont(0.5) within group (order by extract(epoch from resolved_at - created_at) / 86400))::numeric, 1) from c where resolved_at is not null),
    'by_status', (select coalesce(jsonb_object_agg(status, n), '{}') from (select status, count(*) n from c group by status) x),
    'by_category', (select coalesce(jsonb_object_agg(category, n), '{}') from (select category, count(*) n from c group by category) x),
    'by_department', (select coalesce(jsonb_agg(jsonb_build_object('name', name, 'total', total, 'open', open) order by total desc), '[]')
      from (select coalesce(d.name, 'Not assigned') as name, count(*) as total, count(*) filter (where c.status not in ('resolved', 'closed')) as open
            from c left join public.departments d on d.id = c.department_id group by 1) x),
    'by_ward', (select coalesce(jsonb_agg(jsonb_build_object('ward', ward_number, 'total', total) order by total desc, ward_number), '[]')
      from (select ward_number, count(*) as total from c where ward_number is not null group by ward_number order by total desc, ward_number limit 10) x),
    'by_month', (select coalesce(jsonb_agg(jsonb_build_object('month', to_char(m, 'YYYY-MM'), 'total',
        (select count(*) from c where date_trunc('month', c.created_at at time zone 'Africa/Johannesburg') = m)) order by m), '[]')
      from generate_series(date_trunc('month', p_from::timestamp), p_to::timestamp, interval '1 month') as m)
  );
$$;

revoke execute on function public.add_document_version(uuid, text, text, bigint, text), public.restore_document_version(uuid),
  public.complaint_report(date, date) from public, anon;
grant execute on function public.add_document_version(uuid, text, text, bigint, text), public.restore_document_version(uuid),
  public.complaint_report(date, date) to authenticated;
