create table public.admins (user_id uuid primary key references auth.users on delete cascade);
insert into public.admins values ('622788b2-2043-46d1-89cb-58216a5e3538');

create table public.activities (
  id text primary key,
  title text not null,
  price_eur numeric not null check (price_eur >= 0),
  image_url text,
  active boolean not null default true,
  category text not null default 'other',
  capacity text not null default 'cap_1_rider',
  terrain text not null default 'terrain_agafay',
  description jsonb not null default '{}',
  included jsonb not null default '{}'
);
insert into public.activities (id, title, price_eur, category, capacity, terrain) values
  ('buggy-1000cc','Buggy 1000cc',75,'buggy','cap_2_seats','terrain_agafay'),
  ('buggy-550cc','Buggy 550cc',50,'buggy','cap_2_seats','terrain_canyon'),
  ('quad-simple','Quad simple',20,'quad','cap_1_rider','terrain_palmeraie'),
  ('quad-double','Quad double',25,'quad','cap_2_riders','terrain_palmeraie'),
  ('dromadaire','Dromadaire',10,'camel','cap_1_rider','terrain_agafay');

create table public.settings (
  id int primary key check (id = 1),
  whatsapp text not null,
  hero_url text,
  texts jsonb not null default '{}'
);
insert into public.settings (id, whatsapp) values (1, '212764465459');

alter table public.admins enable row level security;
alter table public.activities enable row level security;
alter table public.settings enable row level security;

grant select on public.admins to authenticated;
grant select on public.activities, public.settings to anon, authenticated;
grant insert, update, delete on public.activities to authenticated;
grant update on public.settings to authenticated;

create policy "own row" on public.admins for select to authenticated using (user_id = auth.uid());
create policy "read" on public.activities for select using (true);
create policy "read" on public.settings for select using (true);
create policy "admin update" on public.activities for update to authenticated
  using (exists (select 1 from public.admins where user_id = auth.uid()));
create policy "admin insert" on public.activities for insert to authenticated
  with check (exists (select 1 from public.admins where user_id = auth.uid()));
create policy "admin delete" on public.activities for delete to authenticated
  using (exists (select 1 from public.admins where user_id = auth.uid()));
create policy "admin update" on public.settings for update to authenticated
  using (exists (select 1 from public.admins where user_id = auth.uid()));

insert into storage.buckets (id, name, public) values ('images','images',true);
create policy "admin upload" on storage.objects for insert to authenticated
  with check (bucket_id = 'images' and exists (select 1 from public.admins where user_id = auth.uid()));
