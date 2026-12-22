-- Role-based access control, audit trail and the server-only functions.

insert into public.role_permissions (role, module, can_write) values
  ('municipal_manager', 'news', false), ('municipal_manager', 'notices', true),
  ('municipal_manager', 'alerts', true), ('municipal_manager', 'tenders', false),
  ('municipal_manager', 'vacancies', false), ('municipal_manager', 'documents', false),
  ('municipal_manager', 'complaints', true), ('municipal_manager', 'departments', true),
  ('municipal_manager', 'leadership', false), ('municipal_manager', 'projects', true),
  ('municipal_manager', 'tourism', false), ('municipal_manager', 'participation', false),
  ('municipal_manager', 'messages', false), ('municipal_manager', 'users', false),
  ('municipal_manager', 'reports', false), ('municipal_manager', 'audit', false),
  ('communications_officer', 'news', true), ('communications_officer', 'notices', true),
  ('communications_officer', 'alerts', true), ('communications_officer', 'documents', true),
  ('communications_officer', 'tourism', true), ('communications_officer', 'projects', true),
  ('communications_officer', 'participation', true), ('communications_officer', 'leadership', true),
  ('communications_officer', 'messages', true),
  ('hr_officer', 'vacancies', true),
  ('scm_officer', 'tenders', true),
  ('department_manager', 'complaints', true), ('department_manager', 'alerts', true),
  ('department_manager', 'departments', true), ('department_manager', 'reports', false),
  ('customer_care_agent', 'complaints', true), ('customer_care_agent', 'alerts', false),
  ('customer_care_agent', 'messages', true), ('customer_care_agent', 'reports', false);

-- Super administrators hold every module.
insert into public.role_permissions (role, module, can_write)
select 'super_admin', module, true
from unnest(array['news', 'notices', 'alerts', 'tenders', 'vacancies', 'documents', 'complaints',
  'departments', 'leadership', 'projects', 'tourism', 'participation', 'messages', 'users',
  'reports', 'audit', 'settings']) as module;

-- Permission helpers. SECURITY DEFINER so that policies can read profiles without
-- recursing into its own RLS; each one is bound to auth.uid().
create function private.current_role() returns public.app_role
language sql stable security definer set search_path = '' as $$
  select role from public.profiles where id = (select auth.uid()) and is_active;
$$;

create function private.current_department() returns uuid
language sql stable security definer set search_path = '' as $$
  select department_id from public.profiles where id = (select auth.uid()) and is_active;
$$;

create function private.can(p_module text, p_write boolean default false) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1
    from public.profiles p
    join public.role_permissions rp on rp.role = p.role
    where p.id = (select auth.uid())
      and p.is_active
      and not (p_write and p.must_change_password)
      and rp.module = p_module
      and (rp.can_write or not p_write)
  );
$$;

revoke execute on all functions in schema private from public;
grant usage on schema private to authenticated;
grant execute on function private.current_role(), private.current_department(), private.can(text, boolean) to authenticated;

-- Audit trail -----------------------------------------------------------------

create function private.write_audit() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  actor public.profiles;
  before_row jsonb := case when tg_op <> 'INSERT' then to_jsonb(old) end;
  after_row jsonb := case when tg_op <> 'DELETE' then to_jsonb(new) end;
  diff jsonb;
  -- Personal information is recorded as "changed", never copied into the log (POPIA).
  hidden text[] := array['contact_name', 'contact_phone', 'contact_email', 'description', 'body',
    'email', 'phone', 'message', 'full_name', 'location', 'latitude', 'longitude'];
  is_personal boolean := tg_table_name in ('complaints', 'complaint_notes', 'contact_messages');
