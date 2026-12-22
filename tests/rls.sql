-- Run against a scratch database after the migration. Every row printed should be "t".
\t on
insert into auth.users values ('00000000-0000-0000-0000-00000000000a'),('00000000-0000-0000-0000-00000000000b');
set role authenticated;
set test.uid = '00000000-0000-0000-0000-00000000000a';
insert into public.ppx_items(id,name) values ('10000000-0000-0000-0000-000000000001','Bolt');
insert into public.ppx_suppliers(id,name) values ('20000000-0000-0000-0000-000000000001','Acme');
insert into public.ppx_prices(item_id,supplier_id,unit_price,purchased_on) values ('10000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000001',1,'2026-01-01');
delete from public.ppx_suppliers;
select count(*)=1 from public.ppx_prices where supplier_id is null;
-- volatile function, evaluated once per generated row
select count(*) filter (where ok)=5 from (select public.ppx_consume('prediction') ok from generate_series(1,8)) s;
set test.uid = '00000000-0000-0000-0000-00000000000b';
select count(*)=0 from public.ppx_items;
do $$ begin
  begin insert into public.ppx_prices(item_id,unit_price,purchased_on) values ('10000000-0000-0000-0000-000000000001',1,'2026-01-01'); raise exception 'cross-user insert allowed';
  exception when foreign_key_violation then null; end;
  begin insert into public.ppx_subscriptions(user_id,plan) values (auth.uid(),'scale'); raise exception 'self-upgrade allowed';
  exception when insufficient_privilege then null; end;
  begin delete from public.ppx_usage; raise exception 'usage reset allowed';
  exception when insufficient_privilege then null; end;
end $$;
select true;

reset role; set role authenticated; set test.uid = '00000000-0000-0000-0000-00000000000a';
insert into public.ppx_suppliers(id,name) values ('20000000-0000-0000-0000-000000000002','Beta');
insert into public.ppx_events(id,item_id,title,quantity) values ('30000000-0000-0000-0000-000000000001','10000000-0000-0000-0000-000000000001','Q1',10);
insert into public.ppx_invites(token,event_id,supplier_id) values ('40000000-0000-0000-0000-000000000001','30000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000002');
reset role; set role anon; set test.uid = '';
select public.ppx_invite_quote('40000000-0000-0000-0000-000000000001', 2, 5);
select public.ppx_invite_quote('40000000-0000-0000-0000-000000000001', 1.5, 5);
select (public.ppx_invite_view('40000000-0000-0000-0000-000000000001')->>'quotes')::int = 1;
select not public.ppx_invite_quote(gen_random_uuid(), 1, 1);
insert into public.ppx_leads(kind,email) values ('contact','a@b.co');
do $$ begin
  begin perform 1 from public.ppx_leads; raise exception 'anon can read leads';
  exception when insufficient_privilege then null; end;
  begin perform 1 from public.ppx_quotes; raise exception 'anon can read quotes';
  exception when insufficient_privilege then null; end;
end $$;
