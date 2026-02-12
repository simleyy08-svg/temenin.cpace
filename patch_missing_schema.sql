-- Add Site Settings (Missing in your schema)
CREATE TABLE IF NOT EXISTS public.site_settings (
    id integer primary key default 1,
    site_name text default 'Temenin',
    notification_email text default 'admin@temenin.id',
    whatsapp_number text default '+62 812-3456-7890',
    updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
    constraint single_row check (id = 1)
);

INSERT INTO public.site_settings (id, site_name, notification_email, whatsapp_number)
VALUES (1, 'Temenin', 'admin@temenin.id', '+62 812-3456-7890')
ON CONFLICT (id) DO NOTHING;

-- Enable RLS for site_settings
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies WHERE tablename = 'site_settings' AND policyname = 'Site settings are viewable by everyone'
    ) THEN
        CREATE POLICY "Site settings are viewable by everyone" ON public.site_settings FOR SELECT USING (true);
    END IF;

    IF NOT EXISTS (
        SELECT 1 FROM pg_policies WHERE tablename = 'site_settings' AND policyname = 'Site settings are updateable by admins only'
    ) THEN
        CREATE POLICY "Site settings are updateable by admins only" ON public.site_settings FOR UPDATE USING (
            auth.uid() IN (SELECT id FROM public.profiles WHERE role = 'admin')
        );
    END IF;
END
$$;

-- Talents Table Updates (Adding columns used by AdminPage)
ALTER TABLE public.talents ADD COLUMN IF NOT EXISTS is_available_online boolean DEFAULT true;
ALTER TABLE public.talents ADD COLUMN IF NOT EXISTS is_available_offline boolean DEFAULT true;
ALTER TABLE public.talents ADD COLUMN IF NOT EXISTS badges text[];
ALTER TABLE public.talents ADD COLUMN IF NOT EXISTS minimum_booking_hours integer DEFAULT 2;
ALTER TABLE public.talents ADD COLUMN IF NOT EXISTS transport_cost text;
ALTER TABLE public.talents ADD COLUMN IF NOT EXISTS total_bookings_this_week integer DEFAULT 0;
ALTER TABLE public.talents ADD COLUMN IF NOT EXISTS roles text[];

-- Scenarios Table Updates
ALTER TABLE public.scenarios ADD COLUMN IF NOT EXISTS price numeric; 

-- Bookings Table Updates (Aligning with frontend payload)
ALTER TABLE public.bookings ADD COLUMN IF NOT EXISTS user_contact text;
ALTER TABLE public.bookings ADD COLUMN IF NOT EXISTS talent_name text;
ALTER TABLE public.bookings ADD COLUMN IF NOT EXISTS date date;
ALTER TABLE public.bookings ADD COLUMN IF NOT EXISTS time text;
ALTER TABLE public.bookings ADD COLUMN IF NOT EXISTS activity_type text;

-- Ensure RLS on bookings allows public insert for "Guest Booking" flow if needed
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies WHERE tablename = 'bookings' AND policyname = 'Allow public insert bookings'
    ) THEN
        CREATE POLICY "Allow public insert bookings" ON public.bookings FOR INSERT WITH CHECK (true);
    END IF;
END
$$;
