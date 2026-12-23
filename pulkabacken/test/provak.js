// Datorförare kör hela backen med varje åkdon och olika spårval.
import { placera, MAL, mitt, HOPP, varld, hojd } from '../src/bana.js';
import { Akare, Forare, AKDON } from '../src/fysik.js';
const V = placera(); console.log('träd', V.trad.length, 'hinder', V.hinder.length, 'fallhöjd', (mitt(0).h - mitt(MAL).h).toFixed(0), 'm');
let kmax = 0; for (let s = 0; s < 1100; s++) kmax = Math.max(kmax, Math.abs(mitt(s).k)); console.log('snävaste radie', (1 / kmax).toFixed(0), 'm');
for (const don in AKDON) for (const [namn, d, huk] of [['mitt', 0, 1], ['vänster', -4, 1], ['höger', 4, 0]]){
  const a = new Akare(don, 4, 0, V.hinder), f = new Forare(a, d); let t = 0, max = 0, kr = {}, luft = [], ut = 0;
  while (a.s < MAL && t < 240){ a.steg(1/120, f.styr(1/120), huk && Math.abs(a.lut) < .4, false); t += 1/120; max = Math.max(max, a.fart); if (Math.abs(a.d) > 20) ut++; for (const h of a.h.splice(0)){ if (h.typ === 'krock') kr[h.av + '@' + Math.round(a.s)] = 1; if (h.typ === 'land') luft.push(h.luft.toFixed(1)); } }
  console.log(don.padEnd(6), namn.padEnd(8), t.toFixed(1) + 's', 'topp', (max * 3.6).toFixed(0), 'km/h  krockar', JSON.stringify(kr), 'luft', luft.join(' '), ut ? 'UTANFÖR ' + ut : '');
}
