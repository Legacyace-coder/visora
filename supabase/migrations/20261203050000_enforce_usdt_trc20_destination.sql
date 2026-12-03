-- Direct RPC callers bypass the API, so enforce the TRC20 address format in the database.
-- NOT VALID keeps any historical USDT requests while checking all new and updated rows.
alter table public.withdrawal_requests
    add constraint withdrawal_usdt_trc20_destination
    check (method is distinct from 'USDT' or destination ~ '^T[1-9A-HJ-NP-Za-km-z]{33}$') not valid;
