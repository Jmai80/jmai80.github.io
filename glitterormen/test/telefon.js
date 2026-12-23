// En nybörjare på telefon som bara följer det som lyser: snurrar dit pilen blinkar, trycker på paren, byter när "Byt" blinkar.
// node test/telefon.js [reaktionstid] [antal] [snällhet, .5 = telefon, +.15 för varje förlust]
import { bana } from '../src/banor.js';
import { Sim } from '../src/sim.js';
const T = +(process.argv[2] || 1.4), N = +(process.argv[3] || 40), SNALL = +(process.argv[4] || .5), dt = 1/60, VY = .95;
const drojer = n => n <= 8 ? .25 : Math.min(2.2, .5 + (n - 8) * .11), vind = v => Math.atan2(Math.sin(v), Math.cos(v));
function spela(n, fro){
  const s = new Sim(bana(n, false, SNALL), fro), mitt = g => g.orm.stig.punkt((g.kulor[0].s + g.kulor[g.kulor.length-1].s) / 2).v; let rot = -s.ormar[0].stig.punkt(s.ormar[0].stig.L * .22).v, vant = 2.4, tanke = 0, k = 0, utan = 0, snurrar = 0;
  while (!s.slut && s.tid < 600){
    s.steg(dt); vant -= dt; tanke += dt; const P = s.par(s.nu), a = P.map(g => vind(mitt(g) + rot)), fram = a.findIndex(x => Math.abs(x) < VY), hint = tanke > drojer(n);
    if (P.length && (fram < 0 && hint || snurrar)){ const x = a.reduce((p, q) => Math.abs(q) < Math.abs(p) ? q : p); snurrar = Math.abs(x) > .45; rot -= Math.sign(x) * 3 * dt; vant = Math.max(vant, .3); continue; } snurrar = 0;
    if (vant > 0) continue;
    if (['smyger','laddar'].includes(s.katt.l) && s.r() < .5){ s.kasta({ katt:1 }); vant = T; tanke = 0; k++; continue; }
    if (!P.length && s.par(s.nasta).length && hint){ s.byt(); vant = T * .6; tanke = 0; continue; }
    if (P.length){ if (fram < 0) continue; const g = P[fram], q = g.kulor[0]; s.kasta({ orm:g.orm, id:q.id, s:q.s, fram:false }); vant = T; tanke = 0; k++; continue; }
    const syns = o => o.kulor.some(q => q.f === s.nu.f && q.s > .3 && Math.abs(vind(o.stig.punkt(q.s).v + rot)) < VY), levande = s.ormar.filter(o => !o.besegrad), o = levande.find(syns) || levande[0], B = o.kulor.filter(q => !q.huvud && q.s > .3 && Math.abs(vind(o.stig.punkt(q.s).v + rot)) < VY), q = B.find(q => q.f === s.nu.f) || B[B.length >> 1]; if (q) s.kasta({ orm:o, id:q.id, s:q.s, fram:false }); else { rot += .8; } vant = T; tanke = 0; k++; utan++;
  }
  return { v:s.slut === 'vinst', st:s.stjarnor, t:s.tid, k, utan };
}
for (let n = 1; n <= 24; n++){ let v = 0, t = 0, st = 0, k = 0, u = 0; for (let i = 0; i < N; i++){ const r = spela(n, i * 91 + n * 7); if (r.v){ v++; st += r.st; } t += r.t; k += r.k; u += r.utan; } console.log(String(n).padStart(2), bana(n).namn.padEnd(18), `${Math.round(100 * v / N)}%`.padStart(5), `${Math.round(t / N)} s`, `★${(st / (v || 1)).toFixed(1)}`, `kast ${Math.round(k / N)} varav utan par ${Math.round(100 * u / k)}%`); }
