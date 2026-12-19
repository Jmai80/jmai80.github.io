-- Topplista för Kartpilen (projekt cityguess). En gemensam lista: poängen från banorna räknas ihop.
create table if not exists public.kartpilen_highscores (
  id bigint generated always as identity primary key,
  namn text not null check (char_length(btrim(namn)) between 1 and 20),
  poang integer not null check (poang between 0 and 20000),
  banor smallint not null check (banor between 1 and 2),
  snitt_km integer not null check (snitt_km between 0 and 20000),
  skapad timestamptz not null default now(),
  constraint kartpilen_inom_max check (poang <= banor * 10000),
  -- Fuskskydd: poängen måste gå ihop med snittavståndet.
  constraint kartpilen_rimlig check (
    poang >= floor(banor * 10000 * exp(-(snitt_km + 1)::numeric / 300)) - 20
    and poang <= ceil((banor * 10 - 1) * 1000 + 1000 * exp(-10 * banor * greatest(snitt_km - 1, 0)::numeric / 450)) + 20
  )
);
create index if not exists kartpilen_highscores_poang on public.kartpilen_highscores (poang desc);
alter table public.kartpilen_highscores enable row level security;
drop policy if exists "alla kan läsa" on public.kartpilen_highscores;
create policy "alla kan läsa" on public.kartpilen_highscores for select to anon, authenticated using (true);
drop policy if exists "alla kan spara" on public.kartpilen_highscores;
create policy "alla kan spara" on public.kartpilen_highscores for insert to anon, authenticated with check (true);
revoke update, delete on public.kartpilen_highscores from anon, authenticated;
