-- Run once in Supabase SQL Editor, after the other three files
alter table news add column if not exists link text;
grant delete on orders, messages to authenticated;
drop policy if exists del_order on orders;
create policy del_order on orders for delete to authenticated using (is_admin());
drop policy if exists del_message on messages;
create policy del_message on messages for delete to authenticated using (is_admin());
grant update on lessons to authenticated;
drop policy if exists lessons_upd on lessons;
create policy lessons_upd on lessons for update to authenticated using (is_admin()) with check (is_admin());
drop policy if exists proof_del on storage.objects;
create policy proof_del on storage.objects for delete to authenticated using (bucket_id = 'payment-proofs' and public.is_admin());

-- Announcements with photos and editable text
alter table ads add column if not exists image_url text;
alter table ads add column if not exists sub_en text;
alter table ads add column if not exists sub_ne text;
