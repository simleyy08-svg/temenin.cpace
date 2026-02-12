-- ALUR LOGIN ADMIN MENGGUNAKAN SUPABASE AUTH
-- 1. Pastikan fitur Auth (Email/Password) aktif di Supabase Dashboard.
-- 2. Jalankan script di bawah ini di SQL Editor Supabase untuk membuat tabel profiles dan automasi role.

-- 1. Create Profiles Table associated with Auth Users
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade not null primary key,
  email text,
  role text default 'user', -- 'admin' or 'user'
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Enable Row Level Security
alter table public.profiles enable row level security;

-- 3. Policies
-- Allow users to read profiles (needed for checking role)
create policy "Public profiles are viewable by everyone." on public.profiles
  for select using (true);

-- Allow users to update their own profile
create policy "Users can update own profile." on public.profiles
  for update using (auth.uid() = id);

-- 4. Function to create profile on Signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, role)
  values (new.id, new.email, 'user');
  return new;
end;
$$ language plpgsql security definer;

-- 5. Trigger
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- CARA UNTUK MEMBUAT USER ADMIN PERTAMA KALI:
-- 1. Buka Menu Authentication di Supabase, lalu "Add User" (Invite).
-- 2. Masukkan email admin (contoh: admin@temenin.id) dan password.
-- 3. JANGAN LUPA konfirmasi email jika required, atau matikan "Confirm Email" di settings.
-- 4. Set user tersebut menjadi admin dengan menjalankan SQL ini:
--    UPDATE public.profiles SET role = 'admin' WHERE email = 'admin@temenin.id';

-- Setelah itu, user tersebut bisa login di /login-admin
