create extension if not exists pgcrypto;

create table if not exists public.notice_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  department text not null,
  academic_year text not null check (academic_year in ('First Year', 'Second Year', 'Third Year', 'Fourth Year')),
  campus text not null default 'ITER Campus',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.notice_user_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'student' check (role in ('student', 'admin')),
  created_at timestamptz not null default now()
);

create or replace function public.is_notice_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.notice_user_roles r
    where r.user_id = auth.uid() and r.role = 'admin'
  );
$$;

create or replace function public.notice_is_visible(target_department text, target_year text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.notice_profiles p
    where p.user_id = auth.uid()
      and (target_department is null or target_department = p.department)
      and (target_year is null or target_year = p.academic_year)
      and p.campus = 'ITER Campus'
  );
$$;

create or replace function public.handle_notice_user_created()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  requested_year text := coalesce(new.raw_user_meta_data ->> 'academic_year', 'First Year');
begin
  if requested_year not in ('First Year', 'Second Year', 'Third Year', 'Fourth Year') then
    requested_year := 'First Year';
  end if;

  insert into public.notice_profiles (user_id, full_name, department, academic_year)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    coalesce(nullif(new.raw_user_meta_data ->> 'department', ''), 'Computer Science and Engineering'),
    requested_year
  )
  on conflict (user_id) do nothing;

  insert into public.notice_user_roles (user_id, role)
  values (new.id, 'student')
  on conflict (user_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_notice_user_created on auth.users;
create trigger on_notice_user_created
  after insert on auth.users
  for each row execute procedure public.handle_notice_user_created();

create table if not exists public.notices (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 5 and 180),
  summary text not null check (char_length(summary) between 10 and 320),
  body text not null,
  category text not null check (category in (
    'Examination Notices', 'Holiday Announcements', 'College Events',
    'Assignment Deadlines', 'Workshops and Seminars',
    'Placement and Internship Updates', 'General Announcements'
  )),
  priority text not null default 'normal' check (priority in ('normal', 'important', 'urgent')),
  department text,
  academic_year text check (academic_year in ('First Year', 'Second Year', 'Third Year', 'Fourth Year')),
  authority text not null,
  published_by uuid references auth.users(id) on delete set null,
  published_at timestamptz not null default now(),
  expires_at timestamptz,
  deadline timestamptz,
  instructions text,
  pinned boolean not null default false,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.notice_attachments (
  id uuid primary key default gen_random_uuid(),
  notice_id uuid not null references public.notices(id) on delete cascade,
  storage_path text not null unique,
  file_name text not null,
  mime_type text not null,
  file_size bigint not null check (file_size > 0 and file_size <= 10485760),
  created_at timestamptz not null default now()
);

create table if not exists public.notice_reads (
  user_id uuid not null references auth.users(id) on delete cascade,
  notice_id uuid not null references public.notices(id) on delete cascade,
  read_at timestamptz not null default now(),
  primary key (user_id, notice_id)
);

create table if not exists public.notice_bookmarks (
  user_id uuid not null references auth.users(id) on delete cascade,
  notice_id uuid not null references public.notices(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, notice_id)
);

create table if not exists public.notice_reminders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  notice_id uuid not null references public.notices(id) on delete cascade,
  remind_at timestamptz not null,
  created_at timestamptz not null default now(),
  unique (user_id, notice_id)
);

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  notice_id uuid not null references public.notices(id) on delete cascade,
  event_type text not null check (event_type in ('important_notice', 'relevant_notice', 'examination', 'deadline_approaching', 'placement')),
  created_at timestamptz not null default now(),
  read_at timestamptz,
  unique (user_id, notice_id, event_type)
);

create index if not exists notices_feed_idx on public.notices (status, published_at desc);
create index if not exists notices_deadline_idx on public.notices (deadline) where status = 'published';
create index if not exists notices_target_idx on public.notices (department, academic_year);
create index if not exists notice_attachments_notice_idx on public.notice_attachments (notice_id);
create index if not exists notice_reads_user_idx on public.notice_reads (user_id, read_at desc);
create index if not exists notice_bookmarks_user_idx on public.notice_bookmarks (user_id, created_at desc);
create index if not exists notice_reminders_user_idx on public.notice_reminders (user_id, remind_at);
create index if not exists notifications_user_idx on public.notifications (user_id, created_at desc);

