-- Run once in Supabase: SQL Editor > New query > Run
create table if not exists admins (email text primary key);

create or replace function is_admin() returns boolean
language sql stable security definer set search_path = public as
$$ select exists (select 1 from admins where lower(email) = lower(auth.jwt()->>'email')) $$;

create table if not exists news (id bigint generated always as identity primary key, sort int default 0, text_en text not null, text_ne text);
create table if not exists ads (id bigint generated always as identity primary key, sort int default 0, text_en text not null, text_ne text, color text, link text);
create table if not exists gallery (id bigint generated always as identity primary key, sort int default 0, image_url text, title_en text not null, title_ne text, sub_en text, sub_ne text);
create table if not exists courses (id bigint generated always as identity primary key, sort int default 0, price numeric not null, title_en text not null, title_ne text, desc_en text, desc_ne text);
create table if not exists publications (id bigint generated always as identity primary key, sort int default 0, url text, title_en text not null, title_ne text, desc_en text, desc_ne text);
create table if not exists videos (id bigint generated always as identity primary key, sort int default 0, url text, title_en text not null, title_ne text, desc_en text, desc_ne text);
create table if not exists downloads (id bigint generated always as identity primary key, sort int default 0, url text, title_en text not null, title_ne text);

create table if not exists orders (
  id bigint generated always as identity primary key, created_at timestamptz default now(),
  course_id text, course_title text, amount numeric, name text not null, phone text not null,
  email text not null, txn_id text not null, proof_path text, status text not null default 'pending');
create table if not exists messages (
  id bigint generated always as identity primary key, created_at timestamptz default now(),
  name text not null, phone text not null, message text not null);

-- Public content: everyone reads, only admins change
do $$ declare t text; begin
  foreach t in array array['news','ads','gallery','courses','publications','videos','downloads'] loop
    execute format('alter table %I enable row level security', t);
    execute format('drop policy if exists read_all on %I', t);
    execute format('create policy read_all on %I for select using (true)', t);
    execute format('drop policy if exists admin_all on %I', t);
    execute format('create policy admin_all on %I for all to authenticated using (is_admin()) with check (is_admin())', t);
    execute format('grant select on %I to anon, authenticated', t);
    execute format('grant insert, update, delete on %I to authenticated', t);
  end loop;
end $$;

alter table admins enable row level security;
alter table orders enable row level security;
alter table messages enable row level security;
grant select on admins to authenticated;
grant insert on orders, messages to anon, authenticated;
grant select, update on orders to authenticated;
grant select on messages to authenticated;

drop policy if exists own_row on admins;
create policy own_row on admins for select to authenticated using (lower(email) = lower(auth.jwt()->>'email'));
drop policy if exists send_order on orders;
create policy send_order on orders for insert to anon, authenticated with check (status = 'pending');
drop policy if exists see_order on orders;
create policy see_order on orders for select to authenticated using (is_admin() or lower(email) = lower(auth.jwt()->>'email'));
drop policy if exists verify_order on orders;
create policy verify_order on orders for update to authenticated using (is_admin()) with check (is_admin());
drop policy if exists send_message on messages;
create policy send_message on messages for insert to anon, authenticated with check (true);
drop policy if exists read_message on messages;
create policy read_message on messages for select to authenticated using (is_admin());

-- Private bucket for payment screenshots
insert into storage.buckets (id, name, public) values ('payment-proofs','payment-proofs',false) on conflict do nothing;
drop policy if exists proof_upload on storage.objects;
create policy proof_upload on storage.objects for insert to anon, authenticated with check (bucket_id = 'payment-proofs');
drop policy if exists proof_read on storage.objects;
create policy proof_read on storage.objects for select to authenticated using (bucket_id = 'payment-proofs' and is_admin());

-- Change to your real email, then create the same user under Authentication > Users
insert into admins (email) values ('your-email@example.com') on conflict do nothing;
