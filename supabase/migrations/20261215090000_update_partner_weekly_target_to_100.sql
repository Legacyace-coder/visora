-- Reduce the approved-partner weekly photo target from 200 to 100.
-- Progress counting, UTC week boundaries, permissions and existing records remain unchanged.

create or replace function public.photographer_weekly_target()
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
    partner_since timestamptz;
    week_start timestamptz := date_trunc('week', now() at time zone 'UTC') at time zone 'UTC';
    week_end timestamptz := (date_trunc('week', now() at time zone 'UTC') + interval '7 days') at time zone 'UTC';
    approved_count bigint;
begin
    if not exists (
        select 1 from public.profiles
        where id = auth.uid() and role::text = 'photographer'
    ) then
        raise exception 'Photographer role required' using errcode = '42501';
    end if;

    select reviewed_at into partner_since
    from public.partnership_applications
    where photographer_id = auth.uid() and status = 'approved';

    if partner_since is null then
        return jsonb_build_object('is_partner', false);
    end if;

    select count(*) into approved_count
    from (
        select i.photo_id, min(s.reviewed_at) as first_approved_at
        from public.submission_items i
        join public.submissions s
          on s.id = i.submission_id
         and s.photographer_id = i.photographer_id
        where i.photographer_id = auth.uid()
          and s.status::text = 'accepted'
          and s.reviewed_at is not null
        group by i.photo_id
    ) first_approvals
    where first_approved_at >= partner_since
      and first_approved_at >= week_start
      and first_approved_at < week_end;

    return jsonb_build_object(
        'is_partner', true,
        'target', 100,
        'approved_count', approved_count,
        'week_start', week_start,
        'week_end', week_end
    );
end;
$$;

revoke all on function public.photographer_weekly_target() from public, anon, authenticated;
grant execute on function public.photographer_weekly_target() to authenticated;

create or replace function public.admin_partner_weekly_progress(p_offset integer default 0)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
    week_start timestamptz := date_trunc('week', now() at time zone 'UTC') at time zone 'UTC';
    week_end timestamptz := (date_trunc('week', now() at time zone 'UTC') + interval '7 days') at time zone 'UTC';
begin
    if not exists (select 1 from public.profiles where id = auth.uid() and role::text = 'admin') then
        raise exception 'Administrator role required' using errcode = '42501';
    end if;
    if p_offset is null or p_offset < 0 then
        raise exception 'Invalid offset' using errcode = '22023';
    end if;
    return coalesce((
        select jsonb_agg(jsonb_build_object(
            'photographer_id', partner.photographer_id, 'display_name', partner.display_name,
            'partnership_id', partner.partnership_id, 'target', 100,
            'approved_count', partner.approved_count, 'week_start', week_start, 'week_end', week_end
        ) order by partner.photographer_id)
        from (
            select a.photographer_id, p.display_name, a.partnership_id,
                (select count(*) from (
                    select i.photo_id, min(s.reviewed_at) as first_approval
                    from public.submission_items i
                    join public.submissions s on s.id = i.submission_id and s.photographer_id = i.photographer_id
                    where i.photographer_id = a.photographer_id
                      and s.status::text = 'accepted' and s.reviewed_at is not null
                    group by i.photo_id
                ) approvals where first_approval >= a.reviewed_at
                    and first_approval >= week_start and first_approval < week_end) as approved_count
            from public.partnership_applications a
            join public.profiles p on p.id = a.photographer_id
            where a.status = 'approved'
            order by a.photographer_id offset p_offset limit 26
        ) partner
    ), '[]'::jsonb);
end;
$$;
revoke all on function public.admin_partner_weekly_progress(integer) from public, anon, authenticated;
grant execute on function public.admin_partner_weekly_progress(integer) to authenticated;
