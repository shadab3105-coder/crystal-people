-- Run this in the Supabase SQL Editor
create table if not exists reviews (
  id uuid primary key default gen_random_uuid(),
  employee_id text not null,
  employee_name text not null,
  month text not null,                -- format: 2026-12
  output_quality int not null check (output_quality between 1 and 5),
  attendance int not null check (attendance between 1 and 5),
  teamwork int not null check (teamwork between 1 and 5),
  comment text,
  created_at timestamptz default now(),
  unique (employee_id, month)        -- one review per employee per month
);

-- This is a prototype, so we allow anon access (login is hardcoded)
alter table reviews enable row level security;
create policy "anon all" on reviews for all using (true) with check (true);
