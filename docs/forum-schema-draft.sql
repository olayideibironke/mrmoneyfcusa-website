-- DESIGN ONLY. Not deployed to a database.
-- MR. MONEY FC USA: verified members-only community model.
-- Before applying: review with database security advisor and test RLS.

create table public.member_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique check (username ~ '^[A-Za-z0-9_]{3,24}$'),
  country text,
  joined_at timestamptz not null default now(),
  suspended_at timestamptz
);

create table public.forum_rooms (
  id text primary key check (id in ('journey', 'sound', 'stage', 'family')),
  title text not null,
  description text not null
);

create table public.forum_posts (
  id bigint generated always as identity primary key,
  room_id text not null references public.forum_rooms(id),
  author_id uuid not null references public.member_profiles(user_id),
  body text not null check (char_length(btrim(body)) between 1 and 2000),
  created_at timestamptz not null default now(),
  removed_at timestamptz
);

create table public.forum_reports (
  id bigint generated always as identity primary key,
  post_id bigint not null references public.forum_posts(id),
  reporter_id uuid not null references public.member_profiles(user_id),
  reason text not null check (char_length(btrim(reason)) between 10 and 500),
  created_at timestamptz not null default now(),
  unique(post_id, reporter_id)
);

insert into public.forum_rooms(id,title,description) values
('journey','The Journey','Career, milestones and memories'),
('sound','The Sound','Music, albums and artistry'),
('stage','The Stage','Live performances and tours'),
('family','The Family','Global fan lounge');

alter table public.member_profiles enable row level security;
alter table public.forum_rooms enable row level security;
alter table public.forum_posts enable row level security;
alter table public.forum_reports enable row level security;

-- Verified email is mandatory for membership and all forum access.
-- Supabase anonymous users must not gain access to these tables.
create policy "Members read own profile" on public.member_profiles
  for select to authenticated
  using ((select auth.uid()) = user_id and (select auth.jwt()->>'is_anonymous') is distinct from 'true' and (select auth.jwt()->>'email') is not null);

create policy "Members create own profile" on public.member_profiles
  for insert to authenticated
  with check ((select auth.uid()) = user_id and (select auth.jwt()->>'is_anonymous') is distinct from 'true' and (select auth.jwt()->>'email') is not null);

create policy "Members update own profile" on public.member_profiles
  for update to authenticated
  using ((select auth.uid()) = user_id and suspended_at is null)
  with check ((select auth.uid()) = user_id and suspended_at is null);

-- Room and post access require an active member profile, not merely a JWT.
create policy "Active members read rooms" on public.forum_rooms
  for select to authenticated
  using (exists (
    select 1 from public.member_profiles m
    where m.user_id = (select auth.uid()) and m.suspended_at is null
  ));

create policy "Active members read visible posts" on public.forum_posts
  for select to authenticated
  using (removed_at is null and exists (
    select 1 from public.member_profiles m
    where m.user_id = (select auth.uid()) and m.suspended_at is null
  ));

create policy "Active members write own posts" on public.forum_posts
  for insert to authenticated
  with check (author_id = (select auth.uid()) and removed_at is null and exists (
    select 1 from public.member_profiles m
    where m.user_id = (select auth.uid()) and m.suspended_at is null
  ));

create policy "Active members report posts" on public.forum_reports
  for insert to authenticated
  with check (reporter_id = (select auth.uid()) and exists (
    select 1 from public.member_profiles m
    where m.user_id = (select auth.uid()) and m.suspended_at is null
  ));

create policy "Members read own reports" on public.forum_reports
  for select to authenticated
  using (reporter_id = (select auth.uid()));

-- Privileges are separate from RLS. Never grant anon access.
revoke all on public.member_profiles, public.forum_rooms, public.forum_posts, public.forum_reports from anon;
grant select, insert, update on public.member_profiles to authenticated;
grant select on public.forum_rooms to authenticated;
grant select, insert on public.forum_posts to authenticated;
grant select, insert on public.forum_reports to authenticated;
grant usage, select on sequence public.forum_posts_id_seq to authenticated;
grant usage, select on sequence public.forum_reports_id_seq to authenticated;

-- Moderation requires trusted server-side admin operations; do not
-- grant moderator powers via user-editable metadata or public RLS.
-- This design is not launch-ready until moderation, abuse controls,
-- verified-email checks and authorization tests are complete.
