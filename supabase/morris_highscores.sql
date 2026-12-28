-- Topplista för Morris Bear Soup (projekt cityguess). En rad per spelomgång.
-- Körs en gång. Spelet visar topplistan av sig själv så snart tabellen finns.
create table public.morris_highscores (
  id bigint generated always as identity primary key,
  namn text not null check (char_length(btrim(namn)) between 1 and 16),
  poang integer not null check (poang between 1 and 2000000),
  bana smallint not null check (bana between 1 and 16),        -- hur långt man kom: 1 = bana 1-1, 16 = bana 4-4
  klarade smallint not null check (klarade between 0 and 16),  -- hur många banor man klarade i omgången
  klarat boolean not null default false,                       -- hela vägen till soppkalaset
  stark boolean not null default false,                        -- spelade med extra stark soppa
  sekunder integer not null check (sekunder between 1 and 86400),
  skapad timestamptz not null default now(),
  -- Fuskskydd: poäng och tid måste gå ihop med antalet banor.
  constraint morris_rimlig check (
    poang <= (klarade + 1) * 120000
    and sekunder >= klarade * 12
    and (not klarat or (bana = 16 and klarade >= 1))
  )
);
create index morris_highscores_poang on public.morris_highscores (poang desc);
alter table public.morris_highscores enable row level security;
create policy "alla kan läsa" on public.morris_highscores for select to anon, authenticated using (true);
create policy "alla kan spara" on public.morris_highscores for insert to anon, authenticated with check (true);
-- Spelet får läsa listan och lägga till en rad, inget mer. Id och datum sätter databasen själv.
revoke all on public.morris_highscores from anon, authenticated;
grant select on public.morris_highscores to anon, authenticated;
grant insert (namn, poang, bana, klarade, klarat, stark, sekunder) on public.morris_highscores to anon, authenticated;
