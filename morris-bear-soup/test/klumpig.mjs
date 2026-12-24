// En klumpigare provspelare: ser bara en knapp sekund framåt, reagerar sent och trycker fel ibland.
// Räknar var den dör, så att orättvisa ställen syns.  node test/klumpig.mjs 1-1,1-2 antal
import { BANOR, ORDNING } from '../src/banor.js'; import { skapaVarld, steg, klona } from '../src/sim.js'; import { avstand, varde, VAL, ING } from './robot.js';
const ids = (process.argv[2] && process.argv[2] !== 'alla') ? process.argv[2].split(',') : ORDNING, antal = +(process.argv[3] || 3), del = +(process.argv[4] || 0), av = +(process.argv[5] || 1), svar = process.argv[6] === 'stark';
let s = 12345 + del; const R = () => (s = Math.imul(s, 48271) % 2147483647, Math.abs(s) / 2147483647);
const D = 9, DJUP = 6, B = 12;
function kor(W, k, n, nytt) { const v = VAL[k], inp = { ...v, kasta: v.spring }; for (let i = 0; i < n; i++) { inp.hopp = nytt && i === 0 ? 0 : v.hopp; steg(W, inp); if (W.slut || W.p.lage === 'dod') return; } }
function tank(W, F) {
  let lag = [{ W, f: -1, v: 0 }]; const ner = W.R.d.ror.some(q => q.till && q.r === 'upp' && Math.abs(q.x * 16 + 16 - W.p.x - 6) < 20 && Math.abs(W.p.y + W.p.h - q.y * 16) < 2);
  for (let d = 0; d < DJUP; d++) { const n = []; for (const S of lag) for (let k = 0; k < VAL.length; k++) { if (VAL[k].ner && !(ner && d === 0)) continue; const V = klona(S.W); V.tyst = true; kor(V, k, D, VAL[k].hopp && V.p.fh && (V.p.mark || V.p.sim)); if (V.p.lage === 'dod' || V.slut && V.slut.typ === 'dod') continue; if (V.p.lage !== 'spel') { n.push({ W: V, f: S.f < 0 ? k : S.f, v: -1e5 }); continue; } n.push({ W: V, f: S.f < 0 ? k : S.f, v: varde(V, F) + (V.p.skydd > 90 ? 5 : 0) }); } if (!n.length) return d ? lag[0].f : 0; n.sort((a, b) => a.v - b.v); const set = new Set(); lag = []; for (const q of n) { const p = q.W.p, h = (p.x >> 3) + ':' + (p.y >> 3) + ':' + Math.round(p.vy) + q.f; if (set.has(h)) continue; set.add(h); lag.push(q); if (lag.length >= B) break; } if (lag[0].v <= -1e5) break; }
  return lag[0].f;
}
for (const [i, id] of ids.entries()) { if (i % av !== del) continue; const bana = BANOR[id], F = avstand(bana), dod = [], tider = []; let klar = 0, t0 = Date.now();
  for (let n = 0; n < antal; n++) { let k = null, forsok = 0, stor = 0;
    while (forsok++ < 9) { const W = skapaVarld(bana, { tyst: true, kontroll: k, stor, svar, fro: 1 + Math.floor(R() * 1e9) }); let akt = 0, sen = 0, bast = 1e9; let grans = 0;
      while (!W.slut && W.p.lage !== 'dod') { if (W.p.lage !== 'spel' || W.frys) { steg(W, ING); continue; } let ny = tank(W, F); if (R() < .05) ny = Math.floor(R() * 4); const lat = Math.floor(R() * 5); kor(W, akt, lat, false); if (W.slut || W.p.lage !== 'spel') continue; kor(W, ny, D - lat, VAL[ny].hopp && W.p.fh && (W.p.mark || W.p.sim)); akt = ny; const v = varde(W, F); if (v < bast - .4) { bast = v; sen = 0; } else if (++sen > 170) { grans = 1; break; } }
      if (W.slut && W.slut.typ === 'klar') { klar++; tider.push(W.f / 60); break; } const p = W.p; dod.push((grans ? 'fast' : '') + (W.ri ? W.R.d.namn + ':' : '') + Math.round(p.x / 16) + (W.R.h > 20 ? '/' + Math.round(p.y / 16) : '') + ':' + W.orsak); k = W.kontroll; } }
  console.log(id, `klarade ${klar}/${antal}, i snitt ${(dod.length / antal).toFixed(1)} dödsfall, ${tider.length ? (tider.reduce((a, b) => a + b, 0) / tider.length).toFixed(0) : '-'} s`, '|', dod.sort((a, b) => parseInt(a) - parseInt(b)).join(' '), `(${((Date.now() - t0) / 1000).toFixed(0)} s)`);
}
