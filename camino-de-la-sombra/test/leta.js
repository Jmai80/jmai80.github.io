// Letar fram banor: slumpar bord, löser dem och sparar de som går att klara med alla tre stjärnor
const { SAKER, BB, BH, vandra, farSta, lampPlats, borjan, flyttade } = require('../sim.js'); let fro = +process.argv[2] || 1; const R = () => { fro = (fro + 0x6D2B79F5) | 0; let t = Math.imul(fro ^ fro >>> 15, 1 | fro); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const mel = (a, b) => Math.round(a + R() * (b - a)), val = a => a[Math.floor(R() * a.length)];
const BRADOR = { hel: null, sidor: [[0, 0, 105, 560], [295, 0, 105, 560]], band: [[0, 200, 400, 150]], vanster: [[0, 90, 130, 400]], tre: [[20, 330, 130, 120], [250, 230, 130, 120], [30, 110, 130, 120]], hoger: [[270, 90, 130, 400]], tva: [[15, 300, 150, 150], [235, 110, 150, 150]], botten: [[0, 330, 400, 120]] };
// kap: vad varje bana ska innehålla
const T = ['kopp', 'citron', 'kvarn', 'bok', 'bibel', 'domino', 'ask', 'gaffel', 'glas'];
// n saker, k flyttas i lösningen, h = hur långt bort hemmet minst ska ligga
const KAP = [
  { n: 2, sak: ['bok', 'kopp'], lamp: 'fast', br: 'hel', k: 1, h: 120 }, { n: 3, sak: ['kvarn', 'bok', 'kopp'], lamp: 'skena', br: 'hel', fasta: 3, k: 1, h: 170 }, { n: 3, sak: ['kvarn', 'bok', 'citron'], lamp: 'fast', br: 'hel', k: 2, h: 200 },
  { n: 3, sak: ['domino', 'bibel'], lamp: 'skena', br: 'hel', fasta: 1, k: 2, h: 220 }, { n: 4, sak: ['gaffel', 'bok'], lamp: 'fri', br: 'hel', fasta: 1, k: 2, h: 250 }, { n: 4, sak: ['glas', 'kvarn'], lamp: 'fri', br: 'hel', k: 3, h: 280 },
  { n: 4, sak: ['kvarn', 'bok'], lamp: 'fri', br: 'hel', kaffe: 1, k: 3, h: 270 }, { n: 4, sak: ['kopp', 'bok', 'gaffel'], lamp: 'skena', br: 'hel', kaffe: 2, fasta: 1, k: 3, h: 280 }, { n: 4, sak: ['bibel', 'bok', 'kvarn'], lamp: 'fri', br: 'sidor', k: 3, h: 230 }, { n: 5, sak: ['gaffel', 'glas', 'kvarn'], lamp: 'fri', br: 'tva', kaffe: 1, k: 3, h: 250 }, { n: 5, sak: ['citron', 'bok', 'kvarn'], lamp: 'skena', br: 'tre', kaffe: 1, k: 3, h: 260 }, { n: 5, sak: ['domino', 'domino', 'domino', 'kvarn'], lamp: 'fri', br: 'hel', kaffe: 2, fasta: 1, k: 3, h: 300 },
  { n: 4, sak: ['kopp', 'bok'], lamp: 'fri', br: 'hel', ljus: 1, k: 2, h: 220 }, { n: 4, sak: ['bok', 'bok', 'kvarn'], lamp: 'skena', br: 'hel', ljus: 1, k: 3, h: 250 }, { n: 5, sak: ['glas', 'bok', 'kvarn'], lamp: 'fri', br: 'sidor', ljus: 1, k: 3, h: 240 }, { n: 5, sak: ['ask', 'bok', 'kvarn', 'gaffel'], lamp: 'fast', br: 'hel', ljus: 1, fasta: 1, k: 3, h: 270 }, { n: 5, sak: ['kvarn', 'gaffel', 'bok'], lamp: 'fri', br: 'hoger', ljus: 1, k: 4, h: 250 }, { n: 5, sak: ['bok', 'kvarn', 'glas'], lamp: 'skena', br: 'hel', ljus: 2, fasta: 1, k: 3, h: 260 },
  { n: 5, sak: ['kvarn', 'kvarn', 'bok'], lamp: 'fri', br: 'tre', ljus: 1, kaffe: 1, k: 4, h: 280 }, { n: 5, sak: ['glas', 'bok', 'gaffel'], lamp: 'skena', br: 'sidor', ljus: 1, kaffe: 1, k: 4, h: 260 }, { n: 6, sak: ['domino', 'domino', 'kvarn', 'bok'], lamp: 'fri', br: 'tva', ljus: 1, kaffe: 1, k: 4, h: 290 }, { n: 6, sak: ['gaffel', 'glas', 'kvarn'], lamp: 'fri', br: 'hel', ljus: 1, kaffe: 2, fasta: 2, k: 4, h: 320 }, { n: 6, sak: ['bibel', 'bok', 'kvarn', 'kvarn'], lamp: 'skena', br: 'hel', ljus: 2, kaffe: 1, fasta: 2, k: 4, h: 330 }, { n: 7, sak: ['kvarn', 'bok', 'glas', 'gaffel', 'kopp'], lamp: 'fri', br: 'hel', ljus: 2, kaffe: 2, fasta: 1, k: 5, h: 350 }];
const S = require('../sim.js'), GX = 100, BORTA = [-200, -200];
/** Största sammanhängande skuggan: högst upp, längst ner och storlek */
function storst(b, u) {
  const m = S.golv(b, u), f = new Int32Array(m.length), delar = []; let n = 0;
  for (let k = 0; k < m.length; k++) if (m[k] && !f[k]) { const q = [k]; f[k] = ++n; for (let h = 0; h < q.length; h++) for (const o of [1, -1, GX, -GX]) { const x = q[h] + o; if (m[x] && !f[x]) { f[x] = n; q.push(x); } } delar.push(q); }
  let bast = { h: -1 }; for (const q of delar) { let a = null, c = null; for (const k of q) { const x = (k % GX + .5) * 4, y = (Math.floor(k / GX) + .5) * 4; if (x < 34 || x > 366 || y < 44 || y > 500) continue; if (!a || y < a[1]) a = [x, y]; if (!c || y > c[1]) c = [x, y]; } if (a && c[1] - a[1] > bast.h) bast = { h: c[1] - a[1], topp: a, bott: c, q }; } return bast;
}
const kopia = u => ({ lampa: { ...u.lampa }, saker: u.saker.map(s => ({ ...s })) });
function andra(b, u, i, nar) {
  const v = kopia(u); if (i < 0) { if (b.lampa.length < 4 && !b.fri) return null; v.lampa = lampPlats(b, nar ? u.lampa.x + (R() - .5) * nar : R() * BB, nar ? u.lampa.y + (R() - .5) * nar : R() * BH); return v; }
  const s = v.saker[i]; for (let j = 0; j < 14; j++) { const z = val(b.brador || [[0, 0, BB, BH]]), n = { ...s, x: nar ? s.x + (R() - .5) * nar : z[0] + R() * z[2], y: nar ? s.y + (R() - .5) * nar : z[1] + R() * z[3], r: SAKER[s.typ].rund ? 0 : R() < (nar ? .2 : 1) ? Math.floor(R() * 4) : s.r }; if (farSta(b, u, i, n)) { v.saker[i] = n; return v; } } return null;
}
const runda = u => { const v = kopia(u); for (const o of [v.lampa, ...v.saker]) { o.x = Math.round(o.x); o.y = Math.round(o.y); } return v; };
function gor(k) {
  const b = { start: BORTA, hem: BORTA, mal: BORTA, saker: [] }, br = BRADOR[k.br]; if (br) b.brador = br;
  if (k.lamp === 'fri') { b.fri = 1; b.lampa = [mel(50, 350), mel(150, 520)]; } else if (k.lamp === 'fast') b.lampa = [mel(60, 340), mel(420, 530)]; else b.lampa = R() < .5 ? (x => [x, 480, x, 90])(val([36, 364])) : (y => [60, y, 340, y])(mel(300, 510));
  const plats = (r, andra) => { for (let i = 0; i < 40; i++) { const p = [mel(50, 350), mel(110, 440)]; if (andra.every(q => Math.hypot(q[0] - p[0], q[1] - p[1]) > r + 70)) return p; } return null; }, hinder = [];
  for (let i = 0; i < (k.ljus || 0); i++) { const p = plats(24, hinder); if (!p) return null; hinder.push(p); (b.ljus ??= []).push(p); } for (let i = 0; i < (k.kaffe || 0); i++) { const r = mel(24, 40), p = plats(r, hinder); if (!p) return null; hinder.push(p); (b.kaffe ??= []).push([...p, r]); }
  const typer = [...k.sak]; while (typer.length < k.n) typer.push(val(T)); let u = { lampa: lampPlats(b, b.lampa[0], b.lampa[1]), saker: [] };
  for (const typ of typer) { const s = { typ, x: 0, y: 0, r: 0, fast: 0 }; u.saker.push(s); let v = null; for (let i = 0; i < 6 && !v; i++) v = andra(b, u, u.saker.length - 1); if (!v) return null; u = v; }
  const alla = [-1, ...typer.map((_, i) => i)]; let p = storst(b, u); for (let i = 0, still = 0; i < 260 && p.h < k.h && still < 90; i++) { const v = andra(b, u, val(alla), val([0, 30, 90, 160])); if (!v) continue; const q = storst(b, v); if (q.h >= p.h) { still = q.h > p.h ? 0 : still + 1; u = v; p = q; } else still++; }
  if (p.h < k.h) return null; u = runda(u); p = storst(b, u); if (p.h < k.h) return null;
  // hem uppe, start nere, nattfjärilen i samma skugga men gärna vid sidan av
  b.hem = [Math.round(p.topp[0]), Math.max(40, Math.round(p.topp[1] - 12))]; b.start = [Math.round(p.bott[0]), Math.min(508, Math.round(p.bott[1] + 12))]; const kand = p.q.map(c => [(c % GX + .5) * 4, (Math.floor(c / GX) + .5) * 4]).filter(([x, y]) => x > 24 && x < 376 && Math.hypot(x - b.hem[0], y - b.hem[1]) > 65 && Math.hypot(x - b.start[0], y - b.start[1]) > 65 && u.saker.every(s => !overlappar(s, x, y))); if (!kand.length) return null;
  const linje = ([x, y]) => Math.abs(x - (b.hem[0] + (b.start[0] - b.hem[0]) * (y - b.hem[1]) / (b.start[1] - b.hem[1]))); b.mal = Array.from({ length: 4 }, () => val(kand)).sort((a, c) => linje(c) - linje(a))[0].map(Math.round);
  if (!u.saker.every((s, i) => farSta(b, u, i, s))) return null; const r = vandra(b, u, false); if (!r.hem || !r.mal) return null;
  let ok = 0; for (let j = 0; j < 24; j++) { const v = kopia(u); v.lampa = lampPlats(b, v.lampa.x + (R() - .5) * 5, v.lampa.y + (R() - .5) * 5); v.saker.forEach(s => { s.x += (R() - .5) * 4; s.y += (R() - .5) * 4; }); const q = vandra(b, v, false); if (q.hem && q.mal) ok++; } if (ok < 14) return null;
  // rör till bordet: k saker flyttas från lösningen
  const ror = [-1, ...typer.map((_, i) => i).slice(0, k.n - (k.fasta || 0))].filter(i => i >= 0 || k.lamp !== 'fast'), v_ = ror.sort(() => R() - .5).slice(0, k.k); if (v_.length < k.k) return null; let st = u; for (const i of v_) { let v = null; for (let j = 0; j < 20; j++) { v = andra(b, st, i); if (v && (i < 0 ? Math.hypot(v.lampa.x - u.lampa.x, v.lampa.y - u.lampa.y) : Math.hypot(v.saker[i].x - u.saker[i].x, v.saker[i].y - u.saker[i].y)) > 70) break; v = null; } if (!v) return null; st = v; } st = runda(st);
  if (k.lamp === 'skena') { const l = b.lampa; b.lampa = [st.lampa.x, st.lampa.y, l[0], l[1], l[2], l[3]]; } else b.lampa = [st.lampa.x, st.lampa.y];
  b.saker = st.saker.map((s, i) => [s.typ, s.x, s.y, s.r, i >= k.n - (k.fasta || 0) ? 1 : 0]); if (!st.saker.every((s, i) => farSta(b, st, i, s))) return null;
  const r0 = vandra(b, st, false); if (r0.hem || r0.gap < 50) return null; b.guld = flyttade(b, u); if (b.guld !== k.k) return null; b.losning = [[u.lampa.x, u.lampa.y], ...u.saker.map(s => [s.x, s.y, s.r])]; const r1 = vandra(b, laddaL(b), false); if (!r1.hem || !r1.mal) return null;
  // hur ofta löser slumpen den, och räcker en sak mindre?
  const fria = ror; let slump = 0; for (let i = 0; i < 300; i++) { let w = st; for (const j of fria) w = andra(b, w, j) || w; if (vandra(b, w, false).hem) slump++; }
  let farre = 0; for (let i = 0; i < 300; i++) { let w = st; for (const j of fria.slice().sort(() => R() - .5).slice(0, Math.max(1, k.k - 1))) w = andra(b, w, j) || w; const q = vandra(b, w, false); if (q.hem) farre++; }
  // en envis spelare: knuffar runt saker och behåller det som för Lola närmare
  let latt = 0; for (let n = 0; n < 8; n++) { let w = st, g = r0.gap; for (let i = 0; i < 250 && g > 0; i++) { const x = andra(b, w, val(fria), val([0, 60, 150])); if (!x) continue; const q = vandra(b, x, false); if (q.gap <= g) { g = q.gap; w = x; } } if (g <= 0) latt++; }
  return { b, latt, slump: slump / 300, farre: farre / 300, ok, h: b.start[1] - b.hem[1] };
}
const overlappar = (s, x, y) => S.overlapp(S.grund(s), [[x - 12, y - 12], [x + 12, y - 12], [x + 12, y + 12], [x - 12, y + 12]]);
const laddaL = b => { const [l, ...s] = b.losning, u = borjan(b); u.lampa = { x: l[0], y: l[1] }; u.saker.forEach((o, i) => { [o.x, o.y, o.r] = s[i]; }); return u; };
const [,, , fr, ti, tid] = process.argv, ut = {};
for (let i = +fr; i < +ti; i++) { ut[i] = []; const slut = Date.now() + +tid * 1000; while (Date.now() < slut) { const g = gor(KAP[i]); if (g) ut[i].push(g); } }
console.log(JSON.stringify(ut));
