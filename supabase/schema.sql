-- ============================================================================
-- THE RANKARS COACHING CLASSES — PRODUCTION SECURITY SCHEMA (SUPABASE / POSTGRES)
-- Enforces strict Row-Level Security (RLS) so each student can ONLY read
-- their own profile and exam reports. Only authenticated teachers can create
-- students, reset passwords, or upload test marks.
-- ============================================================================

create extension if not exists pgcrypto;

-- 1. Teachers Allowlist (Username-based & Auth-linked)
create table if not exists public.teachers (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,
  full_name text not null,
  created_at timestamptz not null default now()
);

-- 2. Students Table (Isolated per student auth_user_id)
create table if not exists public.students (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid unique references auth.users(id) on delete cascade,
  login_id text unique not null,
  full_name text not null,
  class_level smallint not null check (class_level between 1 and 10),
  board text not null check (board in ('CBSE', 'ICSE', 'ISC', 'WB')),
  address text not null,
  phone_number text not null,
  guardian_number text not null,
  password_updated_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

-- 3. Exam Reports & Test Series Marks
create table if not exists public.exam_reports (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  test_title text not null,
  subject text not null,
  marks_obtained numeric(5,2) not null check (marks_obtained >= 0),
  max_marks numeric(5,2) not null check (max_marks > 0),
  exam_date date not null default current_date,
  remarks text default '',
  created_at timestamptz not null default now()
);

-- Enable Row-Level Security on ALL tables
alter table public.teachers enable row level security;
alter table public.students enable row level security;
alter table public.exam_reports enable row level security;

-- Helper: check if current authenticated user is a verified teacher
create or replace function public.is_teacher()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from public.teachers where id = auth.uid()
  );
$$;

-- POLICIES: Teachers table
create policy "Teacher can read own record"
  on public.teachers for select
  using (id = auth.uid());

-- POLICIES: Students table
create policy "Teacher has full access to students"
  on public.students for all
  using (public.is_teacher())
  with check (public.is_teacher());

create policy "Student can read ONLY own profile"
  on public.students for select
  using (auth_user_id = auth.uid());

-- POLICIES: Exam Reports table
create policy "Teacher has full access to exam_reports"
  on public.exam_reports for all
  using (public.is_teacher())
  with check (public.is_teacher());

create policy "Student can read ONLY own exam_reports"
  on public.exam_reports for select
  using (
    exists (
      select 1 from public.students s
      where s.id = exam_reports.student_id
        and s.auth_user_id = auth.uid()
    )
  );

