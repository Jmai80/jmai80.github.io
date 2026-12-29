'use strict';
/* Blyerts: allt som ritas. Varje streck dras om i tre varianter som växlar sex gånger i sekunden, så att bilden lever som en bläddertecknad film. */
const GRAFIT = '#2d2d33', BLA = '#2a3f9f', ROD = '#d3322b', GUL = '#f2b51d', ROSA = '#e88aa0', SVAG = '#b9bcc6';
const brus = (a, b, c) => { const s = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return (s - Math.floor(s)) * 2 - 1; };
let ruta = 0;   // vilken av de tre varianterna som ritas nu

function streck(c, pts, { farg = GRAFIT, b = 3, fro = 1, darr = 1.3, dubbel = true, alfa = 1 } = {}) {
  const p = []; let n = 0;
  for (let i = 0; i < pts.length; i++) {
    const [x, y] = pts[i]; if (!i) { p.push([x, y]); continue; }
    const [x0, y0] = pts[i - 1], L = Math.hypot(x - x0, y - y0), k = Math.max(1, Math.round(L / 22)); for (let j = 1; j <= k; j++) p.push([x0 + (x - x0) * j / k, y0 + (y - y0) * j / k]);
  }
  c.strokeStyle = farg; c.lineCap = c.lineJoin = 'round';
  for (let v = 0; v < (dubbel ? 2 : 1); v++) {
    c.globalAlpha = alfa * (v ? .38 : .95); c.lineWidth = v ? b * .75 : b; c.beginPath();
    const q = p.map(([x, y]) => { n++; return [x + brus(fro + v * 9, n, ruta) * darr * (v ? 1.7 : 1), y + brus(fro + v * 9, n + 500, ruta) * darr * (v ? 1.7 : 1)]; });
    c.moveTo(q[0][0], q[0][1]); if (q.length === 1) c.lineTo(q[0][0] + .1, q[0][1]);
    for (let i = 1; i < q.length - 1; i++) c.quadraticCurveTo(q[i][0], q[i][1], (q[i][0] + q[i + 1][0]) / 2, (q[i][1] + q[i + 1][1]) / 2);
    if (q.length > 1) c.lineTo(q.at(-1)[0], q.at(-1)[1]); c.stroke();
  }
  c.globalAlpha = 1;
}
/** En rund linje som inte riktigt möts, som när man ritar för hand */
const ring = (x, y, rx, ry = rx, start = -1.2, varv = 1.07) => Array.from({ length: 15 }, (_, i) => { const a = start + i / 14 * varv * Math.PI * 2; return [x + Math.cos(a) * rx, y + Math.sin(a) * ry]; });
function fyll(c, pts, farg) { c.fillStyle = farg; c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.fill(); }
/** Fyller en yta med sneda streck */
function skraffera(c, pts, { farg, glest = 8, b = 2.4, fro = 3, alfa = .75 } = {}) {
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), h = y1 - y0;
  c.save(); c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.clip();
  for (let x = x0 - h, i = 0; x < x1; x += glest, i++) streck(c, [[x, y1 + 2], [x + h, y0 - 2]], { farg, b, fro: fro + i, dubbel: false, alfa, darr: 1.6 });
  c.restore();
}
const stjarnform = (x, y, r) => Array.from({ length: 11 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, k = i % 2 ? r * .44 : r; return [x + Math.cos(a) * k, y + Math.sin(a) * k]; });
function text(c, x, y, t, storlek = 32, farg = GRAFIT, font = 'Patrick Hand', vrid = 0) { c.save(); c.translate(x, y); c.rotate(vrid + brus(x, y, ruta) * .003); c.font = `${storlek}px "${font}", "Segoe Print", "Bradley Hand", cursive`; c.textAlign = 'center'; c.fillStyle = farg; c.fillText(t, 0, 0); c.restore(); }

