-- ==============================================================================
-- TEMENIN.ID DATABASE SCHEMA (FULL VERSION)
-- ==============================================================================

-- 1. ENUMS (Status Definitions)
create type public.booking_status as enum ('pending', 'confirmed', 'completed', 'cancelled', 'rejected');
create type public.payment_status as enum ('pending', 'paid', 'refunded', 'failed');
create type public.interaction_mode as enum ('offline', 'online', 'video');
create type public.application_status as enum ('pending', 'reviewed', 'accepted', 'rejected');

-- 2. TALENTS TABLE (Mitra)
create table public.talents (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  slug text unique, -- For SEO friendly URLs (e.g. temenin.id/talent/aria-putri)
  email text unique, 
  phone text,
  
  -- Profile Details
  bio text,
  tagline text, -- Short quote like "The Good Listener"
  age integer,
  gender text,
  location text, -- City/Area
  
  -- Media
  profile_image text, -- URL
  gallery text[], -- Array of image URLs
  video_intro text, -- URL to intro video
  
  -- Attributes
  vibe_tags text[], -- Array: ['listener', 'gamer', 'joker']
  languages text[], -- Array: ['Indonesian', 'English']
  hobbies jsonb, -- Detailed hobbies with icons
  
  -- Service Details
  price_per_hour numeric default 0,
  modes public.interaction_mode[] default '{offline, online}'::public.interaction_mode[],
  
  -- Metrics
  rating numeric(3, 2) default 5.0,
  review_count integer default 0,
  is_verified boolean default false,
  is_online boolean default false, -- Real-time status
  
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. SCENARIOS TABLE (Packages)
create table public.scenarios (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  slug text unique,
  description text,
  long_description text[], -- Array of paragraphs
  
  category text, -- 'Gaming', 'Outdoor', 'Deep Talk'
  icon text, -- Material Icon Name
  color_theme text, -- hex code or variable name
  
  price_min numeric default 0,
  duration_minutes integer, -- Default duration
  
  includes jsonb, -- What user gets: [{"icon": "wifi", "text": "Free Wifi"}]
  safety_protocols text[],
  
  is_featured boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 4. BOOKINGS TABLE (Transactions)
create table public.bookings (
  id uuid default gen_random_uuid() primary key,
  
  -- Relationships
  talent_id uuid references public.talents(id) on delete set null,
  scenario_id uuid references public.scenarios(id) on delete set null,
  
  -- User Info (Guest or Auth)
  user_name text not null,
  user_email text not null,
  user_phone text not null,
  user_id uuid, -- Optional: link to auth.users if logged in
  
  -- Session Details
  booking_date date not null,
  booking_time time not null,
  duration_hours integer default 1,
  mode public.interaction_mode default 'offline',
  location_meeting_point text,
  total_price numeric not null,
  notes text,
  
  -- System Status
  status public.booking_status default 'pending',
  payment_status public.payment_status default 'pending',
  
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 5. REVIEWS TABLE
create table public.reviews (
  id uuid default gen_random_uuid() primary key,
  booking_id uuid references public.bookings(id),
  talent_id uuid references public.talents(id),
  
  reviewer_name text not null, -- Or link to user_id
  rating integer check (rating >= 1 and rating <= 5),
  comment text,
  
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 6. PARTNER APPLICATIONS (MINTRA Registration)
create table public.partner_applications (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email text not null,
  phone text not null,
  
  vibe_types text[],
  about_me text,
  experience_text text,
  social_media_links jsonb, -- Instagram/TikTok URLs
  
  status public.application_status default 'pending',
  admin_notes text,
  
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 7. ENABLE ROW LEVEL SECURITY (RLS)
alter table public.talents enable row level security;
alter table public.scenarios enable row level security;
alter table public.bookings enable row level security;
alter table public.reviews enable row level security;
alter table public.partner_applications enable row level security;

-- 8. POLICIES (Development Mode: Public Access)
-- WARNING: In production, these should be restricted!

-- Talents: Public can read, only Admin can write
create policy "Public Read Talents" on public.talents for select using (true);
create policy "Admin Write Talents" on public.talents for all using (true); -- Replace 'true' with admin check later

-- Scenarios: Public can read, only Admin can write
create policy "Public Read Scenarios" on public.scenarios for select using (true);
create policy "Admin Write Scenarios" on public.scenarios for all using (true);

-- Bookings: Users can create, Admin can view all
create policy "Users Create Bookings" on public.bookings for insert with check (true);
create policy "Admin View Bookings" on public.bookings for select using (true); 
create policy "Admin Update Bookings" on public.bookings for update using (true);

-- Partner Applications: Public can insert (apply), only Admin can view
create policy "Public Apply Partner" on public.partner_applications for insert with check (true);
create policy "Admin View Applications" on public.partner_applications for select using (true);
create policy "Admin Update Applications" on public.partner_applications for update using (true);

-- Storage Buckets (Optional: Run this in Storage section if SQL fails)
-- insert into storage.buckets (id, name, public) values ('profiles', 'profiles', true);
-- insert into storage.buckets (id, name, public) values ('scenarios', 'scenarios', true);
