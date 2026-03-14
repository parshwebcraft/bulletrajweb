create extension if not exists "pgcrypto";

create table if not exists bikes (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  tagline text not null,
  price numeric not null,
  engine_cc integer not null,
  power text not null,
  torque text not null,
  top_speed text not null,
  hero_image text not null,
  gallery text[] not null default '{}',
  description text not null,
  featured boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text,
  subject text not null,
  message text not null,
  created_at timestamptz not null default now()
);

create table if not exists test_rides (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text,
  bike_slug text not null,
  preferred_date date not null,
  city text not null,
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists service_bookings (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text,
  bike_model text not null,
  registration_number text not null,
  preferred_date date not null,
  service_type text not null,
  notes text,
  created_at timestamptz not null default now()
);
