-- ═══════════════════════════════════════════════════════════════════════════
-- Step 5D-1: allow the Messenger assistant on the waitlist.
--
-- Before: channel could only be 'instagram' or 'tiktok'.
-- After:  channel can be 'instagram', 'tiktok' or 'messenger'.
--
-- Nothing else changes: existing rows stay as they are, the "same number once
-- per channel" rule stays, and the table stays locked (no public access).
-- Safe to run more than once.
-- ═══════════════════════════════════════════════════════════════════════════

begin;

-- Remove the old channel rule, whatever name Postgres gave it
-- (normally "waitlist_channel_check").
do $$
declare r record;
begin
  for r in
    select con.conname
    from pg_constraint con
    where con.conrelid = 'public.waitlist'::regclass
      and con.contype = 'c'
      and pg_get_constraintdef(con.oid) ilike '%channel%'
  loop
    execute format('alter table public.waitlist drop constraint %I', r.conname);
  end loop;
end $$;

alter table public.waitlist
  add constraint waitlist_channel_check
  check (channel in ('instagram', 'tiktok', 'messenger'));

comment on table public.waitlist is
  'Waitlist for the Instagram, TikTok and Messenger assistants. Written only by /api/waitlist (service role). No public access.';

commit;
