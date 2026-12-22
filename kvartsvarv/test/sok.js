/* Provspelar torn med riktiga regler. node test/sok.js sok | node test/sok.js (kollar banor.js) */
const { Spel, tillVarld } = require('../sim.js');
const DT = 1 / 120, tom = {};
function prova(bana) {
  const S = new Spel(bana), ta = new Set(), nod = new Map(); let topp = null;
  if (S.flugor.length < bana.flugor) return null;
  const nyck = s => { const g = s.g, c = s.under(g.s, Math.round(g.y) - 1); return c && [s.v, c.c, Math.round(g.y), c.d, g.dold].join(); };
  const lagg = p => { S.v = p.v; S.vridning = null; S.klar = false; S.sagt = 1e9; S.plums = 0; if (S.sprang.size) { S.sprang.clear(); S.kartor(); } Object.assign(S.g, { ...p.g, vs: 0, vy: 0, mark: true, klattrar: false, buff: 0, luftT: 0 }); S.flugor.forEach(f => f.tagen = false); };
  const kor = (n, f) => { for (let i = 0; i < n; i++) { const c = f(i); S.steg(DT, c); if (S.plums) return false; if (S.g.mark && c.slut) return true; } return S.g.mark; };
  const drag = [];
  for (const r of [-1, 1]) drag.push({ v: 1, f: () => { S.vrid(r); while (S.vridning) S.steg(DT, tom); return kor(200, i => ({ slut: i > 3 })); } });
  for (const r of [-1, 1]) drag.push({ v: 0, f: () => { const k = nyck(S); let stopp = 0; return kor(260, i => { if (!stopp && (nyck(S) !== k || i > 40)) stopp = i || 1; return { v: r < 0 && !stopp, h: r > 0 && !stopp, slut: stopp && i > stopp + 14 }; }); } });
  for (const r of [-1, 0, 1]) for (const l of r ? [18, 34, 52, 75, 100] : [0]) drag.push({ v: 0, f: () => kor(330, i => ({ hoppNy: i === 0, upp: i < 60, uppNy: false, v: r < 0 && i < l, h: r > 0 && i < l, slut: i > l + 10 && i > 12 })) });
  for (const r of [-1, 0, 1]) drag.push({ v: 0, f: () => S.ranka(S.g.s, S.g.y + .45) !== false && kor(420, i => ({ upp: true, uppNy: i === 0, v: r < 0 && !S.g.klattrar && i > 9, h: r > 0 && !S.g.klattrar && i > 9, slut: i > 20 })) });
  for (const r of [-1, 0, 1]) drag.push({ v: 0, f: () => kor(500, i => ({ hoppNy: i === 0, upp: true, v: r < 0 && i < 45, h: r > 0 && i < 45, slut: i > 20 })) });
  const start = { v: 0, g: { ...S.g }, c: 0 }; let ko = [start], k0 = nyck(S); nod.set(k0, { p: start, c: 0, in: [], nr: 0 }); const niva = [[k0]];
  for (let c = 0; c < niva.length && c < 40; c++) for (let j = 0; j < (niva[c] || []).length; j++) {
    const k = niva[c][j], n = nod.get(k); if (n.gjord) continue; n.gjord = true;
    for (const d of drag) { lagg(n.p); const ok = d.f(); if (!ok) continue; S.flugor.forEach((f, i) => { if (f.tagen) { ta.add(i); (n.fl ??= new Set()).add(i); } }); if (S.g.y === bana.hojd + 1 && Math.abs(S.g.s) < 1.6) { topp ??= n.c + d.v; n.topp = true; }
      const q = nyck(S); if (!q) continue; let m = nod.get(q); if (!m) nod.set(q, m = { p: { v: S.v, g: { ...S.g } }, c: 1e9, in: [] }); m.in.push(k); (n.ut ??= new Set()).add(q); if (n.c + d.v < m.c) { m.c = n.c + d.v; m.gjord = false; m.p = { v: S.v, g: { ...S.g } }; (niva[m.c] ??= []).push(q); } }
  }
  const nar = new Set([...nod].filter(([, n]) => n.topp).map(([k]) => k)), st = [...nar]; while (st.length) for (const k of nod.get(st.pop()).in) if (!nar.has(k)) { nar.add(k); st.push(k); }
  // från toppen ska man kunna ta sig tillbaka till varje eldfluga
  let ater = 0; const t0 = [...nod].find(([, n]) => n.topp); if (t0) { const sett = new Set([t0[0]]), kö = [t0[0]], f = new Set(); while (kö.length) { const n = nod.get(kö.pop()); n.fl?.forEach(x => f.add(x)); n.ut?.forEach(q => { if (!sett.has(q)) { sett.add(q); kö.push(q); } }); } ater = f.size; }
  return { topp, ater, flugor: ta.size, av: S.flugor.length, lagen: nod.size, fast: nod.size - nar.size };
}
module.exports = { prova };
if (require.main === module) {
  if (process.argv[2] === 'sok') {
    const P = [[9, 3, 0, 1, 1], [13, 4, 0, 1, 2], [16, 4, 0, 2, 1], [18, 5, .15, 2, 2], [21, 5, .2, 2, 1], [23, 6, .25, 3, 2], [26, 6, .25, 3, 1], [30, 7, .3, 3, 2]];
    P.forEach(([hojd, flugor, spro, rank, bred], i) => { const t = []; for (let fro = 1 + i * 1000; fro < i * 1000 + [60, 200, 400, 600, 700, 700, 700, 700][i]; fro++) { const b = { fro, hojd, flugor, spro, rank, bred }, r = prova(b); if (r && r.topp != null && r.flugor === r.av && !r.fast) t.push([r.topp, b, r.lagen]); } t.sort((a, b) => b[0] - a[0]); console.log(i + 1, t.slice(0, 6).map(x => `${x[0]} vrid frö ${x[1].fro}`).join(' | ')); });
  } else { let fel = 0; require('../banor.js').forEach((b, i) => { const r = prova(b), ok = r.topp != null && r.flugor === r.av && r.ater === r.av && !r.fast; if (!ok) fel = 1; console.log(ok ? 'ok ' : 'FEL', i + 1, b.namn, JSON.stringify(r)); }); process.exit(fel); }
}