begin
  select * into actor from public.profiles where id = auth.uid();

  if tg_op = 'UPDATE' then
    select jsonb_object_agg(k, case
        when (is_personal and k = any (hidden)) or k in ('body', 'description') then '"changed"'::jsonb
        else jsonb_build_object('from', before_row -> k, 'to', after_row -> k) end)
      into diff
    from jsonb_object_keys(after_row) as k
    where before_row -> k is distinct from after_row -> k
      and k not in ('updated_at', 'last_sign_in_at');
    if diff is null then return new; end if;
  end if;

  insert into public.audit_logs (actor_id, actor_name, actor_role, action, entity, entity_id, summary, changes)
  values (
    actor.id, coalesce(actor.full_name, 'System'), actor.role::text, lower(tg_op), tg_table_name,
    coalesce(after_row ->> 'id', before_row ->> 'id', after_row ->> 'key', before_row ->> 'key'),
    case when is_personal then coalesce(after_row ->> 'reference', before_row ->> 'reference')
      else left(coalesce(after_row ->> 'title', before_row ->> 'title', after_row ->> 'name', before_row ->> 'name',
        after_row ->> 'full_name', before_row ->> 'full_name', after_row ->> 'label'), 200) end,
    diff
  );
  return coalesce(new, old);
end $$;

do $$
declare t text;
begin
  foreach t in array array['departments', 'profiles', 'councillors', 'leaders', 'news', 'notices',
    'service_alerts', 'projects', 'attractions', 'participation_events', 'tenders', 'vacancies',
    'attachments', 'documents', 'document_versions', 'complaints', 'complaint_notes',
    'contact_messages', 'site_settings']
  loop
    execute format('create trigger write_audit after insert or update or delete on public.%I for each row execute function private.write_audit()', t);
  end loop;
end $$;

create function private.block_audit_changes() returns trigger
language plpgsql set search_path = '' as $$
begin
  raise exception 'Audit records cannot be changed or removed';
end $$;
create trigger audit_is_append_only before update or delete on public.audit_logs
  for each row execute function private.block_audit_changes();

-- Profiles: only a super administrator may change roles, and the last one cannot be removed.
create function private.guard_profiles() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if old.role = 'super_admin' and old.is_active
     and (tg_op = 'DELETE' or new.role <> 'super_admin' or not new.is_active)
     and not exists (select 1 from public.profiles where role = 'super_admin' and is_active and id <> old.id) then
    raise exception 'At least one active super administrator is required';
  end if;
  return case when tg_op = 'DELETE' then old else new end;
end $$;
create trigger guard_profiles before update or delete on public.profiles
  for each row execute function private.guard_profiles();

-- Complaint workflow ------------------------------------------------------------

create function private.guard_complaint_update() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  steps constant public.complaint_status[] := array['submitted', 'received', 'assigned', 'in_progress', 'resolved', 'closed'];
  actor_role public.app_role;
begin
  if auth.uid() is null then return new; end if;
  select role into actor_role from public.profiles where id = auth.uid();

  if (new.reference, new.category, new.description, new.contact_name, new.contact_phone, new.contact_email,
      new.consent_at, new.created_at, new.is_demo)
     is distinct from
     (old.reference, old.category, old.description, old.contact_name, old.contact_phone, old.contact_email,
      old.consent_at, old.created_at, old.is_demo) then
    raise exception 'The resident''s original submission cannot be edited';
  end if;

  if actor_role = 'department_manager' and new.department_id is distinct from old.department_id then
    raise exception 'Only customer care or the Municipal Manager can move a complaint to another department';
  end if;

  if new.status <> old.status then
    -- Forward moves are free; the only step back is reopening a resolved or closed complaint.
    if array_position(steps, new.status) < array_position(steps, old.status)
       and not (old.status in ('resolved', 'closed') and new.status = 'in_progress') then
      raise exception 'A complaint cannot move from % back to %', old.status, new.status;
    end if;
    if new.status = 'closed' and old.status <> 'resolved' then
      raise exception 'Resolve the complaint before closing it';
    end if;
    if new.status in ('assigned', 'in_progress') and new.department_id is null then
      raise exception 'Choose a department before moving the complaint to %', new.status;
    end if;
    new.resolved_at := case when new.status in ('resolved', 'closed') then coalesce(old.resolved_at, now()) end;
    new.closed_at := case when new.status = 'closed' then now() end;
  end if;

  if new.assigned_to is not null and new.assigned_to is distinct from old.assigned_to
     and not exists (
       select 1 from public.profiles p join public.role_permissions rp on rp.role = p.role
       where p.id = new.assigned_to and p.is_active and rp.module = 'complaints' and rp.can_write
         and (p.role <> 'department_manager' or p.department_id = new.department_id)) then
    raise exception 'That person cannot be assigned to this complaint';
  end if;
  return new;
