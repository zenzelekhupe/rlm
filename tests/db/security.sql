-- Checks who can read and change what. Each check runs as a real database role with a real
-- staff identity, so it exercises the same policies as the website. Nothing is kept.
begin;
set local client_min_messages = warning;

create temp table results (ok boolean, name text) on commit drop;
grant all on results to public;

create function pg_temp.ok(condition boolean, name text) returns void language sql as $$
  insert into results values (coalesce(condition, false), name);
$$;
-- Runs a statement and returns the affected row count, or -1 if the database refuses it.
create function pg_temp.try(statement text) returns integer language plpgsql as $$
declare n integer;
begin
  execute statement;
  get diagnostics n = row_count;
  return n;
exception when others then return -1;
end $$;
create function pg_temp.become(staff uuid) returns void language plpgsql as $$
begin
  perform set_config('request.jwt.claims', json_build_object('sub', staff, 'role', 'authenticated')::text, true);
end $$;

-- People -------------------------------------------------------------------------
insert into auth.users (id, email, instance_id, aud, role) select id::uuid, email, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated' from (values
  ('aaaaaaaa-0000-0000-0000-000000000001', 't-admin@test'), ('aaaaaaaa-0000-0000-0000-000000000002', 't-manager@test'), ('aaaaaaaa-0000-0000-0000-000000000003', 't-comms@test'),
  ('aaaaaaaa-0000-0000-0000-000000000004', 't-hr@test'), ('aaaaaaaa-0000-0000-0000-000000000005', 't-scm@test'), ('aaaaaaaa-0000-0000-0000-000000000006', 't-water@test'),
  ('aaaaaaaa-0000-0000-0000-000000000007', 't-care@test'), ('aaaaaaaa-0000-0000-0000-000000000008', 't-off@test'), ('aaaaaaaa-0000-0000-0000-000000000009', 't-none@test'), ('aaaaaaaa-0000-0000-0000-00000000000a', 't-new@test')) as v (id, email);
insert into public.profiles (id, email, full_name, role, department_id, is_active) values
  ('aaaaaaaa-0000-0000-0000-000000000001', 't-admin@test', 'T Admin', 'super_admin', null, true),
  ('aaaaaaaa-0000-0000-0000-000000000002', 't-manager@test', 'T Manager', 'municipal_manager', null, true),
  ('aaaaaaaa-0000-0000-0000-000000000003', 't-comms@test', 'T Comms', 'communications_officer', null, true),
  ('aaaaaaaa-0000-0000-0000-000000000004', 't-hr@test', 'T HR', 'hr_officer', null, true),
  ('aaaaaaaa-0000-0000-0000-000000000005', 't-scm@test', 'T SCM', 'scm_officer', null, true),
  ('aaaaaaaa-0000-0000-0000-000000000006', 't-water@test', 'T Water', 'department_manager', (select id from public.departments where code = 'DTIS'), true),
  ('aaaaaaaa-0000-0000-0000-000000000007', 't-care@test', 'T Care', 'customer_care_agent', null, true),
  ('aaaaaaaa-0000-0000-0000-000000000008', 't-off@test', 'T Off', 'super_admin', null, false),
  ('aaaaaaaa-0000-0000-0000-00000000000a', 't-new@test', 'T New', 'communications_officer', null, true);
update public.profiles set must_change_password = false where email like 't-%@test' and email <> 't-new@test';
insert into public.news (id, slug, title, summary, status, published_at) values
  ('bbbbbbbb-0000-0000-0000-000000000001', 't-draft', 'T draft', 'A test story', 'draft', now()), ('bbbbbbbb-0000-0000-0000-000000000002', 't-future', 'T future', 'A test story', 'published', now() + interval '2 days'),
  ('bbbbbbbb-0000-0000-0000-000000000003', 't-live', 'T live', 'A test story', 'published', now() - interval '1 day');
