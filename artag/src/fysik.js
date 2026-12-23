// Rodd. Håll = dra, släpp = för fram årorna. Långa, lugna tag i takt ger mest fart.
import { projicera, varld, mitt, klamp, mjuk, strand, MAL } from './bana.js';
export const DRAG = .82, FRAM = .58, LUGN = 1.0;     // sekunder: ett tag, framföring, framföring i vilotakt
export class Bat {
  constructor(s, d, P){ this.P = P; this.h = []; const p = varld(s, d); this.x = p.x; this.z = p.z; this.s = s; this.d = d; this.gir = Math.atan2(p.m.tx, p.m.tz); this.vx = this.vz = 0; this.gv = 0; this.fas = 0; this.drar = false; this.tid = 0; this.ork = 1; this.flyt = 0; this.kraft = 0; this.start = 0; this.auto = false; this.lut = 0; this.nick = 0; this.blad = 0; this.krock = 0; this.styrka = 1; this.redo = 0; this.nere = false; this.skjuts = 0; }
  blomma(){ this.skjuts = 3.2; this.ork = 1; this.flyt = 1; }     // en plockad blomma ger ny kraft en stund
  get v(){ return Math.hypot(this.vx, this.vz); }
  steg(dt, hall, styr, broms){
    this.krock = Math.max(0, this.krock - dt); this.skjuts = Math.max(0, this.skjuts - dt); this.lut += (styr - this.lut) * Math.min(1, dt * 7); const fx = Math.sin(this.gir), fz = Math.cos(this.gir); let fram = this.vx * fx + this.vz * fz, sid = this.vx * -fz + this.vz * fx;
    // årorna: fas 0 = framme vid isättningen, 1 = taget slut
    if (!hall) { this.lagt = false; if (this.drar){ const f = this.fas; this.drar = false; const q = mjuk(.60, .82, f) * (this.start < .18 ? 1 : .55); this.h.push({ typ:'slut', q, fint:f > .80 && this.start < .18 }); this.flyt = klamp(this.flyt + (q > .8 ? .16 : -.10), 0, 1); if (q > .8){ this.vx += fx * .42; this.vz += fz * .42; } } this.auto = false; }
    // Den som trycker för tidigt får vänta tills årorna är framme, så blir varje tag helt
    if (hall && !this.drar && !broms && !this.lagt && this.fas <= .12 || hall && this.auto && this.fas <= 0 && !broms){ if (!this.drar){ this.drar = true; this.start = this.fas; this.over = 0; this.h.push({ typ:'i', q:1 - this.fas, auto:this.auto }); this.lagt = true; } }
    this.kraft = 0;
    if (broms){ this.drar = false; this.lagt = false; this.fas += (.5 - this.fas) * Math.min(1, dt * 6); fram *= Math.exp(-dt * 1.25); }
    else if (this.drar){ this.fas += dt / DRAG; this.ork = Math.max(0, this.ork - dt * .115); const trott = mjuk(0, .22, this.ork) * .45 + .55, f = klamp(this.fas, 0, 1), p = Math.sin(Math.PI * Math.min(1, f * .92 + .06)); this.kraft = p * (this.auto ? .84 : 1) * (.82 + .30 * this.flyt) * trott * this.styrka * (1 + .30 * mjuk(0, .8, this.skjuts)); if (this.fas >= 1){ this.fas = 1; this.over += dt; this.kraft = 0; if (this.over > .16){ this.drar = false; this.auto = true; this.flyt = Math.max(0, this.flyt - .08); this.h.push({ typ:'slut', q:.35, auto:1 }); } } }
    else { this.fas = Math.max(0, this.fas - dt / (this.auto ? LUGN : FRAM)); this.ork = Math.min(1, this.ork + dt * (this.auto ? .15 : .165)); }
    const nu = this.drar && this.fas < 1; this.nere = nu; this.redo = !this.drar && this.fas <= .1 ? 1 : 0;
    fram += this.kraft * 7.5 * dt; let k = .052 * fram * Math.abs(fram) + .10 * fram; this.i = 0;
    for (const f of this.P.falt) if (Math.abs(f.s - this.s) < 20){ const a = Math.hypot(this.x - f.x, this.z - f.z); if (a < f.r) this.i = Math.max(this.i, mjuk(f.r, f.r - 2.5, a)); } k += this.i * fram * .85; if (this.s > MAL + 3) k += fram * .7; fram -= k * dt;
    this.gv += this.lut * (nu ? 2.5 : 1.35) * (.45 + .55 * mjuk(0, 4, Math.abs(fram))) * dt; this.gv *= Math.exp(-dt * 2.1); this.gir -= this.gv * dt; sid *= Math.exp(-dt * 1.7);
    const nx = Math.sin(this.gir), nz = Math.cos(this.gir); this.vx = nx * fram - nz * sid; this.vz = nz * fram + nx * sid; this.x += this.vx * dt; this.z += this.vz * dt; const q = projicera(this.x, this.z, this.s); this.s = q.s; this.d = q.d;
    const st = strand(this.x, this.z); if (st > -3.5){ const e = 4, gx = strand(this.x + e, this.z) - strand(this.x - e, this.z), gz = strand(this.x, this.z + e) - strand(this.x, this.z - e), l = Math.hypot(gx, gz) || 1; this.x -= gx / l * (st + 3.5) * .4; this.z -= gz / l * (st + 3.5) * .4; this.vx *= Math.exp(-dt * 3); this.vz *= Math.exp(-dt * 3); }
    if (Math.abs(this.d) > 30){ const m = mitt(this.s + 16), vill = Math.atan2(m.x - this.x, m.z - this.z); this.gir += Math.atan2(Math.sin(vill - this.gir), Math.cos(vill - this.gir)) * dt * .9; }
    for (const o of this.P.hinder){ if (Math.abs(o.s - this.s) > 7) continue; for (const u of [1.35, 0, -1.2]){ const px = this.x + nx * u, pz = this.z + nz * u, dx = px - o.x, dz = pz - o.z, a = Math.hypot(dx, dz), g = o.r + .62 - a; if (g > 0){ const ix = dx / (a || 1), iz = dz / (a || 1); this.x += ix * g; this.z += iz * g; const vn = this.vx * ix + this.vz * iz; if (vn < 0){ this.vx -= vn * ix * 1.35; this.vz -= vn * iz * 1.35; this.gv += (ix * -nz + iz * nx) * u * .5; if (vn < -1 && !this.krock){ this.krock = 1; this.flyt = 0; this.h.push({ typ:'krock', av:o.typ, hart:-vn }); } } } } }
  }
}
// Hur starkt de andra ror beroende på hur långt före (d > 0) de ligger, så att loppet håller ihop
export const BAND = { fore:.007, efter:.008, lag:.55, hog:1.35, st:[.61, .78, .71] };     // Sixten, Farmor, Samira. Farmor har rott längst.
export const band = (d, i, form = 1) => klamp(1 - d * (d > 0 ? BAND.fore : BAND.efter), BAND.lag, BAND.hog) * BAND.st[i] * form;
// Datorroddare. skick styr hur nära den perfekta rytmen den ligger.
export class Roddare {
  constructor(b, d, skick){ this.b = b; this.mal = d; this.skick = skick; this.hall = false; this.slapp = .95; this.i = .05; this.t = 0; }
  styr(dt, andra = []){
    const b = this.b, v = Math.max(3, b.v); this.t += dt; const fram = 7 + v * 1.3; let d = this.mal + Math.sin(b.s * .013 + this.mal * 2) * 2.5; const F = []; for (const o of b.P.hinder) if (o.s > b.s - 2 && o.s < b.s + v * 4 + 6) F.push([o.d, o.r + 2.2]); for (const o of b.P.falt) if (o.s > b.s - o.r && o.s < b.s + v * 4 + o.r) F.push([o.d, o.r + .8]); for (const o of andra) if (o !== b && o.s > b.s && o.s < b.s + 9) F.push([o.d, 3.6]);
    for (let k = 0; k < 3; k++) for (const [o, r] of F) if (Math.abs(d - o) < r) d = o + (d >= o ? r : -r) * (Math.abs(o + (d >= o ? r : -r)) > 13 ? -1 : 1); this.dm = this.dm == null ? d : this.dm + (d - this.dm) * Math.min(1, dt * 1.6);
    const p = varld(b.s + fram, this.dm), vill = Math.atan2(p.x - b.x, p.z - b.z), e = Math.atan2(Math.sin(b.gir - vill), Math.cos(b.gir - vill)); if (this.hall){ if (b.fas >= this.slapp || b.auto){ this.hall = false; this.i = .02 + Math.random() * .3 * (1 - this.skick); } } else if (b.fas <= this.i){ this.hall = true; this.slapp = 1.0 - Math.random() * .5 * (1 - this.skick) - .05; }
    return [this.hall, klamp(e * 2.6 - b.gv * .5, -1, 1)];
  }
}
