// Ritar spelet: bakgrund, bana, figurer, bossar och vädret.
import { T, FAST, VB, VH } from './rutor.js';
import { DATA, PAL, sprajt, spegla, fargad, vriden, duk } from './pixlar.js';
import { Yta, F, hash } from './yta.js';
import { malaMark, malaRor } from './mark.js';
import { malaDekor, bakgrund } from './scen.js';
import { ART } from './fiender.js';
import { angaPa } from './sim.js';
import { text } from './typsnitt.js';

/* ---------- figurer i alla färger ---------- */
const KLADSEL = {
  morris: {}, morrisslev: { t: '#ee6a2c', T: '#ad3d1d' },
  doris: { b: '#c08546', B: '#e8bd7e', d: '#8a5a2e', c: '#fff3d8', t: '#d14b8f', T: '#8d2a63' }, dorisslev: { b: '#c08546', B: '#e8bd7e', d: '#8a5a2e', c: '#fff3d8', t: '#f2b632', T: '#b57a1a' },
  st0: { b: '#e0951c', B: '#ffe27a', d: '#a8660f', c: '#fffbe0', t: '#fffaf0', T: '#ffd86a' }, st1: { b: '#3f8fd0', B: '#a5e2f8', d: '#2a5f9a', c: '#f2fdff', t: '#fff0a0', T: '#f9cb3c' }, st2: { b: '#cf5a86', B: '#ffc0cf', d: '#8d2f5c', c: '#fff5f7', t: '#a8f0d0', T: '#3fbf96' },
};
const par = c => [c, spegla(c)]; // [höger, vänster]
const SP = {}, BJ = {};
export function laddaSprajtar() {
  for (const k in KLADSEL) {
    const m = BJ[k] = { L: {}, S: {} };
    for (const f in DATA.L) m.L[f] = par(sprajt(DATA.L[f], KLADSEL[k]));
    for (const f in DATA.S) { let c = sprajt(DATA.S[f], KLADSEL[k]); if (k.endsWith('slev')) { const n = duk(20, 36), g = n.getContext('2d'); g.drawImage(c, 0, 6); g.drawImage(sprajt(DATA.MOSSA_S, KLADSEL[k]), 0, f === 'ducka' ? 13 : 1); c = n; } m.S[f] = par(c); }
  }
  for (const f in DATA.F) { const [v, h] = par(sprajt(DATA.F[f])); SP[f] = { v, h }; } // figurerna är ritade åt vänster
  SP.sugga1r = {}; SP.sugga2r = {}; const rod = { g: '#d98a5a', G: '#a04a35', W: '#ffd0a5' }; for (const f of ['sugga1', 'sugga2', 'boll']) { const [v, h] = par(sprajt(DATA.F[f], rod)); SP[f + 'r'] = { v, h }; }
  for (const f in DATA.O) SP[f] = sprajt(DATA.O[f]);
  for (const f in DATA.B) SP['bar' + f] = sprajt(DATA.B[f]);
  for (const f in DATA.BY) SP['by' + f] = sprajt(DATA.BY[f]);
  for (const f of ['tom', 'knacke', 'gele', 'galler']) SP[f] = sprajt(DATA.R[f]);
  const syl = { 1: ['#a58be8', '#6a4fc0', '#40307f'], 2: ['#ffc878', '#f0912f', '#b35a1c'], 3: ['#ffe596', '#f3b03a', '#b5762a'], 4: ['#f79a90', '#d8372f', '#8f1f2c'] };
  for (const v in syl) SP['burk' + v] = sprajt(DATA.R.burk, { 1: syl[v][0], 2: syl[v][1], 3: syl[v][2] });
  SP.laxv = []; for (let i = 0; i < 16; i++) SP.laxv.push(vriden(SP.lax.v, i / 16 * Math.PI * 2));
  SP.bollv = []; SP.bollrv = []; for (let i = 0; i < 8; i++) { SP.bollv.push(vriden(SP.boll.v, i / 8 * Math.PI * 2)); SP.bollrv.push(vriden(SP.bollr.v, i / 8 * Math.PI * 2)); }
  SP.snov = []; for (let i = 0; i < 8; i++) SP.snov.push(vriden(SP.snoboll.v, i / 8 * Math.PI * 2));
  SP.kottev = [0, 1, 2, 3].map(i => vriden(SP.kotte, i * Math.PI / 4)); SP.bullev = [0, 1, 2, 3].map(i => vriden(SP.bulle, i * Math.PI / 2)); SP.stenv = [0, 1, 2, 3].map(i => vriden(SP.sten, i * Math.PI / 4));
  const Yk = new Yta(16, 16); Yk.r(0, 3, 16, 10, 'k'); Yk.r(1, 4, 14, 8, 's'); Yk.r(1, 4, 14, 2, 'S'); Yk.r(1, 10, 14, 2, 'q'); Yk.r(0, 2, 4, 12, 'k'); Yk.r(1, 3, 2, 10, 'S'); Yk.r(1, 6, 2, 5, 'f'); Yk.r(9, 3, 2, 10, 'k'); Yk.r(5, 13, 8, 3, 'k'); Yk.r(6, 13, 6, 2, 'e'); SP.kanon = { v: Yk.duk() }; SP.kanon.h = spegla(SP.kanon.v);
  const Yi = new Yta(8, 15); for (let y = 0; y < 14; y++) { const w = Math.max(1, Math.round(7 - y * .5)); Yi.r(4 - w / 2, y, w, 1, y % 5 === 4 ? '#86c9e4' : '#c6ecf6'); Yi.p(4 - w / 2, y, '#ffffff'); } Yi.kontur('#4b8fba'); SP.istapp = Yi.duk();
  const Yb = new Yta(18, 18); Yb.poly([[5, 3], [12, 3], [14, 11], [16, 15], [1, 15], [3, 11]], 'k'); Yb.poly([[6, 4], [11, 4], [13, 11], [14, 14], [3, 14], [4, 11]], '#e0a63c'); Yb.poly([[6, 4], [8, 4], [7, 11], [5, 14], [3, 14], [4, 11]], '#ffe08a'); Yb.r(12, 5, 1, 7, '#a8701f'); Yb.r(2, 13, 14, 1, '#a8701f'); Yb.r(7, 0, 4, 4, 'k'); Yb.r(8, 1, 2, 2, '#e0a63c'); SP.klocka = Yb.duk();
}

/* ---------- plattformar ---------- */
const PLATT = {};
function platta(t, tema, w) {
  w = Math.round(w);
  const id = t + tema + w; if (PLATT[id]) return PLATT[id];
  const Y = new Yta(w, 26), R = (x, y, a, b, c) => Y.r(x, y, a, b, c); let ox = 0, oy = 0;
  if (t === 'stol') { R(0, 0, w, 8, '#28355c'); R(1, 1, w - 2, 6, '#c8402f'); R(1, 1, w - 2, 2, '#f08a72'); for (let i = 8; i < w; i += 9) R(i, 1, 1, 6, '#8a2622'); R(0, 8, 3, 6, '#28355c'); R(w - 3, 8, 3, 6, '#28355c'); }
  else if (t === 'fall') { const is = tema === 'isgrotta' || tema === 'fjall' || tema === 'lift', c = is ? ['#143158', '#d8f5ff', '#86c9e4', '#4b8fba'] : tema === 'kok' ? ['#1d1a2e', '#ffffff', '#cfdde6', '#8b9db5'] : ['k', 'a', 'A', 'e']; R(0, 0, w, 9, c[0]); R(1, 1, w - 2, 7, c[2]); R(1, 1, w - 2, 2, c[1]); R(1, 6, w - 2, 2, c[3]); for (let i = 7; i < w - 3; i += 12) { Y.linje(i, 1, i + 3, 5, c[0]); Y.linje(i + 3, 5, i + 1, 8, c[0]); } }
  else if (t === 'vag') { R(0, 0, w, 3, 'k'); R(1, 1, w - 2, 1, 'Y'); Y.ell(w / 2, 3, w / 2 - 1, 8, 'k'); Y.ell(w / 2, 3, w / 2 - 2, 7, '#e0a63c'); Y.ell(w / 2 - 5, 4, w / 4, 3, '#ffe08a'); R(0, 0, w, 3, 'k'); R(1, 1, w - 2, 2, '#ffe08a'); }
  else if (tema === 'kust') { oy = 4; Y.poly([[0, 3], [w - 1, 3], [w - 7, 15], [6, 15]], 'k'); Y.poly([[2, 4], [w - 3, 4], [w - 8, 13], [7, 13]], '#c8402f'); Y.poly([[2, 4], [w - 3, 4], [w - 4, 7], [3, 7]], '#fff6e0'); R(0, 0, w, 4, 'k'); R(1, 1, w - 2, 2, 'a'); oy = 0; }
  else if (tema === 'isgrotta' || tema === 'fjall') { R(0, 0, w, 11, '#143158'); R(1, 1, w - 2, 9, '#86c9e4'); R(1, 1, w - 2, 3, '#ffffff'); R(1, 8, w - 2, 2, '#4b8fba'); for (let i = 6; i < w; i += 13) Y.linje(i, 4, i + 5, 9, '#d8f5ff'); }
  else if (tema === 'verk' || tema === 'fyr' || tema === 'bastu') { const b = tema === 'bastu'; R(0, 0, w, 9, 'k'); R(1, 1, w - 2, 7, b ? '#d9964a' : 's'); R(1, 1, w - 2, 2, b ? '#ffdf9d' : 'S'); R(1, 6, w - 2, 2, b ? '#a0602f' : 'q'); for (let i = 5; i < w - 3; i += 10) R(i, 4, 2, 2, b ? '#824a26' : 'Y'); }
  else if (tema === 'kok') { R(0, 0, w, 8, 'k'); R(1, 1, w - 2, 6, '#e8c27a'); R(1, 1, w - 2, 2, '#fff0c0'); R(1, 5, w - 2, 2, '#c08f4a'); R(4, 3, 4, 2, 'k'); }
  else if (tema === 'kvarn') { R(0, 0, w, 8, 'k'); R(1, 1, w - 2, 6, 'A'); R(1, 1, w - 2, 2, 'a'); for (let i = 9; i < w; i += 11) R(i, 1, 1, 6, 'e'); }
  else { R(0, 0, w, 8, 'k'); R(1, 1, w - 2, 6, 'A'); R(1, 1, w - 2, 2, 'a'); R(1, 5, w - 2, 2, 'e'); for (let i = 11; i < w - 4; i += 12) R(i, 1, 1, 6, 'k'); R(2, 0, 4, 8, '#e8dcc0'); R(w - 6, 0, 4, 8, '#e8dcc0'); }
  return PLATT[id] = { c: Y.duk(), ox, oy };
}

