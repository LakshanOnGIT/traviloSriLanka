-- Travilo Sri Lanka platform: initial schema.
-- Covers FairPrice (live now), and the tables Travilo for Hosts, reviews and the
-- Planner will use, so later phases add features without reshaping the data.
-- Row Level Security is on for every table: the browser only ever uses the anon key.

-- ───────────────────────── people ─────────────────────────
create table public.profiles (
  id           uuid primary key references auth.users on delete cascade,
  display_name text,
  role         text not null default 'traveller'
               check (role in ('traveller', 'host', 'moderator', 'admin')),
  created_at   timestamptz not null default now()
);

-- Staff check used by policies. SECURITY DEFINER so policies on profiles do not recurse.
create function public.is_staff() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles
                 where id = auth.uid() and role in ('moderator', 'admin'));
$$;

-- A profile row for every new sign-up.
create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', split_part(new.email, '@', 1)));
  return new;
end;
$$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Only staff may change a role.
create function public.guard_profile_role() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.role is distinct from old.role and not public.is_staff() then
    raise exception 'Only staff can change a role';
  end if;
  return new;
end;
$$;
create trigger profiles_guard_role before update on public.profiles
  for each row execute function public.guard_profile_role();

-- ───────────────────────── FairPrice ─────────────────────────
create table public.app_settings (
  key   text primary key,
  value jsonb not null
);

-- One row per way of getting around. Fare = max(min_fare, base + per_km * (km - 1)) * night,
-- shown as a range [x * low_factor, max(x * high_factor, high_min)].
create table public.fare_rules (
  code             text primary key,
  label            text not null,
  note             text,
  kind             text not null check (kind in ('street', 'app')),
  vehicle          text not null check (vehicle in ('tuk', 'car')),
  base             numeric not null check (base >= 0),
  per_km           numeric not null check (per_km >= 0),
  min_fare         numeric not null default 0,
  low_factor       numeric not null default 1,
  high_factor      numeric not null default 1,
  high_min         numeric not null default 0,
  night_multiplier numeric not null default 1,
  sort             int not null default 0,
  verified_at      timestamptz,          -- null = sample figure, shown as such
  updated_at       timestamptz not null default now()
);

create table public.fare_routes (
  id        bigint generated always as identity primary key,
  region    text not null,
  from_name text not null,
  to_name   text not null,
  km        numeric not null check (km > 0),
  sort      int not null default 0,
  active    boolean not null default true
);

create table public.price_items (
  id          bigint generated always as identity primary key,
  category    text not null,
  name        text not null,
  min_amount  numeric not null check (min_amount >= 0),
  max_amount  numeric not null check (max_amount >= min_amount),
  currency    text not null default 'LKR' check (currency in ('LKR', 'USD')),
  note        text,
  sort        int not null default 0,
  active      boolean not null default true,
  verified_at timestamptz
);

create table public.scams (
  id           bigint generated always as identity primary key,
  title        text not null check (char_length(title) between 3 and 120),
  area         text not null,
  severity     text not null default 'med' check (severity in ('high', 'med', 'low')),
  body         text not null check (char_length(body) <= 1000),
  how_to_avoid text check (char_length(how_to_avoid) <= 500),
  status       text not null default 'pending' check (status in ('pending', 'published', 'rejected')),
  reported_by  uuid references public.profiles on delete set null,
  sort         int not null default 0,
  created_at   timestamptz not null default now()
);

create table public.phrases (
  id            bigint generated always as identity primary key,
  english       text not null,
  sinhala       text not null,
  sinhala_latin text,
  tamil         text not null,
  tamil_latin   text,
  sort          int not null default 0
);

-- "What did you pay?" Feeds the fair range once a route has enough approved reports.
create table public.price_reports (
  id             bigint generated always as identity primary key,
  user_id        uuid not null references public.profiles on delete cascade,
  route_id       bigint references public.fare_routes on delete set null,
  from_name      text,
  to_name        text,
  km             numeric check (km > 0),
  fare_rule_code text not null references public.fare_rules,
  price_paid_lkr numeric not null check (price_paid_lkr > 0),
  paid_on        date not null default current_date,
  receipt_path   text,
  status         text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at     timestamptz not null default now()
);
create index price_reports_route_idx on public.price_reports (route_id, fare_rule_code, status, paid_on);

-- ───────────────────────── Travilo for Hosts ─────────────────────────
create table public.hosts (
  id              uuid primary key default gen_random_uuid(),
  owner_id        uuid not null references public.profiles on delete cascade,
  slug            text not null unique check (slug ~ '^[a-z0-9-]{3,60}$'),
  business_name   text not null,
  whatsapp        text,
  email           text,
  area            text,
  sltda_reg_no    text,                 -- Sri Lanka Tourism Development Authority registration
  verified        boolean not null default false,
  plan            text not null default 'free' check (plan in ('free', 'basic', 'pro')),
  plan_expires_at timestamptz,
  status          text not null default 'pending' check (status in ('pending', 'active', 'suspended')),
  created_at      timestamptz not null default now()
);

