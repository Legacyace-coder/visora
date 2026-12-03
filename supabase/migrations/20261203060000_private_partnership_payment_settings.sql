-- Move the partnership wallet out of the anon-readable public settings table.
insert into public.platform_finance_settings (key, value)
select 'partnership_usdt_trc20_wallet', nullif(setting_value, '')
from public.platform_public_settings
where setting_key = 'partnership_usdt_trc20_wallet'
on conflict (key) do nothing;

delete from public.platform_public_settings where setting_key = 'partnership_usdt_trc20_wallet';

insert into public.platform_finance_settings (key, value)
values ('partnership_usdt_trc20_wallet', null), ('partnership_usdt_amount', null)
on conflict (key) do nothing;

create or replace function public.get_partnership_payment()
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
begin
    if not exists (
        select 1 from public.profiles
        where id = auth.uid() and role::text in ('photographer', 'admin')
    ) then
        raise exception 'Not permitted' using errcode = '42501';
    end if;
    return jsonb_build_object(
        'wallet', coalesce((select value from public.platform_finance_settings where key = 'partnership_usdt_trc20_wallet'), ''),
        'amount', coalesce((select value from public.platform_finance_settings where key = 'partnership_usdt_amount'), '')
    );
end;
$$;

create or replace function public.set_partnership_payment(p_wallet text, p_amount text)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
    if not exists (
        select 1 from public.profiles
        where id = auth.uid() and role::text = 'admin'
    ) then
        raise exception 'Administrator role required' using errcode = '42501';
    end if;
    p_wallet := btrim(coalesce(p_wallet, ''));
    p_amount := btrim(coalesce(p_amount, ''));
    if p_wallet <> '' and p_wallet !~ '^T[1-9A-HJ-NP-Za-km-z]{33}$' then
        raise exception 'Invalid TRC20 wallet' using errcode = '22023';
    end if;
    if p_amount <> '' and p_amount !~ '^[1-9][0-9]{0,8}(\.[0-9]{1,6})?$' then
        raise exception 'Invalid amount' using errcode = '22023';
    end if;
    insert into public.platform_finance_settings (key, value, updated_at, updated_by)
    values ('partnership_usdt_trc20_wallet', nullif(p_wallet, ''), now(), auth.uid()),
           ('partnership_usdt_amount', nullif(p_amount, ''), now(), auth.uid())
    on conflict (key) do update
        set value = excluded.value, updated_at = excluded.updated_at, updated_by = excluded.updated_by;
    return true;
end;
$$;

revoke all on function public.get_partnership_payment() from public, anon;
revoke all on function public.set_partnership_payment(text, text) from public, anon;
grant execute on function public.get_partnership_payment() to authenticated;
grant execute on function public.set_partnership_payment(text, text) to authenticated;