insert into public.services (slug, name, service_group, summary, status) values ('t-draft', 'T draft service', 'Community', 'A test service', 'draft');
insert into public.contacts (topic, name, phone, status) values ('Customer care', 'T draft contact', '0140000000', 'draft');
insert into public.photos (title, album, image_path, image_alt, status) values ('T draft photo', 'Tourism and nature', '/images/x.jpg', 'A test picture', 'draft');
insert into public.vacancies (id, slug, title, reference, closing_at, status, published_on, salary_text, salary_authorised) values
  ('bbbbbbbb-0000-0000-0000-000000000004', 't-vac', 'T vacancy', 'T/1', now() + interval '9 days', 'draft', current_date, 'R1', false);
insert into public.attachments (id, vacancy_id, title, external_url) values ('bbbbbbbb-0000-0000-0000-000000000005', 'bbbbbbbb-0000-0000-0000-000000000004', 'T file', 'https://example.org/a.pdf');
insert into public.complaints (id, reference, category, location, description, contact_name, contact_phone, contact_email, department_id) values
  ('cccccccc-0000-0000-0000-000000000001', 'RLM-2026-TESTAAA', 'water', 'Test street', 'A test complaint', 'T Person', '0820000001', 'person@test.org', (select id from public.departments where code = 'DTIS')),
  ('cccccccc-0000-0000-0000-000000000002', 'RLM-2026-TESTBBB', 'roads', 'Test street', 'A test complaint', 'T Person', '0820000002', null, (select id from public.departments where code = 'DRT'));
insert into public.complaint_notes (complaint_id, body, created_by) values ('cccccccc-0000-0000-0000-000000000001', 'Internal only', 'aaaaaaaa-0000-0000-0000-000000000007');

-- The public ---------------------------------------------------------------------
set local role anon;
select set_config('request.jwt.claims', '{"role":"anon"}', true) \g /dev/null
select pg_temp.ok((select count(*) = 1 from public.news where slug like 't-%'), 'public sees published news only, not drafts or future stories') \g /dev/null
select pg_temp.ok(not exists (select 1 from public.attachments where id = 'bbbbbbbb-0000-0000-0000-000000000005'), 'public cannot list files of a draft vacancy') \g /dev/null
select pg_temp.ok(pg_temp.try('select * from public.complaints') = -1, 'public cannot read complaints') \g /dev/null
select pg_temp.ok(pg_temp.try('select * from public.complaint_notes') = -1, 'public cannot read internal notes') \g /dev/null
select pg_temp.ok(pg_temp.try('select * from public.complaint_events') = -1, 'public cannot read complaint history') \g /dev/null
select pg_temp.ok(pg_temp.try('select * from public.complaint_photos') = -1, 'public cannot read complaint photos') \g /dev/null
select pg_temp.ok(pg_temp.try('select * from public.contact_messages') = -1, 'public cannot read contact messages') \g /dev/null
select pg_temp.ok(pg_temp.try('select * from public.profiles') = -1, 'public cannot read staff accounts') \g /dev/null
select pg_temp.ok(pg_temp.try('select * from public.audit_logs') = -1, 'public cannot read the audit log') \g /dev/null
select pg_temp.ok(pg_temp.try('insert into public.news (slug, title, summary) values (''x'', ''xxx'', ''x'')') = -1, 'public cannot add news') \g /dev/null
select pg_temp.ok(pg_temp.try('update public.site_settings set value = ''x''') = -1, 'public cannot change settings') \g /dev/null
select pg_temp.ok(pg_temp.try('delete from public.documents') = -1, 'public cannot delete documents') \g /dev/null
select pg_temp.ok(pg_temp.try('select public.track_complaint(''RLM-2026-TESTAAA'', ''0820000001'')') = -1, 'public cannot call the tracking function directly') \g /dev/null
select pg_temp.ok(pg_temp.try('select public.submit_complaint(''{}'')') = -1, 'public cannot call the submission function directly') \g /dev/null
select pg_temp.ok(pg_temp.try('select public.complaint_report(current_date, current_date)') = -1, 'public cannot run complaint reports') \g /dev/null
select pg_temp.ok(pg_temp.try('insert into storage.objects (bucket_id, name) values (''documents'', ''library/x.pdf'')') = -1, 'public cannot upload documents') \g /dev/null