/* ---------- ett rums färdiga bilder ---------- */
const RUM = new Map(); const BG = {};
export function forbered(d) { // målar rummet första gången det behövs
  if (RUM.has(d)) return RUM.get(d);
  const bak = malaDekor(d), fram = malaMark(d), ror = new Yta(d.b * 16, d.h * 16); for (const r of d.ror) malaRor(ror, r, d.tema);
  const G = { bak: bak.dukar(), fram: fram.dukar(), ror: ror.dukar(), bg: BG[d.tema] || (BG[d.tema] = bakgrund(d.tema)) };
  if (RUM.size > 5) RUM.delete(RUM.keys().next().value);
  RUM.set(d, G); return G;
}
const bitar = (g, l, kx, ky) => { for (const b of l) { const x = b.x - kx, y = b.y - ky; if (x > VB || y > VH || x + b.w < 0 || y + b.h < 0) continue; g.drawImage(b.c, x, y); } };

export function ritaBakgrund(g, bg, kx, ky, t, mh = 0) {
  g.drawImage(bg.h, 0, 0, 8, VH, 0, 0, 8, VH); for (let x = 8; x < VB; x *= 2) g.drawImage(g.canvas, 0, 0, Math.min(x, VB - x), VH, x, 0, Math.min(x, VB - x), VH);
  const v = mh > 0 ? ky / mh - 1 : 0;
  if (bg.sol) { const [x, y, r, f, h] = bg.sol, a = x - kx * .02, b = y - v * 10; g.globalAlpha = .25; cirkel(g, a, b, r + 9, h); g.globalAlpha = .35; cirkel(g, a, b, r + 4, h); g.globalAlpha = 1; cirkel(g, a, b, r, f); }
  if (bg.mane) { const [x, y] = bg.mane, a = x - kx * .015; g.globalAlpha = .16; cirkel(g, a, y, 34, '#ffd9a8'); g.globalAlpha = 1; cirkel(g, a, y, 23, '#fff0c8'); cirkel(g, a - 7, y - 5, 4, '#ecd3a4'); cirkel(g, a + 7, y + 6, 5, '#ecd3a4'); cirkel(g, a + 5, y - 9, 2, '#ecd3a4'); }
  let i = 0;
  for (const l of bg.lager) {
    if (bg.norrsken && i === 1) norrsken(g, t);
    const off = -((kx * l.fart + (i === 0 ? t * .03 : 0)) % l.w); const y = Math.round(l.y - v * l.fart * 70) - (bg.lodratt ? Math.round(ky * bg.lodratt) % l.h : 0);
    for (let x = Math.round(off) - l.w; x < VB; x += l.w) if (x + l.w > 0) { g.drawImage(l.c, x, y); if (bg.lodratt) g.drawImage(l.c, x, y + l.h); else if (y + l.h < VH) { /* fyll nedåt med sista raden */ g.drawImage(l.c, 0, l.h - 1, l.w, 1, x, y + l.h, l.w, VH - y - l.h); } }
    i++;
  }
}
function norrsken(g, t) { for (let k = 0; k < 3; k++) { const f = ['#4fe0a0', '#7fd0f0', '#c08af0'][k]; for (let x = 0; x < VB; x += 3) { const y = 34 + k * 13 + Math.sin(x * .017 + t * .006 + k * 2) * 15 + Math.sin(x * .045 - t * .009 + k) * 6, h = 30 + Math.sin(x * .03 + t * .011 + k * 1.3) * 16; g.fillStyle = f; g.globalAlpha = .07 + .06 * Math.sin(x * .06 + t * .02 + k); g.fillRect(x, y, 3, h); g.globalAlpha *= .8; g.fillRect(x, y + h * .5, 3, h * .8); } } g.globalAlpha = 1; }
export function cirkel(g, x, y, r, f) { x = Math.round(x); y = Math.round(y); g.fillStyle = f; for (let j = -r; j <= r; j++) { const w = Math.round(Math.sqrt(r * r - j * j + r * .6)); g.fillRect(x - w, y + j, w * 2 + 1, 1); } }

/* ---------- Morris ---------- */
export function bjornbild(p, f, doris) {
  const kl = p.stjarna > 0 && (p.stjarna > 110 || f % 16 < 8) ? 'st' + ((f >> 2) % 3) : (doris ? 'doris' : 'morris') + (p.stor === 2 ? 'slev' : ''); const m = BJ[kl], hatt = p.stor === 2 && kl.startsWith('st') ? 1 : 0;
  let b;
  if (p.lage === 'dod') b = 'dod';
  else if (p.lage === 'klocka') b = p.stor ? 'klattra' : 'hopp';
  else if (p.lage === 'seger') b = p.t > 20 ? 'hopp' : 'sta';
  else if (p.kasta > 6 && p.stor === 2 && !p.ducka) b = 'kast';
  else if (p.ducka) b = 'ducka';
  else if (p.sim) b = (Math.floor(p.ga / 11) & 1) ? 'sim1' : 'sim2';
  else if (!p.mark && p.lage === 'spel') b = 'hopp';
  else if (p.vander) b = 'sladd';
  else if (Math.abs(p.vx) > .12 || p.lage === 'gar' || (p.lage === 'ror' && p.mal && p.mal.r === 'v') || (p.lage === 'rorut' && p.ut && (p.ut.r === 'h' || p.ut.r === 'v'))) b = ['ga1', 'ga2', 'ga3', 'ga2'][Math.floor(p.ga / 9) % 4];
  else b = 'sta';
  const liten = p.stor === 0 || b === 'dod', bild = (liten ? m.L : m.S)[b] || m.L.sta;
  return { c: bild[p.rikt < 0 ? 1 : 0], liten, hatt };
}
export function ritaMorris(g, p, kx, ky, f, doris) {
  if (p.dolj || (p.skydd > 0 && p.lage === 'spel' && f % 6 < 3)) return;
  const b = bjornbild(p, f, doris), c = b.c, x = Math.round(p.x + p.w / 2 - c.width / 2 - kx) + (p.rikt > 0 ? 1 : -1), y = Math.round(p.y + p.h - c.height - ky) + (b.liten ? 0 : 1);
  g.drawImage(c, x, y); if (b.hatt) g.drawImage(BJ.morrisslev.S.sta[p.rikt < 0 ? 1 : 0], 0, 0, 20, 7, x, y - 5 + (p.ducka ? 12 : 0), 20, 7);
}

