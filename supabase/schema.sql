create extension if not exists "pgcrypto";

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  company text not null,
  message text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.interview_requests (
  id uuid primary key default gen_random_uuid(),
  recruiter_name text not null,
  recruiter_email text not null,
  company text not null,
  role text not null,
  preferred_date text not null,
  notes text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.recruiter_comments (
  id uuid primary key default gen_random_uuid(),
  recruiter_name text not null,
  company text not null,
  comment text not null,
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;
alter table public.interview_requests enable row level security;
alter table public.recruiter_comments enable row level security;

drop policy if exists "public insert contact_messages" on public.contact_messages;
create policy "public insert contact_messages"
on public.contact_messages for insert
to anon, authenticated
with check (true);

drop policy if exists "public insert interview_requests" on public.interview_requests;
create policy "public insert interview_requests"
on public.interview_requests for insert
to anon, authenticated
with check (true);

drop policy if exists "public insert recruiter_comments" on public.recruiter_comments;
create policy "public insert recruiter_comments"
on public.recruiter_comments for insert
to anon, authenticated
with check (true);

drop policy if exists "service role read contact_messages" on public.contact_messages;
create policy "service role read contact_messages"
on public.contact_messages for select
to authenticated
using (auth.role() = 'service_role');

drop policy if exists "service role read interview_requests" on public.interview_requests;
create policy "service role read interview_requests"
on public.interview_requests for select
to authenticated
using (auth.role() = 'service_role');

drop policy if exists "service role read recruiter_comments" on public.recruiter_comments;
create policy "service role read recruiter_comments"
on public.recruiter_comments for select
to authenticated
using (auth.role() = 'service_role');

