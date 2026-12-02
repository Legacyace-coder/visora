insert into public.platform_public_settings (setting_key, setting_value)
values ('partnership_usdt_trc20_wallet', '')
on conflict (setting_key) do nothing;