create or replace function public.create_notice_publication_notifications()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  notification_kind text;
begin
  if new.status <> 'published' or (tg_op = 'UPDATE' and old.status = 'published') then
    return new;
  end if;

  notification_kind := case
    when new.category = 'Examination Notices' then 'examination'
    when new.category = 'Placement and Internship Updates' then 'placement'
    when new.priority in ('important', 'urgent') then 'important_notice'
    else 'relevant_notice'
  end;

  if new.priority in ('important', 'urgent')
    or new.department is not null
    or new.category in ('Examination Notices', 'Assignment Deadlines', 'Placement and Internship Updates') then
    insert into public.notifications (user_id, notice_id, event_type)
    select p.user_id, new.id, notification_kind
    from public.notice_profiles p
    where p.campus = 'ITER Campus'
      and (new.department is null or new.department = p.department)
      and (new.academic_year is null or new.academic_year = p.academic_year)
    on conflict (user_id, notice_id, event_type) do nothing;
  end if;

  return new;
end;
$$;

drop trigger if exists notice_publication_notifications on public.notices;
create trigger notice_publication_notifications
  after insert or update of status on public.notices
  for each row execute procedure public.create_notice_publication_notifications();

create or replace function public.queue_due_notice_notifications()
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  inserted_count integer;
begin
  insert into public.notifications (user_id, notice_id, event_type)
  select p.user_id, n.id, 'deadline_approaching'
  from public.notices n
  join public.notice_profiles p
    on p.campus = 'ITER Campus'
    and (n.department is null or n.department = p.department)
    and (n.academic_year is null or n.academic_year = p.academic_year)
  where n.status = 'published'
    and n.category = 'Assignment Deadlines'
    and n.deadline > now()
    and n.deadline <= now() + interval '24 hours'
  on conflict (user_id, notice_id, event_type) do nothing;

  get diagnostics inserted_count = row_count;
  return inserted_count;
end;
$$;

alter table public.notice_profiles enable row level security;
alter table public.notice_user_roles enable row level security;
alter table public.notices enable row level security;
alter table public.notice_attachments enable row level security;
alter table public.notice_reads enable row level security;
alter table public.notice_bookmarks enable row level security;
alter table public.notice_reminders enable row level security;
alter table public.notifications enable row level security;

drop policy if exists "Students read their own notice profile" on public.notice_profiles;
create policy "Students read their own notice profile" on public.notice_profiles
  for select to authenticated using (user_id = auth.uid() or public.is_notice_admin());
drop policy if exists "Students update their own notice profile" on public.notice_profiles;
create policy "Students update their own notice profile" on public.notice_profiles
  for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists "Users read their own role" on public.notice_user_roles;
create policy "Users read their own role" on public.notice_user_roles
  for select to authenticated using (user_id = auth.uid());

drop policy if exists "Students read relevant published notices" on public.notices;
create policy "Students read relevant published notices" on public.notices
  for select to authenticated using (
    public.is_notice_admin()
    or (status in ('published', 'archived') and public.notice_is_visible(department, academic_year))
  );
drop policy if exists "Only admins create notices" on public.notices;
create policy "Only admins create notices" on public.notices
  for insert to authenticated with check (public.is_notice_admin() and published_by = auth.uid());
drop policy if exists "Only admins update notices" on public.notices;
create policy "Only admins update notices" on public.notices
  for update to authenticated using (public.is_notice_admin()) with check (public.is_notice_admin());
drop policy if exists "Only admins delete notices" on public.notices;
create policy "Only admins delete notices" on public.notices
  for delete to authenticated using (public.is_notice_admin());

drop policy if exists "Users read attachments for visible notices" on public.notice_attachments;
create policy "Users read attachments for visible notices" on public.notice_attachments
  for select to authenticated using (
    public.is_notice_admin() or exists (
      select 1 from public.notices n
      where n.id = notice_id
        and n.status in ('published', 'archived')
        and public.notice_is_visible(n.department, n.academic_year)
    )
  );
drop policy if exists "Only admins manage attachments" on public.notice_attachments;
create policy "Only admins manage attachments" on public.notice_attachments
  for all to authenticated using (public.is_notice_admin()) with check (public.is_notice_admin());

drop policy if exists "Users manage their own reads" on public.notice_reads;
create policy "Users manage their own reads" on public.notice_reads
  for all to authenticated using (
    user_id = auth.uid() and exists (
      select 1 from public.notices n
      where n.id = notice_id and n.status in ('published', 'archived')
        and public.notice_is_visible(n.department, n.academic_year)
    )
  ) with check (
    user_id = auth.uid() and exists (
      select 1 from public.notices n
      where n.id = notice_id and n.status in ('published', 'archived')
        and public.notice_is_visible(n.department, n.academic_year)
    )
  );

