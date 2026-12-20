-- Apply to Supabase only after review and before deploying the matching UI.
-- Public display names are separate from private member profiles.
create table if not exists public.member_public_names (
  user_id uuid primary key references auth.users(id) on delete cascade,
  username text not null
);
alter table public.member_public_names enable row level security;
revoke all on public.member_public_names from anon, authenticated;
grant select on public.member_public_names to authenticated;
create policy "Active members see public usernames"
on public.member_public_names for select to authenticated
using ((select private.is_active_verified_member()));

insert into public.member_public_names(user_id,username)
select user_id,username from public.member_profiles
on conflict (user_id) do update set username=excluded.username;

create or replace function private.sync_member_public_name()
returns trigger language plpgsql security definer set search_path=''
as $$
begin
  if tg_op='DELETE' then
    delete from public.member_public_names where user_id=old.user_id;
    return old;
  end if;
  insert into public.member_public_names(user_id,username)
  values(new.user_id,new.username)
  on conflict (user_id) do update set username=excluded.username;
  return new;
end;
$$;
revoke all on function private.sync_member_public_name() from public,anon,authenticated;
drop trigger if exists sync_member_public_name on public.member_profiles;
create trigger sync_member_public_name
after insert or update of username or delete on public.member_profiles
for each row execute function private.sync_member_public_name();

alter table public.forum_posts add column if not exists reply_to_id bigint;
create unique index if not exists forum_posts_id_room_unique on public.forum_posts(id,room_id);
alter table public.forum_posts add constraint forum_posts_reply_same_room
foreign key (reply_to_id,room_id) references public.forum_posts(id,room_id);
grant insert (reply_to_id) on public.forum_posts to authenticated;
