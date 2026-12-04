drop policy if exists "MainWerk admin can read bookings" on public.booking_requests;
drop policy if exists "MainWerk admin can update bookings" on public.booking_requests;
revoke all on function public.is_mainwerk_admin() from public, anon, authenticated;
drop function public.is_mainwerk_admin();
grant usage on schema private to authenticated;
create or replace function private.is_mainwerk_admin()
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from private.admin_allowlist a
    where a.email = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;
revoke all on function private.is_mainwerk_admin() from public, anon;
grant execute on function private.is_mainwerk_admin() to authenticated;
create policy "MainWerk admin can read bookings"
on public.booking_requests for select to authenticated
using (private.is_mainwerk_admin());
create policy "MainWerk admin can update bookings"
on public.booking_requests for update to authenticated
using (private.is_mainwerk_admin())
with check (private.is_mainwerk_admin());
