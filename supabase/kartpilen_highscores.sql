-- Topplista för Kartpilen (projekt cityguess)
create table if not exists public.kartpilen_highscores (
  id bigint generated always as identity primary key,
  namn text not null check (char_length(btrim(namn)) between 1 and 20),
  bana text not null check (bana in ('europa', 'utvidgad')),
  poang integer not null check (poang between 0 and 10000),
  snitt_km integer not null check (snitt_km between 0 and 20000),
  skapad timestamptz not null default now(),
  -- Fuskskydd: poängen måste gå ihop med snittavståndet.
  -- Undre gräns: tio lika långa missar ger minst 10 000·e^(-snitt/k).
  -- Övre gräns: allt fel på en stad ger högst 9 000 + 1 000·e^(-10·snitt/k).
  constraint kartpilen_rimlig check (
    poang >= floor(10000 * exp(-(snitt_km + 1)::numeric / case bana when 'europa' then 300 else 450 end)) - 10
    and poang <= ceil(9000 + 1000 * exp(-10 * greatest(snitt_km - 1, 0)::numeric / case bana when 'europa' then 300 else 450 end)) + 10
  )
);
create index if not exists kartpilen_highscores_bana_poang on public.kartpilen_highscores (bana, poang desc);
alter table public.kartpilen_highscores enable row level security;
drop policy if exists "alla kan läsa" on public.kartpilen_highscores;
create policy "alla kan läsa" on public.kartpilen_highscores for select to anon, authenticated using (true);
drop policy if exists "alla kan spara" on public.kartpilen_highscores;
create policy "alla kan spara" on public.kartpilen_highscores for insert to anon, authenticated with check (true);
revoke update, delete on public.kartpilen_highscores from anon, authenticated;