/* ---------- fiender ---------- */
const sp = (g, c, x, y) => g.drawImage(c, Math.round(x), Math.round(y));
function ritaFiende(g, e, kx, ky, W, f) {
  const x = e.x - kx, y = e.y - ky, a = ART[e.t], v = e.rikt < 0 ? 'v' : 'h', st = (e.tid >> 3) & 1; let s;
  const fig = (n, dx, dy) => { let c = SP[n][v]; if (e.lage === 'bort') { g.save(); g.translate(Math.round(x + e.w / 2), Math.round(y + e.h / 2)); g.scale(1, -1); g.drawImage(c, -Math.round(c.width / 2), -Math.round(c.height / 2)); g.restore(); } else sp(g, c, x + e.w / 2 - c.width / 2 + (dx || 0), y + e.h - c.height + (dy || 0)); };
  switch (e.t) {
    case 'klump': return e.lage === 'platt' ? fig('klumpplatt') : fig(st ? 'klump1' : 'klump2', 0, 1);
    case 'sugga': return fig(st ? 'sugga1' : 'sugga2', 0, 3);
    case 'sugga2': return fig(st ? 'sugga1r' : 'sugga2r', 0, 3);
    case 'boll': { const l = e.n2 ? SP.bollrv : SP.bollv, c = Math.abs(e.vx) > .1 ? l[(e.tid >> 1) % 8 * (e.vx > 0 ? 1 : 1)] : l[0], sk = e.tt > 330 ? Math.sin(e.tt) * 1.2 : 0; return sp(g, e.vx < 0 ? l[7 - (e.tid >> 1) % 8] : c, x + e.w / 2 - c.width / 2 + sk + 1, y + e.h - c.height / 2 - 6.5); }
    case 'igelkott': return fig(st ? 'igel1' : 'igel2', 0, 3);
    case 'mygg': return fig((e.tid >> 1) & 1 ? 'mygg1' : 'mygg2');
    case 'al': { const c = SP[(e.tid >> 4) & 1 ? 'al1' : 'al2'].v; if (e.lage === 'gomd') return; if (e.d.ner) { g.save(); g.translate(Math.round(x), Math.round(y + 22)); g.scale(1, -1); g.drawImage(c, 0, 0); g.restore(); } else if (e.lage === 'bort') return fig('al1'); else sp(g, c, x, y); return; }
    case 'ekorre': return fig(e.tt > 0 ? 'ekorre2' : 'ekorre1');
    case 'skata': return fig((e.tid >> 2) & 1 ? 'skata1' : 'skata2');
    case 'gadda': return fig((e.tid >> 3) & 1 || e.lage === 'hugg' ? 'gadda2' : 'gadda1');
    case 'manet': return fig(e.n1 > 0 ? 'manet1' : 'manet2');
    case 'krafta': return fig(e.lage === 'rygg' ? 'kraftarygg' : st && e.vx ? 'krafta1' : 'krafta2', e.lage === 'rygg' && e.tt > 170 ? Math.sin(e.tt) : 0);
    case 'lammel': return fig(e.lage === 'arg' ? ((e.tid >> 2) & 1 ? 'lammel1' : 'lammel2') : 'lammel2', 0, 1);
    case 'lax': { const c = SP.laxv[(Math.round((Math.atan2(e.vy, e.vx || .01) + Math.PI) / (Math.PI * 2) * 16) + 32) % 16]; return sp(g, c, x + e.w / 2 - c.width / 2, y + e.h / 2 - c.height / 2); }
    case 'kork': return fig('kork1');
    case 'kanon': { const r = (e.d.rikt || (W.p.x < e.x ? -1 : 1)) < 0 ? 'v' : 'h', k = e.tt > 0 ? (r === 'v' ? 2 : -2) : 0; return sp(g, SP.kanon[r], x + k, y); }
    case 'bubbla': if (e.lage === 'gomd') return; if (e.vy > 0) { g.save(); g.translate(Math.round(x), Math.round(y + 12)); g.scale(1, -1); g.drawImage(SP.bubbla.v, 0, 0); g.restore(); } else sp(g, SP.bubbla.v, x, y); return;
    case 'istapp': return sp(g, SP.istapp, x + (e.lage === 'darr' ? Math.sin(e.tt * 2) : 0), y);
    case 'snoboll': { const c = SP.snov[((e.tid >> 2) * (e.vx > 0 ? 1 : 7)) % 8]; return sp(g, c, x + 10 - c.width / 2, y + 11 - c.height / 2); }
    case 'visp': return ritaVisp(g, e, kx, ky);
    case 'kotte': return sp(g, SP.kottev[(e.tid >> 2) % 4], x - 2, y - 2);
    case 'sten': return sp(g, SP.stenv[(e.tid >> 2) % 4], x - 2, y - 2);
    case 'bulle': return sp(g, SP.bullev[(e.tid >> 2) % 4], x - 2, y - 2);
    case 'flinga': case 'klick': case 'burr': return sp(g, SP[e.t], x, y);
    case 'vag': { const h = 15 + Math.round(Math.sin(e.tid * .3) * 2); for (let i = 0; i < 16; i++) { const j = Math.round(h * Math.sin((i + .5) / 16 * Math.PI)); g.fillStyle = PAL.k; g.fillRect(Math.round(x) - 1 + i, Math.round(y) + 14 - j - 1, 1, j + 1); g.fillStyle = i < 5 ? '#fff6dc' : i < 11 ? PAL.x : PAL.X; g.fillRect(Math.round(x) - 1 + i, Math.round(y) + 14 - j, 1, j); } return; }
    case 'honung': return sp(g, SP.honung, x - .5, y);
    case 'slev': return sp(g, SP.slev, x - .5, y);
    case 'liv': return sp(g, SP.liv, x, y);
    case 'stjarna': return sp(g, SP[(f >> 2) & 1 ? 'stjarna1' : 'stjarna2'], x, y);
    case 'skatt': { const c = SP['by' + W.bana.varld]; glans(g, x + 11, y + 9, f); return sp(g, c, x + 11 - c.width / 2, y + 18 - c.height); }
    case 'havre': case 'manna': case 'rag': case 'greve': return ritaBoss(g, e, x, y, W, f);
  }
}
function glans(g, x, y, f) { g.save(); g.translate(Math.round(x), Math.round(y)); g.rotate(f * .01); g.fillStyle = 'rgba(255,240,170,.35)'; for (let i = 0; i < 8; i++) { g.rotate(Math.PI / 4); g.beginPath(); g.moveTo(0, 0); g.lineTo(40, -6); g.lineTo(40, 6); g.fill(); } g.restore(); }
function ritaVisp(g, e, kx, ky) { // visp av grantopp, precis som gamla tiders
  const cx = e.d.x + 8 - kx, cy = e.d.y + 8 - ky, n = e.d.langd;
  for (let arm = 0; arm < (e.d.armar || 1); arm++) {
    const v = e.v + arm * Math.PI * 2 / (e.d.armar || 1), c = Math.cos(v), s = Math.sin(v);
    for (const [t, f] of [[5, PAL.k], [3, PAL.A]]) { g.fillStyle = f; for (let r = 4; r < n; r += 1.5) g.fillRect(Math.round(cx + c * r - t / 2), Math.round(cy + s * r - t / 2), t, t); }
    g.fillStyle = PAL.a; for (let r = 4; r < n; r += 2) g.fillRect(Math.round(cx + c * r - 1), Math.round(cy + s * r - 1), 1, 1);
    for (const [q, l] of [[n - 3, 8], [n - 10, 9]]) for (let k = -2; k <= 2; k++) { if (!k) continue; const w = v + k * .62; for (const [t, f] of [[3, PAL.k], [1, '#e8c27a']]) { g.fillStyle = f; for (let r = 0; r < l; r++) g.fillRect(Math.round(cx + c * q + Math.cos(w) * r - t / 2), Math.round(cy + s * q + Math.sin(w) * r - t / 2), t, t); } }
    cirkel(g, cx + c * n, cy + s * n, 4, PAL.k); cirkel(g, cx + c * n, cy + s * n, 3, '#efe2c4');
  }
  cirkel(g, cx, cy, 5, PAL.k); cirkel(g, cx, cy, 3, PAL.y);
}

