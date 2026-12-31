/* Vägarna man får köra på: håller bilen på gatan och ger markens höjd. Punkterna och höjderna är uträknade av skärmspelet. */
const klm = (x, a, b) => Math.max(a, Math.min(b, x)), C = 16;
export class Bana {
  constructor(d) {
    this.d = d; this.vagar = d.vagar.map((v, id) => ({ ...v, id, n: v.p.length / 4, namn: v.n })); this.nat = new Map();
    for (const v of this.vagar) for (let i = 0; i < v.n - 1; i++) { const p = v.p, a = i * 4, x0 = Math.min(p[a], p[a + 4]) - 9, x1 = Math.max(p[a], p[a + 4]) + 9, z0 = Math.min(p[a + 1], p[a + 5]) - 9, z1 = Math.max(p[a + 1], p[a + 5]) + 9; for (let X = Math.floor(x0 / C); X <= Math.floor(x1 / C); X++) for (let Z = Math.floor(z0 / C); Z <= Math.floor(z1 / C); Z++) { const k = X * 4096 + Z; this.nat.has(k) ? this.nat.get(k).push(v, i) : this.nat.set(k, [v, i]); } }
  }
  /** Närmaste punkt på varje väg i närheten: Map väg → { d, i, t, cx, cz } */
  nara(x, z) { const l = this.nat.get(Math.floor(x / C) * 4096 + Math.floor(z / C)), ut = new Map(); if (l) for (let q = 0; q < l.length; q += 2) { const v = l[q], i = l[q + 1], p = v.p, a = i * 4, ex = p[a + 4] - p[a], ez = p[a + 5] - p[a + 1], t = klm(((x - p[a]) * ex + (z - p[a + 1]) * ez) / (ex * ex + ez * ez || 1), 0, 1), cx = p[a] + ex * t, cz = p[a + 1] + ez * t, d = Math.hypot(x - cx, z - cz), b = ut.get(v); if (!b || d < b.d) ut.set(v, { d, i, t, cx, cz }); } return ut; }
  hall(px, pz) {
    let best = null; for (const [v, r] of this.nara(px, pz)) { const lim = v.half + .3; let cx = px, cz = pz; if (r.d > lim) { const k = lim / r.d; cx = r.cx + (px - r.cx) * k; cz = r.cz + (pz - r.cz) * k; } let cap = false; const p = v.p; if (v.cs) { const al = (cx - p[0]) * p[2] + (cz - p[1]) * p[3]; if (al < 2.6) { cx += p[2] * (2.6 - al); cz += p[3] * (2.6 - al); cap = true; } } if (v.ce) { const e = (v.n - 1) * 4, al = (cx - p[e]) * p[e + 2] + (cz - p[e + 1]) * p[e + 3]; if (al > -2.6) { cx -= p[e + 2] * (al + 2.6); cz -= p[e + 3] * (al + 2.6); cap = true; } } const corr = Math.hypot(cx - px, cz - pz); if (!best || corr < best.corr) best = { cx, cz, corr, cap, v, r }; } return best;
  }
  hojdVag(v, i, t, o) { const b = v.half + 1.6, k = klm((o / b + 1) * 4, 0, 7.999), q = Math.floor(k), f = k - q, y = v.y, a = i * 9 + q, c = Math.min(v.n - 1, i + 1) * 9 + q; return (y[a] * (1 - f) + y[a + 1] * f) * (1 - t) + (y[c] * (1 - f) + y[c + 1] * f) * t; }
  H(x, z) { let s = 0, w = 0, n = 1e9, y = 0; for (const [v, r] of this.nara(x, z)) { const a = r.i * 4, o = (z - r.cz) * v.p[a + 2] - (x - r.cx) * v.p[a + 3], b = v.half + 1.6, h = this.hojdVag(v, r.i, r.t, o), k = Math.max(0, 1 - Math.abs(r.d) / b); if (k > 0) { s += h * k * k; w += k * k; } if (r.d < n) { n = r.d; y = h; } } return w > .002 ? s / w : y; }
  /** Punkt på en väg: s meter in, o meter åt vänster om mitten */
  punkt(v, i, o) { const a = i * 4, p = v.p, x = p[a] - p[a + 3] * o, z = p[a + 1] + p[a + 2] * o; return { x, z, y: this.hojdVag(v, i, 0, o), tx: p[a + 2], tz: p[a + 3] }; }
}
