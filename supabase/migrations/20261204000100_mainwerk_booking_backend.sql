create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
create table if not exists private.admin_allowlist (
  email text primary key check (email = lower(email))
);
insert into private.admin_allowlist(email) values ('mainwerk-kelsterbach@outlook.de') on conflict do nothing;
revoke all on private.admin_allowlist from public, anon, authenticated;
create or replace function public.is_mainwerk_admin()
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from private.admin_allowlist a
    where a.email = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;
revoke all on function public.is_mainwerk_admin() from public, anon;
grant execute on function public.is_mainwerk_admin() to authenticated;
create table if not exists public.booking_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 100),
  email text not null check (char_length(email) between 5 and 254),
  phone text check (phone is null or char_length(phone) <= 40),
  service text not null check (service in ('Hausmeisterservice','Montagearbeiten','Kleinreparaturen','Maler- & Ausbesserungsarbeiten','Garten- & Grundstückspflege','Winterdienst','Entrümpelungen','Grabpflege','Sonstige Anfrage')),
  location text check (location is null or char_length(location) <= 120),
  preferred_date date,
  preferred_time time,
  message text not null check (char_length(message) between 10 and 3000),
  status text not null default 'pending' check (status in ('pending','contacted','confirmed','completed','cancelled')),
  created_at timestamptz not null default now()
);
alter table public.booking_requests enable row level security;
revoke all on public.booking_requests from public, anon, authenticated;
grant insert on public.booking_requests to anon, authenticated;
grant select, update on public.booking_requests to authenticated;
drop policy if exists "Public can submit pending booking requests" on public.booking_requests;
create policy "Public can submit pending booking requests"
on public.booking_requests for insert to anon, authenticated
with check (status = 'pending');
drop policy if exists "MainWerk admin can read bookings" on public.booking_requests;
create policy "MainWerk admin can read bookings"
on public.booking_requests for select to authenticated
using (public.is_mainwerk_admin());
drop policy if exists "MainWerk admin can update bookings" on public.booking_requests;
create policy "MainWerk admin can update bookings"
on public.booking_requests for update to authenticated
using (public.is_mainwerk_admin())
with check (public.is_mainwerk_admin());
