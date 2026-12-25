-- Run once AFTER supabase-setup.sql
create table if not exists lessons (
  id bigint generated always as identity primary key, course_id text not null,
  title text not null, url text, file_path text, sort int default 0);

create or replace function has_course(cid text) returns boolean
language sql stable security definer set search_path = public as
$$ select exists (select 1 from orders where course_id::text = cid and status = 'verified'
     and lower(email) = lower(auth.jwt()->>'email')) $$;

alter table lessons enable row level security;
grant select, insert, delete on lessons to authenticated;
drop policy if exists lessons_read on lessons;
create policy lessons_read on lessons for select to authenticated using (is_admin() or has_course(course_id));
drop policy if exists lessons_add on lessons;
create policy lessons_add on lessons for insert to authenticated with check (is_admin());
drop policy if exists lessons_del on lessons;
create policy lessons_del on lessons for delete to authenticated using (is_admin());

-- Private PDFs: only students who can see the lesson can open its file
insert into storage.buckets (id, name, public) values ('course-files','course-files',false) on conflict do nothing;
drop policy if exists course_files_add on storage.objects;
create policy course_files_add on storage.objects for insert to authenticated with check (bucket_id = 'course-files' and public.is_admin());
drop policy if exists course_files_read on storage.objects;
create policy course_files_read on storage.objects for select to authenticated
  using (bucket_id = 'course-files' and exists (select 1 from public.lessons l where l.file_path = storage.objects.name));
