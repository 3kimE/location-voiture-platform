-- ============================================================================
--  AtlasDrive / white-label car rental — Supabase schema + seed
--  Run this in the Supabase SQL Editor (one time per project).
--  Demo-friendly RLS (public read/write on the demo tables). TIGHTEN FOR PROD.
-- ============================================================================

-- ---------- Catalog (reference data) ----------

create table if not exists categories (
  id          text primary key,
  name        text not null,
  slug        text unique not null,
  min_age     int  not null default 21,
  min_license_years int not null default 2,
  caution     int  not null
);

create table if not exists cars (
  id           uuid primary key default gen_random_uuid(),
  slug         text unique not null,
  name         text not null,
  make         text,
  model        text,
  year         int,
  plate        text unique,
  category     text not null,
  gearbox      text not null default 'MANUAL',   -- MANUAL | AUTOMATIC
  fuel         text not null default 'Diesel',
  seats        int  not null default 5,
  air_con      boolean not null default true,
  price_per_day int not null,
  photo        text,                 -- cover image
  photos       jsonb not null default '[]',  -- gallery image URLs
  video        text,                 -- optional promo video (mp4 or YouTube)
  status       text not null default 'AVAILABLE', -- AVAILABLE|RENTED|MAINTENANCE|OUT_OF_SERVICE
  mileage      int default 0,
  next_oil_km  int default 5000,
  insurance_expiry date,
  sort         int default 0,
  created_at   timestamptz default now()
);

create table if not exists protections (
  slug          text primary key,
  name          text not null,
  tagline       text,
  price_per_day int not null default 0,
  features      jsonb not null default '[]',
  recommended   boolean default false,
  sort          int default 0
);

create table if not exists extras (
  slug        text primary key,
  name        text not null,
  price_type  text not null default 'PER_DAY',   -- PER_DAY | FLAT
  price       int not null,
  sort        int default 0
);

create table if not exists locations (
  id    uuid primary key default gen_random_uuid(),
  name  text not null,
  type  text not null default 'AGENCY',
  fee   int  not null default 0,
  sort  int default 0
);

create table if not exists seasons (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  start_month int, start_day int, end_month int, end_day int,
  multiplier  numeric not null default 1.0
);

-- ---------- Transactional ----------

create table if not exists bookings (
  id              uuid primary key default gen_random_uuid(),
  ref             text unique not null,
  customer        text not null,
  phone           text not null,
  car             text not null,
  plate           text default '—',
  pickup_at       text not null,
  return_at       text not null,
  pickup_location text not null,
  total           int  not null,
  caution         int  not null,
  paid            boolean not null default false,
  status          text not null default 'PENDING', -- PENDING|CONFIRMED|IN_PROGRESS|COMPLETED|CANCELLED|NO_SHOW
  protection      text,
  extras          jsonb default '[]',
  created_at      timestamptz default now()
);

create index if not exists bookings_status_idx on bookings (status);
create index if not exists bookings_created_idx on bookings (created_at desc);

-- ---------- Row Level Security ----------
-- DEMO policies: anonymous can read everything and create/update bookings.
-- For production: restrict booking updates to authenticated staff and add an
-- "is_staff" check; keep catalog read-only to the public.

alter table categories  enable row level security;
alter table cars        enable row level security;
alter table protections enable row level security;
alter table extras      enable row level security;
alter table locations   enable row level security;
alter table seasons      enable row level security;
alter table bookings     enable row level security;

create policy "public read categories"  on categories  for select using (true);
create policy "public read cars"         on cars        for select using (true);
create policy "public read protections"  on protections for select using (true);
create policy "public read extras"       on extras      for select using (true);
create policy "public read locations"    on locations   for select using (true);
create policy "public read seasons"      on seasons     for select using (true);

create policy "public read bookings"   on bookings for select using (true);
create policy "public create bookings" on bookings for insert with check (true);
create policy "public update bookings" on bookings for update using (true) with check (true);

-- ---------- Seed ----------

insert into categories (id, name, slug, min_age, min_license_years, caution) values
  ('citadine','Citadine','citadine',21,2,3000),
  ('berline','Berline','berline',23,2,5000),
  ('suv','SUV','suv',23,3,8000),
  ('luxe','Luxe','luxe',25,3,15000)
on conflict (id) do nothing;