/* ---------- bossarna: levande gröt ---------- */
const GROT = { havre: ['#f0e0bb', '#d3b987', '#a5895d', '#fff7e0'], manna: ['#fff6e6', '#ecd9c2', '#c9ad98', '#ffffff'], rag: ['#a9805f', '#86614a', '#5f4337', '#cda482'], greve: ['#d9d4d8', '#b4abb8', '#83798f', '#f5f2f5'] };
export function grotkropp(g, x, y, w, h, f, t, vobb = 1, klam = 0) { // en dallrande klump, rad för rad
  x = Math.round(x); y = Math.round(y); h = Math.round(h * (1 - klam)); w = Math.round(w * (1 + klam * .6)); const cx = x + w / 2;
  for (let pass = 0; pass < 2; pass++) for (let j = pass ? 0 : -1; j <= (pass ? h - 1 : h); j++) {
    const u = Math.max(0, Math.min(1, j / h)), b = w / 2 * Math.pow(Math.min(1, u * 1.9 + .1), .48) * (.93 + .07 * u) + Math.sin(j * .33 + t * .16) * 1.4 * vobb + (u > .9 ? 1 : 0);
    if (!pass) { g.fillStyle = PAL.k; g.fillRect(Math.round(cx - b) - 1, y + j, Math.round(b * 2) + 2, 1); }
    else { const a = Math.round(cx - b), n = Math.round(b * 2); g.fillStyle = f[u > .84 ? 2 : 0]; g.fillRect(a, y + j, n, 1); if (u <= .84) { const s = Math.round(n * (.2 + u * .12)); g.fillStyle = f[1]; g.fillRect(a + n - s, y + j, s, 1); g.fillStyle = f[2]; g.fillRect(a + n - 2, y + j, 2, 1); if (u > .07 && u < .4) { g.fillStyle = f[3]; g.fillRect(a + Math.round(n * .16), y + j, Math.round(n * .14 * (1 - Math.abs(u - .22) * 4)) + 1, 1); } } }
  }
}
function oga(g, x, y, r, arg, blink, titt) { x = Math.round(x); y = Math.round(y); if (blink) { g.fillStyle = PAL.k; g.fillRect(x - 3, y, 6, 2); return; } g.fillStyle = PAL.k; g.fillRect(x - 3, y - 4, 7, 9); g.fillStyle = PAL.w; g.fillRect(x - 2, y - 3, 5, 7); g.fillStyle = PAL.k; g.fillRect(x - 1 + titt, y - 1, 3, 4); g.fillStyle = PAL.w; g.fillRect(x + titt, y - 1, 1, 1); if (arg) { g.fillStyle = PAL.k; for (let i = 0; i < 9; i++) g.fillRect(x - 4 + i, y - 6 + Math.round((r > 0 ? 8 - i : i) * .35), 1, 2); } }
export function ritaBoss(g, e, x, y, W, f) {
  const blink = e.skydd > 0 && f % 6 < 3; if (e.lage === 'bort' && f % 4 < 2) { g.globalAlpha = .7; }
  const G = blink ? ['#ffffff', '#ffd0c0', '#ff9a80', '#ffffff'] : GROT[e.t], r = e.rikt, t = e.tid, luft = !e.mark && Math.abs(e.vy) > .4, titt = r < 0 ? -1 : 1, m = x + e.w / 2;
  if (e.t === 'havre') {
    const k = e.lage === 'vila' ? Math.max(0, .16 - e.tt * .008) + (e.tt > 34 ? .1 : 0) : -.06; const hh = e.h * (1 - k), ty = y + e.h - hh; grotkropp(g, x - 1, y, e.w + 2, e.h, G, t, 1, k > 0 ? k : 0); const yy = Math.round(k > 0 ? y + 0 : y);
    const b = k > 0 ? e.h * k : 0; g.save(); g.translate(0, Math.round(0)); oga(g, m - 7 + r * 3, y + 12 - b * .4, 1, 1, blink, titt); oga(g, m + 6 + r * 3, y + 12 - b * .4, -1, 1, blink, titt);
    g.fillStyle = PAL.k; g.fillRect(Math.round(m - 5 + r * 3), Math.round(y + 19 - b * .5), 11, luft ? 6 : 3); if (luft) { g.fillStyle = PAL.P; g.fillRect(Math.round(m - 4 + r * 3), Math.round(y + 22 - b * .5), 9, 2); }
    // halmhatt med ax
    const hx = Math.round(m), hy = Math.round(y - 1); g.fillStyle = PAL.k; g.fillRect(hx - 17, hy, 35, 5); g.fillRect(hx - 9, hy - 8, 19, 9); g.fillStyle = '#f2cf6a'; g.fillRect(hx - 16, hy + 1, 33, 3); g.fillRect(hx - 8, hy - 7, 17, 8); g.fillStyle = '#d5a23c'; for (let i = -15; i < 16; i += 4) g.fillRect(hx + i, hy + 3, 2, 1); g.fillStyle = '#b83a2e'; g.fillRect(hx - 8, hy - 2, 17, 3); g.fillStyle = PAL.k; g.fillRect(hx + 6, hy - 15, 3, 13); g.fillStyle = '#e8c27a'; for (let i = 0; i < 4; i++) { g.fillRect(hx + 4, hy - 15 + i * 3, 2, 2); g.fillRect(hx + 9, hy - 14 + i * 3, 2, 2); } g.restore();
  } else if (e.t === 'manna') {
    const s = e.w / 36, k = e.mark ? .2 * (1 - Math.min(1, e.tt / 12)) + (e.tt > 14 ? .1 : 0) : 0; grotkropp(g, x - 1, y, e.w + 2, e.h, G, t * 1.4, 1.2 * s, 0); // röd saftsås och ett körsbär
    g.fillStyle = blink ? '#ffffff' : '#c8263a'; const bw = Math.round(e.w * .62); g.fillRect(Math.round(m - bw / 2), Math.round(y + 1), bw, Math.round(4 * s) + 1); for (let i = 0; i < 5; i++) { const l = Math.round((4 + hash(i, 3) * 9) * s); g.fillRect(Math.round(m - bw / 2 + i * bw / 4.6), Math.round(y + 3), Math.max(2, Math.round(4 * s)), l); }
    g.fillStyle = '#ff7f8f'; g.fillRect(Math.round(m - bw * .3), Math.round(y + 2), Math.round(4 * s) + 1, 1); cirkel(g, m, y - 3 * s, Math.max(2, Math.round(4 * s)), PAL.k); cirkel(g, m, y - 3 * s, Math.max(1, Math.round(4 * s) - 1), '#e0304a');
    if (s > .6) { oga(g, m - 7 * s + r * 2, y + 17 * s, 1, 0, blink, titt); oga(g, m + 7 * s + r * 2, y + 17 * s, -1, 0, blink, titt); g.fillStyle = PAL.k; g.fillRect(Math.round(m - 10 * s + r * 2), Math.round(y + 11 * s), 3, 1); g.fillRect(Math.round(m + 9 * s + r * 2), Math.round(y + 11 * s), 3, 1); } else { g.fillStyle = PAL.k; g.fillRect(Math.round(m - 4 + r), Math.round(y + 5), 2, 3); g.fillRect(Math.round(m + 3 + r), Math.round(y + 5), 2, 3); }
    g.fillStyle = '#e0304a'; g.fillRect(Math.round(m - 3 * s + r * 2), Math.round(y + 24 * s), Math.max(2, Math.round(7 * s)), Math.max(1, Math.round(3 * s))); g.fillStyle = 'rgba(243,147,166,.8)'; g.fillRect(Math.round(m - 13 * s), Math.round(y + 21 * s), Math.round(4 * s), Math.round(2 * s) + 1); g.fillRect(Math.round(m + 10 * s), Math.round(y + 21 * s), Math.round(4 * s), Math.round(2 * s) + 1);
  } else if (e.t === 'rag') {
    const yr = e.lage === 'yr', rus = e.lage === 'rusa', sk = e.lage === 'sikta' && e.tt > 25 ? Math.sin(e.tt * 1.7) * 1.3 : 0; x += sk; grotkropp(g, x - 1, y + 3, e.w + 2, e.h - 3, G, rus ? t * 3 : t, 1, 0); const mm = x + e.w / 2, hy = Math.round(y);
    if (yr) { for (const q of [-7, 7]) { g.fillStyle = PAL.k; const a = Math.round(mm + q), b = hy + 14; for (let i = -2; i <= 2; i++) { g.fillRect(a + i, b + i, 1, 1); g.fillRect(a + i, b - i, 1, 1); } } } else { oga(g, mm - 6 + r * 4, hy + 14, 1, 1, blink, titt); oga(g, mm + 7 + r * 4, hy + 14, -1, 1, blink, titt); }
    g.fillStyle = PAL.k; g.fillRect(Math.round(mm - 7 + r * 4), hy + 21, 15, yr ? 3 : 5); if (!yr) { g.fillStyle = PAL.w; for (let i = 0; i < 4; i++) g.fillRect(Math.round(mm - 5 + r * 4 + i * 3), hy + 22, 2, 3); }
    g.fillStyle = PAL.k; g.fillRect(Math.round(mm - 14), hy + 27, 28, 9); g.fillStyle = '#ffffff'; g.fillRect(Math.round(mm - 14), hy + 28, 28, 7); g.fillStyle = '#4b8fba'; for (let i = 0; i < 28; i += 7) g.fillRect(Math.round(mm - 14 + i), hy + 28, 3, 7); // handduk
    if (!yr) { g.fillStyle = PAL.k; g.fillRect(Math.round(mm - 16), hy - 3, 33, 6); g.fillRect(Math.round(mm + (r < 0 ? 15 : -30)), hy - 2, 16, 4); g.fillStyle = '#5a6679'; g.fillRect(Math.round(mm - 15), hy - 2, 31, 4); g.fillStyle = '#8f9cab'; g.fillRect(Math.round(mm - 15), hy - 2, 31, 1); g.fillStyle = PAL.e; g.fillRect(Math.round(mm + (r < 0 ? 16 : -29)), hy - 1, 14, 2); }
    else for (let i = 0; i < 3; i++) { const a = e.tt * .12 + i * 2.09, q = SP.stjarna1; g.drawImage(q, 0, 0, 14, 14, Math.round(mm + Math.cos(a) * 16 - 4), Math.round(hy - 5 + Math.sin(a) * 4 - 4), 9, 9); }
  } else {
    const fas = e.n2 || 1, k = e.lage === 'vila' ? Math.max(0, .14 - e.tt * .008) : 0; const rod = fas === 3 && !blink ? ['#e8b8b0', '#c98a88', '#94596a', '#ffe0d8'] : G;
    if (fas === 1) { // grytan han flyger i
      const gy = Math.round(y + 20); grotkropp(g, x + 3, y - 4, e.w - 6, 40, rod, t, 1); g.fillStyle = PAL.k; g.fillRect(Math.round(x - 5), gy, e.w + 10, 4); g.fillRect(Math.round(x - 2), gy + 2, e.w + 4, 16); g.fillRect(Math.round(x + 3), gy + 17, e.w - 6, 4); g.fillStyle = '#5a6679'; g.fillRect(Math.round(x - 4), gy + 1, e.w + 8, 2); g.fillStyle = '#3f4a5e'; g.fillRect(Math.round(x - 1), gy + 4, e.w + 2, 13); g.fillRect(Math.round(x + 4), gy + 17, e.w - 8, 3); g.fillStyle = '#8f9cab'; g.fillRect(Math.round(x + 2), gy + 5, 4, 10);
      for (let i = 0; i < 3; i++) { const h = 5 + ((f >> 2) + i * 3) % 6; g.fillStyle = '#f9cb3c'; g.fillRect(Math.round(x + 9 + i * 9), gy + 21, 5, h); g.fillStyle = '#ef8b2c'; g.fillRect(Math.round(x + 10 + i * 9), gy + 21, 3, h + 2); }
    } else grotkropp(g, x - 1, y, e.w + 2, e.h, rod, fas === 3 ? t * 1.6 : t, 1.2, k);
    const oy = fas === 1 ? y + 6 : y + 14; oga(g, m - 8 + r * 3, oy, 1, 1, blink, titt); oga(g, m + 8 + r * 3, oy, -1, 1, blink, titt); g.strokeStyle = '#f9cb3c'; g.lineWidth = 1; g.strokeRect(Math.round(m + 3 + r * 3) + .5, Math.round(oy - 6) + .5, 10, 12); g.fillStyle = '#f9cb3c'; g.fillRect(Math.round(m + 13 + r * 3), Math.round(oy + 5), 1, 9); // monokel
    g.fillStyle = PAL.k; const my = Math.round(oy + 9); g.fillRect(Math.round(m - 9 + r * 3), my, 19, 3); g.fillRect(Math.round(m - 12 + r * 3), my - 2, 4, 3); g.fillRect(Math.round(m + 9 + r * 3), my - 2, 4, 3); if (fas > 1) { g.fillRect(Math.round(m - 6 + r * 3), my + 5, 13, luft ? 7 : 4); g.fillStyle = PAL.w; g.fillRect(Math.round(m - 4 + r * 3), my + 5, 3, 2); g.fillRect(Math.round(m + 2 + r * 3), my + 5, 3, 2); }
    const hy = Math.round(fas === 1 ? y - 8 : y - 3), hx = Math.round(m); g.fillStyle = PAL.k; g.fillRect(hx - 17, hy, 34, 5); g.fillRect(hx - 11, hy - 18, 22, 19); g.fillStyle = '#4d2f7c'; g.fillRect(hx - 16, hy + 1, 32, 3); g.fillRect(hx - 10, hy - 17, 20, 17); g.fillStyle = '#8457b8'; g.fillRect(hx - 10, hy - 17, 4, 17); g.fillRect(hx - 16, hy + 1, 32, 1); g.fillStyle = '#f9cb3c'; g.fillRect(hx - 10, hy - 5, 20, 4); // hög hatt
  }
  g.globalAlpha = 1;
}

