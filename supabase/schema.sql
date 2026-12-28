-- Виконай у Supabase SQL Editor. Після створення користувача керівника
-- додай його UUID у public.store_managers.
create table if not exists public.store_managers (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 120),
  description text not null default '',
  price numeric(12,2) not null default 0 check (price >= 0),
  image_url text not null default '',
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null check (char_length(customer_name) between 1 and 100),
  item text not null check (char_length(item) between 1 and 200),
  details text not null default '' check (char_length(details) <= 2000),
  status text not null default 'new' check (status in ('new','in_progress','done','cancelled')),
  created_at timestamptz not null default now()
);

create or replace function public.is_store_manager()
returns boolean
language sql stable security definer
set search_path = ''
as $$ select exists(select 1 from public.store_managers where user_id = (select auth.uid())) $$;
revoke all on function public.is_store_manager() from public;
grant execute on function public.is_store_manager() to anon, authenticated;

alter table public.store_managers enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;

drop policy if exists "Managers can read manager list" on public.store_managers;
create policy "Managers can read manager list" on public.store_managers
  for select to authenticated using ((select public.is_store_manager()));

drop policy if exists "Public can view active products" on public.products;
create policy "Public can view active products" on public.products
  for select to anon, authenticated using (active or (select public.is_store_manager()));
drop policy if exists "Managers manage products" on public.products;
create policy "Managers manage products" on public.products
  for all to authenticated using ((select public.is_store_manager()))
  with check ((select public.is_store_manager()));

drop policy if exists "Anyone can submit an order request" on public.orders;
create policy "Anyone can submit an order request" on public.orders
  for insert to anon, authenticated with check (
    char_length(trim(customer_name)) > 0 and char_length(trim(item)) > 0 and status = 'new'
  );
drop policy if exists "Managers can read orders" on public.orders;
create policy "Managers can read orders" on public.orders
  for select to authenticated using ((select public.is_store_manager()));
drop policy if exists "Managers can update orders" on public.orders;
create policy "Managers can update orders" on public.orders
  for update to authenticated using ((select public.is_store_manager()))
  with check ((select public.is_store_manager()));

grant select on public.products to anon, authenticated;
grant insert, update, delete on public.products to authenticated;
grant insert on public.orders to anon, authenticated;
grant select, update on public.orders to authenticated;
grant select on public.store_managers to authenticated;
