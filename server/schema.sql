create extension if not exists pgcrypto;

create table if not exists resume_profile (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  title text not null,
  location text not null,
  email text not null,
  linkedin_url text,
  summary text not null,
  updated_at timestamptz not null default now()
);

create table if not exists resume_skill_group (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  items text[] not null default '{}',
  display_order integer not null default 0
);

create table if not exists resume_academic_experience (
  id uuid primary key default gen_random_uuid(),
  course text not null,
  institution text not null,
  period text not null,
  status text,
  details text[] not null default '{}',
  display_order integer not null default 0
);

create table if not exists resume_professional_experience (
  id uuid primary key default gen_random_uuid(),
  role text not null,
  company text not null,
  period text not null,
  location text not null,
  highlights text[] not null default '{}',
  display_order integer not null default 0
);

create table if not exists resume_project (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  context text not null,
  year text,
  description text not null,
  tech text[] not null default '{}',
  links jsonb not null default '[]'::jsonb,
  display_order integer not null default 0
);

create table if not exists resume_certification (
  id uuid primary key default gen_random_uuid(),
  course text not null,
  institution text not null,
  period text not null,
  details text[] not null default '{}',
  display_order integer not null default 0
);