select pg_temp.ok((select count(*) > 25 from public.services) and not exists (select 1 from public.services where slug = 't-draft'), 'public sees published services only') \g /dev/null
select pg_temp.ok(not exists (select 1 from public.contacts where name = 'T draft contact') and not exists (select 1 from public.photos where title = 'T draft photo'), 'public sees no draft contacts or photographs') \g /dev/null
select pg_temp.ok(pg_temp.try('update public.facilities set name = ''x''') = -1 and pg_temp.try('delete from public.statistics') = -1 and pg_temp.try('insert into public.content_sections (page, title) values (''about'', ''x'')') = -1 and pg_temp.try('delete from public.tourism_listings') = -1, 'public cannot change facilities, figures, page text or listings') \g /dev/null
select pg_temp.ok((select sum(total) from public.document_counts()) = (select count(*) from public.documents), 'document totals count what the public can see') \g /dev/null
select pg_temp.ok(not exists (select 1 from public.search_site('draft service') where title = 'T draft service'), 'search does not reveal drafts') \g /dev/null
select pg_temp.ok(exists (select 1 from public.search_site('library') where kind = 'Facility') and exists (select 1 from public.search_site('billing') where kind = 'Contact'), 'search finds facilities and contacts') \g /dev/null

-- Accounts without a role ----------------------------------------------------------
set local role authenticated;
select pg_temp.become('aaaaaaaa-0000-0000-0000-000000000009') \g /dev/null
select pg_temp.ok((select count(*) = 0 from public.complaints), 'a signed-in stranger sees no complaints') \g /dev/null
select pg_temp.ok((select count(*) = 1 from public.news where slug like 't-%'), 'a signed-in stranger sees no drafts') \g /dev/null
select pg_temp.become('aaaaaaaa-0000-0000-0000-000000000008') \g /dev/null
select pg_temp.ok((select count(*) = 0 from public.complaints), 'a deactivated administrator sees no complaints') \g /dev/null
select pg_temp.ok(pg_temp.try('update public.site_settings set value = ''x'' where key = ''hero_title''') < 1, 'a deactivated administrator cannot change settings') \g /dev/null

select pg_temp.become('aaaaaaaa-0000-0000-0000-00000000000a') \g /dev/null
select pg_temp.ok(pg_temp.try('update public.news set category = category') < 1, 'a temporary password cannot be used to change anything') \g /dev/null

