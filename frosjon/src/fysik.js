// Skridskofysik. Fart får man av skär: luta åt ena hållet, sedan det andra, i lugn takt.
import { projicera, varld, mitt, klamp, mjuk, brus, sno, tunn, strand, TVARS, tvarsS, tvarsB, MAL } from './bana.js';
export const TAKT = .62;     // sekunder per skär som ger mest
export class Akare {
  constructor(s, d, hinder){ this.hinder = hinder; this.h = []; this.satt(s, d, 0); }
  satt(s, d, v){ const p = varld(s, d); this.x = p.x; this.z = p.z; this.s = s; this.d = d; this.gir = Math.atan2(p.m.tx, p.m.tz); this.v = v; this.y = 0; this.vy = 0; this.luft = 0; this.lut = 0; this.sida = 0; this.hall = 0; this.flyt = 0; this.last = 0; this.fall = 0; this.plurr = 0; this.upp = 0; this.odod = 1; this.skar = 0; this.skarS = 1; this.q = 0; this.sno = 0; this.auto = 0; this.rulle = 0; this.snubbel = 0; }
  hopp(){ if (this.y > 0 || this.fall > 0 || this.plurr) return false; this.vy = 3.5; this.y = .001; this.y0 = [this.x, this.z]; this.h.push({ typ:'hopp' }); return true; }
  skara(q, sida){ const tak = 16.4, dv = (.25 + 1.35 * q) * Math.max(0, 1 - this.v / tak) * (1 - this.sno * .6); this.v += dv; this.skar = 1; this.skarS = sida; this.q = q; this.flyt = klamp(this.flyt + (q > .55 ? .13 * q : -.12), 0, 1); this.h.push({ typ:'skar', q, sida }); }
  steg(dt, styr, broms){
    this.odod = Math.max(0, this.odod - dt); this.skar = Math.max(0, this.skar - dt * 1.9); this.snubbel = Math.max(0, this.snubbel - dt * 1.3);
    if (this.plurr){ this.v = 0; this.upp = Math.max(0, this.upp - dt * .10); if (this.upp >= 1){ const w = klamp(this.d, -6, 6); this.satt(this.s + 9, w, 3); this.odod = 2.5; this.h.push({ typ:'uppe' }); } return; }
    if (this.fall > 0){ this.fall -= dt; this.v *= Math.exp(-dt * .75); styr = 0; if (this.fall <= 0){ this.fall = 0; this.v = Math.max(3, this.v); { const m = mitt(this.s + 12); this.gir = Math.atan2(m.x - this.x, m.z - this.z); } this.odod = 1.4; this.h.push({ typ:'uppe' }); } }
    const pa = this.y <= 0;
    this.lut += (styr - this.lut) * Math.min(1, dt * 8);
    if (!this.fall && pa){
      const si = Math.abs(styr) > .3 ? Math.sign(styr) : 0;
      if (si && si !== this.sida){ const t = this.hall; if (this.sida) this.skara(mjuk(.14, .46, t) * mjuk(1.75, .85, t), si); this.sida = si; this.hall = 0; this.auto = 0; }
      else { this.hall += dt; if (!si){ this.auto += dt; if (this.auto > .95){ this.auto = 0; this.autoS = -(this.autoS || 1); if (this.v < 8.2) this.skara(.42, this.autoS); else { this.flyt = Math.max(0, this.flyt - .05); this.skar = .7; this.skarS = this.autoS; } } } if (this.hall > 1.6) this.flyt = Math.max(0, this.flyt - dt * .12); }
      this.gir -= this.lut * (1.05 / (1 + this.v * .035)) * dt;
      this.sno = sno(this.x, this.z);
      const cd = .0035 * (1 - .42 * this.rulle), mu = .055 + this.sno * 1.25 + (broms ? 3.6 : 0) + (this.s > MAL + 4 ? 2.6 : 0); this.v = Math.max(0, this.v - (mu + cd * this.v * this.v) * dt); if (this.v < 2.2 && this.s < MAL && !broms) this.v += 2.4 * dt;
    }
    if (!pa){ this.vy -= 9.81 * dt; this.y += this.vy * dt; this.luft += dt; if (this.y <= 0){ this.y = 0; this.h.push({ typ:'land', luft:this.luft, langd:Math.hypot(this.x - this.y0[0], this.z - this.y0[1]) }); this.luft = 0; } }
    const s0 = this.s; this.x += Math.sin(this.gir) * this.v * dt; this.z += Math.cos(this.gir) * this.v * dt; const q = projicera(this.x, this.z, this.s); this.s = q.s; this.d = q.d;
    // stranden
    const st = strand(this.x, this.z); if (st > -3){ const e = 4, gx = strand(this.x + e, this.z) - strand(this.x - e, this.z), gz = strand(this.x, this.z + e) - strand(this.x, this.z - e), l = Math.hypot(gx, gz) || 1; this.x -= gx / l * (st + 3) * .5; this.z -= gz / l * (st + 3) * .5; this.v *= Math.exp(-dt * 3); }
    if (Math.abs(this.d) > 40){ const m = mitt(this.s + 25), vill = Math.atan2(m.x - this.x, m.z - this.z), e = Math.atan2(Math.sin(vill - this.gir), Math.cos(vill - this.gir)); this.gir += e * dt * 1.4; }
    if (this.fall > 0) return;
    // råkar och vallar
    for (const t of TVARS){ if (Math.abs(t.s - this.s) > 12) continue; const ts = tvarsS(t, this.d), b = tvarsB(t, this.d), nu = this.s - ts; if (b > .32 && Math.abs(nu) < b / 2 && this.y < (t.typ === 'vall' ? .34 : .02)){ if (!this.odod){ this.over = 0; if (t.typ === 'vall' || this.v < 5.5 || b > 1.1) this.ramla(t.typ); else { this.v *= .62; this.snubbel = 1; this.flyt *= .4; this.odod = .8; this.h.push({ typ:'snubbel' }); } } } else if (s0 <= ts && this.s > ts && b > .4 && this.y > 0) this.h.push({ typ:'over', t, b }); }
    // tunn is ger vika om man stannar kvar på den
    const tu = pa ? tunn(this.x, this.z) : 0; this.tunn = tu; if (tu > .5 && !this.odod){ if (this.last === 0) this.h.push({ typ:'knak' }); this.last += dt * 1.25; if (this.last > 1){ this.plurr = 1; this.upp = 0; this.last = 0; this.flyt = 0; this.h.push({ typ:'plurr' }); return; } } else this.last = Math.max(0, this.last - dt * .8);
    for (const o of this.hinder){ if (Math.abs(o.s - this.s) > 3) continue; const a = Math.hypot(this.x - o.x, this.z - o.z) - o.r - .3; if (a < 0 && this.y < .75 && !this.odod){ this.ramla(o.typ, o); return; } if (a < 1.05 && this.v > 7 && o.nara !== this.varv){ o.nara = this.varv; this.h.push({ typ:'nara', o }); } }
  }
  ramla(av, o){ if (this.fall > 0 || this.odod) return; this.fall = 1.7; this.flyt = 0; this.v *= .72; this.h.push({ typ:'fall', av, o }); }
}
// Datorförare: pendlar i takt, styr runt hinder och hoppar över råkar
export class Forare {
  constructor(a, d, skick = 1){ this.a = a; this.mal = d; this.skick = skick; this.t = 0; this.fas = 1; }
  styr(dt, andra = []){
    const a = this.a; this.t += dt; if (a.plurr){ a.upp += dt * .55; return 0; } const fram = 7 + a.v * .9; let d = this.mal + Math.sin(a.s * .012 + this.mal) * 4; const F = [];
    for (const o of a.hinder) if (o.s > a.s && o.s < a.s + a.v * 2.6 + 8) F.push([o.d, 1.9]); for (const t of TUNN2()) if (t.s > a.s - 5 && t.s < a.s + a.v * 2.6 + 12) F.push([t.d, t.r + 2]); for (const o of andra) if (o.s > a.s && o.s < a.s + 9) F.push([o.d, 1.3]);
    for (let k = 0; k < 3; k++) for (const [o, r] of F) if (Math.abs(d - o) < r) d = o + (d >= o ? r : -r) * (Math.abs(o + (d >= o ? r : -r)) > 13 ? -1 : 1);
    this.dm = this.dm == null ? d : this.dm + (d - this.dm) * Math.min(1, dt * 3); const p = varld(a.s + fram, this.dm), vill = Math.atan2(p.x - a.x, p.z - a.z), e = Math.atan2(Math.sin(a.gir - vill), Math.cos(a.gir - vill));
    for (const t of TVARS){ const ts = tvarsS(t, a.d) - a.s; if (ts > 0 && ts < a.v * (.17 + .05 * (1 - this.skick)) + tvarsB(t, a.d) * .5 && tvarsB(t, a.d) > .3) a.hopp(); }
    if (this.t > TAKT / this.skick * (1 - this.fas * klamp(-e * 3.4, -.6, .6))){ this.t = 0; this.fas = -this.fas; } return Math.abs(e) > .5 ? klamp(e * 3, -1, 1) : this.fas;
  }
}
import { TUNN } from './bana.js'; const TUNN2 = () => TUNN;
