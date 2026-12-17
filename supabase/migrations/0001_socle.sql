-- Socle du panel : profils, boutiques, mémoire du robot.
-- Chaque compte ne voit que ses propres données.

create table public.shops (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 60),
  shopify_domain text,
  step smallint not null default 1 check (step between 1 and 10),
  created_at timestamptz not null default now()
);
create index shops_owner_idx on public.shops (owner_id, created_at);

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default '' check (char_length(display_name) <= 60),
  avatar_seed text not null default '' check (char_length(avatar_seed) <= 80),
  current_shop_id uuid references public.shops (id) on delete set null,
  created_at timestamptz not null default now()
);

-- Mémoire du robot : une ligne par exécution d'une étape sur une boutique.
create table public.runs (
  id uuid primary key default gen_random_uuid(),
  shop_id uuid not null references public.shops (id) on delete cascade,
  owner_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  step text not null,
  status text not null default 'en_cours' check (status in ('en_cours', 'termine', 'echec', 'a_valider')),
  input jsonb not null default '{}'::jsonb,
  output jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index runs_shop_idx on public.runs (shop_id, created_at desc);
create index runs_owner_idx on public.runs (owner_id);

alter table public.shops enable row level security;
alter table public.profiles enable row level security;
alter table public.runs enable row level security;

create policy "shops: le propriétaire lit" on public.shops for select to authenticated using (owner_id = (select auth.uid()));
create policy "shops: le propriétaire crée" on public.shops for insert to authenticated with check (owner_id = (select auth.uid()));
create policy "shops: le propriétaire modifie" on public.shops for update to authenticated using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
create policy "shops: le propriétaire supprime" on public.shops for delete to authenticated using (owner_id = (select auth.uid()));

create policy "profiles: chacun lit le sien" on public.profiles for select to authenticated using (id = (select auth.uid()));
create policy "profiles: chacun modifie le sien" on public.profiles for update to authenticated using (id = (select auth.uid())) with check (
  id = (select auth.uid())
  and (current_shop_id is null or exists (select 1 from public.shops s where s.id = current_shop_id and s.owner_id = (select auth.uid())))
);

create policy "runs: le propriétaire lit" on public.runs for select to authenticated using (owner_id = (select auth.uid()));
create policy "runs: le propriétaire crée" on public.runs for insert to authenticated with check (
  owner_id = (select auth.uid())
  and exists (select 1 from public.shops s where s.id = shop_id and s.owner_id = (select auth.uid()))
);

-- Un profil est créé automatiquement pour chaque nouveau compte.
create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name, avatar_seed)
  values (new.id, coalesce(split_part(new.email, '@', 1), ''), new.id::text);
  return new;
end;
$$;
revoke execute on function public.handle_new_user() from public, anon, authenticated;

create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();