-- Officers stay inside their own module --------------------------------------------
select pg_temp.become('aaaaaaaa-0000-0000-0000-000000000003') \g /dev/null
select pg_temp.ok((select count(*) = 3 from public.news where slug like 't-%'), 'communications sees drafts') \g /dev/null
select pg_temp.ok(pg_temp.try('update public.news set title = ''T draft 2'' where slug = ''t-draft''') = 1, 'communications can edit news') \g /dev/null
select pg_temp.ok(pg_temp.try('update public.tenders set title = ''x''') < 1, 'communications cannot edit tenders') \g /dev/null
select pg_temp.ok((select count(*) = 0 from public.complaints), 'communications cannot read complaints') \g /dev/null
select pg_temp.ok(pg_temp.try('update public.services set status = ''published'' where slug = ''t-draft''') = 1 and pg_temp.try('update public.contacts set note = ''x'' where name = ''T draft contact''') = 1 and pg_temp.try('delete from public.photos where title = ''T draft photo''') = 1, 'communications can manage services, contacts and photographs') \g /dev/null
select pg_temp.ok(pg_temp.try('insert into storage.objects (bucket_id, name) values (''media'', ''pages/x.jpg'')') = 1, 'communications can upload page photographs') \g /dev/null
select pg_temp.ok((select count(*) = 0 from public.vacancies where slug = 't-vac'), 'communications cannot see draft vacancies') \g /dev/null
select pg_temp.become('aaaaaaaa-0000-0000-0000-000000000004') \g /dev/null
select pg_temp.ok(pg_temp.try('update public.vacancies set status = ''published'' where slug = ''t-vac''') = 1, 'HR can publish a vacancy') \g /dev/null
select pg_temp.ok(pg_temp.try('update public.news set title = ''x''') < 1, 'HR cannot edit news') \g /dev/null
select pg_temp.ok(pg_temp.try('update public.services set name = ''x''') < 1 and pg_temp.try('update public.contacts set name = ''x''') < 1 and pg_temp.try('update public.statistics set value = ''x''') < 1, 'HR cannot edit services, contacts or figures') \g /dev/null
select pg_temp.ok(pg_temp.try('insert into storage.objects (bucket_id, name) values (''media'', ''pages/y.jpg'')') = -1, 'HR cannot upload page photographs') \g /dev/null
select pg_temp.ok(pg_temp.try('insert into storage.objects (bucket_id, name) values (''documents'', ''tenders/x.pdf'')') = -1, 'HR cannot upload tender files') \g /dev/null
select pg_temp.ok(pg_temp.try('insert into storage.objects (bucket_id, name) values (''documents'', ''vacancies/x.pdf'')') = 1, 'HR can upload vacancy files') \g /dev/null
select pg_temp.become('aaaaaaaa-0000-0000-0000-000000000005') \g /dev/null
select pg_temp.ok(pg_temp.try('update public.tenders set category = category') > 0, 'SCM can edit tenders') \g /dev/null
select pg_temp.ok(pg_temp.try('delete from public.vacancies') < 1, 'SCM cannot delete vacancies') \g /dev/null
select pg_temp.ok((select count(*) = 1 from public.profiles), 'SCM sees only their own account') \g /dev/null
select pg_temp.ok(pg_temp.try('update public.profiles set role = ''super_admin''') < 1, 'staff cannot promote themselves') \g /dev/null
select pg_temp.ok(pg_temp.try('update public.role_permissions set can_write = true') < 1, 'staff cannot change permissions') \g /dev/null

-- Salary stays hidden until it is authorised
set local role anon;
select set_config('request.jwt.claims', '{"role":"anon"}', true) \g /dev/null
select pg_temp.ok(pg_temp.try('select salary_text from public.vacancies') = -1 and (select public_salary is null from public.vacancies where slug = 't-vac'), 'public cannot read an unauthorised salary') \g /dev/null
set local role authenticated;

-- Department managers see their own department only -----------------------------------
select pg_temp.become('aaaaaaaa-0000-0000-0000-000000000006') \g /dev/null
select pg_temp.ok((select bool_and(department_id = (select id from public.departments where code = 'DTIS')) from public.complaints), 'department manager sees only their own complaints') \g /dev/null
select pg_temp.ok(pg_temp.try('update public.complaints set priority = ''low'' where reference = ''RLM-2026-TESTBBB''') = 0, 'department manager cannot change another department''s complaint') \g /dev/null
select pg_temp.ok(pg_temp.try('update public.complaints set department_id = (select id from public.departments where code = ''DRT'') where reference = ''RLM-2026-TESTAAA''') = -1, 'department manager cannot move a complaint away') \g /dev/null
select pg_temp.ok(pg_temp.try('update public.departments set summary = summary where code = ''DRT''') < 1, 'department manager cannot edit another department') \g /dev/null
select pg_temp.ok(pg_temp.try('update public.departments set summary = summary where code = ''DTIS''') = 1, 'department manager can edit their own department') \g /dev/null
select pg_temp.ok((public.complaint_report('2000-01-01', '2999-01-01') ->> 'total')::int = (select count(*) from public.complaints), 'department manager report covers only their complaints') \g /dev/null