/* ---------- figurer ---------- */
function gubbe(c, g, { t = 0, lage = 'star', blick = [0, 0], stina = false, farg = GRAFIT } = {}) {
  const d = g.d || 1, o = { farg, b: 3.4, darr: .8, fro: stina ? 40 : 20 }, s = (p, x) => streck(c, p, { ...o, ...x });
  c.save(); c.translate(g.x, g.y); c.scale(1.28, 1.28);   // ritas lite större än han är, så att han syns på en telefon
  if (lage === 'dog') {
    s([[-20, -5], [8, -6]]); s([[-20, -5], [-38, -2]]); s([[-20, -5], [-36, -13]]); s([[-2, -6], [-8, -20]]); s([[-2, -6], [10, -22]]); fyll(c, ring(20, -11, 11), '#fff'); s(ring(20, -11, 11));
    for (const k of [-1, 1]) { const x = 20 + k * 4.5; s([[x - 2.5, -15], [x + 2.5, -10]], { b: 2, dubbel: false }); s([[x + 2.5, -15], [x - 2.5, -10]], { b: 2, dubbel: false }); }
    for (let i = 0; i < 3; i++) { const a = t * 3 + i * 2.1; streck(c, stjarnform(20 + Math.cos(a) * 19, -32 + Math.sin(a) * 5, 5), { farg: GUL, b: 2, dubbel: false, fro: i }); }
    c.restore(); return;
  }
  const gar = lage === 'gar', luft = lage === 'luft', glad = lage === 'glad', f = g.fas * 10.5, sv = gar ? Math.sin(f) : 0, hopp = glad ? Math.abs(Math.sin(t * 7)) * 14 : gar ? Math.abs(Math.cos(f)) * 2 : 0;
  c.translate(0, -hopp); if (gar) c.rotate(d * .05);
  const hoft = [0, -24], hals = [0, -42];
  if (luft) { s([hoft, [-9, -12], [-13 + Math.sin(t * 22) * 4, 0]]); s([hoft, [9, -13], [12 - Math.sin(t * 22) * 4, -2]]); }
  else for (const k of [-1, 1]) { const u = gar ? sv * k : k * .45, lyft = gar ? Math.max(0, Math.cos(f) * k) * 6 : 0; s([hoft, [u * 7 + d * (gar ? 2 : 0), -12 - lyft * .6], [u * 13, -lyft]]); }
  if (stina) { const k = [[-1, -30], [-12, -17], [12, -17], [1, -30]]; fyll(c, k, '#fff'); s(k); }
  s([hoft, hals]);
  if (luft || glad) { const v = Math.sin(t * (glad ? 9 : 24)) * 5; s([[0, -38], [-12, -46], [-19, -58 + v]]); s([[0, -38], [12, -46], [19, -58 - v]]); }
  else if (gar) for (const k of [-1, 1]) s([[0, -38], [-sv * k * 7, -30], [-sv * k * 13 + d * 3, -23]]);
  else { const v = t % 6 > 4.4; s([[0, -38], [-8, -30], [-9, -21]]); s(v ? [[0, -38], [11, -42], [15, -56 + Math.sin(t * 13) * 5]] : [[0, -38], [8, -30], [9, -21]]); }
  // huvudet
  const hx = gar ? d * 1.5 : 0, hy = -53; fyll(c, ring(hx, hy, 11.5), '#fff'); s(ring(hx, hy, 11.5));
  if (stina) for (const k of [-1, 1]) { s([[hx + k * 10, hy - 4], [hx + k * 19, hy - 6], [hx + k * 20, hy + 3]], { b: 2.8 }); }
  else for (const k of [-1, 0, 1]) s([[hx + k * 3, hy - 11], [hx + k * 6 - (gar ? d * 3 : 0), hy - 19 + Math.abs(k) * 2]], { b: 2.4, dubbel: false });
  const ox = hx + (gar ? d * 4 : blick[0] * 3.4), oy = hy - 1 + (luft ? -1 : blick[1] * 2.6); c.fillStyle = farg;
  if (t % 3.7 < .12) for (const k of [-1, 1]) s([[ox + k * 4 - 1.6, oy], [ox + k * 4 + 1.6, oy]], { b: 1.8, dubbel: false }); else for (const k of [-1, 1]) { c.beginPath(); c.ellipse(ox + k * 4, oy, 1.7, luft ? 3 : 2.3, 0, 0, 7); c.fill(); }
  if (luft) s(ring(ox, oy + 6.5, 2.2), { b: 1.6, dubbel: false, darr: .4 }); else s([[ox - 3.5, oy + 5], [ox, oy + 7], [ox + 3.5, oy + 5]], { b: 1.7, dubbel: false, darr: .3 });
  c.restore();
}
function klotter(c, m, t) {
  c.save(); c.translate(m.x, m.y); c.scale(1.18, 1.18);
  if (m.dod) { const p = Array.from({ length: 60 }, (_, i) => { const a = i * 1.9; return [Math.cos(a) * (8 + i * .75), -5 + Math.sin(a) * 6]; }); streck(c, p, { farg: ROD, b: 2.6, fro: 60 }); for (const k of [-1, 1]) for (const h of [-1, 1]) streck(c, [[k * 12 - 4, -10 - h * 4], [k * 12 + 4, -10 + h * 4]], { farg: GRAFIT, b: 2.5, dubbel: false }); c.restore(); return; }
  const g = Math.abs(Math.sin(t * 7 + m.x1)) * 3; for (const k of [-1, 1]) streck(c, [[k * 9, -10], [k * 11, -3], [k * 11 + m.d * 6, 0]], { farg: ROD, b: 3 }); c.translate(0, -g);
  fyll(c, ring(0, -27, 21, 19), '#fff');
  streck(c, Array.from({ length: 70 }, (_, i) => { const a = i * 1.25 + brus(i, 3, ruta) * .25, r = 13 + 9 * Math.abs(brus(i, 7, 1)); return [Math.cos(a) * r * 1.08, -27 + Math.sin(a) * r * .95]; }), { farg: ROD, b: 2.3, fro: 70, dubbel: false });
  for (const k of [-1, 1]) { const x = k * 8 + m.d * 3; fyll(c, ring(x, -30, 6.5), '#fff'); streck(c, ring(x, -30, 6.5), { b: 2, dubbel: false, darr: .5 }); c.fillStyle = GRAFIT; c.beginPath(); c.arc(x + m.d * 2.4, -29, 2.3, 0, 7); c.fill(); streck(c, [[x - 7, -40 + (k > 0 ? 0 : -2)], [x + 7, -40 + (k > 0 ? -2 : 0)]].map(([a, y], i) => [a, y + (i === (k < 0 ? 1 : 0) ? 5 : 0)]), { b: 3, dubbel: false }); }
  streck(c, [[-9, -15], [-5, -18], [-1, -14], [3, -18], [7, -14], [11, -17]], { b: 2.4, dubbel: false, darr: .5 }); c.restore();
}
function suddgummi(c, x, y, b, dx, dy) {
  const w = b / 2, h = 34, p = [[x - w + 6, y - h], [x + w - 6, y - h], [x + w, y - h + 8], [x + w, y + h - 6], [x + w - 8, y + h], [x - w + 8, y + h], [x - w, y + h - 6], [x - w, y - h + 8], [x - w + 6, y - h]]; fyll(c, p, '#fff');
  const m = x + w * .25; skraffera(c, [[x - w, y - h], [m, y - h], [m, y + h], [x - w, y + h]], { farg: ROSA, glest: 6, b: 3.4 }); skraffera(c, [[m, y - h], [x + w, y - h], [x + w, y + h], [m, y + h]], { farg: '#7a9bd8', glest: 6, b: 3.4, fro: 90 });
  streck(c, p, { b: 3.4, fro: 12 }); streck(c, [[m, y - h], [m, y + h]], { b: 3, fro: 13 });
  const fx = x - w * .35; for (const k of [-1, 1]) { fyll(c, ring(fx + k * 11, y - 5, 7), '#fff'); streck(c, ring(fx + k * 11, y - 5, 7), { b: 2, dubbel: false, darr: .5 }); c.fillStyle = GRAFIT; c.beginPath(); c.arc(fx + k * 11 + dx * 3, y - 5 + dy * 3, 2.6, 0, 7); c.fill(); }
  streck(c, [[fx - 8, y + 13], [fx, y + 10], [fx + 8, y + 13]], { b: 2.6, dubbel: false });
}

