'use strict';
/* Camino de la Sombra: skuggor och vägar. Används av spelet och av test/. Bordet är 400 x 560. */
const BB = 400, BH = 560, RUT = 4, GX = BB / RUT, GY = BH / RUT, LAMPH = 190, LJUSH = 46, LJUSR = 74, BO = 21;
const rund = (r, n = 20) => Array.from({ length: n }, (_, i) => [Math.cos(i / n * 2 * Math.PI) * r, Math.sin(i / n * 2 * Math.PI) * r]);
const rekt = (b, d) => [[-b / 2, -d / 2], [b / 2, -d / 2], [b / 2, d / 2], [-b / 2, d / 2]];
/* Varje sak är en eller flera delar: grundform och höjden den börjar och slutar på */
const SAKER = {
  kopp: { delar: [[rund(19), 0, 36]], rund: 1 }, citron: { delar: [[rund(17), 0, 27]], rund: 1 }, kvarn: { delar: [[rund(13), 0, 92]], rund: 1 },
  bok: { delar: [[rekt(70, 16), 0, 64]] }, bibel: { delar: [[rekt(72, 50), 0, 22]] }, domino: { delar: [[rekt(34, 13), 0, 58]] }, ask: { delar: [[rekt(50, 30), 0, 17]] },
  gaffel: { delar: [[rund(11), 0, 17], [rekt(13, 7), 17, 56], [rekt(32, 7), 56, 92]] },
  glas: { delar: [[rund(15), 0, 5], [rund(6.5), 5, 38], [rund(19), 38, 78]], rund: 1 },
};
const vrid = (p, s) => { const c = Math.cos(s.r * Math.PI / 4), n = Math.sin(s.r * Math.PI / 4); return p.map(([x, y]) => [s.x + x * c - y * n, s.y + x * n + y * c]); };
const grund = s => vrid(SAKER[s.typ].delar[0][0], s);
function holje(p) {
  p = p.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]); const kors = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), halv = q => { const h = []; for (const x of q) { while (h.length > 1 && kors(h.at(-2), h.at(-1), x) <= 0) h.pop(); h.push(x); } h.pop(); return h; };
  return halv(p).concat(halv(p.reverse()));
}
/** Skuggorna av en sak från ett ljus i (x, y) på höjden h */
function skuggor(s, x, y, h) {
  const pr = (q, z) => { const k = h / (h - Math.min(z, h * .93)); return q.map(([a, b]) => [x + (a - x) * k, y + (b - y) * k]); };
  return SAKER[s.typ].delar.map(([p, z0, z1]) => { const q = vrid(p, s); return holje(pr(q, z0).concat(pr(q, z1))); });
}
/** Fyller en konvex form i rutnätet */
function raster(m, p, v) {
  let a = 1e9, b = -1e9; for (const [, y] of p) { a = Math.min(a, y); b = Math.max(b, y); }
  for (let j = Math.max(0, Math.ceil(a / RUT - .5)); j <= Math.min(GY - 1, Math.floor(b / RUT - .5)); j++) {
    const y = (j + .5) * RUT; let l = 1e9, r = -1e9;
    for (let i = 0; i < p.length; i++) { const [x1, y1] = p[i], [x2, y2] = p[(i + 1) % p.length]; if ((y1 <= y) !== (y2 <= y)) { const x = x1 + (y - y1) / (y2 - y1) * (x2 - x1); if (x < l) l = x; if (x > r) r = x; } }
    for (let i = Math.max(0, Math.ceil(l / RUT - .5)), e = Math.min(GX - 1, Math.floor(r / RUT - .5)); i <= e; i++) m[j * GX + i] = v;
  }
}
const flytta = (p, x, y) => p.map(([a, b]) => [a + x, b + y]);
/** Var Lola kan gå: i skugga, på saker och hemma. u = { lampa: {x, y}, saker: [{typ, x, y, r}] } */
function golv(b, u) {
  const m = new Uint8Array(GX * GY); for (const s of u.saker) for (const p of skuggor(s, u.lampa.x, u.lampa.y, LAMPH)) raster(m, p, 1);
  for (const [x, y] of b.ljus || []) { const l = new Uint8Array(GX * GY); raster(l, flytta(rund(LJUSR, 36), x, y), 1); for (const s of u.saker) for (const p of skuggor(s, x, y, LJUSH)) raster(l, p, 0); for (let i = 0; i < m.length; i++) if (l[i]) m[i] = 0; }
  for (const s of u.saker) raster(m, grund(s), 1);
  for (const [x, y, r] of b.kaffe || []) raster(m, flytta(rund(r, 28), x, y), 0);
  for (const [x, y] of [b.start, b.hem]) raster(m, flytta(rund(BO), x, y), 1);
  const ut = new Uint8Array(GX * GY); for (let j = 1; j < GY - 1; j++) for (let i = 1; i < GX - 1; i++) { const k = j * GX + i; ut[k] = m[k] & m[k - 1] & m[k + 1] & m[k - GX] & m[k + GX]; } return ut;
}
const cell = (x, y) => Math.floor(y / RUT) * GX + Math.floor(x / RUT), mitt = k => [(k % GX + .5) * RUT, (Math.floor(k / GX) + .5) * RUT];
/** Bredden först, med raka steg. Ger avstånd och varifrån man kom. */
function sok(m, fran) {
  const d = new Int32Array(m.length).fill(-1), f = new Int32Array(m.length).fill(-1), q = [fran]; d[fran] = 0;
  for (let h = 0; h < q.length; h++) { const k = q[h]; for (const o of [1, -1, GX, -GX, GX + 1, GX - 1, -GX + 1, -GX - 1]) { const n = k + o; if (m[n] && d[n] < 0) { d[n] = d[k] + 1; f[n] = k; q.push(n); } } }
  return { d, f, q };
}
const nara = (q, x, y) => { let b = q[0], bd = 1e9; for (const k of q) { const [a, c] = mitt(k), d = Math.hypot(a - x, c - y); if (d < bd) { bd = d; b = k; } } return [b, bd]; };
function stig(m, s, mal) { const p = []; for (let k = mal; k >= 0; k = s.f[k]) p.push(mitt(k)); p.reverse(); return mjuk(m, p); }
/** Drar ut raksträckor i vägen så länge de håller sig i skuggan */
function mjuk(m, p) {
  const fri = (a, b) => { const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2); for (let i = 1; i < n; i++) if (!m[cell(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n)]) return false; return true; };
  const ut = [p[0]]; let i = 0; while (i < p.length - 1) { let j = p.length - 1; while (j > i + 1 && !fri(p[i], p[j])) j = j - i > 12 ? j - 4 : j - 1; ut.push(p[j]); i = j; } return ut;
}
/** Hela vandringen: når hon hem, tar hon malen, och vilken väg går hon */
function vandra(b, u, vag = true) {
  const m = golv(b, u), s = sok(m, cell(...b.start)), hk = cell(...b.hem), hem = s.d[hk] >= 0, [mk, md] = nara(s.q, ...b.mal), mal = md < 11, [ek, gap] = hem ? [hk, 0] : nara(s.q, ...b.hem);
  if (!vag) return { hem, mal, gap, md };
  let p; if (mal) { p = stig(m, s, mk); const t = sok(m, mk); p = p.concat(stig(m, t, ek).slice(1)); } else p = stig(m, s, ek);
  return { hem, mal, gap, vag: p, malI: mal ? b.mal : null };
}
/* ---------- var saker får stå ---------- */
const iRekt = (x, y, [a, b, c, d]) => x >= a && x <= a + c && y >= b && y <= b + d;
const overlapp = (p, q) => { for (const [a, b] of [[p, q], [q, p]]) for (let i = 0; i < a.length; i++) { const [x1, y1] = a[i], [x2, y2] = a[(i + 1) % a.length], nx = y2 - y1, ny = x1 - x2; let m1 = -1e9, m2 = 1e9; for (const [x, y] of a) m1 = Math.max(m1, x * nx + y * ny); for (const [x, y] of b) m2 = Math.min(m2, x * nx + y * ny); if (m2 >= m1) return false; } return true; };
function farSta(b, u, i, s) {
  if (!(b.brador || [[0, 0, BB, BH]]).some(z => iRekt(s.x, s.y, z))) return false; const g = grund(s); if (g.some(([x, y]) => x < 5 || x > BB - 5 || y < 5 || y > BH - 5)) return false;
  for (const [x, y, r] of [[...b.start, BO + 3], [...b.hem, BO + 3], [...b.mal, 11], ...(b.ljus || []).map(l => [...l, 13]), ...(b.kaffe || [])]) if (overlapp(g, flytta(rund(r), x, y))) return false;
  return u.saker.every((o, j) => j === i || !overlapp(g, grund(o)));
}
/** Närmaste plats lampan får vara på. lampa = [x, y] fast, [x, y, x1, y1, x2, y2] på skena, eller fri med bana.fri */
function lampPlats(b, x, y) {
  const l = b.lampa; if (b.fri) return { x: Math.max(20, Math.min(BB - 20, x)), y: Math.max(20, Math.min(BH - 20, y)) }; if (l.length < 4) return { x: l[0], y: l[1] };
  const [x1, y1, x2, y2] = l.slice(-4), dx = x2 - x1, dy = y2 - y1, t = Math.max(0, Math.min(1, ((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy))); return { x: x1 + dx * t, y: y1 + dy * t };
}
const borjan = b => ({ lampa: { x: b.lampa[0], y: b.lampa[1] }, saker: b.saker.map(([typ, x, y, r = 0, fast = 0]) => ({ typ, x, y, r, fast })) });
/** Hur många saker som inte står som från början (lampan räknas) */
function flyttade(b, u) { let n = Math.hypot(u.lampa.x - b.lampa[0], u.lampa.y - b.lampa[1]) > 2 ? 1 : 0; b.saker.forEach(([typ, x, y, r = 0], i) => { const s = u.saker[i], sym = SAKER[typ].rund ? 1 : SAKER[typ].delar.at(-1)[0].length === 4 ? 4 : 8; if (Math.hypot(s.x - x, s.y - y) > 2 || (sym > 1 && (s.r - r) % sym)) n++; }); return n; }
if (typeof module !== 'undefined') module.exports = { SAKER, BB, BH, vandra, farSta, lampPlats, borjan, flyttade, golv, grund, overlapp, iRekt, BO };
