create table public.products (
 id text primary key,
 payload jsonb not null,
 price_mad numeric(12,2) check(price_mad >= 0),
 stock integer check(stock >= 0),
 approved boolean not null default false,
 updated_at timestamptz not null default now(),
 check (not approved or (price_mad is not null and stock is not null))
);
alter table public.products enable row level security;
revoke all on public.products from anon, authenticated;
grant select on public.products to anon, authenticated;
create policy "public approved catalog" on public.products for select to anon, authenticated using (approved);
grant all on public.products to service_role;
