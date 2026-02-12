-- 1. Create bookings table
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
  notes text
);

-- 2. Create talent_applications table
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

-- 3. Enable RLS (Row Level Security)
alter table public.bookings enable row level security;
alter table public.talent_applications enable row level security;

-- 4. Create Policies (Since we don't have user auth yet, we allow public inserts)

-- Policy for Bookings
-- Allow anyone (anon) to insert a booking
create policy "Allow public insert bookings"
on public.bookings for insert
to anon, authenticated
with check (true);

-- Allow admins (authenticated) to view all bookings
-- Note: In a real app, users should only see their own. For now, public/anon usually can't select unless we explicit allow.
create policy "Allow authenticated view bookings"
on public.bookings for select
to authenticated
using (true);

create policy "Allow authenticated update bookings"
on public.bookings for update
to authenticated
using (true);

-- Policy for Talent Applications
-- Allow anyone to submit application
create policy "Allow public insert applications"
on public.talent_applications for insert
to anon, authenticated
with check (true);

-- Allow admins to view applications
create policy "Allow authenticated view applications"
on public.talent_applications for select
to authenticated
using (true);

create policy "Allow authenticated update applications"
on public.talent_applications for update
to authenticated
using (true);