select pg_temp.ok(pg_temp.try('insert into public.departments (slug, code, name) values (''t-x'', ''TX'', ''T department'')') = -1, 'department manager cannot create departments') \g /dev/null
select pg_temp.ok(pg_temp.try('delete from public.departments') < 1, 'department manager cannot delete departments') \g /dev/null

-- Complaint workflow -----------------------------------------------------------------
select pg_temp.become('aaaaaaaa-0000-0000-0000-000000000007') \g /dev/null
select pg_temp.ok(pg_temp.try('update public.complaints set description = ''changed by staff'' where reference = ''RLM-2026-TESTAAA''') = -1, 'staff cannot rewrite what a resident reported') \g /dev/null
select pg_temp.ok(pg_temp.try('update public.complaints set status = ''closed'', resolution_details = ''Fixed it'' where reference = ''RLM-2026-TESTAAA''') = -1, 'a complaint cannot be closed before it is resolved') \g /dev/null
select pg_temp.ok(pg_temp.try('update public.complaints set status = ''resolved'' where reference = ''RLM-2026-TESTAAA''') = -1, 'a complaint cannot be resolved without details') \g /dev/null
select pg_temp.ok(pg_temp.try('select public.update_complaint(''cccccccc-0000-0000-0000-000000000001'', ''assigned'', ''high'', (select id from public.departments where code = ''DTIS''), ''aaaaaaaa-0000-0000-0000-000000000006'', null, ''A team is on its way'')') = 1, 'customer care can assign a complaint') \g /dev/null
select pg_temp.ok((select public_message = 'A team is on its way' and internal_summary like '%T Water%' from public.complaint_events where complaint_id = 'cccccccc-0000-0000-0000-000000000001' order by created_at desc, status desc limit 1), 'the change is written to the history') \g /dev/null
select pg_temp.ok(pg_temp.try('update public.complaints set status = ''submitted'' where reference = ''RLM-2026-TESTAAA''') = -1, 'a complaint cannot move backwards') \g /dev/null
select pg_temp.ok(pg_temp.try('update public.complaints set assigned_to = ''aaaaaaaa-0000-0000-0000-000000000004'' where reference = ''RLM-2026-TESTAAA''') = -1, 'a complaint cannot be given to an unrelated officer') \g /dev/null
select pg_temp.ok(pg_temp.try('delete from public.complaints') < 1, 'customer care cannot delete complaints') \g /dev/null
select pg_temp.ok(pg_temp.try('insert into public.complaint_notes (complaint_id, body, created_by) values (''cccccccc-0000-0000-0000-000000000001'', ''forged'', ''aaaaaaaa-0000-0000-0000-000000000001'')') = -1, 'a note cannot be written in someone else''s name') \g /dev/null
select pg_temp.ok((select count(*) = 0 from public.audit_logs), 'customer care cannot read the audit log') \g /dev/null

select pg_temp.ok(pg_temp.try('insert into public.translations (locale, source, text, approved_by) values (''tn'', ''x'', ''y'', ''aaaaaaaa-0000-0000-0000-000000000004'')') = -1, 'customer care cannot approve a translation') \g /dev/null

-- Municipal Manager reads widely, but does not administer ------------------------------
select pg_temp.become('aaaaaaaa-0000-0000-0000-000000000002') \g /dev/null
select pg_temp.ok((select count(*) >= 2 from public.complaints), 'Municipal Manager sees all complaints') \g /dev/null
select pg_temp.ok((select count(*) > 0 from public.audit_logs), 'Municipal Manager can read the audit log') \g /dev/null
select pg_temp.ok(pg_temp.try('update public.site_settings set value = ''x'' where key = ''hero_title''') < 1, 'Municipal Manager cannot change website settings') \g /dev/null
select pg_temp.ok(pg_temp.try('update public.news set title = ''x''') < 1, 'Municipal Manager cannot edit news') \g /dev/null