/* ---------- rutor som ändras ---------- */
function ritaRutor(g, W, R, d, kx, ky, f) {
  const x0 = Math.floor(kx / 16), x1 = Math.floor((kx + VB) / 16), y0 = Math.floor(ky / 16), y1 = Math.floor((ky + VH) / 16), v = d.barvarld || W.bana.varld;
  const guppa = {}; for (const s of R.stotar) guppa[s.i] = Math.round(Math.sin(s.t / 14 * Math.PI) * 6);
  for (let cy = Math.max(0, y0); cy <= Math.min(R.h - 1, y1); cy++) for (let cx = Math.max(0, x0); cx <= Math.min(R.b - 1, x1); cx++) {
    const i = cy * R.b + cx, t = R.rutor[i]; if (!t || t === T.MARK || t === T.BLOCK || t === T.ROR || t === T.GREN || t === T.IS || t === T.VAGG || t === T.DOLD || t === T.TAGG) continue;
    const x = cx * 16 - kx, y = cy * 16 - ky - (guppa[i] || 0);
    if (t === T.BAR) { const u = (f + cx * 7) % 140; g.drawImage(SP['bar' + v], x + 2, y + 2 + Math.round(Math.sin(f * .06 + cx * .7) * 1)); if (u < 10) { g.fillStyle = '#ffffff'; const a = x + 5, b = y + 5; g.fillRect(a - (u >> 2), b, 1 + (u >> 2) * 2, 1); g.fillRect(a, b - (u >> 2), 1, 1 + (u >> 2) * 2); } }
    else if (t === T.BURK) { g.drawImage(SP['burk' + v], x, y); const u = (f + cx * 5) % 150; if (u < 16) { g.fillStyle = 'rgba(255,255,255,.55)'; for (let j = 0; j < 10; j++) { const a = u - 2 + j * -.5 + 3; if (a > 1 && a < 13) g.fillRect(x + a, y + 5 + j, 2, 1); } } }
    else if (t === T.KNACKE) g.drawImage(SP.knacke, x, y);
    else if (t === T.TOM) g.drawImage(SP.tom, x, y);
    else if (t === T.GELE) { const s = W.geleT && W.geleI === i ? Math.max(0, 14 - (f - W.geleT)) : 0, k = s > 7 ? 5 : s > 0 ? -2 : Math.round(Math.sin(f * .09 + cx) * .6); g.drawImage(SP.gele, 0, 0, 16, 16, x - (k > 0 ? 1 : 0), y + k, 16 + (k > 0 ? 2 : 0), 16 - k); }
    else if (t === T.GALLER) g.drawImage(SP.galler, x, y);
    else if (t === T.BAND_H || t === T.BAND_V) { const o = Math.floor(f * .75) % 8, r = t === T.BAND_H ? 1 : -1; g.fillStyle = PAL.k; g.fillRect(x, y, 16, 9); g.fillStyle = '#5a6679'; g.fillRect(x, y + 1, 16, 3); g.fillStyle = '#8f9cab'; g.fillRect(x, y + 1, 16, 1); g.fillStyle = PAL.y; for (let k = -8; k < 24; k += 8) { const a = x + k + (r > 0 ? o : 8 - o); for (let j = 0; j < 3; j++) { const b = a + (r > 0 ? j : -j); if (b >= x && b < x + 16) g.fillRect(b, y + 1 + j, 2 > x + 16 - b ? x + 16 - b : 2, 1); } } g.fillStyle = '#5a6679'; g.fillRect(x + 1 + (cx & 1) * 0, y + 5, 6, 3); g.fillRect(x + 9, y + 5, 6, 3); g.fillStyle = PAL.k; const q = (f >> 3) & 1; g.fillRect(x + 3 + q, y + 6, 1, 1); g.fillRect(x + 11 + q, y + 6, 1, 1); }
    else if (t === T.GROT) grotruta(g, x, y, cx * 16, cy > 0 && R.rutor[i - R.b] !== T.GROT, f);
  }
}
export function grotruta(g, x, y, wx, yta, f) {
  g.fillStyle = '#d9c59c'; g.fillRect(x, y + (yta ? 7 : 0), 16, yta ? 9 : 16);
  if (yta) for (let i = 0; i < 16; i += 2) { const h = Math.round(Math.sin((wx + i) * .16 + f * .05) * 1.6 + Math.sin((wx + i) * .37 - f * .03) * 1.1); g.fillStyle = '#7d6547'; g.fillRect(x + i, y + 3 + h, 2, 1); g.fillStyle = '#fff6dc'; g.fillRect(x + i, y + 4 + h, 2, 2); g.fillStyle = '#efe0bc'; g.fillRect(x + i, y + 6 + h, 2, 12 - h - 6 + 2); }
  const b = Math.floor(wx / 16), u = (f + b * 47) % 170, r = u < 60 ? 1 + (u >> 4) : 0; if (r) { g.fillStyle = '#c4ae84'; g.fillRect(x + 6 - r, y + 13 - (u >> 3), r * 2, r * 2); g.fillStyle = '#fff6dc'; g.fillRect(x + 6 - r, y + 13 - (u >> 3), r, 1); }
}

