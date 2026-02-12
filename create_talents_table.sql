-- Create Talents Table
create table if not exists public.talents (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  name text not null,
  age integer,
  gender text, -- 'male', 'female'
  location text,
  price_per_hour numeric,
  rating numeric default 5.0,
  review_count integer default 0,
  is_verified boolean default false,
  is_available_online boolean default true,
  is_available_offline boolean default true,
  profile_image text,
  gallery text[], -- Array of image URLs
  hobbies jsonb, -- Array of objects {icon: string, name: string}
  badges text[],
  bio text,
  minimum_booking_hours integer default 2,
  transport_cost text,
  total_bookings_this_week integer default 0,
  roles text[] -- Array of strings e.g. ['Talent', 'Gamer']
);

-- Enable RLS
alter table public.talents enable row level security;

-- Policies
create policy "Allow public read talents"
on public.talents for select
to anon, authenticated
using (true);

create policy "Allow authenticated insert talents"
on public.talents for insert
to authenticated
with check (true);

create policy "Allow authenticated update talents"
on public.talents for update
to authenticated
using (true);

create policy "Allow authenticated delete talents"
on public.talents for delete
to authenticated
using (true);

-- Create Scenarios Table (Simple version matching AdminPage)
create table if not exists public.scenarios (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  title text not null,
  category text,
  price numeric,
  description text,
  icon text
);

alter table public.scenarios enable row level security;

create policy "Allow public read scenarios"
on public.scenarios for select
to anon, authenticated
using (true);

create policy "Allow authenticated insert scenarios"
on public.scenarios for insert
to authenticated
with check (true);

create policy "Allow authenticated update scenarios"
on public.scenarios for update
to authenticated
using (true);

create policy "Allow authenticated delete scenarios"
on public.scenarios for delete
to authenticated
using (true);


-- Create Categories Table
create table if not exists public.categories (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  name text not null,
  icon text,
  color text,
  description text
);

alter table public.categories enable row level security;

create policy "Allow public read categories"
on public.categories for select
to anon, authenticated
using (true);

create policy "Allow authenticated insert categories"
on public.categories for insert
to authenticated
with check (true);

create policy "Allow authenticated update categories"
on public.categories for update
to authenticated
using (true);

create policy "Allow authenticated delete categories"
on public.categories for delete
to authenticated
using (true);
