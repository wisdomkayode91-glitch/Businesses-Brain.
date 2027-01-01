create table public.items (
  id bigint generated always as identity primary key,
  kind text not null check (kind in ('clip','slide')),
  title text not null,
  name text not null,
  path text not null,
  sound boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.items enable row level security;
grant select on public.items to anon, authenticated;
grant insert, delete on public.items to authenticated;

create policy "anyone can view" on public.items for select using (true);
create policy "owner manages" on public.items for all to authenticated
  using ((auth.jwt() ->> 'email') = 'wisdomkayode91@gmail.com')
  with check ((auth.jwt() ->> 'email') = 'wisdomkayode91@gmail.com');

insert into storage.buckets (id, name, public) values ('portfolio', 'portfolio', true);
create policy "owner files" on storage.objects for all to authenticated
  using (bucket_id = 'portfolio' and (auth.jwt() ->> 'email') = 'wisdomkayode91@gmail.com')
  with check (bucket_id = 'portfolio' and (auth.jwt() ->> 'email') = 'wisdomkayode91@gmail.com');