end $$;
create trigger guard_complaint_update before update on public.complaints
  for each row execute function private.guard_complaint_update();

create function private.record_complaint_event() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  parts text[] := '{}';
begin
  if tg_op = 'INSERT' then
    insert into public.complaint_events (complaint_id, status, created_at)
    values (new.id, new.status, new.created_at);
    return new;
  end if;
  if new.department_id is distinct from old.department_id then
    parts := parts || coalesce('Department: ' || (select name from public.departments where id = new.department_id), 'Department cleared');
  end if;
  if new.assigned_to is distinct from old.assigned_to then
    parts := parts || coalesce('Assigned to ' || (select full_name from public.profiles where id = new.assigned_to), 'Assignment cleared');
  end if;
  if new.priority <> old.priority then
    parts := parts || ('Priority: ' || new.priority::text);
  end if;
  if new.status <> old.status or cardinality(parts) > 0 then
    insert into public.complaint_events (complaint_id, status, public_message, internal_summary, created_by)
    values (new.id, new.status,
      case when new.status <> old.status then nullif(current_setting('app.public_message', true), '') end,
      nullif(array_to_string(parts, '. '), ''), auth.uid());
  end if;
  return new;
end $$;
create trigger record_complaint_event after insert or update on public.complaints
  for each row execute function private.record_complaint_event();

-- Staff update a complaint through this function so that the message to the resident and the
-- status change are saved together. SECURITY INVOKER: the caller's RLS still applies.
create function public.update_complaint(
  p_id uuid, p_status public.complaint_status, p_priority public.complaint_priority,
  p_department_id uuid, p_assigned_to uuid, p_resolution text, p_public_message text
) returns void
language plpgsql security invoker set search_path = '' as $$
begin
  perform set_config('app.public_message', left(coalesce(p_public_message, ''), 1000), true);
  update public.complaints set
    status = p_status, priority = p_priority, department_id = p_department_id,
    assigned_to = p_assigned_to, resolution_details = nullif(trim(p_resolution), '')
  where id = p_id;
  if not found then
    raise exception 'Complaint not found, or you do not have access to it';
  end if;
end $$;

-- Server-only functions ----------------------------------------------------------
-- Called by the Next.js server with the secret key. Residents never reach the table directly.

create function public.submit_complaint(p jsonb) returns text
language plpgsql security invoker set search_path = '' as $$
declare
  alphabet constant text := '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
  ref text;
  new_id uuid;
begin
  loop
    select 'RLM-' || to_char(now() at time zone 'Africa/Johannesburg', 'YYYY') || '-' ||
      string_agg(substr(alphabet, 1 + (get_byte(extensions.gen_random_bytes(1), 0) % 31), 1), '')
      into ref from generate_series(1, 7);
    exit when not exists (select 1 from public.complaints where reference = ref);
  end loop;

  insert into public.complaints (reference, category, ward_number, location, latitude, longitude,
    description, contact_name, contact_phone, contact_email)
  values (ref, (p ->> 'category')::public.complaint_category, (p ->> 'ward_number')::integer, p ->> 'location',
    (p ->> 'latitude')::numeric, (p ->> 'longitude')::numeric, p ->> 'description', p ->> 'contact_name',
    p ->> 'contact_phone', nullif(p ->> 'contact_email', ''))
  returning id into new_id;

  insert into public.complaint_photos (complaint_id, file_path, mime_type, size_bytes)
  select new_id, x ->> 'file_path', x ->> 'mime_type', (x ->> 'size_bytes')::bigint
  from jsonb_array_elements(coalesce(p -> 'photos', '[]'::jsonb)) as x;
  return ref;
