alter table public.print_order_items
    add column product text not null default 'oil-edition'
    check (product in ('oil-edition', 'tuxedo-original'));
