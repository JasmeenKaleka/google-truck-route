-- Run this in the Supabase SQL editor after creating the project.
-- Keep the service role key server-side only. Public inserts should go through API routes.

create extension if not exists pgcrypto;

create table if not exists public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  topic text not null,
  message text not null,
  mode text not null check (mode in ('contact', 'consultation')),
  consent boolean not null default false,
  reviewed_at timestamptz
);

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  email text not null unique,
  consent boolean not null default false,
  consent_source text not null default 'website',
  unsubscribed_at timestamptz
);

create table if not exists public.donations (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  stripe_session_id text not null unique,
  amount_total integer,
  currency text,
  cadence text not null default 'one_time',
  payment_status text
);

alter table public.contact_submissions enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.donations enable row level security;

drop policy if exists "No public contact read" on public.contact_submissions;
drop policy if exists "No public newsletter read" on public.newsletter_subscribers;
drop policy if exists "No public donation read" on public.donations;

create policy "Service role manages contact submissions"
on public.contact_submissions
for all
using (auth.role() = 'service_role')
with check (auth.role() = 'service_role');

create policy "Service role manages newsletter subscribers"
on public.newsletter_subscribers
for all
using (auth.role() = 'service_role')
with check (auth.role() = 'service_role');

create policy "Service role manages donations"
on public.donations
for all
using (auth.role() = 'service_role')
with check (auth.role() = 'service_role');

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('public-assets', 'public-assets', true, 5242880, array['image/png', 'image/jpeg', 'image/webp', 'image/avif'])
on conflict (id) do nothing;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('private-documents', 'private-documents', false, 10485760, array['application/pdf', 'image/png', 'image/jpeg'])
on conflict (id) do nothing;
