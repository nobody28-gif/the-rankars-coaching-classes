-- ============================================================================
-- THE RANKARS COACHING CLASSES — HARDENED SUPABASE / POSTGRES SCHEMA
-- Complies with Supabase Security Checklist:
-- 1. RLS enabled on all public tables.
-- 2. Explicit `TO authenticated` on every policy (no deprecated auth.role()).
-- 3. Teacher authorization uses `app_metadata` (admin-only, never user_metadata).
-- 4. No SECURITY DEFINER functions exposed in `public`.
-- ============================================================================

-- 1. Students Table (Isolated per student auth_user_id)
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

-- 2. Exam Reports & Test Series Marks
create table if not exists public.exam_reports (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  test_title text not null,
  subject text not null,
  marks_obtained numeric(5,2) not null check (marks_obtained >= 0),
  max_marks numeric(5,2) not null check (max_marks > 0),
  exam_date date not null default current_date,
  remarks text not null default '',
  created_at timestamptz not null default now()
);

-- Grant Data API access to authenticated users only (RLS enforces row isolation)
revoke all on public.students from anon;
revoke all on public.exam_reports from anon;
grant select, insert, update, delete on public.students to authenticated;
grant select, insert, update, delete on public.exam_reports to authenticated;

-- Enable Row-Level Security on ALL tables
alter table public.students enable row level security;
alter table public.exam_reports enable row level security;

-- POLICIES: Students table
create policy "Teacher has full access to students"
  on public.students
  for all
  to authenticated
  using ( (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'teacher') )
  with check ( (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'teacher') );

create policy "Student can read ONLY own profile"
  on public.students
  for select
  to authenticated
  using ( (select auth.uid()) = auth_user_id );

-- POLICIES: Exam Reports table
create policy "Teacher has full access to exam_reports"
  on public.exam_reports
  for all
  to authenticated
  using ( (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'teacher') )
  with check ( (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'teacher') );

create policy "Student can read ONLY own exam_reports"
  on public.exam_reports
  for select
  to authenticated
  using (
    exists (
      select 1 from public.students s
      where s.id = exam_reports.student_id
        and s.auth_user_id = (select auth.uid())
    )
  );
