-- ═══════════════════════════════════════════════════════════════════════════
-- Step 5F: link service orders to the logged-in customer ("My orders").
--
-- What this does:
--   • Adds user_id to service_orders. It is filled in by our server route
--     /api/orders ONLY after the server has checked the person's log-in with
--     Supabase. Orders from logged-out visitors keep user_id empty (null).
--   • If a user account is deleted, their orders are kept and user_id is
--     simply cleared (on delete set null).
--   • Adds an index so one person's orders load quickly (newest first).
--
-- Security is unchanged:
--   • Row Level Security stays ON and FORCED, with NO policies, so the public
--     ("anon") and logged-in ("authenticated") roles still can't read, add,
--     change or delete anything in this table.
--   • Customers see their own orders only through our server route
--     /api/my-orders, which checks their log-in and filters by user_id.
-- ═══════════════════════════════════════════════════════════════════════════

alter table public.service_orders
  add column if not exists user_id uuid references auth.users (id) on delete set null;

comment on column public.service_orders.user_id is
  'The logged-in customer who placed the order (checked on the server). Null for logged-out visitors.';

create index if not exists service_orders_user_id_created_at_idx
  on public.service_orders (user_id, created_at desc)
  where user_id is not null;

-- Keep it locked down (same as Step 4A): RLS on and forced, no public table rights.
alter table public.service_orders enable row level security;
alter table public.service_orders force row level security;
revoke all on table public.service_orders from anon, authenticated;