/* ---------- rörlig dekor ---------- */
function hjul(g, x, y, r, tand, v, f) { g.save(); g.translate(Math.round(x), Math.round(y)); g.rotate(v); g.fillStyle = f[0]; for (let i = 0; i < tand; i++) { g.rotate(Math.PI * 2 / tand); g.fillRect(r - 3, -3, 8, 6); } g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.fillStyle = f[1]; g.beginPath(); g.arc(0, 0, r - 5, 0, 7); g.fill(); g.fillStyle = f[0]; for (let i = 0; i < 4; i++) { g.rotate(Math.PI / 4); g.fillRect(-r + 3, -2, r * 2 - 6, 4); } g.beginPath(); g.arc(0, 0, 6, 0, 7); g.fill(); g.restore(); }
function ritaRorlig(g, W, d, kx, ky, f) {
  for (const k of d.dekor) {
    const x = k.x * 16 - kx, y = k.y * 16 - ky; if (x < -140 || x > VB + 140) continue;
    if (k.t === 'kugghjul') { hjul(g, x + 20, y + 12, 26, 12, f * .008, ['#2c1b22', '#4a333b']); hjul(g, x + 57, y + 32, 16, 8, -f * .012 + .2, ['#2c1b22', '#4a333b']); }
    else if (k.t === 'kvarnhjul') { g.strokeStyle = '#2a1a1e'; g.lineWidth = 7; g.beginPath(); g.arc(Math.round(x), Math.round(y), 59, 0, 7); g.stroke(); g.strokeStyle = '#8a5733'; g.lineWidth = 4; g.beginPath(); g.arc(Math.round(x), Math.round(y), 59, 0, 7); g.stroke(); g.save(); g.translate(Math.round(x), Math.round(y)); g.rotate(f / 460 * Math.PI * 2); for (let i = 0; i < 4; i++) { g.rotate(Math.PI / 4); g.fillStyle = '#2a1a1e'; g.fillRect(-58, -4, 116, 8); g.fillStyle = '#a5713f'; g.fillRect(-57, -2, 114, 4); } g.restore(); cirkel(g, x, y, 10, '#2a1a1e'); cirkel(g, x, y, 7, '#d59f5c'); }
    else if (k.t === 'fyrlampa') { const v = f * .02; g.save(); g.translate(Math.round(x + 8), Math.round(y)); for (const o of [0, Math.PI]) { g.fillStyle = 'rgba(255,236,150,.16)'; const c = Math.cos(v + o); g.beginPath(); g.moveTo(0, 0); g.lineTo(c * 260, -44); g.lineTo(c * 260, 44); g.fill(); } g.restore(); cirkel(g, x + 8, y, 15, PAL.k); cirkel(g, x + 8, y, 13, '#f9cb3c'); cirkel(g, x + 8, y, 8, '#fff6d0'); g.fillStyle = PAL.k; g.fillRect(x - 6, y + 14, 28, 6); g.fillStyle = PAL.s; g.fillRect(x - 5, y + 15, 26, 4); }
    else if (k.t === 'lykta') { g.fillStyle = PAL.k; g.fillRect(x + 6, y - 44, 4, 44); g.fillRect(x + 1, y - 58, 14, 15); g.fillStyle = f % 97 < 4 ? '#f2a24a' : '#ffd873'; g.fillRect(x + 3, y - 56, 10, 11); g.fillStyle = '#fff6d0'; g.fillRect(x + 6, y - 53, 4, 6); g.fillStyle = PAL.k; g.fillRect(x, y - 60, 16, 3); g.fillRect(x + 5, y - 63, 6, 4); g.fillStyle = 'rgba(255,216,115,.13)'; g.beginPath(); g.arc(x + 8, y - 50, 26, 0, 7); g.fill(); }
  }
  for (const v of d.vajrar) { g.strokeStyle = '#28355c'; g.lineWidth = 1; g.beginPath(); g.moveTo(v.x0 * 16 - kx, v.y0 * 16 - ky + .5); g.lineTo(v.x1 * 16 - kx, v.y1 * 16 - ky + .5); g.stroke(); }
}
function lagereld(g, x, y, pa, f) { // eldstad som tänds när Morris passerar
  g.fillStyle = PAL.k; g.fillRect(x - 3, y - 5, 22, 5); g.fillStyle = PAL.G; for (const i of [-2, 4, 10, 15]) g.fillRect(x + i, y - 4, 4, 3); g.fillStyle = PAL.k; g.fillRect(x + 1, y - 10, 14, 6); g.fillStyle = PAL.e; g.fillRect(x + 2, y - 9, 12, 2); g.fillStyle = PAL.b; g.fillRect(x + 3, y - 6, 10, 2);
  if (pa) { g.fillStyle = 'rgba(255,190,90,.16)'; g.beginPath(); g.arc(x + 8, y - 12, 26 + Math.sin(f * .2) * 2, 0, 7); g.fill(); for (let i = 0; i < 6; i++) { const h = 9 + ((f >> 2) * (i * 3 + 5) + i * 7) % 10; g.fillStyle = '#d8372f'; g.fillRect(x + 1 + i * 2.3, y - 8 - h, 3, h); } for (let i = 0; i < 4; i++) { const h = 6 + ((f >> 2) * (i * 5 + 3) + i * 3) % 9; g.fillStyle = '#ef8b2c'; g.fillRect(x + 3 + i * 2.6, y - 8 - h, 3, h); } for (let i = 0; i < 2; i++) { const h = 4 + ((f >> 2) * (i * 3 + 7)) % 6; g.fillStyle = '#fff0a0'; g.fillRect(x + 5 + i * 3, y - 8 - h, 2, h); } }
  // liten gryta på krok
  g.fillStyle = PAL.k; g.fillRect(x - 4, y - 32, 2, 32); g.fillRect(x + 18, y - 32, 2, 32); g.fillRect(x - 4, y - 33, 24, 2); g.fillRect(x + 7, y - 31, 2, 5); g.fillRect(x + 1, y - 27, 14, 9); g.fillStyle = pa ? PAL.S : PAL.G; g.fillRect(x + 2, y - 26, 12, 2); g.fillStyle = pa ? PAL.s : '#3f4a5e'; g.fillRect(x + 2, y - 24, 12, 5);
}
function klocktorn(g, W, k, kx, ky, f) {
  const x = k.x * 16 + 8 - kx, top = (k.y - k.hojd) * 16 - ky, fot = k.y * 16 - ky, p = W.p, drar = p.lage === 'klocka', s = W.klangT ? Math.max(0, 1 - (f - W.klangT) / 130) : 0, v = Math.sin((f - (W.klangT || 0)) * .14) * .7 * s;
  g.save(); g.translate(Math.round(x), Math.round(top - 13)); g.rotate(v); g.drawImage(SP.klocka, -9, 0); g.fillStyle = PAL.k; g.fillRect(-2 - Math.round(v * 6), 15, 4, 4); g.restore();
  const y1 = drar ? Math.min(fot - 6, p.y - ky + 6) : fot - 22; g.fillStyle = PAL.k; g.fillRect(Math.round(x - 1), Math.round(top + 4), 3, Math.round(y1 - top - 4)); g.fillStyle = '#efe2c4'; for (let y = top + 5; y < y1; y += 2) g.fillRect(Math.round(x + ((y >> 1) & 1 ? 0 : 0)), Math.round(y), 1, 1); g.fillStyle = PAL.k; g.fillRect(Math.round(x - 3), Math.round(y1), 7, 7); g.fillStyle = PAL.r; g.fillRect(Math.round(x - 2), Math.round(y1 + 1), 5, 5);
}

