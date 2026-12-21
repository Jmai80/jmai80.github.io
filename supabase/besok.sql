-- Besöksstatistik för startsidan (projekt cityguess). Redan körd; filen är dokumentation.
-- Besökare kan bara lägga till rader via registrera_besok(). Bara ägaren kan läsa dem.
-- Inga ip-adresser, kakor eller id-nummer sparas, bara land och typ av enhet.
create table public.besok (
  id bigint generated always as identity primary key,
  tid timestamptz not null default now(),
  typ text not null check (typ in ('sida','spel')),
  spel text check (char_length(spel) between 1 and 60),
  land text,
  enhet text not null,
  system text not null,
  webblasare text not null,
  kalla text,
  constraint besok_spel check ((typ = 'spel') = (spel is not null))
);
create index besok_tid on public.besok (tid);
alter table public.besok enable row level security;
revoke all on public.besok from anon, authenticated;
grant select on public.besok to authenticated;
-- Byt ut AGARENS_USER_ID mot kontots id under Authentication > Users.
create policy "bara agaren kan lasa" on public.besok for select to authenticated
  using ((select auth.uid()) = 'AGARENS_USER_ID'::uuid);

create function public.registrera_besok(p_typ text, p_spel text default null, p_kalla text default null, p_pek boolean default false)
returns void language plpgsql security definer set search_path = '' as $$
declare
  h jsonb := coalesce(nullif(current_setting('request.headers', true), ''), '{}')::jsonb;
  ua text := coalesce(h->>'user-agent', '');
  v_enhet text; v_system text; v_webb text; v_land text := upper(h->>'cf-ipcountry');
begin
  if h->>'origin' is distinct from 'https://jmai80.github.io' then return; end if;
  if ua = '' or ua ~* '(bot|crawl|spider|headless|lighthouse|preview)' then return; end if;
  -- Broms, så att ingen kan fylla databasen
  if (select count(*) from public.besok where tid > now() - interval '1 minute') >= 300 then return; end if;

  v_system := case
    when ua ~ 'iPhone|iPod' then 'iOS'
    when ua ~ 'iPad' or (ua ~ 'Macintosh' and p_pek) then 'iPadOS'
    when ua ~ 'Android' then 'Android'
    when ua ~ 'CrOS' then 'ChromeOS'
    when ua ~ 'Windows' then 'Windows'
    when ua ~ 'Macintosh' then 'macOS'
    when ua ~ 'Linux' then 'Linux'
    else 'Annat' end;
  v_enhet := case
    when v_system = 'iPadOS' or (v_system = 'Android' and ua !~ 'Mobile') then 'Surfplatta'
    when v_system in ('iOS','Android') then 'Mobil'
    when v_system = 'Annat' then 'Okänd'
    else 'Dator' end;
  v_webb := case
    when ua ~ 'Edg(e|A|iOS)?/' then 'Edge'
    when ua ~ 'OPR/|Opera' then 'Opera'
    when ua ~ 'SamsungBrowser' then 'Samsung Internet'
    when ua ~ 'Firefox|FxiOS' then 'Firefox'
    when ua ~ 'Chrome|CriOS' then 'Chrome'
    when ua ~ 'Safari' then 'Safari'
    else 'Annan' end;
  if v_land !~ '^[A-Z]{2}$' or v_land = 'XX' then v_land := null; end if;

  insert into public.besok (typ, spel, land, enhet, system, webblasare, kalla)
  values (p_typ, case when p_typ = 'spel' then left(p_spel, 60) end, v_land, v_enhet, v_system, v_webb,
          case when p_typ = 'sida' and p_kalla ~ '^[a-z0-9.-]{1,80}$' then p_kalla end);
end $$;
revoke all on function public.registrera_besok(text, text, text, boolean) from public;
grant execute on function public.registrera_besok(text, text, text, boolean) to anon, authenticated;

-- Sammanställning till statistiksidan. Körs med läsarens egna rättigheter, så RLS gäller.
create function public.besok_statistik(p_dagar int default 30)
returns json language sql stable security invoker set search_path = '' as $$
  with g as (
    select (now() at time zone 'Europe/Stockholm')::date as idag, least(greatest(p_dagar, 1), 366) as n
  ), b as (
    select k.*, (k.tid at time zone 'Europe/Stockholm')::date as dag from public.besok k, g
    where k.tid >= ((g.idag - (g.n - 1))::timestamp at time zone 'Europe/Stockholm')
  ), s as (select * from b where typ = 'sida')
  select json_build_object(
    'besok', (select count(*) from s),
    'idag', (select count(*) from s, g where s.dag = g.idag),
    'spelstarter', (select count(*) from b where typ = 'spel'),
    'dagar', (select json_agg(json_build_object('dag', d.d::date,
        'besok', (select count(*) from s where s.dag = d.d::date),
        'spel', (select count(*) from b where typ = 'spel' and b.dag = d.d::date)) order by d.d)
      from g, generate_series((g.idag - (g.n - 1))::timestamp, g.idag::timestamp, interval '1 day') as d(d)),
    'spel', (select coalesce(json_agg(x), '[]') from (select spel as namn, count(*) as antal from b where typ = 'spel' group by 1 order by 2 desc, 1) x),
    'land', (select coalesce(json_agg(x), '[]') from (select land as namn, count(*) as antal from s group by 1 order by 2 desc, 1) x),
    'enhet', (select coalesce(json_agg(x), '[]') from (select enhet as namn, count(*) as antal from s group by 1 order by 2 desc, 1) x),
    'system', (select coalesce(json_agg(x), '[]') from (select system as namn, count(*) as antal from s group by 1 order by 2 desc, 1) x),
    'webblasare', (select coalesce(json_agg(x), '[]') from (select webblasare as namn, count(*) as antal from s group by 1 order by 2 desc, 1) x),
    'kalla', (select coalesce(json_agg(x), '[]') from (select kalla as namn, count(*) as antal from s group by 1 order by 2 desc, 1) x),
    'senaste', (select coalesce(json_agg(x), '[]') from (select tid, typ, spel, land, enhet, system, webblasare, kalla from b order by tid desc limit 25) x)
  )
$$;
revoke all on function public.besok_statistik(int) from public, anon;
grant execute on function public.besok_statistik(int) to authenticated;