/* ---------- saker på bladet ---------- */
function dorr(c, x, y, { last = false, oppen = false }) {
  c.save(); c.translate(x, y); c.scale(1.14, 1.14); x = y = 0; const p = [[x - 23, y], [x - 23, y - 80], [x + 23, y - 80], [x + 23, y]]; fyll(c, p, oppen ? '#3a3a42' : '#fff'); streck(c, p, { farg: BLA, b: 4, fro: 5 });
  if (oppen) { const q = [[x - 23, y], [x - 23, y - 80], [x - 44, y - 72], [x - 44, y + 7], [x - 23, y]]; fyll(c, q, '#fff'); streck(c, q, { farg: BLA, b: 3.4, fro: 6 }); }
  else { streck(c, [[x - 14, y - 70], [x + 14, y - 70], [x + 14, y - 46], [x - 14, y - 46], [x - 14, y - 70]], { farg: BLA, b: 2.4, fro: 7 }); streck(c, ring(x + 13, y - 34, 3), { farg: BLA, b: 2.4, dubbel: false }); }
  if (last && !oppen) { const l = [[x - 13, y - 30], [x + 13, y - 30], [x + 13, y - 8], [x - 13, y - 8], [x - 13, y - 30]]; fyll(c, l, '#fff'); skraffera(c, l, { farg: GUL, glest: 5, b: 3 }); streck(c, l, { b: 3 }); streck(c, [[x - 8, y - 30], [x - 8, y - 40], [x, y - 45], [x + 8, y - 40], [x + 8, y - 30]], { b: 3 }); }
  c.restore();
}
function stjarna(c, x, y, r = 17, tagen = false) { const p = stjarnform(x, y, r); if (!tagen) { fyll(c, p, '#fff'); skraffera(c, p, { farg: GUL, glest: 4.5, b: 4, alfa: .95 }); } streck(c, p, { farg: tagen ? SVAG : GRAFIT, b: tagen ? 2 : 3, fro: 8 }); }
function nyckel(c, x, y) { const r = ring(x - 10, y, 9); fyll(c, r, '#fff'); streck(c, r, { b: 6, farg: GUL, dubbel: false }); streck(c, r, { b: 2.6 }); streck(c, [[x - 1, y], [x + 22, y], [x + 22, y + 9]], { b: 3.2 }); streck(c, [[x + 14, y], [x + 14, y + 7]], { b: 3 }); }
function fjader(c, x, y, tryckt) { const h = tryckt ? 8 : 22, p = [[x - 14, y]]; for (let i = 1; i <= 5; i++) p.push([x + (i % 2 ? 14 : -14), y - h * i / 5]); streck(c, p, { farg: BLA, b: 3 }); streck(c, [[x - 22, y - h - 3], [x + 22, y - h - 3]], { farg: BLA, b: 6 }); }
function taggar(c, x1, x2, y) { const n = Math.max(2, Math.round((x2 - x1) / 26)), p = []; for (let i = 0; i < n; i++) { const a = x1 + (x2 - x1) * i / n, b = (x2 - x1) / n; p.push([a, y + 22], [a + b / 2, y - 14]); } p.push([x2, y + 22]); fyll(c, p, '#fff'); streck(c, p, { farg: ROD, b: 3.4, fro: 30 }); }
function kula(c, k) { const p = ring(k.x, k.y, k.r, k.r, k.rot); fyll(c, p, '#fff'); streck(c, p, { b: 3.6, fro: 14, darr: .7 }); for (let i = -1; i < 3; i++) { const a = k.rot + .5 + i * .42; streck(c, [[k.x + Math.cos(a) * 5, k.y + Math.sin(a) * 5], [k.x + Math.cos(a) * 13, k.y + Math.sin(a) * 13]], { b: 2.2, dubbel: false, fro: 15 + i }); } }
/** Perforerat golv: prickad rivlinje som darrar när den är på väg att släppa */
function skorBit(c, s, t) { const k = s.rord === null ? 0 : s.rord * 9, y = s.y1 + Math.sin(t * 60 + s.x1) * k * .5 + k * .5; for (let x = s.x1 + 2; x < s.x2 - 4; x += 13) streck(c, [[x, y], [x + 7, y]], { farg: BLA, b: 5, fro: x, dubbel: false }); for (let x = s.x1 + 6; x < s.x2; x += 13) { c.fillStyle = '#7f93d6'; c.beginPath(); c.arc(x + 2, y + 9, 2, 0, 7); c.fill(); } }
/** Paraply. x, y är mitt på käppen */
function paraply(c, x, y, fro = 0) { const p = [[x - 27, y - 8]]; for (let i = 1; i <= 8; i++) { const a = Math.PI + i / 8 * Math.PI; p.push([x + Math.cos(a) * 27, y - 8 + Math.sin(a) * 23]); } p.push([x + 18, y - 13], [x + 9, y - 8], [x, y - 13], [x - 9, y - 8], [x - 18, y - 13], [x - 27, y - 8]); fyll(c, p, '#fff'); skraffera(c, p, { farg: '#2f9e8f', glest: 6, b: 3.6, alfa: .9 }); streck(c, p, { b: 3, fro: 52 + fro, darr: .8 }); streck(c, [[x, y - 34], [x, y + 20], [x + 4, y + 25], [x + 9, y + 21]], { b: 3, fro: 53 + fro, darr: .8 }); }
/** Vändpil: en stämplad skylt som skickar gubben åt pilens håll */
function vandpil(c, x, y, d) { streck(c, [[x, y], [x, y - 24]], { farg: BLA, b: 4 }); const p = [[-24, -46], [4, -46], [4, -56], [27, -36], [4, -16], [4, -26], [-24, -26], [-24, -46]].map(([a, b]) => [x + a * d, y + b]); fyll(c, p, '#fff'); skraffera(c, p, { farg: BLA, glest: 6, b: 2.4, alfa: .5 }); streck(c, p, { farg: BLA, b: 3.4, fro: 61 }); }
function knapp(c, x, y, nere) { const h = nere ? 4 : 12, p = [[x - 15, y - 2], [x - 13, y - h], [x + 13, y - h], [x + 15, y - 2]]; fyll(c, p, '#fff'); skraffera(c, p, { farg: ROD, glest: 5, b: 3 }); streck(c, p, { b: 3 }); }
function hal(c, x, y, ut, t) { const p = ring(x, y, 29); if (ut) { for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28 + t * .5; streck(c, [[x + Math.cos(a) * 29, y + Math.sin(a) * 29], [x + Math.cos(a + .4) * 29, y + Math.sin(a + .4) * 29]], { farg: BLA, b: 3, dubbel: false }); } } else { fyll(c, p, '#34353d'); streck(c, p, { b: 4 }); streck(c, Array.from({ length: 24 }, (_, i) => { const a = i * .55 - t * 3, r = 24 - i; return [x + Math.cos(a) * r, y + Math.sin(a) * r]; }), { farg: '#fff', b: 2, dubbel: false, alfa: .8 }); } }
function penna(c, x, y) { streck(c, [[x - 9, y - 130], [x - 9, y - 34], [x, y - 8], [x + 9, y - 34], [x + 9, y - 130]], { farg: BLA, b: 3 }); streck(c, [[x - 9, y - 34], [x + 9, y - 34]], { farg: BLA, b: 2.4 }); streck(c, [[x, y - 34], [x, y - 124]], { farg: BLA, b: 5, alfa: .5 }); const p = ring(x, y - 4, 4); fyll(c, p, BLA); }
/** Bordsfläkt med luftstrålar som stiger mot överkanten */
function flakt(c, x1, x2, o, n, t) {
  const m = (x1 + x2) / 2, w = Math.min(62, (x2 - x1) / 2 - 6), y = n + 18;
  for (let i = 0; i < 7; i++) { const x = x1 + (x2 - x1) * (i + .5) / 7, L = n - o, u = (t * 260 + i * 397) % L, y0 = n - u, l = Math.min(70, y0 - o); if (l < 12) continue; const p = []; for (let k = 0; k <= 5; k++) p.push([x + Math.sin(k * 1.5 + i) * 5, y0 - l * k / 5]); streck(c, p, { farg: '#7f93d6', b: 2.6, dubbel: false, fro: i, alfa: .75 * Math.min(1, u / 60, (L - u) / 90 + .2) }); }
  streck(c, [[m, y + 8], [m, y + 38]], { farg: BLA, b: 5 }); streck(c, [[m - 34, y + 40], [m + 34, y + 40]], { farg: BLA, b: 6 });
  const r = ring(m, y, w, 15); fyll(c, r, '#fff'); for (let i = 0; i < 3; i++) { const a = t * 11 + i * 2.1, k = Math.cos(a); streck(c, [[m, y], [m + k * w * .8, y + Math.sin(a) * 9 - 3], [m + k * w * .8, y + Math.sin(a) * 9 + 4], [m, y]], { farg: BLA, b: 2.6, dubbel: false, fro: i }); }
  streck(c, r, { farg: BLA, b: 3.6, fro: 33 });
}
/** Plastficka med hålrand och blänk. Pennan fäster inte på den. */
function plastficka(c, x, y, w, h) {
  const p = [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]]; fyll(c, p, 'rgba(196,222,240,.42)');
  c.save(); c.beginPath(); c.rect(x + 24, y, w - 24, h); c.clip(); for (const [a, b] of [[.35, 9], [.47, 4], [.86, 6]]) streck(c, [[x + w * a + 50, y - 4], [x + w * a - 50, y + Math.min(h, 190)]], { farg: '#fff', b, dubbel: false, alfa: .9 }); c.restore();
  streck(c, p, { farg: '#8fa9bf', b: 3, fro: 44 }); streck(c, [[x + 24, y], [x + 24, y + h]], { farg: '#8fa9bf', b: 2, dubbel: false }); for (let i = 0, n = Math.max(2, Math.round(h / 80)); i < n; i++) { const r = ring(x + 12, y + h * (i + .5) / n, 6); fyll(c, r, '#fff'); streck(c, r, { farg: '#8fa9bf', b: 2, dubbel: false }); }
}
function pil(c, x, y1, y2) { streck(c, [[x, y1], [x, y2]], { farg: SVAG, b: 3 }); for (const [y, k] of [[y1, 1], [y2, -1]]) { streck(c, [[x - 11, y + k * 14], [x, y], [x + 11, y + k * 14]], { farg: SVAG, b: 3 }); streck(c, [[x - 22, y], [x + 22, y]], { farg: SVAG, b: 3 }); } }

