'use strict';
/* Kvartsvarv: världen och reglerna. Tornet är kuber i 3D, men figuren rör sig i den platta bild man ser.
   Vy v 0-3. (s, d) är skärmens sida och djup mot kameran. Bara den främsta kuben i varje ruta räknas. */
const N = 7, HOPP = 11.8, G = 30, FART = 5.2, VRID = .42;
const nyckel = (x, y, z) => (x + 20) + (y + 20) * 64 + (z + 20) * 8192;
const tillVarld = (v, s, d) => [[s, d], [d, -s], [-s, -d], [-d, s]][v];            // -> x, z
const tillVy = (v, x, z) => [[x, z], [-z, x], [-x, -z], [z, -x]][v];               // -> s, d
function slump(fro) { let a = fro * 7919 + 13; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

/** Bygger ett torn ur ett frö. Vilka frön som används är utvalda av test/sok.js, som provspelar dem. */
function byggTorn({ fro, hojd, flugor, spro = 0, rank = 1, bred = 2, steg = [2, 6], byt = .62 }) {
  const r = slump(fro), h = (a, b) => a + Math.floor(r() * (b - a + 1)), k = new Map(), rankor = new Set(), satt = (x, y, z, m) => { if (Math.abs(x) <= N && Math.abs(z) <= N) k.set(nyckel(x, y, z), { x, y, z, m }); }, finns = (x, y, z) => k.has(nyckel(x, y, z));
  for (let x = -5; x <= 5; x++) for (let z = -5; z <= 5; z++) { const q = Math.hypot(x, z); if (q < 5.4) satt(x, 0, z, 4); if (q < 4.4) satt(x, -1, z, 4); if (q < 3) satt(x, -2, z, 4); }
  // stommen: staplade lådor som smalnar av
  const karna = []; let a = [-bred, bred, -bred, bred];
  for (let y = 1; y < hojd; y++) { if (y % 6 === 0) { const i = h(0, 3), b = a.slice(); b[i] += i % 2 ? -1 : 1; if (b[1] - b[0] >= 1 && b[3] - b[2] >= 1) a = b; } karna[y] = a; for (let x = a[0]; x <= a[1]; x++) for (let z = a[2]; z <= a[3]; z++) satt(x, y, z, 0); }
  for (let x = -1; x <= 1; x++) for (let z = -1; z <= 1; z++) satt(x, hojd, z, 2);
  const hyllor = []; let y = 0, v = h(0, 3), s = h(-1, 1);
  while (y < hojd - 1) {
    y += r() < .9 ? 2 : 1; if (y >= hojd) break;
    if (r() < byt) v = (v + (r() < .5 ? 1 : 3)) % 4; s = Math.max(-5, Math.min(4, s + h(...steg) * (r() < .5 ? -1 : 1)));
    const b = karna[y], fram = [b[3], b[1], -b[2], -b[0]][v], ut = r() < .3 ? h(2, 3) : 1, br = h(1, 2), m = spro && hyllor.length > 2 && r() < spro ? 3 : 1, H = { y, v, s, d: fram + ut, br, m };
    for (let i = 0; i <= br; i++) { const [x, z] = tillVarld(v, s + i, H.d); satt(x, y, z, m); if (ut > 1 && m === 1) for (let j = 1; j < ut; j++) if (i === 0) { const [p, q] = tillVarld(v, s + i, fram + j); satt(p, y, q, 1); } }
    hyllor.push(H);
  }
  // rankor att klättra i
  for (let i = 0; i < rank; i++) { const H = hyllor[h(1, hyllor.length - 1)]; if (H.m === 3) continue; const l = h(3, 5), j = h(0, H.br); for (let q = 0; q <= l && H.y - q > 0; q++) { const [x, z] = tillVarld(H.v, H.s + j, H.d); if (q && finns(x, H.y - q, z)) break; satt(x, H.y - q, z, q ? 5 : 1); rankor.add(nyckel(x, H.y - q, z) * 4 + H.v); } }
  const fl = [], lediga = hyllor.filter(H => H.m === 1); let forsok = 0;
  while (fl.length < flugor && forsok++ < 200) { const H = lediga[Math.min(lediga.length - 1, Math.floor((fl.length + r()) / flugor * lediga.length))]; if (!H) break; const [x, z] = tillVarld(H.v, H.s + h(0, H.br), H.d), p = { x, y: H.y + 1, z }; if (!finns(x, H.y + 1, z) && !fl.some(f => Math.abs(f.y - p.y) < 2)) fl.push(p); }
  return { k, rankor, flugor: fl, hojd, start: { v: 0, s: 0, y: 1 }, lykta: { x: 0, y: hojd + 1, z: 0 } };
}

class Spel {
  constructor(bana) { this.b = byggTorn(bana); this.flugor = this.b.flugor.map(f => ({ ...f, tagen: false })); this.sprang = new Map(); this.t = 0; this.v = 0; this.vridning = null; this.handelser = []; this.klar = false; this.kartor(); this.g = { s: 0, y: 1, d: 5, vs: 0, vy: 0, mark: true, dold: false, vand: 1, luftT: 0, buff: 0, klattrar: false, fas: 0 }; this.g.d = this.stod(0, 0)?.d ?? 5; this.trygg = this.forst = this.spara(); }
  fast(x, y, z) { const q = nyckel(x, y, z); return this.b.k.has(q) && !(this.sprang.get(q)?.borta > 0); }
  /** Främsta djup per ruta och vy, -99 där det är tomt */
  kartor() { this.f = [0, 1, 2, 3].map(() => new Map()); for (const c of this.b.k.values()) if (this.fast(c.x, c.y, c.z)) for (let v = 0; v < 4; v++) { const [s, d] = tillVy(v, c.x, c.z), q = s * 256 + c.y, m = this.f[v]; if (!(m.get(q) >= d)) m.set(q, d); } this.version = (this.version || 0) + 1; }
  fram(s, y, v = this.v) { return this.f[v].get(s * 256 + y) ?? -99; }
  /** Kan man stå på ruta (s, y)? Ger djupet man hamnar på. */
  stod(s, y) {
    const a = this.fram(s, y); if (a > -99 && a > this.fram(s, y + 1)) return { d: a, dold: false };
    const g = this.g; if (g?.dold) { const [x, z] = tillVarld(this.v, s, g.d); if (this.fast(x, y, z) && !this.fast(x, y + 1, z)) return { d: g.d, dold: true }; } return null;
  }
  under(s, y) { for (const o of [0, -.24, .24]) { const c = Math.round(s + o), r = this.stod(c, y); if (r) return { ...r, c }; } return null; }
  ranka(s, y) { const c = Math.round(s), r = Math.floor(y), d = this.fram(c, r); if (d < -90) return false; const [x, z] = tillVarld(this.v, c, d); return this.b.rankor.has(nyckel(x, r, z) * 4 + this.v) && d; }
  spara() { const g = this.g; return { v: this.v, s: Math.round(g.s), y: g.y, d: g.d, dold: g.dold }; }
  vrid(r) {
    if (this.vridning || this.klar) return false; const g = this.g; let hp = null;
    if (g.mark) { const u = this.under(g.s, Math.round(g.y) - 1); if (u) { hp = { s: u.c, y: Math.round(g.y) - 1, d: u.d }; g.s = u.c; } }
    else if (!g.dold) { for (const y of [0, .9]) for (const o of [-.25, .25]) { const f = this.fram(Math.round(g.s + o), Math.floor(g.y + y)); if (f >= g.d) g.d = f + 1; } }
    this.vridning = { r, t: 0, hp }; this.handelser.push({ typ: 'vrid' }); return true;
  }
  vridKlar() {
    const g = this.g, { r, hp } = this.vridning; this.vridning = null; this.v = (this.v + r + 4) % 4; const s = g.s, d = g.d; g.s = -r * d; g.d = Math.round(r * s); g.klattrar = false;
    if (hp) { g.dold = true; const u = this.stod(Math.round(g.s), hp.y); if (u) { g.d = u.d; g.dold = u.dold; } else { g.mark = false; g.dold = false; } }
    this.handelser.push({ typ: 'vriden' });
  }
  /** Vinkeln i kvartsvarv, med mjuk start och stopp */
  vinkel() { const w = this.vridning; if (!w) return this.v; const t = Math.min(1, w.t / VRID); return this.v + w.r * (t * t * (3 - 2 * t)); }
  steg(dt, i) {
    this.t += dt; if (this.vridning) { this.vridning.t += dt; if (this.vridning.t >= VRID) this.vridKlar(); return; } if (this.klar) { return; }
    const g = this.g; let andrat = false;
    for (const [q, p] of this.sprang) { if (p.borta > 0) { p.borta -= dt; if (p.borta <= 0) { this.sprang.delete(q); andrat = true; } } else if ((p.kvar -= dt) <= 0) { p.borta = 3; andrat = true; const c = this.b.k.get(q); this.handelser.push({ typ: 'rasar', x: c.x, y: c.y, z: c.z }); } } if (andrat) this.kartor();
    const dir = (i.h ? 1 : 0) - (i.v ? 1 : 0); if (dir) g.vand = dir; g.buff = i.hoppNy ? .13 : g.buff - dt; g.luftT = g.mark ? 0 : g.luftT + dt;
    const rd = this.ranka(g.s, g.y + .45);
    if (!g.klattrar && rd !== false && ((i.upp && !g.mark && g.vy < 6) || (i.uppNy && g.mark))) { g.klattrar = true; g.mark = false; g.dold = false; this.handelser.push({ typ: 'grepp' }); }
    if (g.klattrar) {
      if (rd === false) { g.klattrar = false; g.vy = i.upp ? 7.5 : 0; }
      else { g.d = rd + 1; g.vy = i.upp ? 3.4 : i.ner ? -3.4 : 0; g.vs = dir * 2.4; g.s += g.vs * dt; g.y += g.vy * dt; g.fas += (Math.abs(g.vy) + Math.abs(g.vs)) * dt; g.luftT = 0; const u = i.ner && this.under(g.s, Math.floor(g.y)); if (u && g.y - Math.floor(g.y) > .8) { g.klattrar = false; } this.ta(); return; }
    }
    const mal = dir * FART, a = (g.mark ? 55 : 34) * dt; g.vs += Math.max(-a, Math.min(a, mal - g.vs)); g.s += g.vs * dt; if (g.mark) g.fas += Math.abs(g.vs) * dt;
    if (g.buff > 0 && (g.mark || g.luftT < .1) && g.vy <= 0) { g.vy = HOPP; g.mark = false; g.buff = 0; g.luftT = 1; this.handelser.push({ typ: 'hopp' }); }
    if (!i.upp && g.vy > 5 && !g.mark) g.vy -= 60 * dt;
    if (g.mark) {
      const y = Math.round(g.y) - 1, u = this.under(g.s, y); if (!u) { g.mark = false; g.vy = 0; }
      else { g.d = u.d; g.dold = u.dold; const [x, z] = tillVarld(this.v, u.c, u.d), q = nyckel(x, y, z), m = this.b.k.get(q).m; if (m === 3) { if (!this.sprang.has(q)) { for (const c of this.granne(x, y, z)) this.sprang.set(c, { kvar: .9, borta: 0 }); this.handelser.push({ typ: 'skakar' }); } } else if (!u.dold) this.trygg = { ...this.spara(), s: u.c }; }
    } else {
      const fore = g.y; g.vy = Math.max(-17, g.vy - G * dt); g.y += g.vy * dt;
      if (g.vy <= 0) { const Y = Math.ceil(g.y - 1e-6); if (Y <= fore + 1e-6 && g.y <= Y) { const u = this.under(g.s, Y - 1); if (u) { const kraft = -g.vy; g.y = Y; g.vy = 0; g.mark = true; g.d = u.d; g.dold = u.dold; this.handelser.push({ typ: 'landa', kraft }); } } }
      if (g.y < -3) { this.handelser.push({ typ: 'plums', s: g.s }); this.plums = (this.plums || 0) + 1; this.tillbaka(); }
    }
    this.ta();
  }
  /** Tillbaka dit man senast stod. Håller inte marken där längre blir det startplatsen, så att man aldrig hamnar i tomma luften. */
  tillbaka() {
    const g = this.g; if (this.sprang.size) { this.sprang.clear(); this.kartor(); }
    for (const p of [this.trygg, this.forst]) { this.v = p.v; Object.assign(g, { s: p.s, y: p.y, d: p.d, dold: false, vs: 0, vy: 0, mark: true, klattrar: false, buff: 0 }); const u = this.stod(p.s, p.y - 1); if (u) { g.d = u.d; return; } }
  }
  /** Hela hyllan av spröda kuber rasar tillsammans */
  granne(x, y, z) { const ut = [], ko = [[x, z]], sett = new Set(); while (ko.length) { const [a, b] = ko.pop(), q = nyckel(a, y, b); if (sett.has(q)) continue; sett.add(q); if (this.b.k.get(q)?.m !== 3) continue; ut.push(q); ko.push([a + 1, b], [a - 1, b], [a, b + 1], [a, b - 1]); } return ut; }
  synlig(p) { const [s, d] = tillVy(this.v, p.x, p.z); return this.fram(s, p.y) <= d; }
  ta() {
    const g = this.g; for (const f of this.flugor) if (!f.tagen && this.synlig(f)) { const [s] = tillVy(this.v, f.x, f.z); if (Math.abs(g.s - s) < .75 && Math.abs(g.y - f.y) < .95) { f.tagen = true; this.handelser.push({ typ: 'fluga', ...f }); } }
    const l = this.b.lykta, [s] = tillVy(this.v, l.x, l.z); if (Math.abs(g.s - s) < .8 && Math.abs(g.y - l.y) < .5 && g.mark) { if (this.flugor.every(f => f.tagen)) { this.klar = true; this.handelser.push({ typ: 'klar' }); } else if (!(this.sagt > this.t - 3)) { this.sagt = this.t; this.handelser.push({ typ: 'saknas' }); } }
  }
}
if (typeof module !== 'undefined') module.exports = { Spel, byggTorn, tillVy, tillVarld, nyckel };
