create or replace function public.list_public_photographers()
returns jsonb
language sql stable security definer set search_path = '' as $$
    select coalesce(jsonb_agg(jsonb_build_object('display_name', page.display_name, 'key', page.key, 'has_photo', page.has_photo)
                              order by page.display_name), '[]'::jsonb)
    from (
        select p.display_name,
               md5(p.id::text || ':visora-public') as key,
               exists (select 1 from public.workspace_profile_photos ph where ph.profile_id = p.id) as has_photo
        from public.profiles p
        where p.role::text = 'photographer' and p.public_listing and p.suspended_at is null
          and char_length(btrim(p.display_name)) > 0
        order by p.display_name
        limit 200
    ) page;
$$;

create function public.get_public_photographer_photo(p_key text)
returns jsonb
language sql stable security definer set search_path = '' as $$
    select jsonb_build_object('mime_type', ph.mime_type, 'base64', encode(ph.content, 'base64'))
    from public.profiles p
    join public.workspace_profile_photos ph on ph.profile_id = p.id
    where p.role::text = 'photographer' and p.public_listing and p.suspended_at is null
      and p_key ~ '^[0-9a-f]{32}$'
      and md5(p.id::text || ':visora-public') = p_key;
$$;

revoke all on function public.get_public_photographer_photo(text) from public, anon, authenticated;
grant execute on function public.get_public_photographer_photo(text) to service_role;
