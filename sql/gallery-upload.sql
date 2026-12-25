-- Run once AFTER supabase-setup.sql: public bucket for gallery photos, admin-only upload
insert into storage.buckets (id, name, public) values ('site-images','site-images',true) on conflict do nothing;
drop policy if exists site_images_add on storage.objects;
create policy site_images_add on storage.objects for insert to authenticated with check (bucket_id = 'site-images' and public.is_admin());
