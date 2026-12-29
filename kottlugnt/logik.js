// Pusslets logik: används både av spelet (ledtrådar) och av skriptet som gjorde banorna.
const Logik = (() => {
  const nara = (n, a, b) => Math.abs((a / n | 0) - (b / n | 0)) < 2 && Math.abs(a % n - b % n) < 2;
  const krock = (n, hog, a, b) => a !== b && ((a / n | 0) === (b / n | 0) || a % n === b % n || hog[a] === hog[b] || nara(n, a, b));

  // Alla rader, kolumner och högar som listor av rutor
  function grupper(n, hog) {
    const g = [];
    for (let i = 0; i < n; i++) g.push({ typ: 'hög', i, rutor: [] });
    for (let i = 0; i < n; i++) g.push({ typ: 'rad', i, rutor: [] });
    for (let i = 0; i < n; i++) g.push({ typ: 'kolumn', i, rutor: [] });
    hog.forEach((h, c) => { g[h].rutor.push(c); g[n + (c / n | 0)].rutor.push(c); g[2 * n + c % n].rutor.push(c); });
    return g;
  }

  // Nästa slutsats som går att dra. mojlig[c] = rutan kan ha en igelkott, satta = lagda igelkottar.
  // Svar: {sort, satt?, bort?, grupper, svar} eller null
  function nasta(n, hog, mojlig, satta) {
    const G = grupper(n, hog), klar = g => g.rutor.some(c => satta.includes(c));
    const oppna = G.filter(g => !klar(g)).map(g => ({ ...g, kvar: g.rutor.filter(c => mojlig[c]) }));
    for (const g of oppna) if (g.kvar.length === 1) return { sort: 'enda', satt: g.kvar[0], grupper: [g], svar: 1 };
    const av = t => oppna.filter(g => g.typ === t);
    const inom = k => {
      for (const [a, b] of [['hög', 'rad'], ['hög', 'kolumn'], ['rad', 'hög'], ['kolumn', 'hög']]) {
        const A = av(a), nr = c => b === 'hög' ? hog[c] : b === 'rad' ? c / n | 0 : c % n;
        const prova = (start, valda) => {
          const mal = new Set(valda.flatMap(g => g.kvar.map(nr)));
          if (mal.size > k) return null;
          if (valda.length === k) {
            const egna = new Set(valda.flatMap(g => g.kvar));
            const B = av(b).filter(g => mal.has(g.i)), bort = B.flatMap(g => g.kvar).filter(c => !egna.has(c));
            return bort.length ? { sort: 'inom', bort, grupper: valda, mal: B, svar: k + 1 } : null;
          }
          for (let i = start; i < A.length; i++) { const r = prova(i + 1, [...valda, A[i]]); if (r) return r; }
          return null;
        };
        const r = prova(0, []); if (r) return r;
      }
      return null;
    };
    let r = inom(1); if (r) return r;
    for (const g of oppna) if (g.kvar.length < 7) {
      const bort = []; for (let c = 0; c < n * n; c++) if (mojlig[c] && !g.kvar.includes(c) && g.kvar.every(d => krock(n, hog, c, d))) bort.push(c);
      if (bort.length) return { sort: 'blockar', bort, grupper: [g], svar: 2 };
    }
    return inom(2) || inom(3);
  }

  function start(n, hog, satta) {
    const m = Array(n * n).fill(true);
    for (const s of satta) for (let c = 0; c < n * n; c++) if (c === s || krock(n, hog, s, c)) m[c] = false;
    return m;
  }

  // Löser som en människa. Svar: poäng för svårighet, eller 0 om det krävs gissning.
  function losManskligt(n, hog) {
    const satta = []; let m = start(n, hog, satta), p = 0;
    while (satta.length < n) {
      const s = nasta(n, hog, m, satta); if (!s) return 0;
      p += [0, 1, 3, 7, 14][s.svar];
      if (s.satt != null) { satta.push(s.satt); for (let c = 0; c < n * n; c++) if (c === s.satt || krock(n, hog, s.satt, c)) m[c] = false; }
      else s.bort.forEach(c => m[c] = false);
    }
    return p;
  }

  // Alla lösningar, högst max stycken
  function losningar(n, hog, max = 2) {
    const ut = [], rad = [];
    (function f(r, kol, h) {
      if (r === n) { ut.push(rad.map((k, i) => i * n + k)); return; }
      for (let k = 0; k < n && ut.length < max; k++) {
        const g = hog[r * n + k];
        if (kol >> k & 1 || h >> g & 1 || (r && Math.abs(rad[r - 1] - k) < 2)) continue;
        rad[r] = k; f(r + 1, kol | 1 << k, h | 1 << g);
      }
    })(0, 0, 0);
    return ut;
  }
  return { krock, grupper, nasta, start, losManskligt, losningar };
})();
if (typeof module !== 'undefined') module.exports = Logik;