-- Owners edit their details; only staff set verified, status and plan.
create function public.guard_host_admin_fields() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_staff() then
    new.verified := old.verified;
    new.status := old.status;
    new.plan := old.plan;
    new.plan_expires_at := old.plan_expires_at;
    new.owner_id := old.owner_id;
  end if;
  return new;
end;
$$;
create trigger hosts_guard_admin_fields before update on public.hosts
  for each row execute function public.guard_host_admin_fields();

create function public.owns_host(h uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.hosts where id = h and owner_id = auth.uid());
$$;

create table public.listings (
  id             uuid primary key default gen_random_uuid(),
  host_id        uuid not null references public.hosts on delete cascade,
  slug           text not null unique check (slug ~ '^[a-z0-9-]{3,80}$'),
  type           text not null check (type in ('stay', 'experience', 'driver')),
  title          text not null,
  summary        text,
  description    text,
  area           text,
  lat            double precision,
  lng            double precision,
  price_from_lkr numeric check (price_from_lkr >= 0),
  price_unit     text check (price_unit in ('night', 'person', 'trip', 'day')),
  amenities      text[] not null default '{}',
  photos         text[] not null default '{}',
  status         text not null default 'draft' check (status in ('draft', 'published', 'hidden')),
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);
create index listings_area_idx on public.listings (status, type, area);

create function public.owns_listing(l uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.listings li join public.hosts h on h.id = li.host_id
                 where li.id = l and h.owner_id = auth.uid());
$$;

create table public.availability (
  listing_id uuid not null references public.listings on delete cascade,
  day        date not null,
  status     text not null check (status in ('open', 'booked', 'closed')),
  primary key (listing_id, day)
);

create table public.booking_requests (
  id                 uuid primary key default gen_random_uuid(),
  listing_id         uuid not null references public.listings on delete cascade,
  traveller_id       uuid references public.profiles on delete set null,
  traveller_name     text not null,
  traveller_email    text,
  traveller_whatsapp text,
  check_in           date,
  check_out          date,
  guests             int check (guests between 1 and 50),
  message            text check (char_length(message) <= 2000),
  status             text not null default 'new'
                     check (status in ('new', 'accepted', 'declined', 'cancelled', 'completed')),
  created_at         timestamptz not null default now(),
  check (check_out is null or check_in is null or check_out >= check_in)
);

-- Only travellers who sent a booking request can review ("verified stay").
create table public.reviews (
  id                 uuid primary key default gen_random_uuid(),
  listing_id         uuid not null references public.listings on delete cascade,
  booking_request_id uuid not null unique references public.booking_requests on delete cascade,
  author_id          uuid not null references public.profiles on delete cascade,
  rating             int not null check (rating between 1 and 5),
  body               text check (char_length(body) <= 3000),
  host_reply         text,
  status             text not null default 'pending' check (status in ('pending', 'published', 'hidden')),
  created_at         timestamptz not null default now()
);

-- ───────────────────────── Planner ─────────────────────────
create table public.trips (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid references public.profiles on delete cascade,
  title       text,
  start_date  date,
  end_date    date,
  travellers  int,
  interests   text[] not null default '{}',
  budget      text,
  itinerary   jsonb,
  is_public   boolean not null default false,
  created_at  timestamptz not null default now()
);

create table public.season_info (
  region text not null,
  month  int not null check (month between 1 and 12),
  rating text not null check (rating in ('good', 'mixed', 'poor')),
  note   text,
  primary key (region, month)
);

create table public.travel_times (
  from_name text not null,
  to_name   text not null,
  mode      text not null check (mode in ('car', 'train', 'bus')),
  minutes   int not null check (minutes > 0),
  note      text,
  primary key (from_name, to_name, mode)
);

create table public.crowd_tips (
  id        bigint generated always as identity primary key,
  place     text not null,
  tip       text not null,
  best_time text
);

-- ───────────────────────── Row Level Security ─────────────────────────
alter table public.profiles         enable row level security;
alter table public.app_settings     enable row level security;
alter table public.fare_rules       enable row level security;
alter table public.fare_routes      enable row level security;
alter table public.price_items      enable row level security;
alter table public.scams            enable row level security;
alter table public.phrases          enable row level security;
alter table public.price_reports    enable row level security;
alter table public.hosts            enable row level security;
alter table public.listings         enable row level security;
alter table public.availability     enable row level security;
alter table public.booking_requests enable row level security;
alter table public.reviews          enable row level security;
alter table public.trips            enable row level security;
alter table public.season_info      enable row level security;
alter table public.travel_times     enable row level security;
alter table public.crowd_tips       enable row level security;