/* ---------- hela bilden ---------- */
export function ritaVarld(g, W, part, f, doris) {
  const R = W.R, d = R.d, G = forbered(d), sk = W.skak > 0 ? Math.round((Math.random() - .5) * Math.min(6, W.skak * .5)) : 0, kx = Math.round(W.kx) + (W.skak > 0 ? Math.round((Math.random() - .5) * 3) : 0), ky = Math.round(W.ky) + sk, p = W.p, mh = d.h * 16 - VH;
  ritaBakgrund(g, G.bg, kx, ky, f, mh);
  if (d.vatten !== undefined && d.tema !== 'vatten') { // djupet bakom bryggorna
    const y = Math.round(d.vatten - ky), kv = d.tema === 'kustkvall', fa = kv ? ['#5d4c86', '#4b3f78', '#3a3368', '#2c2857'] : ['#3f97b4', '#2f83a6', '#226e95', '#1a5a82'];
    for (let i = 0; i < 4; i++) { const a = y + i * 22; if (a < VH) { g.fillStyle = fa[i]; g.fillRect(0, Math.max(0, a), VB, i === 3 ? VH : 22); for (let x = i & 1; x < VB && i < 3; x += 4) g.fillRect(x, a + 22, 2, 1); } }
  }
  ritaRorlig(g, W, d, kx, ky, f);
  bitar(g, G.bak, kx, ky);
  if (d.klocka) klocktorn(g, W, d.klocka, kx, ky, f);
  for (const e of d.eldar) lagereld(g, e.x * 16 - kx, e.y * 16 - ky, W.kontroll && W.kontroll.nr >= e.nr, f);
  if (d.strommar.length) { g.fillStyle = 'rgba(200,245,255,.5)'; for (const s of d.strommar) for (let i = 0; i < 14; i++) { const w = s.x1 - s.x0, h = s.y1 - s.y0, lx = s.fx ? ((hash(i, 1) * w + f * Math.sign(s.fx) * (1.5 + hash(i, 2) * 2)) % w + w) % w : hash(i, 1) * w, ly = s.fy ? ((hash(i, 3) * h + f * Math.sign(s.fy) * (1.5 + hash(i, 2) * 2)) % h + h) % h : hash(i, 3) * h; g.fillRect(Math.round(s.x0 + lx - kx), Math.round(s.y0 + ly - ky), s.fx ? 9 : 1, s.fx ? 1 : 9); } }
  part.rita(g, kx, ky, true);

  // sådant som sticker upp ur rör och burkar ritas bakom dem
  for (const e of R.ents) if (e.aktiv && (e.t === 'al' && e.lage !== 'bort' || e.lage === 'upp' && ART[e.t].fynd)) ritaFiende(g, e, kx, ky, W, f);
  if (p.lage === 'ror' || p.lage === 'rorut') ritaMorris(g, p, kx, ky, f, doris);
  for (const e of R.ents) if (e.aktiv && e.t === 'bubbla') ritaFiende(g, e, kx, ky, W, f);
  ritaRutor(g, W, R, d, kx, ky, f);
  bitar(g, G.fram, kx, ky); ritaBand(g, R, kx, ky, f); bitar(g, G.ror, kx, ky);
  for (const a of d.anga) { const x = a.x - kx, y = a.y1 - ky; g.fillStyle = PAL.k; if (d.tema !== 'tak' ) { g.fillRect(x, y - 2, a.w, 3); g.fillStyle = PAL.g; for (let i = 2; i < a.w - 2; i += 5) g.fillRect(x + i, y - 1, 3, 1); } }

  // plattformar
  R.plat.forEach((q, i) => {
    const x = Math.round(q.x - kx), y = Math.round(q.y - ky); if (x > VB || x + q.w < 0) return;
    if (q.t === 'stol') { const v = d.vajrar.find(v => q.x / 16 + 1.5 >= v.x0 && q.x / 16 + 1.5 <= v.x1), vy = v ? (v.y0 + (v.y1 - v.y0) * ((q.x + q.w / 2) / 16 - v.x0) / (v.x1 - v.x0)) * 16 - ky : y - 40; g.fillStyle = '#28355c'; g.fillRect(x + q.w / 2 - 1, vy, 3, y - vy); g.fillRect(x + 1, y - 14, 2, 14); g.fillRect(x + q.w - 3, y - 14, 2, 14); g.fillRect(x + 1, y - 15, q.w - 2, 2); g.fillRect(x + q.w / 2 - 5, vy - 3, 11, 4); }
    if (q.t === 'hiss') { g.fillStyle = 'rgba(20,12,26,.55)'; g.fillRect(x + 5, 0, 1, y); g.fillRect(x + q.w - 6, 0, 1, y); }
    if (q.t === 'flotte' && (d.tema === 'kron' || d.tema === 'kustkvall' || d.tema === 'bastu' || d.tema === 'kvarn' || d.tema === 'fyr' || d.tema === 'verk' || d.tema === 'tak' || d.tema === 'kok')) { g.fillStyle = 'rgba(30,18,34,.6)'; g.fillRect(x + 4, y - 26, 1, 26); g.fillRect(x + q.w - 5, y - 26, 1, 26); g.fillRect(x + 4, y - 27, q.w - 8, 1); g.fillRect(x + q.w / 2, 0, 1, Math.max(0, y - 27)); }
    if (q.t === 'vag') { const o = R.plat[q.d.par]; if (q.d.led) { const m = (q.x + o.x + q.w) / 2 - kx, ty = q.d.y - ky - 78; g.fillStyle = PAL.k; g.fillRect(m - 3, ty, 6, VH); g.fillStyle = '#e0a63c'; g.fillRect(m - 2, ty, 2, VH); const a = x + q.w / 2, b = o.x - kx + q.w / 2, l = (q.y - q.d.y) * .28; g.strokeStyle = PAL.k; g.lineWidth = 5; g.beginPath(); g.moveTo(a, ty + l); g.lineTo(b, ty - l); g.stroke(); g.strokeStyle = '#e0a63c'; g.lineWidth = 3; g.beginPath(); g.moveTo(a, ty + l); g.lineTo(b, ty - l); g.stroke(); cirkel(g, m, ty, 6, PAL.k); cirkel(g, m, ty, 4, '#ffe08a'); q.ty = ty + l; o.ty = ty - l; } g.strokeStyle = PAL.k; g.lineWidth = 1; g.beginPath(); g.moveTo(x + q.w / 2, q.ty || y - 70); g.lineTo(x + 2, y); g.moveTo(x + q.w / 2, q.ty || y - 70); g.lineTo(x + q.w - 2, y); g.stroke(); }
    const b = platta(q.t, d.tema, q.w), sk2 = q.t === 'fall' && q.lage === 1 ? Math.round(Math.sin(q.tid * 1.5)) : 0; g.drawImage(b.c, x + sk2, y);
  });

  for (const e of R.ents) if (e.aktiv && e.t !== 'al' && e.t !== 'bubbla' && !(e.lage === 'upp' && ART[e.t].fynd) || e.aktiv && e.t === 'al' && e.lage === 'bort' || !e.aktiv && e.t === 'kanon' || !e.aktiv && e.t === 'visp') { if (e.x - kx > -90 && e.x - kx < VB + 90) ritaFiende(g, e, kx, ky, W, f); }
  if (p.lage !== 'ror' && p.lage !== 'rorut') ritaMorris(g, p, kx, ky, f, doris);

  // vattnet ligger framför allt annat
  if (d.vatten !== undefined) {
    const y = Math.round(d.vatten - ky);
    if (y < VH) { const djup = d.tema === 'vatten', x0 = djup ? 0 : 0; g.fillStyle = d.tema === 'kustkvall' ? 'rgba(74,52,120,.34)' : djup ? 'rgba(20,90,140,.16)' : 'rgba(28,110,150,.34)'; g.fillRect(x0, Math.max(0, y + 2), VB, VH - y);
      for (let x = 0; x < VB; x += 2) { const w = x + kx, h = Math.round(Math.sin(w * .07 + f * .05) * 1.3 + Math.sin(w * .023 - f * .03) * 1.4); g.fillStyle = 'rgba(255,255,255,.75)'; g.fillRect(x, y + h, 2, 1); g.fillStyle = d.tema === 'kustkvall' ? 'rgba(255,190,140,.5)' : 'rgba(150,225,235,.55)'; g.fillRect(x, y + h + 1, 2, 2); }
      if (djup) { g.fillStyle = 'rgba(200,250,255,.10)'; for (let i = 0; i < 7; i++) { const x = ((i * 71 - kx * .3 + Math.sin(f * .008 + i) * 20) % 480 + 480) % 480 - 40; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 20, y); g.lineTo(x - 26, VH); g.lineTo(x - 70, VH); g.fill(); } } }
  }
  if (R.stig) { const y = Math.round(R.stig - ky); if (y < VH) for (let cx = Math.floor(kx / 16); cx <= Math.floor((kx + VB) / 16); cx++) { grotruta(g, cx * 16 - kx, y - 4, cx * 16, true, f); g.fillStyle = '#d9c59c'; g.fillRect(cx * 16 - kx, y + 10, 16, VH); } }
  part.rita(g, kx, ky, false);
  vader(g, W, d, kx, ky, f);
  // skyltar
  if (p.lage === 'spel') for (const s of d.skyltar) if (Math.abs(p.x + 6 - s.x * 16 - 8) < 34 && Math.abs(p.y + p.h - s.y * 16) < 60 && W.skylttext) { const t = W.skylttext(s.text), x = Math.max(60, Math.min(VB - 60, s.x * 16 + 8 - kx)), y = s.y * 16 - 50 - ky; let b = 0; for (const r of t) b = Math.max(b, r.length); const w = Math.max(...t.map(r => r.length * 5)) + 18, h = t.length * 11 + 9; g.fillStyle = PAL.k; g.fillRect(x - w / 2 - 1, y - h, w + 2, h + 2); g.fillStyle = '#fff6dc'; g.fillRect(x - w / 2, y - h + 1, w, h); g.fillStyle = PAL.k; g.fillRect(x - 3, y + 2, 7, 1); g.fillStyle = '#fff6dc'; g.fillRect(x - 3, y + 1, 7, 1); g.fillRect(x - 2, y + 2, 5, 2); g.fillRect(x - 1, y + 4, 3, 2); t.forEach((r, i) => text(g, r, x, y - h + 7 + i * 11, PAL.k, { kant: '', lage: 'm' })); }
}
function ritaBand(g, R, kx, ky, f) { const x0 = Math.max(0, Math.floor(kx / 16)), x1 = Math.min(R.b - 1, Math.floor((kx + VB) / 16)); for (let cy = Math.max(0, Math.floor(ky / 16)); cy <= Math.min(R.h - 1, Math.floor((ky + VH) / 16)); cy++) for (let cx = x0; cx <= x1; cx++) { const t = R.rutor[cy * R.b + cx]; if (t === T.BAND_H || t === T.BAND_V) { const x = cx * 16 - kx, y = cy * 16 - ky, o = Math.floor(f * .75) % 8, r = t === T.BAND_H ? 1 : -1; g.fillStyle = PAL.k; g.fillRect(x, y, 16, 9); g.fillStyle = '#5a6679'; g.fillRect(x, y + 1, 16, 3); g.fillStyle = '#8f9cab'; g.fillRect(x, y + 1, 16, 1); g.fillStyle = PAL.y; for (let k = -8; k < 24; k += 8) { const a = x + k + (r > 0 ? o : 8 - o); for (let j = 0; j < 3; j++) { const b = a + (r > 0 ? j : -j); if (b >= x && b < x + 15) g.fillRect(b, y + 1 + j, 2, 1); } } g.fillStyle = '#5a6679'; g.fillRect(x + 1, y + 5, 6, 3); g.fillRect(x + 9, y + 5, 6, 3); g.fillStyle = PAL.k; const q = (f >> 3) & 1; g.fillRect(x + 3 + q, y + 6, 1, 1); g.fillRect(x + 11 + q, y + 6, 1, 1); } } }

