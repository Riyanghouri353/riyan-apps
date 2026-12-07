create table if not exists public.riyan_apps_submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 2 and 60),
  tagline text not null check (char_length(tagline) between 5 and 120),
  description text not null check (char_length(description) between 20 and 2000),
  how_it_works text not null check (char_length(how_it_works) between 10 and 1000),
  use_case text not null check (char_length(use_case) between 10 and 1000),
  advantages text not null check (char_length(advantages) between 10 and 1000),
  developer_name text not null check (char_length(developer_name) between 2 and 60),
  contact_email text not null check (char_length(contact_email) between 5 and 120 and contact_email like '%@%.%'),
  category text not null check (category in ('Productivity','Business','Tools','Social','Entertainment','Education','Finance','Health','Other')),
  platform text not null check (platform in ('Android','Web','Android + Web','Windows','Other')),
  version text check (version is null or char_length(version) <= 30),
  download_url text not null check (char_length(download_url) <= 500 and download_url like 'https://%'),
  icon_url text check (icon_url is null or (char_length(icon_url) <= 500 and icon_url like 'https://%')),
  status text not null default 'pending' check (status in ('pending','approved','rejected'))
);
alter table public.riyan_apps_submissions enable row level security;
revoke all on public.riyan_apps_submissions from anon, authenticated;
grant insert on public.riyan_apps_submissions to anon;
drop policy if exists "anon can submit pending app" on public.riyan_apps_submissions;
create policy "anon can submit pending app" on public.riyan_apps_submissions
  for insert to anon with check (status = 'pending');
create or replace view public.riyan_apps_public as
  select id, created_at, name, tagline, description, how_it_works, use_case,
         advantages, developer_name, category, platform, version,
         download_url, icon_url, status
  from public.riyan_apps_submissions
  where status = 'approved';
revoke all on public.riyan_apps_public from anon, authenticated;
grant select on public.riyan_apps_public to anon, authenticated;
select 'done' as result;

-- Moderation (owner only, run in Supabase SQL editor / dashboard):
--   select id, name, developer_name, contact_email, download_url, created_at
--     from public.riyan_apps_submissions where status = 'pending';
--   update public.riyan_apps_submissions set status = 'approved' where id = '<id>';
--   update public.riyan_apps_submissions set status = 'rejected' where id = '<id>';
