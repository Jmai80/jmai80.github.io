// Egna melodier, skrivna för spelet. Not:längd, där längden räknas i "steg" (åttondelar om inget annat sägs).
// ackord: ett per halvtakt eller takt, kompet byggs av mönstret i komp.
export const LATAR = {
  // Schottis i G genom Blåbärsskogen
  skog: { bpm: 138, steg: 2, takt: 8, svang: .16, komp: 'schottis', m: 'puls25', ackord: [
    'G', 'C D', 'G', 'D', 'G', 'Em', 'C D', 'G', 'G', 'C D', 'G', 'D', 'G', 'Em', 'C D', 'G', 'Em', 'B', 'Em', 'D', 'C', 'G', 'Am D', 'G', 'Em', 'B', 'Em', 'D', 'C', 'G', 'Am D', 'G'],
    melodi: `d5:1 b4:1 g4:1 b4:1 d5:2 g5:2  e5:1 c5:1 a4:1 c5:1 b4:2 a4:2  b4:1 g4:1 d4:1 g4:1 b4:2 d5:2  c5:1 a4:1 f#4:1 a4:1 d5:2 -:2
             d5:1 b4:1 g4:1 b4:1 d5:2 g5:2  g5:1 f#5:1 e5:1 d5:1 e5:2 b4:2  c5:1 e5:1 d5:1 c5:1 b4:1 a4:1 g4:1 f#4:1  g4:2 b4:1 a4:1 g4:2 -:2
             d5:1 b4:1 g4:1 b4:1 d5:1 e5:1 g5:2  e5:1 c5:1 a4:1 c5:1 b4:1 c5:1 a4:2  b4:1 g4:1 d4:1 g4:1 b4:1 c5:1 d5:2  c5:1 a4:1 f#4:1 a4:1 d5:2 -:2
             g5:1 d5:1 b4:1 d5:1 g5:2 a5:2  b5:1 a5:1 g5:1 f#5:1 e5:2 g5:2  a5:1 g5:1 e5:1 c5:1 b4:1 a4:1 f#4:1 a4:1  g4:2 d5:2 g4:2 -:2
             e5:2 b4:1 e5:1 g5:2 f#5:1 e5:1  d#5:2 b4:1 d#5:1 f#5:2 -:2  g5:2 e5:1 g5:1 b5:2 a5:1 g5:1  a5:1 f#5:1 d5:1 f#5:1 a5:2 -:2
             g5:1 e5:1 c5:1 e5:1 g5:2 e5:2  d5:1 b4:1 g4:1 b4:1 d5:2 b4:2  c5:1 e5:1 a5:1 g5:1 f#5:1 d5:1 e5:1 f#5:1  g5:2 d5:2 g4:2 -:2
             e5:2 b4:1 e5:1 g5:1 a5:1 g5:1 e5:1  d#5:1 f#5:1 b5:2 f#5:2 -:2  g5:1 b5:1 g5:1 e5:1 b4:2 e5:2  f#5:1 a5:1 f#5:1 d5:1 a4:2 -:2
             g5:1 e5:1 c5:1 e5:1 g5:2 a5:2  b5:1 g5:1 d5:1 g5:1 b5:2 g5:2  a5:1 g5:1 e5:1 c5:1 d5:1 f#5:1 a5:1 f#5:1  g5:2 b5:2 g5:2 -:2` },
  // Smygande basgång under rötterna och i isgrottan
  under: { bpm: 104, steg: 4, takt: 16, svang: 0, m: 'puls12', eko: 1, trum: 'drypp', melodi: `-:8 b5:1 -:1 g5:1 -:5  -:6 e5:1 f#5:1 g5:2 -:6  -:8 e6:1 -:1 c6:1 -:5  -:4 d#5:2 f#5:2 a5:2 -:6
             -:8 b5:1 -:1 g5:1 -:5  -:4 e5:1 -:1 b4:1 -:1 c5:2 -:6  -:4 c6:1 b5:1 a5:1 -:1 e5:3 -:5  b4:2 d#5:2 f#5:2 a5:2 g5:1 f#5:1 e5:2 -:4`,
    bas: `e2:3 e2:1 -:2 g2:2 a2:2 -:2 a#2:1 b2:1 -:2  e2:3 e2:1 -:2 d2:2 e2:4 -:4  a2:3 a2:1 -:2 c3:2 d3:2 -:2 d#3:1 e3:1 -:2  b2:3 a2:1 -:2 g2:2 f#2:2 e2:2 d#2:4
          e2:3 e2:1 -:2 g2:2 a2:2 -:2 a#2:1 b2:1 -:2  c3:3 b2:1 -:2 g2:2 e2:4 -:4  a2:3 a2:1 -:2 e3:2 c3:2 -:2 a2:1 g2:1 -:2  f#2:3 f#2:1 -:2 a2:2 b2:2 a2:2 g2:2 f#2:2` },
  // Skärgårdslåt i sextakt
  kust: { bpm: 100, steg: 3, takt: 6, komp: 'sextakt', m: 'puls50', ackord: ['D', 'G', 'D', 'A', 'D', 'C', 'D A', 'D', 'D', 'G', 'D', 'A', 'D', 'C', 'D A', 'D', 'Bm', 'G', 'Bm', 'A', 'G', 'D', 'C A', 'D', 'Bm', 'G', 'Bm', 'A', 'G', 'D', 'C A', 'D'],
    melodi: `d5:2 f#5:1 a5:2 f#5:1  g5:2 e5:1 d5:3  a4:1 d5:1 e5:1 f#5:2 d5:1  e5:3 -:1 a4:1 a4:1  d5:2 f#5:1 a5:2 b5:1  c6:2 a5:1 g5:2 e5:1  f#5:1 g5:1 f#5:1 e5:2 c#5:1  d5:3 -:3
             d5:1 e5:1 f#5:1 a5:2 f#5:1  g5:1 f#5:1 e5:1 d5:3  a4:1 d5:1 e5:1 f#5:1 a5:1 f#5:1  e5:3 -:1 a4:1 c#5:1  d5:2 f#5:1 a5:1 b5:1 a5:1  c6:1 b5:1 a5:1 g5:2 e5:1  f#5:2 d5:1 e5:1 d5:1 c#5:1  d5:3 -:3
             b5:2 a5:1 f#5:2 d5:1  g5:1 a5:1 g5:1 d5:3  f#5:2 g5:1 a5:2 d5:1  e5:1 f#5:1 g5:1 a5:3  b5:2 g5:1 d5:1 g5:1 b5:1  a5:2 f#5:1 d5:2 f#5:1  g5:1 e5:1 c5:1 e5:1 c#5:1 a4:1  d5:3 -:3
             b5:1 a5:1 b5:1 f#5:2 d5:1  g5:1 b5:1 a5:1 g5:3  f#5:1 g5:1 a5:1 d6:2 b5:1  a5:3 e5:3  b5:1 a5:1 g5:1 d5:1 g5:1 b5:1  a5:1 g5:1 f#5:1 d5:2 a5:1  g5:2 e5:1 a5:1 g5:1 e5:1  d5:3 d6:1 -:2` },
  // Under ytan: långa toner och bubblande ackord
  vatten: { bpm: 88, steg: 2, takt: 8, komp: 'bubbel', m: 'triangel', eko: 1, ackord: ['Fmaj7', 'Am7', 'Dm7', 'A#maj7', 'Fmaj7', 'Am7', 'Gm7', 'C7', 'Dm7', 'A#maj7', 'Fmaj7', 'C7', 'Dm7', 'Gm7', 'C7', 'Fmaj7'],
    melodi: `c5:6 a4:2  g4:4 e4:4  f4:3 a4:1 c5:4  d5:6 -:2  e5:4 c5:2 a4:2  c5:3 b4:1 g4:4  a#4:3 d5:1 f5:4  e5:4 g5:2 e5:2
             f5:6 e5:2  d5:4 a#4:4  a4:3 c5:1 f5:4  g5:4 e5:2 c5:2  d5:3 f5:1 a5:4  g5:3 d5:1 a#4:4  c5:3 d5:1 e5:2 g5:2  f5:6 -:2` },
  // Halling i a-moll uppe på fjället
  fjall: { bpm: 126, steg: 4, takt: 8, komp: 'halling', m: 'klocka', ackord: ['Am', 'Em', 'C G', 'Am', 'Am', 'Em', 'F G', 'Am', 'C', 'F C', 'Dm C', 'E', 'C', 'F G', 'Am E', 'Am'],
    melodi: `a4:1 c5:1 e5:2 d5:1 c5:1 d5:2  e5:1 g5:1 a5:2 g5:1 e5:1 d5:2  c5:1 d5:1 e5:2 d5:1 b4:1 g4:2  a4:1 b4:1 c5:1 b4:1 a4:4
             a5:1 g5:1 e5:2 d5:1 e5:1 c5:2  b4:1 d5:1 e5:2 g5:1 e5:1 b4:2  c5:1 a4:1 c5:1 f5:1 e5:1 d5:1 b4:2  a4:2 e5:2 a4:2 -:2
             c5:2 e5:1 g5:1 c6:2 b5:1 g5:1  a5:2 f5:1 a5:1 g5:4  f5:2 d5:1 f5:1 e5:2 c5:1 e5:1  d5:1 b4:1 g#4:1 b4:1 e5:4
             g5:2 e5:1 g5:1 c6:1 d6:1 c6:1 g5:1  a5:1 c6:1 a5:1 f5:1 g5:4  a5:1 e5:1 c5:1 e5:1 d5:1 b4:1 g#4:1 b4:1  a4:2 e5:1 c5:1 a4:4` },
  // Kvarnen, fyren, bastun och köket: haltande sjutakt
  borg: { bpm: 152, steg: 2, takt: 7, m: 'puls12', trum: 'smide', bas: `b2:1 b2:1 d3:1 b2:1 f3:2 e3:1  b2:1 b2:1 d3:1 b2:1 a#2:2 a2:1  b2:1 b2:1 d3:1 b2:1 f3:2 e3:1  g2:2 f#2:2 a#2:2 c#3:1
          e3:1 e3:1 g3:1 e3:1 a#3:2 a3:1  e3:1 e3:1 g3:1 e3:1 d3:2 c#3:1  b2:1 b2:1 d3:1 b2:1 f3:2 e3:1  f#2:2 g2:2 a#2:2 f#2:1`,
    melodi: `-:4 b4:1 d5:1 f5:1  e5:4 d5:3  -:4 b4:1 d5:1 f5:1  g5:2 f#5:2 e5:3  -:4 e5:1 g5:1 a#5:1  a5:4 g5:3  f5:2 e5:2 d5:3  c#5:2 d5:2 a#4:3
             b5:4 f5:3  e5:2 f5:1 e5:1 d5:3  b5:4 f5:3  g5:1 f#5:1 e5:2 c#5:3  e6:4 a#5:3  a5:2 a#5:1 a5:1 g5:3  f5:1 e5:1 d5:1 b4:1 d5:1 f5:1 e5:1  f#5:2 c#5:2 a#4:3` },
  // Bossarna
  boss: { bpm: 168, steg: 2, takt: 8, m: 'puls25', trum: 'jakt', bas: `e2:1 e2:1 f2:1 e2:1 g2:1 e2:1 f2:1 e2:1  e2:1 e2:1 f2:1 e2:1 a#2:1 a2:1 g2:1 f2:1  a2:1 a2:1 a#2:1 a2:1 c3:1 a2:1 a#2:1 a2:1  b2:1 b2:1 c3:1 b2:1 d#3:1 b2:1 a2:1 f#2:1`,
    melodi: `e5:2 f5:1 e5:1 b4:2 c5:2  d5:1 c5:1 b4:1 c5:1 g4:4  a5:2 a#5:1 a5:1 e5:2 f5:2  f#5:1 a5:1 f#5:1 d#5:1 b4:4
             b5:2 c6:1 b5:1 g5:2 e5:2  f5:1 g5:1 f5:1 e5:1 c5:4  e5:1 a5:1 c6:1 a5:1 a#5:1 g5:1 e5:1 c5:1  b4:1 d#5:1 f#5:1 a5:1 b5:2 -:2` },
  // Grevens tango
  natt: { bpm: 120, steg: 2, takt: 8, komp: 'tango', m: 'puls25', ackord: ['Dm', 'Dm', 'Gm', 'A7', 'Dm', 'A#', 'Gm A7', 'Dm', 'F', 'C7', 'Gm', 'Dm', 'A#', 'Gm', 'A7', 'Dm'],
    melodi: `a4:1 d5:1 f5:3 e5:1 d5:1 c#5:1  d5:4 -:1 a4:1 a#4:1 a4:1  g4:1 a#4:1 d5:3 c5:1 a#4:1 a4:1  g4:2 e4:2 a4:3 -:1
             d5:1 f5:1 a5:3 g5:1 f5:1 e5:1  f5:3 d5:1 a#4:4  g5:1 f5:1 e5:1 d5:1 c#5:2 e5:2  d5:4 -:4
             c5:1 f5:1 a5:3 g5:1 f5:1 a5:1  g5:3 e5:1 c5:4  a#4:1 d5:1 g5:3 f5:1 e5:1 d5:1  f5:3 e5:1 d5:4
             d5:1 f5:1 a#5:3 a5:1 g5:1 f5:1  g5:1 a5:1 g5:1 f5:1 d5:4  e5:1 g5:1 c#5:1 e5:1 a4:2 c#5:2  d5:2 a5:1 -:1 d5:2 -:2` },
  // Rörverket: maskintakt
  verk: { bpm: 142, steg: 4, takt: 16, m: 'puls12', trum: 'maskin', eko: 1, bas: `c2:2 c3:1 c2:1 g2:2 c2:2 d#2:2 d#3:1 d#2:1 a#2:2 g2:2  c2:2 c3:1 c2:1 g2:2 c2:2 f2:2 f3:1 f2:1 g2:2 b2:2  g#2:2 g#3:1 g#2:1 d#3:2 g#2:2 a#2:2 a#3:1 a#2:1 f3:2 a#2:2  g2:2 g3:1 g2:1 d3:2 g2:2 f2:2 d#2:2 d2:2 b2:2`,
    melodi: `g5:3 d#5:1 c5:4 d#5:2 f5:2 g5:4  c6:3 g5:1 d#5:4 f5:2 d5:2 b4:4  g#5:3 d#5:1 c5:4 a#5:2 f5:2 d5:4  g5:2 f5:2 d5:2 b4:2 d5:4 -:4
             g5:1 -:1 g5:1 d#5:1 c5:4 d#5:1 f5:1 g5:2 a#5:4  c6:1 -:1 c6:1 g5:1 d#5:4 g#5:2 g5:2 f5:4  d#5:2 g#5:2 c6:4 d5:2 f5:2 a#5:4  b5:2 g5:2 f5:2 d5:2 c5:4 -:4` },
  // Stjärnanis
  stjarna: { bpm: 176, steg: 4, takt: 16, m: 'puls25', trum: 'jakt2', bas: `d3:2 d3:2 a2:2 d3:2 g2:2 g2:2 d3:2 g2:2  a2:2 a2:2 e3:2 a2:2 a#2:2 a#2:2 c3:2 c3:2`,
    melodi: `d5:1 f#5:1 a5:1 d6:1 a5:1 f#5:1 d5:1 a5:1 b5:1 g5:1 d5:1 g5:1 b5:1 d6:1 b5:1 g5:1  a5:1 e5:1 c#5:1 e5:1 a5:1 c#6:1 a5:1 e5:1 f5:1 a#5:1 d6:1 a#5:1 g5:1 c6:1 e6:1 c6:1` },
  // Soppvalsen på startskärmen
  titel: { bpm: 168, steg: 2, takt: 6, komp: 'vals', m: 'puls50', ackord: ['C', 'C', 'F', 'G', 'C', 'Am', 'Dm G', 'C', 'C', 'C', 'F', 'G', 'C', 'Am', 'Dm G', 'C', 'Am', 'Am', 'Dm', 'G', 'C', 'F', 'G', 'C', 'Am', 'Em', 'F', 'C', 'Dm', 'G', 'C', 'C'],
    melodi: `e5:2 g5:2 e5:2  c5:4 d5:2  a4:2 c5:2 f5:2  e5:4 d5:2  e5:2 g5:2 c6:2  b5:2 a5:2 e5:2  f5:2 d5:2 b4:2  c5:4 -:2
             e5:1 f5:1 g5:2 e5:2  c5:3 b4:1 d5:2  a4:1 b4:1 c5:2 f5:2  e5:3 f5:1 d5:2  e5:2 g5:2 c6:2  d6:2 c6:2 a5:2  g5:2 f5:2 b4:2  c5:4 -:2
             a5:4 e5:2  c5:4 e5:2  f5:4 d5:2  b4:4 d5:2  g5:4 e5:2  a5:2 g5:2 f5:2  e5:2 d5:2 b4:2  c5:4 -:2
             a5:4 b5:2  g5:4 e5:2  f5:2 g5:2 a5:2  g5:4 e5:2  f5:2 a5:2 d6:2  b5:2 g5:2 f5:2  e5:2 c5:2 g4:2  c5:4 -:2` },
  // korta snuttar, spelas en gång
  klar: { bpm: 150, steg: 4, en: 1, m: 'puls25', melodi: 'd5:1 g5:1 b5:1 d6:3 c6:1 b5:1 a5:2 c6:2 b5:1 a5:1 g5:2 b5:2 d6:2 g6:4', bas: 'g3:3 b3:3 g3:2 f#3:2 d3:2 e3:2 c3:2 d3:2 d3:2 g2:4', h: 'b4:3 g5:3 g5:2 f#5:2 a5:2 g5:2 e5:2 g5:2 f#5:2 b5:4' },
  varldklar: { bpm: 132, steg: 4, en: 1, m: 'puls50', melodi: 'g5:2 g5:1 a5:1 b5:2 d6:2 c6:2 b5:1 a5:1 b5:4 e6:2 d6:1 c6:1 b5:2 a5:2 g5:1 b5:1 d6:1 b5:1 g6:4 -:2', bas: 'g2:4 g3:4 c3:4 g3:4 a2:4 d3:4 g2:4 g3:4 -:2', h: 'd5:2 d5:1 f#5:1 g5:2 b5:2 g5:2 g5:1 f#5:1 g5:4 g5:2 g5:1 g5:1 g5:2 f#5:2 d5:1 g5:1 b5:1 g5:1 b5:4 -:2' },
  dod: { bpm: 126, steg: 4, en: 1, m: 'puls25', melodi: 'e5:1 d#5:1 e5:1 -:1 c5:2 b4:2 a4:2 g#4:2 a4:1 e4:1 c4:1 a3:4', bas: '-:4 a2:2 g2:2 f2:2 e2:2 a2:3 a1:4' },
  slut: { bpm: 92, steg: 2, en: 1, m: 'triangel', melodi: 'a4:2 c5:1 b4:1 a4:2 e4:2 f4:2 a4:1 g4:1 f4:1 e4:1 d4:2 e4:2 g#4:2 a4:4', bas: 'a2:4 c3:4 d3:4 b2:4 e2:4 a2:4' },
  final: { bpm: 152, steg: 2, takt: 6, komp: 'vals', m: 'klocka', ackord: ['G', 'C', 'G', 'D', 'Em', 'C', 'D', 'G', 'C', 'G', 'Am', 'D', 'G', 'C', 'D', 'G'],
    melodi: `g5:2 b5:2 d6:2  e6:4 d6:2  b5:2 a5:2 g5:2  a5:4 f#5:2  g5:2 b5:2 e6:2  d6:2 c6:2 a5:2  b5:2 a5:2 f#5:2  g5:4 -:2
             e6:4 d6:1 c6:1  d6:4 b5:2  c6:2 b5:2 a5:2  f#5:4 a5:2  b5:2 d6:2 g6:2  e6:2 d6:2 c6:2  b5:2 a5:2 d5:2  g5:4 -:2` },
};
