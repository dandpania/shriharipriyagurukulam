-- Run this SQL in Supabase SQL Editor.
create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title_hi text not null,
  title_en text,
  description_hi text,
  event_date date,
  published boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.events enable row level security;

-- Public visitors can only read published events.
create policy "Public can read published events"
on public.events for select
to anon, authenticated
using (published = true);

-- Signed-in users can manage records. IMPORTANT: restrict admin account access
-- using Supabase Auth user allow-list before public launch.
create table if not exists public.site_admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);
alter table public.site_admins enable row level security;
create policy "Admins can view their own admin record"
on public.site_admins for select to authenticated
using (user_id = auth.uid());

create policy "Admins can insert events"
on public.events for insert to authenticated
with check (exists (select 1 from public.site_admins a where a.user_id = auth.uid()));
create policy "Admins can update events"
on public.events for update to authenticated
using (exists (select 1 from public.site_admins a where a.user_id = auth.uid()))
with check (exists (select 1 from public.site_admins a where a.user_id = auth.uid()));
create policy "Admins can delete events"
on public.events for delete to authenticated
using (exists (select 1 from public.site_admins a where a.user_id = auth.uid()));

-- After creating your admin user in Supabase Authentication > Users,
-- replace USER_UUID below with that user's UUID and run:
-- insert into public.site_admins(user_id) values ('USER_UUID');
