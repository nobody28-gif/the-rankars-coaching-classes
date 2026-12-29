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
  can_message_teacher boolean not null default false,
  deleted_at timestamptz null default null,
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
  using ( (select auth.uid()) = auth_user_id and deleted_at is null );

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

-- 3. Teacher-Only Student Credentials (isolated from students & anon)
create table if not exists public.student_credentials (
  student_id uuid primary key references public.students(id) on delete cascade,
  issued_password text not null,
  updated_at timestamptz not null default now()
);

revoke all on public.student_credentials from anon;
grant select, insert, update, delete on public.student_credentials to authenticated;

alter table public.student_credentials enable row level security;

create policy "Teacher ONLY access to student_credentials"
  on public.student_credentials
  for all
  to authenticated
  using ( (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'teacher') )
  with check ( (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'teacher') );

-- 4. Daily Class Schedule & Attendance
create table if not exists public.attendance_records (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  class_date date not null default current_date,
  schedule_slot text not null,
  subject text not null,
  status text not null check (status in ('Present', 'Absent', 'Late')),
  note text not null default '',
  created_at timestamptz not null default now()
);

revoke all on public.attendance_records from anon;
grant select, insert, update, delete on public.attendance_records to authenticated;
alter table public.attendance_records enable row level security;

create policy "Teacher has full access to attendance_records"
  on public.attendance_records
  for all
  to authenticated
  using ( (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'teacher') )
  with check ( (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'teacher') );

create policy "Student can read ONLY own attendance_records"
  on public.attendance_records
  for select
  to authenticated
  using (
    exists (
      select 1 from public.students s
      where s.id = attendance_records.student_id
        and s.auth_user_id = (select auth.uid())
    )
  );

-- 5. Individual Student Documents with Description
create table if not exists public.student_documents (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  title text not null,
  description text not null default '',
  file_name text not null,
  file_path text not null,
  file_size bigint not null default 0,
  created_at timestamptz not null default now()
);

revoke all on public.student_documents from anon;
grant select, insert, update, delete on public.student_documents to authenticated;
alter table public.student_documents enable row level security;

create policy "Teacher has full access to student_documents"
  on public.student_documents
  for all
  to authenticated
  using ( (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'teacher') )
  with check ( (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'teacher') );

create policy "Student can read ONLY own student_documents"
  on public.student_documents
  for select
  to authenticated
  using (
    exists (
      select 1 from public.students s
      where s.id = student_documents.student_id
        and s.auth_user_id = (select auth.uid())
    )
  );

-- 6. Private / Anonymous Teacher-to-Student & Student-to-Teacher Messages
create table if not exists public.student_messages (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  direction text not null default 'teacher_to_student' check (direction in ('teacher_to_student', 'student_to_teacher')),
  sender_label text not null default 'Anonymous Notice',
  subject text not null,
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

revoke all on public.student_messages from anon;
grant select, insert, update, delete on public.student_messages to authenticated;
alter table public.student_messages enable row level security;

create policy "Teacher has full access to student_messages"
  on public.student_messages
  for all
  to authenticated
  using ( (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'teacher') )
  with check ( (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'teacher') );

create policy "Student can read ONLY own student_messages"
  on public.student_messages
  for select
  to authenticated
  using (
    exists (
      select 1 from public.students s
      where s.id = student_messages.student_id
        and s.auth_user_id = (select auth.uid())
    )
  );

create policy "Student can mark own student_messages read"
  on public.student_messages
  for update
  to authenticated
  using (
    exists (
      select 1 from public.students s
      where s.id = student_messages.student_id
        and s.auth_user_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.students s
      where s.id = student_messages.student_id
        and s.auth_user_id = (select auth.uid())
    )
  );

create policy "Student can send message to teacher only when allowed"
  on public.student_messages
  for insert
  to authenticated
  with check (
    direction = 'student_to_teacher'
    and exists (
      select 1 from public.students s
      where s.id = student_messages.student_id
        and s.auth_user_id = (select auth.uid())
        and s.can_message_teacher = true
    )
  );
