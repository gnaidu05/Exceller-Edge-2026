-- Run once in Supabase > SQL Editor.
-- First change CHANGE-ME below to your own event passcode (12+ characters).
-- Do NOT save your real passcode into this GitHub file.
create table ee_settings (passcode text not null);
insert into ee_settings values ('CHANGE-ME');
create table ee_marks (guest_id text primary key, in_at timestamptz not null default now(), in_by text, bag_at timestamptz, bag_by text);
create table ee_extra (id text primary key default gen_random_uuid()::text, name text not null, phone text not null default '', grp text not null default '');

-- No direct table access from the web; only the passcode-protected functions below.
alter table ee_settings enable row level security;
alter table ee_marks enable row level security;
alter table ee_extra enable row level security;
revoke all on ee_settings, ee_marks, ee_extra from anon, authenticated;

create function ee_check(p_code text) returns void language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from ee_settings where passcode = p_code and passcode <> 'CHANGE-ME') then
    raise exception 'Wrong event passcode';
  end if;
end $$;

create function ee_snapshot(p_code text) returns json language plpgsql security definer set search_path = public as $$
begin
  perform ee_check(p_code);
  return json_build_object(
    'marks', (select coalesce(json_agg(m), '[]'::json) from ee_marks m),
    'extra', (select coalesce(json_agg(e), '[]'::json) from ee_extra e));
end $$;

create function ee_mark(p_code text, p_id text, p_staff text, p_bag boolean) returns json language plpgsql security definer set search_path = public as $$
declare n int;
begin
  perform ee_check(p_code);
  if p_bag then
    if not exists (select 1 from ee_marks where guest_id = p_id) then raise exception 'Guest has not checked in'; end if;
    update ee_marks set bag_at = now(), bag_by = p_staff where guest_id = p_id and bag_at is null;
  else
    insert into ee_marks (guest_id, in_by) values (p_id, p_staff) on conflict (guest_id) do nothing;
  end if;
  get diagnostics n = row_count;
  return json_build_object('already', n = 0);
end $$;

create function ee_add(p_code text, p_name text, p_phone text, p_group text) returns void language plpgsql security definer set search_path = public as $$
begin
  perform ee_check(p_code);
  insert into ee_extra (name, phone, grp) values (p_name, coalesce(p_phone, ''), coalesce(p_group, ''));
end $$;

revoke execute on function ee_check(text) from public, anon, authenticated;
grant execute on function ee_snapshot(text), ee_mark(text, text, text, boolean), ee_add(text, text, text, text) to anon;

-- Undo check-in / bag handover
create or replace function ee_undo(p_code text, p_id text, p_bag boolean) returns void language plpgsql security definer set search_path = public as $$
begin
  perform ee_check(p_code);
  if p_bag then
    update ee_marks set bag_at = null, bag_by = null where guest_id = p_id;
  else
    if exists (select 1 from ee_marks where guest_id = p_id and bag_at is not null) then raise exception 'Undo the bag handover first (Reception tab)'; end if;
    delete from ee_marks where guest_id = p_id;
  end if;
end $$;
grant execute on function ee_undo(text, text, boolean) to anon;
