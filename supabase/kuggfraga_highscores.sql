-- Topplista för Kuggfråga (projekt cityguess). En rad per sparad omgång.
create table public.kuggfraga_highscores (
  id bigint generated always as identity primary key,
  namn text not null check (char_length(btrim(namn)) between 1 and 16),
  poang smallint not null,
  ratt smallint not null check (ratt between 1 and 12),
  sekunder integer not null check (sekunder between 1 and 86400),
  svar text not null,                       -- r = rätt, f = fel, en bokstav per fråga
  dag date,                                 -- datum för Dagens tolv, annars tomt
  skapad timestamptz not null default now(),
  -- En omgång är slut efter tolv frågor eller efter det fjärde felet.
  constraint kuggfraga_svar check (
    svar ~ '^[rf]{4,12}$'
    and ratt = char_length(replace(svar, 'f', ''))
    and ((char_length(svar) = 12 and char_length(replace(svar, 'r', '')) <= 3)
      or (char_length(replace(svar, 'r', '')) = 4 and right(svar, 1) = 'f'))
  ),
  -- Ett rätt svar ger 100 poäng gånger nivån, plus högst hälften till i snabbhetsbonus.
  constraint kuggfraga_poang check (
    poang between
      100 * (position('r' in substr(svar,1,1)) + position('r' in substr(svar,2,1)) + 2*(position('r' in substr(svar,3,1)) + position('r' in substr(svar,4,1)) + position('r' in substr(svar,5,1)))
        + 3*(position('r' in substr(svar,6,1)) + position('r' in substr(svar,7,1)) + position('r' in substr(svar,8,1))) + 4*(position('r' in substr(svar,9,1)) + position('r' in substr(svar,10,1)))
        + 5*(position('r' in substr(svar,11,1)) + position('r' in substr(svar,12,1))))
    and
      150 * (position('r' in substr(svar,1,1)) + position('r' in substr(svar,2,1)) + 2*(position('r' in substr(svar,3,1)) + position('r' in substr(svar,4,1)) + position('r' in substr(svar,5,1)))
        + 3*(position('r' in substr(svar,6,1)) + position('r' in substr(svar,7,1)) + position('r' in substr(svar,8,1))) + 4*(position('r' in substr(svar,9,1)) + position('r' in substr(svar,10,1)))
        + 5*(position('r' in substr(svar,11,1)) + position('r' in substr(svar,12,1))))
  )
);
create index kuggfraga_highscores_poang on public.kuggfraga_highscores (poang desc);
create index kuggfraga_highscores_dag on public.kuggfraga_highscores (dag, poang desc);
alter table public.kuggfraga_highscores enable row level security;
create policy "alla kan läsa" on public.kuggfraga_highscores for select to anon, authenticated using (true);
create policy "alla kan spara" on public.kuggfraga_highscores for insert to anon, authenticated
  with check (dag is null or dag between (now() at time zone 'Europe/Stockholm')::date - 1 and (now() at time zone 'Europe/Stockholm')::date);
revoke all on public.kuggfraga_highscores from anon, authenticated;
grant select on public.kuggfraga_highscores to anon, authenticated;
grant insert (namn, poang, ratt, sekunder, svar, dag) on public.kuggfraga_highscores to anon, authenticated;
