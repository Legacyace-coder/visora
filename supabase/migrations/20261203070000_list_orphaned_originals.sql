-- Originals uploaded to storage but never registered (e.g. the browser closed before completing).
create or replace function public.list_orphaned_originals(p_older_than interval default interval '1 hour', p_limit integer default 100)
returns setof text
language sql
security definer
set search_path = ''
stable
as $$
    select o.name
    from storage.objects o
    where o.bucket_id = 'photographer-originals'
      and o.created_at < now() - p_older_than
      and not exists (select 1 from public.photographer_photos p where p.storage_path = o.name)
      and not exists (select 1 from public.photograph_deletion_queue q where q.storage_path = o.name)
    order by o.created_at
    limit greatest(least(p_limit, 500), 1);
$$;

revoke all on function public.list_orphaned_originals(interval, integer) from public, anon, authenticated;
grant execute on function public.list_orphaned_originals(interval, integer) to service_role;
