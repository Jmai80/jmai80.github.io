-- Topplista för Glimmergalopp (projekt cityguess). Redan körd i projektet;
-- filen finns här som dokumentation och för att kunna återskapa tabellen.
create table public.glimmergalopp_highscores (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null check (char_length(btrim(name)) between 1 and 16),
  score integer not null check (score between 1 and 200000),
  seconds integer not null check (seconds between 1 and 7200),
  -- Fuskskydd: med vingar och dubbla stjärnor går det att få knappt 40 stjärnor i sekunden.
  constraint glimmergalopp_rimlig check (score <= seconds * 40 + 100)
);
create index glimmergalopp_highscores_score_idx on public.glimmergalopp_highscores (score desc, created_at asc);
alter table public.glimmergalopp_highscores enable row level security;
create policy "Alla kan läsa topplistan" on public.glimmergalopp_highscores for select to anon, authenticated using (true);
create policy "Alla kan spara ett resultat" on public.glimmergalopp_highscores for insert to anon, authenticated with check (true);
revoke all on public.glimmergalopp_highscores from anon, authenticated;
grant select, insert on public.glimmergalopp_highscores to anon, authenticated;
