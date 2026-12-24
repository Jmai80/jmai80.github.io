// Rutor: vad varje ruta i banan är, och hur man krockar med den.
export const RUTA = 16;          // pixlar per ruta
export const VB = 400, VH = 224; // vyns bredd och höjd i spelpixlar

export const T = {
  LUFT: 0,
  MARK: 1,      // mark, ritas av mark.js med rätt utseende för världen
  BLOCK: 2,     // hårt block (stock, sten, kopparplåt ...)
  KNACKE: 3,    // knäckebröd: guppar när man är liten, går sönder när man är stor
  BURK: 4,      // syltburk med något i
  TOM: 5,       // tömd syltburk
  DOLD: 6,      // osynlig burk
  ROR: 7,       // del av ett kopparrör (ritas från rörlistan)
  GREN: 8,      // plattform man kan hoppa upp igenom
  BAR: 9,       // ett bär
  GROT: 10,     // het gröt, dödlig
  IS: 11,       // hal mark
  TAGG: 12,     // brännässlor, istaggar, sjöborrar
  BAND_H: 13,   // rullband åt höger
  BAND_V: 14,   // rullband åt vänster
  GELE: 15,     // lingongelé, studsar
  VAGG: 16,     // osynlig vägg
  GALLER: 17,   // stänger in en vid bossen
};

// 1 = fast, 2 = bara uppifrån
export const FAST = new Uint8Array(32);
for (const n of ['MARK', 'BLOCK', 'KNACKE', 'BURK', 'TOM', 'ROR', 'IS', 'BAND_H', 'BAND_V', 'GELE', 'VAGG', 'GALLER']) FAST[T[n]] = 1;
FAST[T.GREN] = 2;