/* ---------- småklotter i kanterna, som i ett skolblock ---------- */
const KLADD = {
  sol(c, x, y) { streck(c, ring(x, y, 24), { farg: SVAG, b: 2.6 }); for (let i = 0; i < 9; i++) { const a = i * .7; streck(c, [[x + Math.cos(a) * 32, y + Math.sin(a) * 32], [x + Math.cos(a) * 46, y + Math.sin(a) * 46]], { farg: SVAG, b: 2.6, fro: i }); } },
  moln(c, x, y) { streck(c, [[x - 48, y + 14], [x - 56, y], [x - 40, y - 14], [x - 24, y - 12], [x - 12, y - 30], [x + 12, y - 28], [x + 22, y - 12], [x + 42, y - 14], [x + 54, y], [x + 44, y + 14], [x - 48, y + 14]], { farg: SVAG, b: 2.6 }); },
  blomma(c, x, y) { streck(c, [[x, y], [x + 3, y - 34]], { farg: SVAG, b: 2.6 }); streck(c, [[x + 1, y - 10], [x + 15, y - 20], [x + 2, y - 15]], { farg: SVAG, b: 2.4 }); for (let i = 0; i < 6; i++) { const a = i * 1.05; streck(c, ring(x + 3 + Math.cos(a) * 11, y - 46 + Math.sin(a) * 11, 6), { farg: SVAG, b: 2.2, dubbel: false, fro: i }); } },
  hus(c, x, y) { streck(c, [[x - 34, y], [x - 34, y - 42], [x, y - 74], [x + 34, y - 42], [x + 34, y], [x - 34, y]], { farg: SVAG, b: 2.6 }); streck(c, [[x - 8, y], [x - 8, y - 24], [x + 8, y - 24], [x + 8, y]], { farg: SVAG, b: 2.4 }); },
  fisk(c, x, y) { streck(c, [[x - 34, y - 14], [x - 20, y], [x, y - 15], [x + 24, y - 11], [x + 36, y], [x + 24, y + 11], [x, y + 15], [x - 20, y], [x - 34, y + 14], [x - 34, y - 14]], { farg: SVAG, b: 2.6 }); streck(c, ring(x + 22, y - 3, 2.4), { farg: SVAG, b: 2.4, dubbel: false }); },
  kub(c, x, y) { streck(c, [[x - 24, y - 24], [x + 12, y - 24], [x + 12, y + 14], [x - 24, y + 14], [x - 24, y - 24], [x - 8, y - 40], [x + 28, y - 40], [x + 28, y - 2], [x + 12, y + 14]], { farg: SVAG, b: 2.6 }); streck(c, [[x + 12, y - 24], [x + 28, y - 40]], { farg: SVAG, b: 2.6 }); },
  luffar(c, x, y) { for (const k of [-14, 14]) { streck(c, [[x + k, y - 42], [x + k, y + 42]], { farg: SVAG, b: 2.6 }); streck(c, [[x - 42, y + k], [x + 42, y + k]], { farg: SVAG, b: 2.6 }); } for (const [i, j] of [[-1, -1], [0, 0], [1, -1]]) streck(c, ring(x + i * 28, y + j * 28, 8), { farg: SVAG, b: 2.6 }); for (const [i, j] of [[-1, 1], [0, -1], [1, 1]]) for (const k of [-1, 1]) streck(c, [[x + i * 28 - 8, y + j * 28 - 8 * k], [x + i * 28 + 8, y + j * 28 + 8 * k]], { farg: SVAG, b: 2.6 }); },
};
/** Allt som står still på bladet. Ritas i förväg i tre varianter. */
function ritaFast(c, b, nr, varld) {
  streck(c, [[6, 6], [PB - 6, 6], [PB - 6, PH - 6], [6, PH - 6], [6, 6]], { farg: SVAG, b: 2.4, fro: 2, darr: 1.6 });
  for (const [typ, x, y] of b.kladd || []) KLADD[typ](c, x, y);
  text(c, PB / 2, 78, `${nr}. ${b.namn}`, 52, GRAFIT);
  for (const p of b.plast || []) plastficka(c, ...p);
  for (const [x, y, t, s] of b.text || []) text(c, x, y, t, s * 1.16, '#5b5e6a');
  if (b.pil) pil(c, ...b.pil);
  for (const p of b.mark) { streck(c, p, { farg: BLA, b: 5, fro: p[0][0] });
    for (let i = 0; i + 1 < p.length; i++) { const [x1, y1] = p[i], [x2, y2] = p[i + 1]; if (Math.abs(x2 - x1) < 30) continue; for (let x = Math.min(x1, x2) + 10, k = 0; x < Math.max(x1, x2) - 6; x += 15, k++) { const y = y1 + (y2 - y1) * (x - x1) / (x2 - x1); streck(c, [[x, y + 6], [x - 8, y + 17]], { farg: BLA, b: 1.9, dubbel: false, alfa: .55, fro: k }); } } }
  for (const t of b.taggar || []) taggar(c, ...t);
  (b.grindar || []).forEach(([x, y1, y2], i) => { const oppen = varld.grindar.has(i), y0 = oppen ? y1 - (y2 - y1) * .82 : y1; if (!oppen) for (const k of [-7, 0, 7]) streck(c, [[x + k, y0], [x + k, y2]], { farg: ROD, b: 3.4, fro: k }); streck(c, [[x - 12, y1], [x + 12, y1]], { farg: ROD, b: 5 }); });
  for (const [x, y] of b.lackor || []) penna(c, x, y);
}

