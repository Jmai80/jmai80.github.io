-- Topplista för Vridmoment (projekt cityguess). En rad per sparat prov.
-- Körs en gång. Spelet visar listan av sig själv så snart tabellen finns.
create table public.vridmoment_highscores (
  id bigint generated always as identity primary key,
  namn text not null check (char_length(btrim(namn)) between 1 and 16),
  poang smallint not null check (poang between 1 and 2000),            -- Nm
  ratt smallint not null check (ratt between 1 and 10),
  sekunder integer not null check (sekunder between 1 and 86400),
  torn text not null check (torn ~ '^[03-9]{10}$'),                    -- en siffra per uppgift: 0 = fel, 9 = fullt värde
  dag date,                                                            -- datum för dagens prov, tomt för slumpade prov
  skapad timestamptz not null default now(),
  -- Fuskskydd: poängen måste gå ihop med tornet, som väger tio uppgifter värda 100 till 300 Nm.
  constraint vridmoment_rimlig check (
    ratt = char_length(replace(torn, '0', ''))
    and abs(poang - (100 * substr(torn, 1, 1)::int + 140 * substr(torn, 2, 1)::int + 160 * substr(torn, 3, 1)::int + 160 * substr(torn, 4, 1)::int + 200 * substr(torn, 5, 1)::int
      + 200 * substr(torn, 6, 1)::int + 240 * substr(torn, 7, 1)::int + 240 * substr(torn, 8, 1)::int + 260 * substr(torn, 9, 1)::int + 300 * substr(torn, 10, 1)::int) / 9.0) <= 112
  )
);
create index vridmoment_highscores_poang on public.vridmoment_highscores (poang desc);
create index vridmoment_highscores_dag on public.vridmoment_highscores (dag, poang desc);
alter table public.vridmoment_highscores enable row level security;
create policy "alla kan läsa" on public.vridmoment_highscores for select to anon, authenticated using (true);
-- dagens prov går bara att spara samma dag eller dagen efter
create policy "alla kan spara" on public.vridmoment_highscores for insert to anon, authenticated
  with check (dag is null or dag between (now() at time zone 'Europe/Stockholm')::date - 1 and (now() at time zone 'Europe/Stockholm')::date);
-- Spelet får läsa listan och lägga till en rad, inget mer. Id och datum sätter databasen själv.
revoke all on public.vridmoment_highscores from anon, authenticated;
grant select on public.vridmoment_highscores to anon, authenticated;
grant insert (namn, poang, ratt, sekunder, torn, dag) on public.vridmoment_highscores to anon, authenticated;
