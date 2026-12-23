-- Translations that a person has approved. The website ships with a catalogue of translations
-- (src/i18n/messages); a row here replaces or adds to it. The English text is the key, so a
-- translation stops being used as soon as the English changes.
create table public.translations (
  id uuid primary key default gen_random_uuid(),
  locale text not null check (locale in ('tn', 'af', 'xh')),
  source text not null check (length(source) between 1 and 20000),
  source_hash text not null generated always as (md5(source)) stored,
  text text not null check (length(trim(text)) between 1 and 40000),
  approved_by uuid references public.profiles (id) on delete set null,
  updated_at timestamptz not null default now(),
  unique (locale, source_hash)
);
create index translations_approved_by_idx on public.translations (approved_by);

alter table public.translations enable row level security;
create policy "Everyone reads translations" on public.translations for select to anon, authenticated using (true);
create policy "Staff add translations" on public.translations for insert to authenticated with check ((select private.can('translations', true)) and approved_by = (select auth.uid()));
create policy "Staff change translations" on public.translations for update to authenticated using ((select private.can('translations', true))) with check ((select private.can('translations', true)) and approved_by = (select auth.uid()));
create policy "Staff remove translations" on public.translations for delete to authenticated using ((select private.can('translations', true)));

revoke all on public.translations from anon, authenticated;
-- approved_by is not readable by visitors.
grant select (id, locale, source, source_hash, text, updated_at) on public.translations to anon;
grant select, insert, update, delete on public.translations to authenticated;
grant all on public.translations to service_role;

insert into public.role_permissions (role, module, can_write) values
  ('super_admin', 'translations', true), ('communications_officer', 'translations', true);

create trigger write_audit after insert or update or delete on public.translations
  for each row execute function private.write_audit();
create trigger touch_updated_at before update on public.translations
  for each row execute function private.touch_updated_at();
