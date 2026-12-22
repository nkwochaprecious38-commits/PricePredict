-- PricePredict schema. Run once in Supabase > SQL Editor.
-- Everything is prefixed ppx_ so existing tables in the project are not touched.

create table public.ppx_accounts (
  user_id uuid primary key references auth.users on delete cascade,
  full_name text not null default '',
  company text not null default '',
  currency text not null default 'USD' check (currency ~ '^[A-Z]{3}$'),
  created_at timestamptz not null default now()
);

-- Written only by the server (service role) or by an administrator. Users can read.
create table public.ppx_subscriptions (
  user_id uuid primary key references auth.users on delete cascade,
  plan text not null default 'free' check (plan in ('free','starter','growth','scale')),
  status text not null default 'active',
  stripe_customer_id text,
  stripe_subscription_id text,
  updated_at timestamptz not null default now()
);

create table public.ppx_suppliers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  name text not null check (length(name) between 1 and 200),
  email text, category text,
  created_at timestamptz not null default now(),
  unique (id, user_id)
);

create table public.ppx_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  name text not null check (length(name) between 1 and 200),
  category text, unit text not null default 'unit',
  created_at timestamptz not null default now(),
  unique (id, user_id)
);

-- Composite foreign keys stop a row from pointing at another user's record.
create table public.ppx_prices (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  item_id uuid not null,
  supplier_id uuid,
  unit_price numeric(18,4) not null check (unit_price > 0),
  quantity numeric(18,4) not null default 1 check (quantity > 0),
  purchased_on date not null,
  created_at timestamptz not null default now(),
  foreign key (item_id, user_id) references public.ppx_items (id, user_id) on delete cascade,
  foreign key (supplier_id, user_id) references public.ppx_suppliers (id, user_id) on delete set null (supplier_id)
);

create table public.ppx_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  item_id uuid not null,
  title text not null check (length(title) between 1 and 200),
  quantity numeric(18,4) not null check (quantity > 0),
  needed_by date,
  status text not null default 'open' check (status in ('open','awarded','cancelled')),
  predicted_price numeric(18,4), predicted_low numeric(18,4), predicted_high numeric(18,4),
  confidence text, sample_size int,
  awarded_quote_id uuid,
  awarded_price numeric(18,4),
  ai_brief jsonb,
  created_at timestamptz not null default now(),
  unique (id, user_id),
  foreign key (item_id, user_id) references public.ppx_items (id, user_id) on delete cascade
);

create table public.ppx_quotes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  event_id uuid not null,
  supplier_id uuid not null,
  unit_price numeric(18,4) not null check (unit_price > 0),
  lead_days int check (lead_days >= 0),
  created_at timestamptz not null default now(),
  foreign key (event_id, user_id) references public.ppx_events (id, user_id) on delete cascade,
  foreign key (supplier_id, user_id) references public.ppx_suppliers (id, user_id) on delete cascade
);

-- One row per prediction or AI brief. Append-only for users.
create table public.ppx_usage (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users on delete cascade,
  kind text not null check (kind in ('prediction','ai_brief')),
  created_at timestamptz not null default now()
);

create index on public.ppx_prices (user_id, item_id, purchased_on);
create index on public.ppx_events (user_id, created_at desc);
create index on public.ppx_quotes (user_id, event_id);
create index on public.ppx_usage (user_id, created_at);

-- Monthly allowance, enforced in the database so it cannot be bypassed from the browser.
create or replace function public.ppx_consume(p_kind text) returns boolean
language plpgsql security definer set search_path = '' as $$
declare v_plan text; v_limit int; v_used int; v_uid uuid := auth.uid();
begin
  if v_uid is null then return false; end if;
  perform pg_advisory_xact_lock(hashtext(v_uid::text));
  select plan into v_plan from public.ppx_subscriptions where user_id = v_uid and status in ('active','trialing');
  -- keep in step with lib/plans.ts
  v_limit := case coalesce(v_plan,'free') when 'starter' then 50 when 'growth' then 200 when 'scale' then 1000 else 5 end;
  select count(*) into v_used from public.ppx_usage where user_id = v_uid and created_at >= date_trunc('month', now());
  if v_used >= v_limit then return false; end if;
  insert into public.ppx_usage (user_id, kind) values (v_uid, p_kind);
  return true;
end $$;
revoke all on function public.ppx_consume(text) from public, anon;
grant execute on function public.ppx_consume(text) to authenticated;

do $$ declare t text; begin
  foreach t in array array['ppx_accounts','ppx_subscriptions','ppx_suppliers','ppx_items','ppx_prices','ppx_events','ppx_quotes','ppx_usage'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
    execute format('grant all on public.%I to service_role', t);
  end loop;
  foreach t in array array['ppx_accounts','ppx_suppliers','ppx_items','ppx_prices','ppx_events','ppx_quotes'] loop
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
    execute format('create policy own_rows on public.%I for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid())', t);
  end loop;
  foreach t in array array['ppx_subscriptions','ppx_usage'] loop
    execute format('grant select on public.%I to authenticated', t);
    execute format('create policy own_read on public.%I for select to authenticated using (user_id = auth.uid())', t);
  end loop;
end $$;