drop policy if exists "Users manage their own bookmarks" on public.notice_bookmarks;
create policy "Users manage their own bookmarks" on public.notice_bookmarks
  for all to authenticated using (
    user_id = auth.uid() and exists (
      select 1 from public.notices n
      where n.id = notice_id and n.status in ('published', 'archived')
        and public.notice_is_visible(n.department, n.academic_year)
    )
  ) with check (
    user_id = auth.uid() and exists (
      select 1 from public.notices n
      where n.id = notice_id and n.status in ('published', 'archived')
        and public.notice_is_visible(n.department, n.academic_year)
    )
  );

drop policy if exists "Users manage their own reminders" on public.notice_reminders;
create policy "Users manage their own reminders" on public.notice_reminders
  for all to authenticated using (
    user_id = auth.uid() and exists (
      select 1 from public.notices n
      where n.id = notice_id and n.status in ('published', 'archived')
        and public.notice_is_visible(n.department, n.academic_year)
    )
  ) with check (
    user_id = auth.uid() and exists (
      select 1 from public.notices n
      where n.id = notice_id and n.status in ('published', 'archived')
        and public.notice_is_visible(n.department, n.academic_year)
    )
  );

drop policy if exists "Users read and update their own notifications" on public.notifications;
create policy "Users read and update their own notifications" on public.notifications
  for select to authenticated using (user_id = auth.uid());
drop policy if exists "Users mark their own notifications read" on public.notifications;
create policy "Users mark their own notifications read" on public.notifications
  for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

revoke all on public.notice_profiles, public.notice_user_roles, public.notices,
  public.notice_attachments, public.notice_reads, public.notice_bookmarks,
  public.notice_reminders, public.notifications from anon;
grant select, update on public.notice_profiles to authenticated;
grant select on public.notice_user_roles to authenticated;
grant select, insert, update, delete on public.notices to authenticated;
grant select, insert, update, delete on public.notice_attachments to authenticated;
grant select, insert, update, delete on public.notice_reads to authenticated;
grant select, insert, update, delete on public.notice_bookmarks to authenticated;
grant select, insert, update, delete on public.notice_reminders to authenticated;
grant select on public.notifications to authenticated;
grant update (read_at) on public.notifications to authenticated;
grant execute on function public.is_notice_admin() to authenticated;
grant execute on function public.notice_is_visible(text, text) to authenticated;
revoke all on function public.is_notice_admin() from public, anon;
revoke all on function public.notice_is_visible(text, text) from public, anon;
revoke all on function public.handle_notice_user_created() from public, anon, authenticated;
revoke all on function public.create_notice_publication_notifications() from public, anon, authenticated;
revoke all on function public.queue_due_notice_notifications() from public, anon, authenticated;
grant execute on function public.queue_due_notice_notifications() to service_role;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'notice-attachments',
  'notice-attachments',
  false,
  10485760,
  array[
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.oasis.opendocument.text',
    'application/rtf'
  ]
)
on conflict (id) do update set
  public = false,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Students download attachments for visible notices" on storage.objects;
create policy "Students download attachments for visible notices" on storage.objects
  for select to authenticated using (
    bucket_id = 'notice-attachments'
    and (
      public.is_notice_admin()
      or exists (
        select 1 from public.notices n
        where n.id::text = (storage.foldername(name))[1]
          and n.status in ('published', 'archived')
          and public.notice_is_visible(n.department, n.academic_year)
      )
    )
  );
drop policy if exists "Only admins upload notice attachments" on storage.objects;
create policy "Only admins upload notice attachments" on storage.objects
  for insert to authenticated with check (
    bucket_id = 'notice-attachments' and public.is_notice_admin()
  );
drop policy if exists "Only admins update notice attachments" on storage.objects;
create policy "Only admins update notice attachments" on storage.objects
  for update to authenticated using (
    bucket_id = 'notice-attachments' and public.is_notice_admin()
  ) with check (
    bucket_id = 'notice-attachments' and public.is_notice_admin()
  );
drop policy if exists "Only admins delete notice attachments" on storage.objects;
create policy "Only admins delete notice attachments" on storage.objects
  for delete to authenticated using (
    bucket_id = 'notice-attachments' and public.is_notice_admin()
  );
