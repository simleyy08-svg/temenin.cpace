-- FIX RLS POLICIES FOR ADMIN PANEL

-- 1. TALENTS TABLE
ALTER TABLE public.talents ENABLE ROW LEVEL SECURITY;

-- Drop existing policies to avoid conflicts
DROP POLICY IF EXISTS "Allow public read talents" ON public.talents;
DROP POLICY IF EXISTS "Allow authenticated insert talents" ON public.talents;
DROP POLICY IF EXISTS "Allow authenticated update talents" ON public.talents;
DROP POLICY IF EXISTS "Allow authenticated delete talents" ON public.talents;
DROP POLICY IF EXISTS "Enable read access for all users" ON public.talents;
DROP POLICY IF EXISTS "Enable insert for authenticated users only" ON public.talents;
DROP POLICY IF EXISTS "Enable update for authenticated users only" ON public.talents;
DROP POLICY IF EXISTS "Enable delete for authenticated users only" ON public.talents;

-- Create permissive policies for authenticated users (Admins)
CREATE POLICY "Allow public read talents" 
ON public.talents FOR SELECT 
USING (true);

CREATE POLICY "Allow authenticated insert talents" 
ON public.talents FOR INSERT 
TO authenticated 
WITH CHECK (true);

CREATE POLICY "Allow authenticated update talents" 
ON public.talents FOR UPDATE 
TO authenticated 
USING (true);

CREATE POLICY "Allow authenticated delete talents" 
ON public.talents FOR DELETE 
TO authenticated 
USING (true);


-- 2. SCENARIOS TABLE
ALTER TABLE public.scenarios ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public read scenarios" ON public.scenarios;
DROP POLICY IF EXISTS "Allow authenticated insert scenarios" ON public.scenarios;
DROP POLICY IF EXISTS "Allow authenticated update scenarios" ON public.scenarios;
DROP POLICY IF EXISTS "Allow authenticated delete scenarios" ON public.scenarios;

CREATE POLICY "Allow public read scenarios" 
ON public.scenarios FOR SELECT 
USING (true);

CREATE POLICY "Allow authenticated insert scenarios" 
ON public.scenarios FOR INSERT 
TO authenticated 
WITH CHECK (true);

CREATE POLICY "Allow authenticated update scenarios" 
ON public.scenarios FOR UPDATE 
TO authenticated 
USING (true);

CREATE POLICY "Allow authenticated delete scenarios" 
ON public.scenarios FOR DELETE 
TO authenticated 
USING (true);


-- 3. CATEGORIES TABLE
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public read categories" ON public.categories;
DROP POLICY IF EXISTS "Allow authenticated insert categories" ON public.categories;
DROP POLICY IF EXISTS "Allow authenticated update categories" ON public.categories;
DROP POLICY IF EXISTS "Allow authenticated delete categories" ON public.categories;

CREATE POLICY "Allow public read categories" 
ON public.categories FOR SELECT 
USING (true);

CREATE POLICY "Allow authenticated insert categories" 
ON public.categories FOR INSERT 
TO authenticated 
WITH CHECK (true);

CREATE POLICY "Allow authenticated update categories" 
ON public.categories FOR UPDATE 
TO authenticated 
USING (true);

CREATE POLICY "Allow authenticated delete categories" 
ON public.categories FOR DELETE 
TO authenticated 
USING (true);


-- 4. STORAGE POLICIES (Talent Images)
-- Ensure bucket exists (idempotent-ish)
INSERT INTO storage.buckets (id, name, public) 
VALUES ('talent-images', 'talent-images', true)
ON CONFLICT (id) DO NOTHING;

-- Drop existing storage policies to ensure clean state
DROP POLICY IF EXISTS "Public Talent Images" ON storage.objects;
DROP POLICY IF EXISTS "Auth Upload Talent Images" ON storage.objects;
DROP POLICY IF EXISTS "Auth Update Talent Images" ON storage.objects;
DROP POLICY IF EXISTS "Auth Delete Talent Images" ON storage.objects;
DROP POLICY IF EXISTS "Give me access to everything" ON storage.objects;

-- Create comprehensive storage policies
CREATE POLICY "Public Talent Images" 
ON storage.objects FOR SELECT 
USING (bucket_id = 'talent-images');

CREATE POLICY "Auth Upload Talent Images" 
ON storage.objects FOR INSERT 
TO authenticated 
WITH CHECK (bucket_id = 'talent-images');

CREATE POLICY "Auth Update Talent Images" 
ON storage.objects FOR UPDATE 
TO authenticated 
USING (bucket_id = 'talent-images');

CREATE POLICY "Auth Delete Talent Images" 
ON storage.objects FOR DELETE 
TO authenticated 
USING (bucket_id = 'talent-images');


-- 5. BOOKINGS (Update status)
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow authenticated update bookings" ON public.bookings;
DROP POLICY IF EXISTS "Allow authenticated view bookings" ON public.bookings;

CREATE POLICY "Allow authenticated view bookings" 
ON public.bookings FOR SELECT 
TO authenticated 
USING (true);

CREATE POLICY "Allow authenticated update bookings" 
ON public.bookings FOR UPDATE 
TO authenticated 
USING (true);
