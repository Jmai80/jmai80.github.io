'use strict';
/* Refigerator: kulans fysik. Används av spelet och av test/. Dörren är 400 x 560. */
const BB = 400, BH = 560, KR = 9, TYNGD = 820, DT = 1 / 240, SKAL = [34, 506, 541];
/* Det man sätter upp själv. l = halva längden på det man rullar på */
const TING = { linjal: { l: 62, tj: 6, st: .34 }, gem: { l: 25, tj: 5, st: .3 }, frukt: { rad: 19, st: .92 }, magnet: { rad: 11, st: .1, drag: 105 } };
/** Allt kulan kan slå i: { a, b, tj, st } för raka saker och { x, y, rad, st } för runda */
function hinder(b, satta) {
  const ut = []; const rak = (x, y, v, l, tj, st, i) => { const dx = Math.cos(v) * l, dy = Math.sin(v) * l; ut.push({ x1: x - dx, y1: y - dy, x2: x + dx, y2: y + dy, tj, st, i }); };
  for (const [x, y, l, v] of b.korvar || []) rak(x, y, v * Math.PI / 180, l, 12, .3, 'korv'); for (const [x, y, r] of b.frukter || []) ut.push({ x, y, rad: r, st: .92, i: 'frukt' });
  satta.forEach((s, i) => { const t = TING[s.typ]; if (t.rad) ut.push({ x: s.x, y: s.y, rad: t.rad, st: t.st, i }); else rak(s.x, s.y, s.v * Math.PI / 180, t.l, t.tj, t.st, i); });
  const [w, y0, y1] = SKAL, x = b.skal; for (const [a, c, d, e] of [[x - w, y0, x - w + 9, y1 - 6], [x + w, y0, x + w - 9, y1 - 6], [x - w + 9, y1, x + w - 9, y1]]) ut.push({ x1: a, y1: c, x2: d, y2: e, tj: 3, st: .15, i: 'skal' });
  return ut;
}
class Kula {
  constructor(b, satta) { this.b = b; this.satta = satta; this.h = hinder(b, satta); this.x = b.kula[0]; this.y = b.kula[1]; this.vx = b.kula[2] || 0; this.vy = 0; this.t = 0; this.rull = 0; this.still = 0; this.klar = this.slut = null; this.stjarna = false; this.ljud = []; }
  steg() {
    if (this.slut) return; const b = this.b; this.t += DT; this.vy += TYNGD * DT;
    for (const s of this.satta) if (s.typ === 'magnet') this.dra(s.x, s.y); for (const [x, y] of b.magneter || []) this.dra(x, y);
    let trog = false; for (const [x, y, w, h] of b.sylt || []) if (((this.x - x) / w) ** 2 + ((this.y - y) / h) ** 2 < 1) { const k = Math.exp(-5.5 * DT); this.vx *= k; this.vy *= k; trog = true; } this.trog = trog;
    this.x += this.vx * DT; this.y += this.vy * DT;
    if (this.x < KR + 4) this.stot(1, 0, .45, KR + 4 - this.x, 'dorr'); if (this.x > BB - KR - 4) this.stot(-1, 0, .45, this.x - BB + KR + 4, 'dorr');
    for (const o of this.h) this.slag(o); for (const [x, y] of b.magneter || []) this.slag({ x, y, rad: 11, st: .1, i: 'magnet' });
    for (const [x, y, l, v, w] of b.visare || []) { const a = v * Math.PI / 180 + w * this.t; this.slag({ x1: x, y1: y, x2: x + Math.cos(a) * l, y2: y + Math.sin(a) * l, tj: 5, st: .4, w, cx: x, cy: y, i: 'visare' }); this.slag({ x, y, rad: 12, st: .4, i: 'visare' }); }
    if (b.stjarna && !this.stjarna && Math.hypot(this.x - b.stjarna[0], this.y - b.stjarna[1]) < KR + 15) { this.stjarna = true; this.ljud.push(['stjarna', 0]); }
    this.rull += this.vx * DT / KR;
    if (!this.klar && this.y > SKAL[1] + 8 && Math.abs(this.x - b.skal) < SKAL[0] - 6) { this.klar = this.t; this.ljud.push(['klar', 0]); }
    if (this.klar) { this.vx *= .99; if (this.t - this.klar > 1.2) this.slut = 'hem'; return; }
    if (this.y > BH + 30) this.slut = 'golv'; this.still = Math.hypot(this.vx, this.vy) < 14 ? this.still + DT : 0; if (this.still > .8 || this.t > 16) this.slut = 'fast';
  }
  dra(x, y) { const dx = x - this.x, dy = y - this.y, d = Math.hypot(dx, dy) || 1, R = TING.magnet.drag; if (d > R) return; const k = 2600 * (1 - d / R) * DT / d; this.vx += dx * k; this.vy += dy * k; }
  slag(o) {
    let px, py, r; if (o.rad) { px = o.x; py = o.y; r = o.rad; } else { const dx = o.x2 - o.x1, dy = o.y2 - o.y1, t = Math.max(0, Math.min(1, ((this.x - o.x1) * dx + (this.y - o.y1) * dy) / (dx * dx + dy * dy))); px = o.x1 + dx * t; py = o.y1 + dy * t; r = o.tj; }
    const nx = this.x - px, ny = this.y - py, d = Math.hypot(nx, ny), in_ = r + KR - d; if (in_ <= 0 || !d) return;
    let ux = 0, uy = 0; if (o.w) { ux = -(py - o.cy) * o.w; uy = (px - o.cx) * o.w; } this.vx -= ux; this.vy -= uy; this.stot(nx / d, ny / d, o.st, in_, o.i); this.vx += ux; this.vy += uy;
  }
  stot(nx, ny, st, ut, i) { this.x += nx * ut; this.y += ny * ut; const v = this.vx * nx + this.vy * ny; if (v >= 0) return; const e = v > -40 ? 0 : st; this.vx -= (1 + e) * v * nx; this.vy -= (1 + e) * v * ny; if (v < -50) this.ljud.push([i, -v]); }
}
function spela(b, satta, spar) { const k = new Kula(b, satta); let n = 0; while (!k.slut && !(k.klar && !spar)) { k.steg(); if (spar && n++ % 6 === 0) spar.push([k.x, k.y]); } return { hem: !!k.klar, stjarna: k.stjarna, t: k.t, slut: k.slut }; }
const andar = s => { const t = TING[s.typ]; if (t.rad) return [[s.x, s.y]]; const a = s.v * Math.PI / 180, dx = Math.cos(a) * t.l, dy = Math.sin(a) * t.l; return [[s.x - dx, s.y - dy], [s.x + dx, s.y + dy]]; };
/** Får saken sitta där? Inte utanför dörren, på papper, över kulan, skålen eller stjärnan */
function farSitta(b, s) {
  const e = andar(s), r = TING[s.typ].rad || TING[s.typ].tj; if (e.some(([x, y]) => x < r + 5 || x > BB - r - 5 || y < 58 || y > SKAL[1] - 14)) return false;
  const n = e.length > 1 ? 9 : 1; for (let i = 0; i < n; i++) { const u = n > 1 ? i / (n - 1) : 0, x = e[0][0] + (e.at(-1)[0] - e[0][0]) * u, y = e[0][1] + (e.at(-1)[1] - e[0][1]) * u;
    if ((b.papper || []).some(([px, py, w, h]) => x > px - r && x < px + w + r && y > py - r && y < py + h + r)) return false;
    if (Math.hypot(x - b.kula[0], y - b.kula[1]) < r + KR + 14 || (b.stjarna && Math.hypot(x - b.stjarna[0], y - b.stjarna[1]) < r + 13)) return false;
    for (const [vx, vy, l] of b.visare || []) if (Math.hypot(x - vx, y - vy) < l + r + 6) return false; for (const [fx, fy, fr] of [...b.frukter || [], ...(b.magneter || []).map(m => [...m, 11])]) if (Math.hypot(x - fx, y - fy) < fr + r) return false; }
  return true;
}
if (typeof module !== 'undefined') module.exports = { TING, BB, BH, KR, SKAL, Kula, spela, farSitta, andar };
