alter table public.profiles
    add column if not exists public_listing boolean not null default false;

create function public.get_public_listing()
returns boolean
language plpgsql stable security definer set search_path = '' as $$
declare
    listed boolean;
begin
    if auth.uid() is null then
        raise exception 'Authentication required' using errcode = '42501';
    end if;
    select public_listing into listed from public.profiles where id = auth.uid();
    if not found then
        raise exception 'Profile not found' using errcode = 'P0002';
    end if;
    return listed;
end;
$$;

create function public.set_public_listing(p_listed boolean)
returns boolean
language plpgsql security definer set search_path = '' as $$
declare
    listed boolean;
begin
    if auth.uid() is null then
        raise exception 'Authentication required' using errcode = '42501';
    end if;
    if p_listed is null then
        raise exception 'Invalid value' using errcode = '22023';
    end if;
    update public.profiles set public_listing = p_listed
    where id = auth.uid() and role::text = 'photographer'
    returning public_listing into listed;
    if not found then
        raise exception 'Profile not found' using errcode = 'P0002';
    end if;
    return listed;
end;
$$;

create function public.list_public_photographers()
returns jsonb
language sql stable security definer set search_path = '' as $$
    select coalesce(jsonb_agg(jsonb_build_object('display_name', page.display_name) order by page.display_name), '[]'::jsonb)
    from (
        select p.display_name
        from public.profiles p
        where p.role::text = 'photographer' and p.public_listing and p.suspended_at is null
          and char_length(btrim(p.display_name)) > 0
        order by p.display_name
        limit 200
    ) page;
$$;

revoke all on function public.get_public_listing() from public, anon;
revoke all on function public.set_public_listing(boolean) from public, anon;
revoke all on function public.list_public_photographers() from public, anon, authenticated;
grant execute on function public.get_public_listing() to authenticated;
grant execute on function public.set_public_listing(boolean) to authenticated;
grant execute on function public.list_public_photographers() to service_role;
