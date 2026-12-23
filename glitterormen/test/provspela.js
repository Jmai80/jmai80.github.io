// Låter provspelare i tre tempon spela varje lucka: ett snabbt, ett vanligt och ett långsamt.
import { bana } from '../src/banor.js';
import { Sim } from '../src/sim.js';
const N = 24;
function spela(n, fro, tanke, slarv){
  const s = new Sim(bana(n), fro); let rot = 0, vant = 1.5, dt = 1/60;
  while (!s.slut && s.tid < 600){
    s.steg(dt); vant -= dt; if (vant > 0) continue;
    if (s.paket && s.paket.y < 10 && s.r() < .5){ s.kasta({ paket:1, id:s.paket.id }); vant = tanke; continue; }
    let b = null;
    for (const f of [s.nu, s.nasta]) for (const o of s.ormar) o.kulor.forEach((k, i) => {
      if (k.huvud || k.s < .3 || k.is) return; const K = o.kulor; if (k.f !== f.f && !f.sort) return; if (K[i-1] && K[i-1].f === k.f && !K[i-1].is) return;
      let e = i; while (K[e+1] && K[e+1].f === k.f && !K[e+1].is) e++;
      const m = e - i + 1, v = o.stig.punkt(k.s).v, vr = Math.abs(Math.atan2(Math.sin(v - rot), Math.cos(v - rot)));
      let p = m >= 2 ? 10 + m : 3; if (m >= 2 && K[i-1] && K[e+1] && !K[i-1].huvud && K[i-1].f === K[e+1].f) p += 6;
      p += k.s / o.stig.L * 3 - vr * 1.6 - (f === s.nasta ? .5 : 0) + (s.r() - .5) * slarv; if (!b || p > b.p) b = { p, o, k, v, vr, f };
    });
    if (!b){ s.kasta({ punkt:1 }); vant = tanke; continue; }
    if (b.f === s.nasta) s.byt(); s.kasta({ orm:b.o, id:b.k.id, s:b.k.s, fram:true }); rot = b.v; vant = tanke + b.vr * .35;
  }
  return s;
}
for (let n = 1; n <= 24; n++){
  const b = bana(n), rad = [];
  for (const [tanke, slarv] of [[.8, 1], [1.4, 5], [2.1, 9]]){
    let v = 0, tid = 0, st = 0, hang = 0; for (let i = 0; i < N; i++){ const s = spela(n, i * 77 + n, tanke, slarv); if (!s.slut) hang++; if (s.slut === 'vinst'){ v++; st += s.stjarnor; } tid += s.tid; }
    rad.push(`${String(Math.round(v / N * 100)).padStart(3)}% ${Math.round(tid / N)}s ★${(st / (v || 1)).toFixed(1)}${hang ? ' HÄNG' + hang : ''}`);
  }
  console.log(String(n).padStart(2), b.namn.padEnd(20), rad.join('  |  '));
}
