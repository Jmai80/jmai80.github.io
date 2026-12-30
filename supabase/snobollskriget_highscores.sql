-- Snöbollskriget: topplistan för /snobollskriget och /vr/snobollskriget. Ligger i Supabase-projektet "cityguess".
-- Redan körd i projektet; filen finns som dokumentation och för att kunna återskapa tabellen.
create table public.snobollskriget_highscores (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 20),
  score integer not null check (score between 1 and 2000000),
  wave integer not null default 1 check (wave between 1 and 500),
  seconds integer not null check (seconds between 1 and 14400),
  exempel boolean not null default false,  -- påhittade spelare att jaga i början
  constraint snobollskriget_rimlig check (score <= seconds * 1500 + 6000)
);
create index snobollskriget_highscores_score_idx on public.snobollskriget_highscores (score desc, created_at asc);

alter table public.snobollskriget_highscores enable row level security;
create policy "Alla kan läsa topplistan" on public.snobollskriget_highscores for select to anon, authenticated using (true);
create policy "Alla kan spara ett resultat" on public.snobollskriget_highscores for insert to anon, authenticated with check (not exempel);
revoke all on public.snobollskriget_highscores from anon, authenticated;
grant select on public.snobollskriget_highscores to anon, authenticated;
grant insert (name, score, wave, seconds) on public.snobollskriget_highscores to anon, authenticated;

-- Högst 25 platser: den som inte når topp 25 avvisas och sparas inte.
create function public.snobollskriget_topp25() returns trigger
language plpgsql security invoker set search_path = '' as $$
begin
  if (select count(*) from public.snobollskriget_highscores h where h.score >= new.score) >= 25 then
    raise exception 'utanfor_topp_25' using errcode = 'P0001';
  end if;
  return new;
end $$;
revoke execute on function public.snobollskriget_topp25() from public, anon, authenticated;
create trigger snobollskriget_topp25 before insert on public.snobollskriget_highscores
  for each row execute function public.snobollskriget_topp25();

-- Ta bort exempelspelarna: delete from public.snobollskriget_highscores where exempel;
insert into public.snobollskriget_highscores (name, score, wave, seconds, exempel) values
  ('Joakim Snöström', 48500, 10, 421, true),
  ('Snowy Winter', 37500, 9, 365, true),
  ('Vita Puderhagen', 29800, 8, 318, true),
  ('Frostina Köldmark', 23900, 7, 275, true),
  ('Isak Istapp', 19250, 6, 236, true),
  ('Flinga Drivander', 15600, 6, 227, true),
  ('Yngve Yrväder', 12700, 5, 191, true),
  ('Pulka-Pia Backlund', 10350, 5, 185, true),
  ('Snöfrid Vinterqvist', 8450, 4, 153, true),
  ('Glenn Glashal', 6950, 4, 149, true),
  ('Nora Nordanvind', 5700, 3, 118, true),
  ('Halk-Harry Isaksson', 4650, 3, 115, true),
  ('Tö-Tove Slaskberg', 3850, 3, 113, true),
  ('Kylie Frost', 3150, 3, 111, true),
  ('Bo Bobsläde', 2600, 2, 82, true),
  ('Minus Gradin', 2150, 2, 81, true),
  ('Skarpa Skaresson', 1800, 2, 80, true),
  ('Rimfrost-Rut', 1450, 2, 79, true),
  ('Lovikka Vantman', 1200, 2, 79, true),
  ('Svante Snöskottare', 1000, 1, 50, true),
  ('Moa Mössberg', 850, 1, 50, true),
  ('Kalle Kallfot', 700, 1, 49, true),
  ('Termos-Tina', 600, 1, 49, true),
  ('Lill-Slasket', 500, 1, 49, true),
  ('Knut Knappfrusen', 400, 1, 49, true);
