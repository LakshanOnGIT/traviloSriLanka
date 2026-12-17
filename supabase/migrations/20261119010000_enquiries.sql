-- Website enquiries ("Get a Quote" form). Anyone may send one; only staff can read them.
create table public.enquiries (
  id           uuid primary key default gen_random_uuid(),
  name         text not null check (char_length(name) between 2 and 100),
  email        text not null check (char_length(email) <= 200),
  whatsapp     text not null check (char_length(whatsapp) <= 30),
  travel_dates text check (char_length(travel_dates) <= 100),
  message      text check (char_length(message) <= 2000),
  interests    text[] not null default '{}',
  source       text not null default 'home',
  status       text not null default 'new' check (status in ('new', 'contacted', 'booked', 'closed')),
  created_at   timestamptz not null default now()
);
create index enquiries_status_idx on public.enquiries (status, created_at desc);

alter table public.enquiries enable row level security;

create policy "send enquiry" on public.enquiries for insert to anon, authenticated
  with check (status = 'new');
create policy "staff read enquiries" on public.enquiries for select using (public.is_staff());
create policy "staff update enquiries" on public.enquiries for update using (public.is_staff()) with check (public.is_staff());