-- Super Administrator -----------------------------------------------------------------
select pg_temp.become('aaaaaaaa-0000-0000-0000-000000000001') \g /dev/null
select pg_temp.ok(pg_temp.try('update public.site_settings set value = value || '' '' where key = ''hero_title''') = 1, 'administrator can change settings') \g /dev/null
select pg_temp.ok(pg_temp.try('insert into public.translations (locale, source, text, approved_by) values (''tn'', ''Test text'', ''Mokwalo'', ''aaaaaaaa-0000-0000-0000-000000000001'')') = 1, 'administrator can approve a translation') \g /dev/null
select pg_temp.ok(pg_temp.try('insert into public.translations (locale, source, text, approved_by) values (''af'', ''Test text'', ''Teks'', ''aaaaaaaa-0000-0000-0000-000000000002'')') = -1, 'a translation cannot be approved in someone else''s name') \g /dev/null
select pg_temp.ok(pg_temp.try('delete from public.audit_logs') < 1, 'even an administrator cannot delete audit entries') \g /dev/null
select pg_temp.ok(not exists (select 1 from public.audit_logs where entity in ('complaints', 'complaint_notes') and (changes::text like '%0820000001%' or changes::text like '%T Person%' or changes::text like '%Internal only%' or summary like '%Internal only%')), 'the audit log holds no personal details of residents') \g /dev/null
select pg_temp.ok(pg_temp.try('delete from public.complaints where reference = ''RLM-2026-TESTBBB''') = 1, 'administrator can erase a complaint') \g /dev/null

-- Server functions ----------------------------------------------------------------------
set local role service_role;
select set_config('request.jwt.claims', '{"role":"service_role"}', true) \g /dev/null
select pg_temp.ok(public.track_complaint('RLM-2026-TESTAAA', '+27 82 000 0001') ->> 'status' = 'assigned', 'tracking works with the reference and phone number') \g /dev/null
select pg_temp.ok(public.track_complaint('RLM-2026-TESTAAA', 'PERSON@test.org') is not null, 'tracking works with the email address') \g /dev/null
select pg_temp.ok(public.track_complaint('RLM-2026-TESTAAA', '0829999999') is null, 'tracking refuses a wrong phone number') \g /dev/null
select pg_temp.ok(public.track_complaint('RLM-2026-TESTAAA', '') is null, 'tracking refuses an empty contact') \g /dev/null
select pg_temp.ok(public.track_complaint('RLM-2026-TESTAAA', '0820000001')::text !~ '(Internal only|T Person|T Water|0820000001|T Care)', 'tracking reveals no notes, names or contact details') \g /dev/null
select pg_temp.ok((select bool_and(x) from (select public.hit_rate_limit('t', 2, 3600) x from generate_series(1, 2)) s) and not public.hit_rate_limit('t', 2, 3600), 'the rate limit stops the third attempt') \g /dev/null
select pg_temp.ok(pg_temp.try('update public.audit_logs set summary = ''x''') = -1, 'the server key cannot rewrite the audit log') \g /dev/null

reset role;
select set_config('request.jwt.claims', '', true) \g /dev/null
update public.profiles set is_active = false where role = 'super_admin' and id <> 'aaaaaaaa-0000-0000-0000-000000000001';
select pg_temp.ok(pg_temp.try('update public.profiles set role = ''hr_officer'' where id = ''aaaaaaaa-0000-0000-0000-000000000001''') = -1, 'the last administrator cannot be removed') \g /dev/null
select pg_temp.ok((select bool_and(relrowsecurity) from pg_class where relnamespace = 'public'::regnamespace and relkind = 'r'), 'every public table has Row Level Security') \g /dev/null

select case when ok then 'pass  ' else 'FAIL  ' end || name from results;
select count(*) filter (where ok) || ' passed, ' || count(*) filter (where not ok) || ' failed' from results;
do $$ begin if exists (select 1 from pg_temp.results where not ok) then raise exception 'Access-control tests failed'; end if; end $$;
rollback;