/* ---------- rubriken ---------- */
const BOKSTAV = { B: [[[0, 80], [0, 0], [30, 2], [40, 18], [30, 36], [2, 38]], [[4, 38], [36, 42], [46, 60], [34, 79], [0, 80]]], L: [[[0, 0], [0, 80], [40, 79]]], Y: [[[0, 0], [22, 38]], [[46, 0], [22, 38], [18, 80]]], E: [[[42, 0], [0, 1], [0, 80], [42, 80]], [[0, 39], [34, 39]]], R: [[[0, 80], [0, 0], [32, 2], [42, 20], [30, 39], [2, 41], [44, 80]]], T: [[[0, 1], [50, 0]], [[25, 0], [25, 80]]], S: [[[42, 10], [26, -1], [6, 6], [4, 24], [22, 38], [40, 52], [38, 72], [18, 81], [-1, 70]]] };
function rubrik(c, ord, x, y, s) { let i = 0; for (const b of ord) { const vy = brus(i, 5, 1) * 5; for (const l of BOKSTAV[b]) { const p = l.map(([a, d]) => [x + a * s, y + vy + d * s]); streck(c, p.map(([a, d]) => [a + 5 * s, d + 5 * s]), { farg: SVAG, b: 13 * s, fro: i + 50, dubbel: false, darr: 1 }); } for (const l of BOKSTAV[b]) { const p = l.map(([a, d]) => [x + a * s, y + vy + d * s]); streck(c, p, { b: 12 * s, fro: i, darr: 1 }); streck(c, p, { farg: '#6b6c76', b: 3 * s, fro: i + 7, darr: 2.4, dubbel: false }); } x += ({ L: 56, T: 62, Y: 60 }[b] || 60) * s; i++; } return x; }
