-- Create Storage Bucket for talent images
INSERT INTO storage.buckets (id, name, public) 
VALUES ('talent-images', 'talent-images', true)
ON CONFLICT (id) DO NOTHING;

-- Storage Policy for talent images
CREATE POLICY "Public Talent Images" ON storage.objects FOR SELECT USING (bucket_id = 'talent-images');
CREATE POLICY "Auth Upload Talent Images" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'talent-images' AND auth.role() = 'authenticated');
CREATE POLICY "Auth Update Talent Images" ON storage.objects FOR UPDATE USING (bucket_id = 'talent-images' AND auth.role() = 'authenticated');
CREATE POLICY "Auth Delete Talent Images" ON storage.objects FOR DELETE USING (bucket_id = 'talent-images' AND auth.role() = 'authenticated');
