-- Storage buckets. Files are served through signed links issued after an RLS check,
-- except `media`, which holds images that are already public on the website.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values
  ('media', 'media', true, 8388608, array['image/jpeg', 'image/png', 'image/webp']),
  ('documents', 'documents', false, 52428800, array['application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet']),
  ('complaint-photos', 'complaint-photos', false, 6291456, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update set
  public = excluded.public, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

-- Folder names map to modules: media/news, media/tourism, documents/library, documents/tenders ...
create function private.can_write_file(p_bucket text, p_name text) returns boolean
language sql stable security definer set search_path = '' as $$
  select case
    when p_bucket = 'media' then
      case split_part(p_name, '/', 1)
        when 'news' then private.can('news', true)
        when 'tourism' then private.can('tourism', true)
        when 'leadership' then private.can('leadership', true)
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
revoke execute on function private.can_write_file(text, text) from public;
grant execute on function private.can_write_file(text, text) to authenticated;

create policy "Staff read files they manage" on storage.objects for select to authenticated
  using (bucket_id in ('media', 'documents') and (select private.can_write_file(bucket_id, name)));
create policy "Staff upload files they manage" on storage.objects for insert to authenticated
  with check (bucket_id in ('media', 'documents') and (select private.can_write_file(bucket_id, name)));
create policy "Staff delete files they manage" on storage.objects for delete to authenticated
  using (bucket_id in ('media', 'documents') and (select private.can_write_file(bucket_id, name)));
-- complaint-photos has no policy: uploads use one-time signed URLs and staff view photos
-- through signed links issued by the server after it has read the complaint under RLS.