/* ---------- väder ---------- */
function vader(g, W, d, kx, ky, f) {
  const t = d.tema, prick = (n, fn) => { for (let i = 0; i < n; i++) fn(i); }, mod = (a, m) => ((a % m) + m) % m;
  if (t === 'fjall' || t === 'lift') prick(70, i => { const s = 1 + hash(i, 1), v = W.vind * 3; const x = mod(hash(i, 2) * 440 - kx * s * .5 - f * (.25 + v * -1) * s + Math.sin(f * .02 + i) * 8, 440) - 20, y = mod(hash(i, 3) * 260 + f * .7 * s - ky * s * .5, 260) - 20; g.fillStyle = i % 3 ? '#ffffff' : '#cfe6f7'; g.fillRect(x, y, s > 1.6 ? 2 : 1, s > 1.6 ? 2 : 1); });
  if (d.vind && Math.abs(W.vind) > .15) { g.fillStyle = t === 'tak' ? 'rgba(255,220,190,.4)' : 'rgba(255,255,255,.55)'; prick(16, i => { const x = mod(hash(i, 5) * 520 + f * W.vind * (6 + hash(i, 6) * 5) - kx, 520) - 60; g.fillRect(x, hash(i, 7) * 200 + Math.sin(f * .05 + i) * 3, 24 + hash(i, 8) * 30, 1); }); }
  if (t === 'skog' || t === 'kron') prick(14, i => { const x = mod(hash(i, 2) * 440 - kx * .8 + f * .18 + Math.sin(f * .013 + i * 2) * 14, 440) - 20, y = mod(hash(i, 3) * 210 + Math.sin(f * .017 + i) * 12 - f * .03, 210); g.fillStyle = i % 4 ? 'rgba(255,252,225,.85)' : 'rgba(255,240,160,.9)'; g.fillRect(x, y, 1, 1); if (i % 4 === 0) g.fillRect(x, y - 1, 1, 1); });
  if (t === 'rot') prick(16, i => { const x = mod(hash(i, 2) * 440 - kx * .9 + Math.sin(f * .02 + i) * 14, 440) - 20, y = 50 + hash(i, 3) * 140 + Math.sin(f * .03 + i * 3) * 9, u = Math.sin(f * .05 + i * 2); if (u > 0) { g.fillStyle = `rgba(150,255,215,${.25 + u * .6})`; g.fillRect(x, y, 2, 2); } });
  if (t === 'natt' || t === 'tak') prick(20, i => { const x = mod(hash(i, 2) * 440 - kx * .9, 440) - 20, y = mod(hash(i, 3) * 300 + f * (1.3 + hash(i, 4)), 300) - 30; g.fillStyle = 'rgba(239,224,188,.5)'; g.fillRect(x, y, 1, 3); });
  if (t === 'vatten') prick(18, i => { const x = mod(hash(i, 2) * 440 - kx * .9 + Math.sin(f * .04 + i) * 3, 440) - 20, y = 224 - mod(hash(i, 3) * 230 + f * (.3 + hash(i, 4) * .4), 230); g.strokeStyle = 'rgba(210,250,255,.55)'; g.lineWidth = 1; const r = 1 + Math.floor(hash(i, 5) * 3); g.strokeRect(Math.round(x) + .5, Math.round(y) + .5, r, r); });
  if (t === 'isgrotta') prick(16, i => { const x = mod(hash(i, 2) * 440 - kx * .7, 440) - 20, y = hash(i, 3) * 200, u = Math.sin(f * .04 + i * 5); if (u > .6) { g.fillStyle = 'rgba(255,255,255,.9)'; g.fillRect(x, y, 1, 1); g.fillRect(x - 1, y, 3, 1); g.fillRect(x, y - 1, 1, 3); } });
  if (t === 'bastu') prick(9, i => { const x = mod(hash(i, 2) * 560 - kx * .6 + f * .12, 560) - 80, y = 30 + hash(i, 3) * 60 + Math.sin(f * .01 + i) * 10; g.fillStyle = 'rgba(255,250,240,.07)'; g.beginPath(); g.ellipse(x, y, 60, 14, 0, 0, 7); g.fill(); });
  if (t === 'verk' || t === 'kok') prick(8, i => { const u = mod(f * .6 + i * 70, 260), x = mod(hash(i, 2) * 480 - kx * .5, 480) - 40; g.fillStyle = `rgba(255,255,255,${Math.max(0, .1 - u * .0004)})`; const r = 6 + u * .06; g.fillRect(x - r, 224 - u, r * 2, r); });
}

/* ---------- mätarna högst upp ---------- */
export function ritaHud(g, S) { // S = {namn, poang, bar, varld, bana, tid, liv}
  const y = 8; text(g, S.namn, 10, y); text(g, String(S.poang).padStart(6, '0'), 10, y + 11, '#fff0a0');
  g.drawImage(SP['bar' + S.varldnr], 104, y + 1); text(g, '*' + String(S.bar).padStart(2, '0'), 119, y + 5);
  g.drawImage(BJ[S.doris ? 'doris' : 'morris'].L.sta[0], 0, 0, 16, 10, 160, y + 2, 16, 10); text(g, '*' + S.liv, 178, y + 5);
  text(g, 'Värld', 246, y, PAL.w, { lage: 'm' }); text(g, S.bana, 246, y + 11, '#fff0a0', { lage: 'm' });
  const t = Math.max(0, Math.ceil(S.tid / 60)); text(g, 'Tid', 390, y, PAL.w, { lage: 'h' }); text(g, String(t).padStart(3, '0'), 390, y + 11, t <= 60 && t > 0 ? ((S.f >> 4) & 1 ? '#ff8a70' : '#fff0a0') : '#fff0a0', { lage: 'h' });
}
export { SP, BJ };
