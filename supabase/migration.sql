-- Run this once in Supabase: Dashboard -> SQL Editor -> New query -> paste -> Run

-- 1. Who's allowed to log in, and who's an admin
create table if not exists allowed_emails (
  email text primary key,
  is_admin boolean not null default false,
  added_at timestamptz not null default now()
);

alter table allowed_emails enable row level security;
-- No policies = only the service_role key (used server-side by admin actions) can read/write this table.
-- Regular logged-in users cannot query it directly, which is intentional.

-- 2. The key-value store that replaces the old artifact "window.storage" API
create table if not exists kv_store (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users(id) on delete cascade,
  key text not null,
  value jsonb not null,
  shared boolean not null default false,
  updated_at timestamptz not null default now()
);

-- Personal rows are unique per (user, key). Shared rows are unique per key regardless of who wrote them.
create unique index if not exists kv_personal_unique
  on kv_store (user_id, key) where shared = false;
create unique index if not exists kv_shared_unique
  on kv_store (key) where shared = true;

alter table kv_store enable row level security;

-- Users can read/write their OWN personal rows
create policy "read own personal rows" on kv_store
  for select using (shared = false and auth.uid() = user_id);
create policy "write own personal rows" on kv_store
  for insert with check (shared = false and auth.uid() = user_id);
create policy "update own personal rows" on kv_store
  for update using (shared = false and auth.uid() = user_id);
create policy "delete own personal rows" on kv_store
  for delete using (shared = false and auth.uid() = user_id);

-- Any logged-in user can read/write SHARED rows (visible to everyone, same as the original artifact spec)
create policy "read shared rows" on kv_store
  for select using (shared = true);
create policy "write shared rows" on kv_store
  for insert with check (shared = true);
create policy "update shared rows" on kv_store
  for update using (shared = true);
