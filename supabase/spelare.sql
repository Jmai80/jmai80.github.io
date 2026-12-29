-- "Vem spelar?" för alla spel (projekt cityguess). Används av vem.js.
-- En öppen lista, som en topplista: man skriver sitt namn en gång och finns sedan på alla enheter.
-- Vem som helst kan fortsätta som vem som helst. Från början kunde bara enheten som skapade spelaren ändra den. Se spelare-andras-av-alla.sql, som körs efteråt.
-- Tabellerna går inte att nå direkt, bara genom funktionerna nedan.
create table public.spelare (
  id uuid primary key default gen_random_uuid(),
  nyckel uuid not null default gen_random_uuid(),
  namn text not null check (char_length(namn) between 1 and 16),
  ljud text not null check (char_length(ljud) between 1 and 40),   -- hur namnet låter, räknas ut i vem.js
  figur smallint not null check (figur between 0 and 23),
  skapad timestamptz not null default now()
);
create unique index spelare_namn_figur on public.spelare (lower(namn), figur);
create index spelare_ljud on public.spelare (ljud);
create table public.spelare_framsteg (
  spelare uuid not null references public.spelare on delete cascade,
  spel text not null check (spel ~ '^[a-z0-9-]{1,40}$'),
  data jsonb not null check (jsonb_typeof(data) = 'object' and octet_length(data::text) <= 40000),
  version integer not null default 1,
  andrad timestamptz not null default now(),
  primary key (spelare, spel)
);
create index spelare_framsteg_senast on public.spelare_framsteg (spel, andrad desc);
-- Broms mot massor av påhittade spelare. Adressen sparas bara som hash, högst en timme.
create table public.spelare_broms (tid timestamptz not null default now(), vem text not null);
create index spelare_broms_tid on public.spelare_broms (tid);

alter table public.spelare enable row level security;
alter table public.spelare_framsteg enable row level security;
alter table public.spelare_broms enable row level security;
revoke all on public.spelare, public.spelare_framsteg, public.spelare_broms from anon, authenticated;

-- De spelare enheten känner till, och de tjugo som senast spelade spelet
create function public.spelare_lista(p_spel text, p_ids uuid[]) returns json language sql stable security definer set search_path = '' as $$
  with v as (
    select s.id from public.spelare s where s.id = any (p_ids[1:40])
    union select x.spelare from (select spelare from public.spelare_framsteg where spel = p_spel order by andrad desc limit 20) x)
  select coalesce(json_agg(json_build_object('id', s.id, 'namn', s.namn, 'figur', s.figur, 'data', f.data, 'version', coalesce(f.version, 0)) order by f.andrad desc nulls last, s.id), '[]')
  from v join public.spelare s using (id) left join public.spelare_framsteg f on f.spelare = s.id and f.spel = p_spel
$$;

-- Namn som kan likna det man skrev. vem.js avgör vilka som verkligen gör det.
create function public.spelare_sok(p_ljud text) returns json language sql stable security definer set search_path = '' as $$
  select coalesce(json_agg(json_build_object('id', id, 'namn', namn, 'figur', figur)), '[]') from (
    select id, namn, figur from public.spelare
    where ljud = p_ljud or abs(char_length(ljud) - char_length(p_ljud)) <= 2
    order by ljud = p_ljud desc, left(ljud, 1) = left(p_ljud, 1) desc, right(ljud, 2) = right(p_ljud, 2) desc, skapad desc limit 500) x
$$;

-- fel: vanta, namn, finns
create function public.spelare_ny(p_namn text, p_ljud text, p_figur int, p_spel text) returns json language plpgsql security definer set search_path = '' as $$
declare h jsonb := coalesce(nullif(current_setting('request.headers', true), ''), '{}')::jsonb;
  v text := encode(sha256(convert_to(current_date::text || coalesce(h->>'cf-connecting-ip', ''), 'UTF8')), 'hex');
  v_namn text := regexp_replace(btrim(coalesce(p_namn, '')), '\s+', ' ', 'g'); r public.spelare;
begin
  if char_length(v_namn) not between 1 and 16 or v_namn !~ '[[:alnum:]]' then return json_build_object('fel', 'namn'); end if;
  delete from public.spelare_broms where tid < now() - interval '1 hour';
  if (select count(*) from public.spelare_broms where vem = v) >= 40 or (select count(*) from public.spelare_broms) >= 300 then return json_build_object('fel', 'vanta'); end if;
  insert into public.spelare (namn, ljud, figur) values (v_namn, p_ljud, p_figur) on conflict do nothing returning * into r;
  if r.id is null then return json_build_object('fel', 'finns'); end if;
  insert into public.spelare_broms (vem) values (v);
  insert into public.spelare_framsteg (spelare, spel, data) values (r.id, p_spel, '{}');
  return json_build_object('id', r.id, 'nyckel', r.nyckel);
end $$;

-- Tomt namn tar bort spelaren och allt som är sparat
create function public.spelare_andra(p_id uuid, p_nyckel uuid, p_namn text, p_ljud text, p_figur int) returns json language plpgsql security definer set search_path = '' as $$
declare v_namn text := regexp_replace(btrim(coalesce(p_namn, '')), '\s+', ' ', 'g');
begin
  if v_namn = '' then delete from public.spelare where id = p_id and nyckel = p_nyckel; return json_build_object('ok', found); end if;
  if char_length(v_namn) > 16 or v_namn !~ '[[:alnum:]]' then return json_build_object('fel', 'namn'); end if;
  if exists (select 1 from public.spelare where lower(namn) = lower(v_namn) and figur = p_figur and id <> p_id) then return json_build_object('fel', 'finns'); end if;
  update public.spelare set namn = v_namn, ljud = p_ljud, figur = p_figur where id = p_id and nyckel = p_nyckel;
  return json_build_object('ok', found);
end $$;

-- Sparar bara om enheten har sett den senaste versionen. Annars får den tillbaka den senaste,
-- slår ihop den med sin egen och försöker igen. Så kan ingen enhet råka skriva över en annan.
create function public.spelare_synka(p_id uuid, p_spel text, p_data jsonb, p_version int) returns json language plpgsql security definer set search_path = '' as $$
declare f public.spelare_framsteg;
begin
  perform 1 from public.spelare where id = p_id for update;
  if not found then return null; end if;
  select * into f from public.spelare_framsteg where spelare = p_id and spel = p_spel;
  if f.spelare is null then
    if (select count(*) from public.spelare_framsteg where spelare = p_id) >= 80 then raise exception 'för många spel'; end if;
    insert into public.spelare_framsteg (spelare, spel, data) values (p_id, p_spel, p_data);
    return json_build_object('ok', true, 'version', 1);
  elsif f.version = p_version then
    update public.spelare_framsteg set data = p_data, version = version + 1, andrad = now() where spelare = p_id and spel = p_spel;
    return json_build_object('ok', true, 'version', f.version + 1);
  end if;
  return json_build_object('ok', false, 'version', f.version, 'data', f.data);
end $$;

revoke all on function public.spelare_lista(text, uuid[]), public.spelare_sok(text), public.spelare_ny(text, text, int, text), public.spelare_andra(uuid, uuid, text, text, int), public.spelare_synka(uuid, text, jsonb, int) from public;
grant execute on function public.spelare_lista(text, uuid[]), public.spelare_sok(text), public.spelare_ny(text, text, int, text), public.spelare_andra(uuid, uuid, text, text, int), public.spelare_synka(uuid, text, jsonb, int) to anon, authenticated;