insert into cars (slug, name, category, gearbox, fuel, seats, air_con, price_per_day, photo, plate, year, status, mileage, next_oil_km, insurance_expiry, sort) values
  ('dacia-logan','Dacia Logan','Berline','MANUAL','Diesel',5,true,250,'https://images.unsplash.com/photo-1549924231-f129b911e442?w=800&q=80','12345-A-40',2024,'AVAILABLE',42000,1200,'2026-11-20',1),
  ('hyundai-i10','Hyundai i10','Citadine','MANUAL','Essence',4,true,220,'https://images.unsplash.com/photo-1502877338535-766e1452684a?w=800&q=80','12346-A-40',2024,'AVAILABLE',31000,4000,'2026-09-05',2),
  ('renault-clio','Renault Clio','Citadine','MANUAL','Diesel',5,true,280,'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=800&q=80','12347-A-40',2024,'RENTED',55000,800,'2026-06-25',3),
  ('dacia-duster','Dacia Duster','SUV','MANUAL','Diesel',5,true,350,'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&q=80','12348-A-40',2024,'AVAILABLE',28000,6000,'2027-01-10',4),
  ('kia-picanto','Kia Picanto','Citadine','AUTOMATIC','Essence',4,true,240,'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&q=80','12349-A-40',2024,'MAINTENANCE',67000,0,'2026-08-15',5),
  ('hyundai-tucson','Hyundai Tucson','SUV','AUTOMATIC','Diesel',5,true,550,'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80','12350-A-40',2024,'AVAILABLE',19000,7500,'2026-12-01',6)
on conflict (slug) do nothing;

insert into protections (slug, name, tagline, price_per_day, features, recommended, sort) values
  ('basique','Protection Basique','Incluse',0,'["Responsabilité civile","Franchise standard","Assistance de base"]',false,1),
  ('confiance','Protection Confiance','La plus choisie',60,'["Franchise réduite de 50%","Bris de glace inclus","Assistance 24/7"]',true,2),
  ('tous-risques','Tous risques sans franchise','Zéro souci',120,'["Franchise à 0 MAD","Pneus & bris de glace","Vol & dommages couverts"]',false,3)
on conflict (slug) do nothing;

insert into extras (slug, name, price_type, price, sort) values
  ('siege-bebe','Siège bébé','PER_DAY',30,1),
  ('rehausseur','Rehausseur enfant','PER_DAY',20,2),
  ('gps','GPS','PER_DAY',25,3),
  ('conducteur-additionnel','Conducteur additionnel','PER_DAY',40,4),
  ('livraison-hotel','Livraison à l''hôtel','FLAT',150,5)
on conflict (slug) do nothing;

insert into locations (name, type, fee, sort) values
  ('Agence centre-ville','AGENCY',0,1),
  ('Aéroport','AIRPORT',0,2),
  ('Livraison à l''hôtel','HOTEL',150,3);

insert into seasons (name, start_month, start_day, end_month, end_day, multiplier) values
  ('Basse', 1, 6, 6, 14, 1.0),
  ('Haute', 6, 15, 9, 15, 1.4),
  ('Fêtes', 12, 15, 1, 5, 1.6);

insert into bookings (ref, customer, phone, car, plate, pickup_at, return_at, pickup_location, total, caution, paid, status) values
  ('AD-2026-0457','Youssef Bennani','+212661181389','Dacia Duster','12348-A-40','2026-06-15T10:00','2026-06-22T10:00','Aéroport',3010,8000,false,'CONFIRMED'),
  ('AD-2026-0458','Sara El Amrani','+212662000111','Hyundai i10','12346-A-40','2026-06-13T09:00','2026-06-16T09:00','Agence centre-ville',660,3000,false,'PENDING'),
  ('AD-2026-0455','Marc Dubois','+212663222333','Renault Clio','12347-A-40','2026-06-10T14:00','2026-06-13T14:00','Aéroport',840,3000,true,'IN_PROGRESS'),
  ('AD-2026-0452','Fatima Zahra','+212664333444','Kia Picanto','12349-A-40','2026-06-05T10:00','2026-06-09T10:00','Agence centre-ville',960,3000,true,'COMPLETED'),
  ('AD-2026-0450','John Smith','+212665444555','Hyundai Tucson','12350-A-40','2026-06-12T11:00','2026-06-12T11:00','Aéroport',2200,8000,false,'NO_SHOW')
on conflict (ref) do nothing;
