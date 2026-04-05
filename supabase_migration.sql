-- ============================================================
-- Jalankan SQL ini di Supabase:
-- Dashboard → SQL Editor → New Query → paste → Run
-- ============================================================

-- Tabel favorites per user
create table if not exists favorites (
  id          bigint generated always as identity primary key,
  user_id     text        not null,   -- username dari simulasi login
  movie_id    integer     not null,
  title       text        not null,
  overview    text,
  poster_path text,
  vote_average numeric(4,2),
  release_date text,
  created_at  timestamptz default now(),

  -- satu user tidak bisa duplicate film yang sama
  unique (user_id, movie_id)
);

-- Index supaya query per user cepat
create index if not exists favorites_user_id_idx on favorites(user_id);

-- ⚠️  Row Level Security
-- Karena kita pakai simulasi login (bukan Supabase Auth),
-- kita matikan RLS dan proteksi lewat anon key saja.
-- Untuk production gunakan Supabase Auth + RLS policy.
alter table favorites disable row level security;
