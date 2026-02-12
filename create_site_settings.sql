-- Create Site Settings Table
create table if not exists public.site_settings (
    id integer primary key default 1,
    site_name text default 'Temenin',
    notification_email text default 'admin@temenin.id',
    whatsapp_number text default '+62 812-3456-7890',
    updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
    constraint single_row check (id = 1)
);

-- Insert default row if not exists
insert into public.site_settings (id, site_name, notification_email, whatsapp_number)
values (1, 'Temenin', 'admin@temenin.id', '+62 812-3456-7890')
on conflict (id) do nothing;

-- Function to update updated_at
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

-- RLS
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
