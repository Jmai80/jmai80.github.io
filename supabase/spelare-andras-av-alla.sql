-- Körs efter spelare.sql. Ersätter flera av funktionerna där.
-- Borttagna spelare göms i 30 dagar och kan tas tillbaka. Alla enheter får ändra alla spelare.
alter table public.spelare add column borttagen timestamptz;
drop index public.spelare_namn_figur;
create unique index spelare_namn_figur on public.spelare (lower(namn), figur) where borttagen is null;
alter table public.spelare_broms add column typ text not null default 'ny';

-- Broms per nät och timme. Falskt = för många.
create function public.spelare_broms_ok(p_typ text, p_nat int, p_alla int) returns boolean language plpgsql security definer set search_path = '' as $$
declare h jsonb := coalesce(nullif(current_setting('request.headers', true), ''), '{}')::jsonb;
  v text := encode(sha256(convert_to(current_date::text || coalesce(h->>'cf-connecting-ip', ''), 'UTF8')), 'hex');
begin
  delete from public.spelare_broms where tid < now() - interval '1 hour';
  if (select count(*) from public.spelare_broms where vem = v and typ = p_typ) >= p_nat or (select count(*) from public.spelare_broms where typ = p_typ) >= p_alla then return false; end if;
  insert into public.spelare_broms (vem, typ) values (v, p_typ); return true;
end $$;
revoke all on function public.spelare_broms_ok(text, int, int) from public, anon, authenticated;

create or replace function public.spelare_lista(p_spel text, p_ids uuid[]) returns json language sql stable security definer set search_path = '' as $$
  with v as (
    select s.id from public.spelare s where s.id = any (p_ids[1:40])
    union select x.spelare from (select f.spelare from public.spelare_framsteg f join public.spelare s on s.id = f.spelare and s.borttagen is null where f.spel = p_spel order by f.andrad desc limit 20) x)
  select coalesce(json_agg(json_build_object('id', s.id, 'namn', s.namn, 'figur', s.figur, 'data', f.data, 'version', coalesce(f.version, 0)) order by f.andrad desc nulls last, s.id), '[]')
  from v join public.spelare s using (id) left join public.spelare_framsteg f on f.spelare = s.id and f.spel = p_spel
  where s.borttagen is null
$$;

create or replace function public.spelare_sok(p_ljud text) returns json language sql stable security definer set search_path = '' as $$
  select coalesce(json_agg(json_build_object('id', id, 'namn', namn, 'figur', figur)), '[]') from (
    select id, namn, figur from public.spelare
    where borttagen is null and (ljud = p_ljud or abs(char_length(ljud) - char_length(p_ljud)) <= 2)
    order by ljud = p_ljud desc, left(ljud, 1) = left(p_ljud, 1) desc, right(ljud, 2) = right(p_ljud, 2) desc, skapad desc limit 500) x
$$;

-- fel: vanta, namn, finns
create or replace function public.spelare_ny(p_namn text, p_ljud text, p_figur int, p_spel text) returns json language plpgsql security definer set search_path = '' as $$
declare v_namn text := regexp_replace(btrim(coalesce(p_namn, '')), '\s+', ' ', 'g'); r public.spelare;
begin
  if char_length(v_namn) not between 1 and 16 or v_namn !~ '[[:alnum:]]' then return json_build_object('fel', 'namn'); end if;
  if exists (select 1 from public.spelare where lower(namn) = lower(v_namn) and figur = p_figur and borttagen is null) then return json_build_object('fel', 'finns'); end if;
  if not public.spelare_broms_ok('ny', 40, 300) then return json_build_object('fel', 'vanta'); end if;
  delete from public.spelare where borttagen < now() - interval '30 days';
  insert into public.spelare (namn, ljud, figur) values (v_namn, p_ljud, p_figur) on conflict do nothing returning * into r;
  if r.id is null then return json_build_object('fel', 'finns'); end if;
  insert into public.spelare_framsteg (spelare, spel, data) values (r.id, p_spel, '{}');
  return json_build_object('id', r.id, 'nyckel', r.nyckel);
end $$;

-- Tomt namn tar bort spelaren (går att ta tillbaka i 30 dagar). p_nyckel används inte längre.
create or replace function public.spelare_andra(p_id uuid, p_nyckel uuid, p_namn text, p_ljud text, p_figur int) returns json language plpgsql security definer set search_path = '' as $$
declare v_namn text := regexp_replace(btrim(coalesce(p_namn, '')), '\s+', ' ', 'g');
begin
  if v_namn <> '' and (char_length(v_namn) > 16 or v_namn !~ '[[:alnum:]]') then return json_build_object('fel', 'namn'); end if;
  if v_namn <> '' and exists (select 1 from public.spelare where lower(namn) = lower(v_namn) and figur = p_figur and id <> p_id and borttagen is null) then return json_build_object('fel', 'finns'); end if;
  if not public.spelare_broms_ok('andra', 60, 300) then return json_build_object('fel', 'vanta'); end if;
  if v_namn = '' then update public.spelare set borttagen = now() where id = p_id and borttagen is null;
  else update public.spelare set namn = v_namn, ljud = p_ljud, figur = p_figur where id = p_id and borttagen is null; end if;
  return json_build_object('ok', found);
end $$;

create function public.spelare_tillbaka(p_id uuid) returns json language plpgsql security definer set search_path = '' as $$
begin
  if exists (select 1 from public.spelare a join public.spelare b on lower(a.namn) = lower(b.namn) and a.figur = b.figur and a.id <> b.id where b.id = p_id and a.borttagen is null) then return json_build_object('fel', 'finns'); end if;
  if not public.spelare_broms_ok('andra', 60, 300) then return json_build_object('fel', 'vanta'); end if;
  update public.spelare set borttagen = null where id = p_id and borttagen > now() - interval '30 days';
  return json_build_object('ok', found);
end $$;

-- Alla spelare, till sidan /statistik. Öppen för alla.
create function public.spelare_alla() returns json language sql stable security definer set search_path = '' as $$
  select coalesce(json_agg(x order by x.senast desc nulls last), '[]') from (
    select s.id, s.namn, s.figur, s.skapad, s.borttagen, max(f.andrad) as senast,
      coalesce(json_agg(f.spel order by f.andrad desc) filter (where f.data <> '{}'::jsonb), '[]') as spel
    from public.spelare s left join public.spelare_framsteg f on f.spelare = s.id
    where s.borttagen is null or s.borttagen > now() - interval '30 days'
    group by s.id order by max(f.andrad) desc nulls last limit 2000) x
$$;

create or replace function public.spelare_synka(p_id uuid, p_spel text, p_data jsonb, p_version int) returns json language plpgsql security definer set search_path = '' as $$
declare f public.spelare_framsteg;
begin
  perform 1 from public.spelare where id = p_id and borttagen is null for update;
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

revoke all on function public.spelare_tillbaka(uuid), public.spelare_alla() from public;
grant execute on function public.spelare_tillbaka(uuid), public.spelare_alla() to anon, authenticated;
