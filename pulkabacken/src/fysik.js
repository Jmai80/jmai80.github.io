// Åkfysik i tre dimensioner. Samma regler för spelaren, motståndaren och testerna.
import { hojd, projicera, bredd, mitt, klamp, varld, MAL } from './bana.js';
export const AKDON = {
  pulka:{ namn:'Pulkan', mu:.034, cd:.0031, grepp:2.5, svang:1.55, sladd:.85, puder:.05, text:'Lätt och sladdig. Flyter bäst i lössnö.' },
  kalke:{ namn:'Träkälken', mu:.022, cd:.0027, grepp:4.2, svang:1.15, sladd:1.5, puder:.13, text:'Snabbast på hårt underlag, men trög i kurvorna.' },
  ratt:{ namn:'Rattkälken', mu:.030, cd:.0030, grepp:4.8, svang:1.6, sladd:1.4, puder:.09, text:'Svänger dit du vill. Lättast att börja med.' },
};
const G = 9.81;
export class Akare {
  constructor(don, s, d, hinder){ this.don = AKDON[don]; this.typ = don; this.hinder = hinder; this.satt(s, d, 0); this.h = []; this.poangLuft = 0; }
  satt(s, d, fart){ const p = varld(s, d); this.x = p.x; this.z = p.z; this.s = s; this.d = d; this.y = hojd(p.x, p.z, s, d); this.gir = Math.atan2(p.m.tx, p.m.tz); this.vx = p.m.tx * fart; this.vz = p.m.tz * fart; this.vy = 0; this.mark = true; this.luft = 0; this.lut = 0; this.gv = 0; this.slir = 0; this.n = [0, 1, 0]; this.vurpa = 0; this.odod = 1.2; }
  H(x, z){ const q = projicera(x, z, this.s); return hojd(x, z, q.s, q.d); }
  get fart(){ return Math.hypot(this.vx, this.vy, this.vz); }
  // styr: -1 vänster .. 1 höger
  steg(dt, styr, huk, sladda){
    const D = this.don; this.odod = Math.max(0, this.odod - dt);
    if (this.vurpa > 0){ this.vurpa -= dt; const f = Math.exp(-dt * 1.9); this.vx *= f; this.vz *= f; styr = 0; huk = sladda = false; if (this.vurpa <= 0){ const w = bredd(this.s) * .55; this.satt(this.s, klamp(this.d, -w, w), 5); this.h.push({ typ:'upp' }); return; } }
    this.lut += (styr - this.lut) * Math.min(1, dt * 7);
    const v = Math.hypot(this.vx, this.vz), fx = Math.sin(this.gir), fz = Math.cos(this.gir);
    // gir (positiv styrning = höger = minskande vinkel, eftersom höger om söder är väster)
    const mot = this.mark ? this.lut * D.svang * (sladda ? 1.55 : 1) * klamp(v / 5, .25, 1) / (1 + v * .012) : this.lut * .7;
    this.gv += (mot - this.gv) * Math.min(1, dt * (sladda ? 9 : 7)); this.gir -= this.gv * dt;
    this.vy -= G * dt;
    if (this.mark){
      const w = bredd(this.s), los = klamp((Math.abs(this.d) - w) / 2, 0, 1);
      let sid = this.vx * -fz + this.vz * fx, fram = this.vx * fx + this.vz * fz; const g = (sladda ? D.sladd : D.grepp) * dt, bort = sid * (1 - Math.exp(-g));
      this.vx -= bort * -fz; this.vz -= bort * fx; if (fram > 0 && v > 1){ const ater = Math.abs(bort) * Math.abs(sid) / v * .5; this.vx += fx * ater; this.vz += fz * ater; }
      this.slir = v > 2 ? Math.atan2(sid, Math.abs(fram)) : 0;
      const mu = D.mu + los * (.10 + D.puder) + Math.abs(Math.sin(this.slir)) * (sladda ? .30 : .10) + (this.s > MAL + 6 ? .5 : 0), br = Math.min(mu * G * dt, v); if (v > .01){ this.vx -= this.vx / v * br; this.vz -= this.vz / v * br; }
      if (v < 3 && this.s < MAL){ this.vx += fx * 3.2 * dt; this.vz += fz * 3.2 * dt; }      // knuffa med fötterna
    } else this.slir *= Math.exp(-dt * 3);
    const c = D.cd * (huk ? .62 : 1) * this.fart * dt; this.vx *= 1 - c; this.vz *= 1 - c;
    this.x += this.vx * dt; this.z += this.vz * dt; this.y += this.vy * dt;
    const q = projicera(this.x, this.z, this.s); this.s = q.s; this.d = q.d; const h = hojd(this.x, this.z, q.s, q.d), e = .35;
    // Lutningen mäts bakåt längs färden, så att man lämnar hoppets läpp i hoppets riktning
    const vl = Math.hypot(this.vx, this.vz) || 1, ux = this.vx / vl, uz = this.vz / vl, lf = klamp((h - this.H(this.x - ux * .5, this.z - uz * .5)) / .5, -.7, .8), ls = (this.H(this.x - uz * e, this.z + ux * e) - this.H(this.x + uz * e, this.z - ux * e)) / (2 * e);
    const hx = ux * lf - uz * ls, hz = uz * lf + ux * ls, nl = Math.hypot(hx, 1, hz), n = [-hx / nl, 1 / nl, -hz / nl], glapp = this.y - h;
    if (glapp <= 0 || this.mark && glapp < .045){
      this.y = h; const vn = this.vx * n[0] + this.vy * n[1] + this.vz * n[2];
      if (vn < 0 || this.mark){ this.vx -= vn * n[0]; this.vy -= vn * n[1]; this.vz -= vn * n[2]; }
      if (!this.mark){ const hart = -vn; if (this.luft > .28) this.h.push({ typ:'land', luft:this.luft, hart }); this.mark = true; if (hart > 11 && !this.odod) this.krock('land'); }
      this.luft = 0; for (let i = 0; i < 3; i++) this.n[i] += (n[i] - this.n[i]) * Math.min(1, dt * 16);
    } else { if (this.mark){ this.mark = false; this.h.push({ typ:'luft' }); } this.luft += dt; for (let i = 0; i < 3; i++) this.n[i] += (n[i] - this.n[i]) * Math.min(1, dt * 2); }
    // yttre gräns
    const max = bredd(this.s) + 24; if (Math.abs(this.d) > max && !this.vurpa){ const p = mitt(this.s), t = -Math.sign(this.d); this.vx += -p.tz * t * 30 * dt; this.vz += p.tx * t * 30 * dt; }
    if (this.vurpa > 0) return;
    for (const o of this.hinder){ if (Math.abs(o.s - this.s) > 3) continue; const dx = this.x - o.x, dz = this.z - o.z, a = Math.hypot(dx, dz) - o.r - .36; if (a < 0 && glapp < 2.2 && !this.odod){ this.krock(o.typ); return; } if (a < 1.0 && v > 9 && o.nara !== this.varv){ o.nara = this.varv; this.h.push({ typ:'nara', o }); } }
  }
  krock(av){ if (this.vurpa > 0 || this.odod > 0) return; const f = this.fart; if (f < 3.5){ this.vx *= -.4; this.vz *= -.4; return; } this.vurpa = 1.9; this.fartVid = f; this.vx *= .35; this.vz *= .35; if (av !== 'land'){ const p = mitt(this.s), t = -Math.sign(this.d || 1); this.vx += -p.tz * t * 2; this.vz += p.tx * t * 2; } this.h.push({ typ:'krock', av, fart:f }); }
}
// Datorförare: siktar längs banan och viker undan för hinder
export class Forare {
  constructor(a, d = 0, takt = 1){ this.a = a; this.mal = d; this.takt = takt; this.t = 0; }
  styr(dt, extra = []){
    const a = this.a, v = Math.max(4, Math.hypot(a.vx, a.vz)); this.t += dt; const fram = 5 + v * .75, w = bredd(a.s + fram) * .62; let d = klamp(this.mal + Math.sin(this.t * .55 + this.mal) * w * .3, -w, w);
    const farligt = []; for (const o of a.hinder) if (o.s > a.s + 1 && o.s < a.s + v * 2.1 + 6 && Math.abs(o.d) < bredd(o.s) + 2) farligt.push([o.d, o.r + 1.2, o.s]); for (const o of extra) if (o.s > a.s + 1 && o.s < a.s + v * 1.7 + 4) farligt.push([o.d, 1.5, o.s]);
    for (let i = 0; i < 3; i++) for (const [od, r] of farligt) if (Math.abs(d - od) < r) d = od + (d >= od ? r : -r) * (Math.abs(od + (d >= od ? r : -r)) > w + 1.5 ? -1 : 1);
    this.dm = this.dm == null ? d : this.dm + (d - this.dm) * Math.min(1, dt * 4); const p = varld(a.s + fram, this.dm), vill = Math.atan2(p.x - a.x, p.z - a.z), rikt = v > 5 ? Math.atan2(a.vx, a.vz) * .5 : 0;
    let nu = v > 5 ? rikt * 2 : a.gir, e = Math.atan2(Math.sin(nu - vill), Math.cos(nu - vill)) * .7 + Math.atan2(Math.sin(a.gir - vill), Math.cos(a.gir - vill)) * .5; return klamp(e * 3.2, -1, 1);
  }
}
