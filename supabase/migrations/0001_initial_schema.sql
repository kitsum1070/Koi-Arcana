-- Koi-Arcana Phase 1 initial schema (Supabase / PostgreSQL)
-- Single-user private tables with Row Level Security and optimistic versioning.
-- Kept cleanly prefixed (`arcana_*`) so it can coexist alongside Koi-Jarvis `boards`.

create table if not exists public.arcana_snapshots (
  user_id uuid primary key references auth.users (id) on delete cascade,
  version integer not null default 1 check (version >= 1),
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.arcana_goals (
  id text primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  title_hk text not null,
  title_ja text not null,
  wins_this_month integer not null default 0 check (wins_this_month >= 0),
  archived boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.arcana_tasks (
  id text primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  goal_id text references public.arcana_goals (id) on delete set null,
  title_hk text not null,
  title_ja text not null,
  duration_min smallint not null check (duration_min in (5, 10, 15, 30)),
  context text not null check (context in ('anywhere', 'home')),
  kind text not null check (kind in ('oneoff', 'repeat')),
  from_shelf boolean not null default false,
  done boolean not null default false,
  source text not null default 'app',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.arcana_shelf (
  id text primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  kind text not null check (kind in ('read', 'shortcut')),
  title_hk text not null,
  title_ja text not null,
  note text not null default '',
  url text not null default '',
  in_now boolean not null default false,
  is_read boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.arcana_moments (
  id text primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  title_hk text not null,
  title_ja text not null,
  tag_hk text not null,
  tag_ja text not null,
  completed_at timestamptz not null default now()
);

create index if not exists arcana_tasks_user_idx on public.arcana_tasks (user_id, done);
create index if not exists arcana_shelf_user_idx on public.arcana_shelf (user_id, kind, is_read);
create index if not exists arcana_moments_user_idx on public.arcana_moments (user_id, completed_at desc);

alter table public.arcana_snapshots enable row level security;
alter table public.arcana_goals enable row level security;
alter table public.arcana_tasks enable row level security;
alter table public.arcana_shelf enable row level security;
alter table public.arcana_moments enable row level security;

create policy "arcana_snapshots_owner" on public.arcana_snapshots
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "arcana_goals_owner" on public.arcana_goals
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "arcana_tasks_owner" on public.arcana_tasks
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "arcana_shelf_owner" on public.arcana_shelf
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "arcana_moments_owner" on public.arcana_moments
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
