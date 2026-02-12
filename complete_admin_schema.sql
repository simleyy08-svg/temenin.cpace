-- ALL IN ONE SQL SCHEMA
-- 1. AUTH & PROFILES
-- Create Profiles Table associated with Auth Users
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade not null primary key,
  email text,
  role text default 'user', -- 'admin' or 'user'
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security
alter table public.profiles enable row level security;

-- Policies
create policy "Public profiles are viewable by everyone." on public.profiles
  for select using (true);

create policy "Users can update own profile." on public.profiles
  for update using (auth.uid() = id);

-- Function to create profile on Signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, role)
  values (new.id, new.email, 'user');
  return new;
end;
$$ language plpgsql security definer;

-- Trigger
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();


-- 2. TALENTS, SCENARIOS, CATEGORIES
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
create policy "Allow public read talents" on public.talents for select to anon, authenticated using (true);
create policy "Allow authenticated insert talents" on public.talents for insert to authenticated with check (true);
create policy "Allow authenticated update talents" on public.talents for update to authenticated using (true);
create policy "Allow authenticated delete talents" on public.talents for delete to authenticated using (true);


-- Create Scenarios Table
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
create policy "Allow public read scenarios" on public.scenarios for select to anon, authenticated using (true);
create policy "Allow authenticated insert scenarios" on public.scenarios for insert to authenticated with check (true);
create policy "Allow authenticated update scenarios" on public.scenarios for update to authenticated using (true);
create policy "Allow authenticated delete scenarios" on public.scenarios for delete to authenticated using (true);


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
create policy "Allow public read categories" on public.categories for select to anon, authenticated using (true);
create policy "Allow authenticated insert categories" on public.categories for insert to authenticated with check (true);
create policy "Allow authenticated update categories" on public.categories for update to authenticated using (true);
create policy "Allow authenticated delete categories" on public.categories for delete to authenticated using (true);


-- 3. BOOKINGS AND APPLICATIONS
-- Create bookings table
create table if not exists public.bookings (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  user_name text not null,
  user_contact text not null, -- WhatsApp number
  talent_id text not null, -- Can be UUID or string ID from sample data
  talent_name text not null,
  date date not null,
  time text not null,
  duration integer not null, -- in hours
  total_price numeric not null,
  status text default 'pending', -- pending, confirmed, completed, cancelled
  notes text,
  activity_type text
);

-- Create talent_applications table
create table if not exists public.talent_applications (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  name text not null,
  email text not null,
  phone text not null,
  city text,
  vibes text[], -- Array of strings
  about text,
  experience text,
  status text default 'new' -- new, reviewed, accepted, rejected
);

-- Enable RLS
alter table public.bookings enable row level security;
alter table public.talent_applications enable row level security;

-- Policies
create policy "Allow public insert bookings" on public.bookings for insert to anon, authenticated with check (true);
create policy "Allow authenticated view bookings" on public.bookings for select to authenticated using (true);
create policy "Allow authenticated update bookings" on public.bookings for update to authenticated using (true);

create policy "Allow public insert applications" on public.talent_applications for insert to anon, authenticated with check (true);
create policy "Allow authenticated view applications" on public.talent_applications for select to authenticated using (true);
create policy "Allow authenticated update applications" on public.talent_applications for update to authenticated using (true);


-- 4. SITE SETTINGS
create table if not exists public.site_settings (
    id integer primary key default 1,
    site_name text default 'Temenin',
    notification_email text default 'admin@temenin.id',
    whatsapp_number text default '+62 812-3456-7890',
    updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
    constraint single_row check (id = 1)
);

insert into public.site_settings (id, site_name, notification_email, whatsapp_number)
values (1, 'Temenin', 'admin@temenin.id', '+62 812-3456-7890')
on conflict (id) do nothing;

create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger handle_updated_at
  before update on public.site_settings
  for each row
  execute procedure public.handle_updated_at();

alter table public.site_settings enable row level security;

create policy "Site settings are viewable by everyone"
    on public.site_settings for select
    using (true);

create policy "Site settings are updateable by admins only"
  on public.site_settings for update
  using (
    auth.uid() in (
      select id from public.profiles where role = 'admin'
    )
  );

-- STORAGE BUCKET POLICIES (Can be run in SQL Editor too, assuming bucket 'talent-images' exists)
-- This usually requires creating bucket first via dashboard or API. SQL for storage policies depends on storage schema being exposed.
-- Assuming storage schema is available:
-- insert into storage.buckets (id, name, public) values ('talent-images', 'talent-images', true) on conflict do nothing;
-- create policy "Public Access" on storage.objects for select using ( bucket_id = 'talent-images' );
-- create policy "Auth Upload" on storage.objects for insert with check ( bucket_id = 'talent-images' and auth.role() = 'authenticated' );