end $$;

-- Tracking needs the reference and the phone number or email used on the complaint, and
-- returns no personal details, staff names or internal notes.
create function public.track_complaint(p_reference text, p_contact text) returns jsonb
language sql stable security invoker set search_path = '' as $$
  select jsonb_build_object(
    'reference', c.reference, 'category', c.category, 'ward_number', c.ward_number,
    'status', c.status, 'submitted_at', c.created_at, 'updated_at', c.updated_at,
    'department', d.name,
    'resolution', case when c.status in ('resolved', 'closed') then c.resolution_details end,
    'events', (
      select coalesce(jsonb_agg(jsonb_build_object('status', e.status, 'message', e.public_message, 'at', e.created_at) order by e.created_at), '[]'::jsonb)
      from (
        select e.*, lag(e.status) over (order by e.created_at) as previous
        from public.complaint_events e where e.complaint_id = c.id
      ) e where e.previous is distinct from e.status or e.public_message is not null
    ))
  from public.complaints c
  left join public.departments d on d.id = c.department_id
  where c.reference = upper(trim(p_reference))
    and (right(c.contact_phone, 9) = right(regexp_replace(p_contact, '\D', '', 'g'), 9)
         and char_length(regexp_replace(p_contact, '\D', '', 'g')) >= 9
      or lower(c.contact_email) = lower(trim(p_contact)));
$$;

create function public.hit_rate_limit(p_bucket text, p_limit integer, p_window_seconds integer) returns boolean
language plpgsql security definer set search_path = '' as $$
declare
  slot timestamptz := to_timestamp(floor(extract(epoch from now()) / p_window_seconds) * p_window_seconds);
  total integer;
begin
  insert into private.rate_limits as r (bucket, window_start) values (p_bucket, slot)
  on conflict (bucket, window_start) do update set hits = r.hits + 1
  returning hits into total;
  if random() < 0.02 then
    delete from private.rate_limits where window_start < now() - interval '2 days';
  end if;
  return total <= p_limit;
end $$;

create function public.log_event(p_actor uuid, p_action text, p_entity text, p_entity_id text, p_summary text) returns void
language sql security invoker set search_path = '' as $$
  insert into public.audit_logs (actor_id, actor_name, actor_role, action, entity, entity_id, summary)
  select p_actor, coalesce(p.full_name, 'Unknown'), p.role::text, p_action, p_entity, p_entity_id, left(p_summary, 200)
  from (select 1) one left join public.profiles p on p.id = p_actor;
$$;

revoke execute on function public.submit_complaint(jsonb), public.track_complaint(text, text),
  public.hit_rate_limit(text, integer, integer), public.log_event(uuid, text, text, text, text),
  public.update_complaint(uuid, public.complaint_status, public.complaint_priority, uuid, uuid, text, text)
  from public, anon, authenticated;
grant execute on function public.submit_complaint(jsonb), public.track_complaint(text, text),
  public.hit_rate_limit(text, integer, integer), public.log_event(uuid, text, text, text, text) to service_role;
grant execute on function public.update_complaint(uuid, public.complaint_status, public.complaint_priority, uuid, uuid, text, text)
  to authenticated;

-- A staff member clears their own first-login flag after changing the password.
create function private.password_changed() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if new.encrypted_password is distinct from old.encrypted_password then
    update public.profiles set must_change_password = false
    where id = new.id and must_change_password and new.last_sign_in_at is not null;
  end if;
  return new;
end $$;
create trigger rlm_password_changed after update of encrypted_password on auth.users
  for each row execute function private.password_changed();
