-- News becomes a digital magazine: fixed categories, honest photo labels and links under a story.

alter table public.news
  add column image_caption text check (char_length(image_caption) <= 300),
  add column image_shape text not null default 'landscape' check (image_shape in ('landscape', 'portrait')),
  add column image_is_archive boolean not null default false,
  add column links jsonb not null default '[]'::jsonb check (jsonb_typeof(links) = 'array');

comment on column public.news.image_is_archive is 'The photo is a file photo and does not show the event in the story. The website says so.';
comment on column public.news.links is 'Links shown under the story: [{"label": "...", "href": "/page or https://..."}]';

update public.news set category = case
  when category in ('Municipal News', 'Community', 'Projects & Development', 'Events', 'Public Notices') then category
  when category = 'Planning' then 'Projects & Development'
  else 'Municipal News' end;
alter table public.news alter column category set default 'Municipal News';
alter table public.news add constraint news_category_known
  check (category in ('Municipal News', 'Community', 'Projects & Development', 'Events', 'Public Notices'));

create index news_category_idx on public.news (category, published_at desc) where status = 'published';