-- profiles
create policy "own profile or staff" on public.profiles for select using (id = auth.uid() or public.is_staff());
create policy "update own profile"   on public.profiles for update using (id = auth.uid() or public.is_staff());

-- reference data: everyone reads, staff writes
create policy "read settings"    on public.app_settings for select using (true);
create policy "read fare rules"  on public.fare_rules   for select using (true);
create policy "read routes"      on public.fare_routes  for select using (active or public.is_staff());
create policy "read prices"      on public.price_items  for select using (active or public.is_staff());
create policy "read phrases"     on public.phrases      for select using (true);
create policy "read seasons"     on public.season_info  for select using (true);
create policy "read travel time" on public.travel_times for select using (true);
create policy "read crowd tips"  on public.crowd_tips   for select using (true);

create policy "staff settings"    on public.app_settings for all using (public.is_staff()) with check (public.is_staff());
create policy "staff fare rules"  on public.fare_rules   for all using (public.is_staff()) with check (public.is_staff());
create policy "staff routes"      on public.fare_routes  for all using (public.is_staff()) with check (public.is_staff());
create policy "staff prices"      on public.price_items  for all using (public.is_staff()) with check (public.is_staff());
create policy "staff phrases"     on public.phrases      for all using (public.is_staff()) with check (public.is_staff());
create policy "staff seasons"     on public.season_info  for all using (public.is_staff()) with check (public.is_staff());
create policy "staff travel time" on public.travel_times for all using (public.is_staff()) with check (public.is_staff());
create policy "staff crowd tips"  on public.crowd_tips   for all using (public.is_staff()) with check (public.is_staff());

-- scams: anyone may report (lands as pending); only published ones are public
create policy "read published scams" on public.scams for select using (status = 'published' or public.is_staff());
create policy "report a scam"        on public.scams for insert to anon, authenticated
  with check (status = 'pending' and (reported_by is null or reported_by = auth.uid()));
create policy "staff moderate scams" on public.scams for update using (public.is_staff()) with check (public.is_staff());
create policy "staff delete scams"   on public.scams for delete using (public.is_staff());

-- price reports: signed-in users report; they see their own
create policy "add price report"   on public.price_reports for insert to authenticated
  with check (user_id = auth.uid() and status = 'pending');
create policy "see own reports"    on public.price_reports for select using (user_id = auth.uid() or public.is_staff());
create policy "staff moderate reports" on public.price_reports for update using (public.is_staff()) with check (public.is_staff());

-- hosts
create policy "read active hosts" on public.hosts for select
  using (status = 'active' or owner_id = auth.uid() or public.is_staff());
create policy "create own host"   on public.hosts for insert to authenticated
  with check (owner_id = auth.uid() and status = 'pending' and verified = false and plan = 'free');
create policy "update own host"   on public.hosts for update using (owner_id = auth.uid() or public.is_staff());

-- listings
create policy "read published listings" on public.listings for select using (
  (status = 'published' and exists (select 1 from public.hosts h where h.id = host_id and h.status = 'active'))
  or public.owns_host(host_id) or public.is_staff());
create policy "owner writes listings" on public.listings for all
  using (public.owns_host(host_id) or public.is_staff())
  with check (public.owns_host(host_id) or public.is_staff());

-- availability
create policy "read availability"  on public.availability for select using (true);
create policy "owner availability" on public.availability for all
  using (public.owns_listing(listing_id) or public.is_staff())
  with check (public.owns_listing(listing_id) or public.is_staff());

-- booking requests hold traveller contact details: only the host, the traveller and staff see them
create policy "send booking request" on public.booking_requests for insert to anon, authenticated
  with check (status = 'new' and (traveller_id is null or traveller_id = auth.uid()));
create policy "see booking requests" on public.booking_requests for select
  using (public.owns_listing(listing_id) or traveller_id = auth.uid() or public.is_staff());
create policy "host updates booking" on public.booking_requests for update
  using (public.owns_listing(listing_id) or public.is_staff());

-- reviews
create policy "read reviews" on public.reviews for select
  using (status = 'published' or author_id = auth.uid() or public.owns_listing(listing_id) or public.is_staff());
create policy "write verified review" on public.reviews for insert to authenticated
  with check (author_id = auth.uid() and status = 'pending' and exists (
    select 1 from public.booking_requests b
    where b.id = booking_request_id and b.listing_id = reviews.listing_id and b.traveller_id = auth.uid()));
create policy "staff moderate reviews" on public.reviews for update using (public.is_staff()) with check (public.is_staff());

-- trips
create policy "read trips"   on public.trips for select using (is_public or user_id = auth.uid());
create policy "save trip"    on public.trips for insert with check (user_id is null or user_id = auth.uid());
create policy "edit own trip" on public.trips for update using (user_id = auth.uid());
create policy "delete own trip" on public.trips for delete using (user_id = auth.uid());
