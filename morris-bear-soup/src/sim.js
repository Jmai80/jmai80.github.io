// Spelets regler. Ren logik utan webbläsare, så att provspelaren i test/ kan köra exakt samma kod.
import { T, FAST, RUTA, VB, VH } from './rutor.js';
import { UPPD, ART, nyFiende, kopiera, traffaFiende, stampa } from './fiender.js';

/* ---------- mått ---------- */
export const G = {
  GA: 1.5, SPRING: 2.55,           // högsta fart, pixlar per bildruta
  ACC: .075, ACC_S: .1, BROMS: .1, VAND: .21, LUFT_ACC: .085,
  HOPP: 4.45, HOPP_FART: .2,       // hoppkraft, plus lite extra när man springer
  G_UPP: .145, G_NER: .37, FALL: 4.5,
  STUDS: 3.5, STUDS_HOG: 5.1,
  SMA: 15, STORA: 27, BREDD: 12,
};
export const FIB = [100, 200, 300, 500, 800, 1300, 2100, 3400, 5500, 8900];
const EPS = 1e-4, golv = Math.floor;

/* ---------- hjälp ---------- */
export function slump(W) { W.fro = (Math.imul(W.fro, 1664525) + 1013904223) >>> 0; return W.fro / 4294967296; }
export function ev(W, t, x, y, d) { if (!W.tyst) W.ev.push({ t, x, y, d }); }
export function rut(R, cx, cy) {
  if (cx < 0 || cx >= R.b) return T.VAGG;
  if (cy < 0 || cy >= R.h) return T.LUFT;
  return R.rutor[cy * R.b + cx];
}
export function overlappar(a, b) { return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y; }

/* ---------- krockar ---------- */
export function kollX(R, o, dx) {
  if (!dx) return 0;
  o.x += dx;
  const y0 = golv((o.y + EPS) / RUTA), y1 = golv((o.y + o.h - EPS) / RUTA);
  if (dx > 0) {
    const cx = golv((o.x + o.w - EPS) / RUTA);
    for (let cy = y0; cy <= y1; cy++) if (FAST[rut(R, cx, cy)] === 1) { o.x = cx * RUTA - o.w; return 1; }
  } else {
    const cx = golv((o.x + EPS) / RUTA);
    for (let cy = y0; cy <= y1; cy++) if (FAST[rut(R, cx, cy)] === 1) { o.x = (cx + 1) * RUTA; return -1; }
  }
  return 0;
}
// 1 = landade, -1 = slog i taket
export function kollY(R, o, dy, gren = true) {
  const fore = o.y + o.h;
  o.y += dy;
  const x0 = golv((o.x + EPS) / RUTA), x1 = golv((o.x + o.w - EPS) / RUTA);
  if (dy >= 0) {
    const cy = golv((o.y + o.h - EPS) / RUTA);
    for (let cx = x0; cx <= x1; cx++) {
      const f = FAST[rut(R, cx, cy)];
      if (f === 1 || (f === 2 && gren && fore <= cy * RUTA + .01)) { o.y = cy * RUTA - o.h; return 1; }
    }
  } else {
    const cy = golv((o.y + EPS) / RUTA);
    for (let cx = x0; cx <= x1; cx++) if (FAST[rut(R, cx, cy)] === 1) { o.y = (cy + 1) * RUTA; return -1; }
  }
  return 0;
}
export function fastVid(R, x, y) { return FAST[rut(R, golv(x / RUTA), golv(y / RUTA))]; }

/* ---------- skapa världen ---------- */
export function nySpelare(v = {}) {
  const stor = v.stor || 0;
  return {
    x: 0, y: 0, w: G.BREDD, h: stor ? G.STORA : G.SMA, vx: 0, vy: 0, rikt: 1, stor,
    mark: false, underlag: 0, coyote: 0, buffert: 0, hoppar: false, ducka: false, skydd: 0, stjarna: 0,
    lage: 'spel', t: 0, plat: -1, ga: 0, kasta: 0, kombo: 0, vander: false, sim: false,
    fh: false, fs: false, mal: null, ut: null, dolj: false, klocka: 0, tagtid: 0,
  };
}
function nyPlattform(d) {
  return { d, t: d.t, x: d.x, y: d.y, w: d.w, h: 8, dx: 0, dy: 0, tid: 0, vy: 0, lage: 0, last: false };
}
function oppnaRum(W, i) {
  if (!W.rum[i]) {
    const d = W.bana.rum[i];
    W.rum[i] = {
      d, b: d.b, h: d.h, rutor: d.rutor.slice(), ents: d.ents.map(e => nyFiende(e)), plat: d.plat.map(nyPlattform),
      fler: {}, stotar: [], arena: 0, laxT: 0, snoT: 0, stig: 0,
    };
  }
  W.ri = i; W.R = W.rum[i];
}
export function skapaVarld(bana, v = {}) {
  const W = {
    bana, f: 0, fro: v.fro || 20261224, tyst: !!v.tyst, svar: !!v.svar, p: nySpelare(v), rum: bana.rum.map(() => null), ri: 0, R: null,
    kx: 0, ky: 0, bar: v.bar || 0, poang: 0, livPlus: 0, tid: bana.tid * 60, ev: [], slut: null, kontroll: v.kontroll || null,
    frys: 0, skak: 0, bossar: 0, boss: 0, segerT: 0, vind: 0, orsak: '',
  };
  const k = W.kontroll, s = k || bana.rum[0].start;
  oppnaRum(W, k ? k.rum : 0);
  W.p.x = s.x + 2; W.p.y = s.y - W.p.h;
  W.p.mark = true;
  kamera(W, true);
  return W;
}

/* ---------- kameran ---------- */
export function kamera(W, direkt) {
  const p = W.p, R = W.R, mb = R.b * RUTA - VB, mh = R.h * RUTA - VH;
  const cx = p.x + p.w / 2, cy = p.y + p.h;
  if (R.arena) {                               // låst vid bossen
    const mal = R.d.arena.x0 * RUTA;
    W.kx += Math.max(-4, Math.min(4, mal - W.kx));
  } else if (direkt) W.kx = cx - VB * .42;
  else {
    const h = cx - W.kx;
    if (h > VB * .46) W.kx += Math.min(h - VB * .46, 4);
    else if (h < VB * .34) W.kx += Math.max(h - VB * .34, -4);
  }
  W.kx = Math.max(0, Math.min(mb, W.kx));
  if (mh > 0) {
    if (direkt) W.ky = cy - VH * .62;
    else {
      const v = cy - W.ky;
      if (p.mark || p.sim) { const m = cy - VH * .64; W.ky += Math.max(-3.2, Math.min(3.2, (m - W.ky) * .07)); }
      if (v < VH * .3) W.ky = cy - VH * .3;
      if (v > VH * .78) W.ky = cy - VH * .78;
    }
    W.ky = Math.max(0, Math.min(mh, W.ky));
  } else W.ky = 0;
}

/* ---------- poäng, liv, skada ---------- */
export function poang(W, n, x, y) { W.poang += n; ev(W, 'poang', x, y, n); }
export function extraLiv(W, x, y) { W.livPlus++; ev(W, 'liv', x, y); }
export function komboPoang(W, n, x, y) {
  if (n < FIB.length) poang(W, FIB[n], x, y); else extraLiv(W, x, y);
}
export function tagBar(W, n, x, y) {
  W.bar += n; W.poang += 50 * n; ev(W, 'bar', x, y);
  if (W.bar >= 100) { W.bar -= 100; extraLiv(W, W.p.x, W.p.y); }
}
export function skadaSpelare(W, dodlig) {
  const p = W.p;
  if (p.lage !== 'spel') return;
  if (!dodlig && (p.skydd > 0 || p.stjarna > 0)) return;
  if (!dodlig && p.stor > 0) {
    ev(W, 'aj', p.x, p.y);
    p.skydd = 130; W.frys = 24;
    if (p.stor === 1) { p.stor = 0; p.y += p.h - G.SMA; p.h = G.SMA; p.ducka = false; }
    else p.stor = 1;
    return;
  }
  doda(W);
}
export function doda(W) {
  const p = W.p;
  if (p.lage === 'dod') return;
  p.lage = 'dod'; p.t = 0; p.vy = 0; p.vx = 0; p.stjarna = 0;
  ev(W, 'dod', p.x, p.y);
}
function vaxa(W, till) {
  const p = W.p;
  if (p.stor === 0) { p.y -= G.STORA - G.SMA; p.h = G.STORA; }
  p.stor = till; W.frys = 34; ev(W, 'vaxer', p.x, p.y);
}

/* ---------- burkar och bröd ---------- */
function nyttFynd(W, sort, cx, cy) {
  const e = nyFiende({ t: sort, x: cx * RUTA + 1, y: cy * RUTA });
  e.lage = 'upp'; e.tt = 0; e.aktiv = true; e.vx = 0;
  e.rikt = W.p.x + W.p.w / 2 > cx * RUTA + 8 ? -1 : 1;
  W.R.ents.push(e);
}
export function stot(W, cx, cy, avBoll) {
  const R = W.R, i = cy * R.b + cx, t = R.rutor[i], p = W.p;
  const inne = R.d.innehall[i];
  // det som står ovanpå får sig en smäll
  if (t !== T.BLOCK && t !== T.MARK && t !== T.TOM) {
    const o = cy > 0 ? i - R.b : -1;
    if (o >= 0 && R.rutor[o] === T.BAR) { R.rutor[o] = T.LUFT; tagBar(W, 1, cx * RUTA, (cy - 1) * RUTA); }
    for (const e of R.ents) {
      if (!e.aktiv || e.lage === 'bort' || e.lage === 'platt') continue;
      if (e.x + e.w > cx * RUTA && e.x < (cx + 1) * RUTA && Math.abs(e.y + e.h - cy * RUTA) < 3) {
        if (ART[e.t].fynd) { if (e.lage !== 'upp') { e.vy = -4; e.vx = Math.abs(e.vx) * (e.x + e.w / 2 < cx * RUTA + 8 ? -1 : 1); } }
        else traffaFiende(W, e, 'stot', e.x + e.w / 2 < cx * RUTA + 8 ? -1 : 1);
      }
    }
  }
  if (t === T.BURK || t === T.DOLD || (t === T.KNACKE && inne)) {
    const vad = inne || 'bar';
    R.stotar.push({ i, t: 0 });
    if (vad === 'bar') { R.rutor[i] = T.TOM; tagBar(W, 1, cx * RUTA, (cy - 1) * RUTA); ev(W, 'burkbar', cx * RUTA, (cy - 1) * RUTA); }
    else if (vad === 'fler') {
      const f = R.fler[i] || (R.fler[i] = { n: 0, t: W.f });
      f.n++;
      tagBar(W, 1, cx * RUTA, (cy - 1) * RUTA); ev(W, 'burkbar', cx * RUTA, (cy - 1) * RUTA);
      if (f.n >= 10 || W.f - f.t > 260) R.rutor[i] = T.TOM;
    } else {
      R.rutor[i] = T.TOM;
      nyttFynd(W, vad === 'kraft' ? (p.stor ? 'slev' : 'honung') : vad, cx, cy);
      ev(W, 'fynd', cx * RUTA, cy * RUTA);
    }
    ev(W, 'stot', cx * RUTA, cy * RUTA);
    return;
  }
  if (t === T.KNACKE) {
    if (p.stor || avBoll) { R.rutor[i] = T.LUFT; W.poang += 50; ev(W, 'kross', cx * RUTA, cy * RUTA); }
    else { R.stotar.push({ i, t: 0 }); ev(W, 'stot', cx * RUTA, cy * RUTA); }
    return;
  }
  ev(W, 'duns', cx * RUTA, cy * RUTA);
}

/* ---------- plattformar ---------- */
function stegPlattform(W, q) {
  const d = q.d, ox = q.x, oy = q.y;
  q.tid++;
  if (d.t === 'flotte') {                      // fram och tillbaka
    const u = (1 - Math.cos((q.tid / d.per + (d.fas || 0)) * Math.PI * 2)) / 2;
    q.x = d.x + d.dx * u; q.y = d.y + d.dy * u;
  } else if (d.t === 'hiss') {                 // rund slinga uppåt eller nedåt
    const s = d.y1 - d.y0; let y = (d.y - d.y0 + q.tid * d.v) % s; if (y < 0) y += s;
    q.y = d.y0 + y; if (Math.abs(q.y - oy) > s / 2) { q.dx = 0; q.dy = 0; q.hopp = true; return; }
  } else if (d.t === 'stol') {                 // liftstol på vajer
    const s = d.x1 - d.x0; let x = (d.x - d.x0 + q.tid * d.v) % s; if (x < 0) x += s;
    q.x = d.x0 + x; q.y = d.y + (q.x - d.x0) * (d.lut || 0);
    if (Math.abs(q.x - ox) > s / 2) { q.dx = 0; q.dy = 0; q.hopp = true; return; }
  } else if (d.t === 'cirkel') {
    const v = (q.tid / d.per + (d.fas || 0)) * Math.PI * 2;
    q.x = d.x + Math.cos(v) * d.r; q.y = d.y + Math.sin(v) * d.r;
  } else if (d.t === 'fall') {
    if (q.lage === 0) { if (q.last) { q.lage = 1; q.tid = 0; } }
    else if (q.lage === 1) { if (q.tid > (d.vanta || 26)) { q.lage = 2; q.vy = 0; ev(W, 'knak', q.x, q.y); } }
    else { q.vy = Math.min(q.vy + .1, 3.4); q.y += q.vy; if (q.tid > 300) { q.y = d.y; q.x = d.x; q.lage = 0; q.vy = 0; q.dx = q.dy = 0; q.hopp = true; q.last = false; return; } }
  } else if (d.t === 'vag') {                  // köksvåg: två fat som väger mot varandra
    const andra = W.R.plat[d.par];
    if (d.led) {
      const tyngd = (q.last ? 1 : 0) - (andra.last ? 1 : 0);
      q.vy += tyngd * .03; q.vy *= .96; if (!tyngd) q.vy += (d.y - q.y) * .0012;
      q.y += q.vy;
      if (q.y > d.y + d.spel) { q.y = d.y + d.spel; q.vy = 0; } if (q.y < d.y - d.spel) { q.y = d.y - d.spel; q.vy = 0; }
      const ay = andra.y; andra.y = andra.d.y - (q.y - d.y); andra.dy = andra.y - ay; andra.dx = 0;
      q.dx = 0; q.dy = q.y - oy; q.last = false; andra.last = false;
      return;
    }
    q.last = false; return;
  }
  q.dx = q.x - ox; q.dy = q.y - oy; q.last = false; q.hopp = false;
}

/* ---------- spelaren ---------- */
function iVattnet(R, p) { return R.d.vatten !== undefined && p.y + p.h * .45 > R.d.vatten; }

function huvudstot(W, p, foreY) {
  const R = W.R, cy = golv((p.y + EPS) / RUTA);
  const x0 = golv((p.x + EPS) / RUTA), x1 = golv((p.x + p.w - EPS) / RUTA);
  const hel = cx => { const t = rut(R, cx, cy); return FAST[t] === 1 || (t === T.DOLD && foreY >= (cy + 1) * RUTA - .01); };
  const a = hel(x0), b = hel(x1);
  if (!a && !b) return false;
  if (a !== b) {                               // glid förbi ett hörn
    const over = a ? (x0 + 1) * RUTA - p.x : p.x + p.w - x1 * RUTA;
    if (over <= 4.5) {
      const nx = a ? (x0 + 1) * RUTA : x1 * RUTA - p.w;
      const sx = p.x; p.x = nx;
      const y0 = golv((p.y + EPS) / RUTA), y1 = golv((p.y + p.h - EPS) / RUTA), kx = a ? golv((p.x + p.w - EPS) / RUTA) : golv((p.x + EPS) / RUTA);
      let fri = true; for (let yy = y0; yy <= y1; yy++) if (FAST[rut(R, kx, yy)] === 1) fri = false;
      if (fri) return false;
      p.x = sx;
    }
  }
  p.y = (cy + 1) * RUTA; p.vy = .4; p.hoppar = false;
  let cx = golv((p.x + p.w / 2) / RUTA);
  if (!hel(cx)) cx = a ? x0 : x1;
  stot(W, cx, cy);
  return true;
}

function stegSpelare(W, inp) {
  const p = W.p, R = W.R;
  const tryckHopp = inp.hopp && !p.fh, tryckSpring = inp.kasta && !p.fs;
  p.fh = !!inp.hopp; p.fs = !!inp.kasta;
  if (p.skydd > 0) p.skydd--;
  if (p.stjarna > 0) { p.stjarna--; if (p.stjarna === 0) ev(W, 'stjarnslut', p.x, p.y); }
  if (p.kasta > 0) p.kasta--;
  if (tryckHopp) p.buffert = 7; else if (p.buffert > 0) p.buffert--;

  const simmar = iVattnet(R, p);
  if (simmar !== p.sim) { p.sim = simmar; if (R.d.vatten > 32) ev(W, 'plask', p.x + p.w / 2, R.d.vatten); if (!simmar && p.vy < -1.5) p.vy = Math.min(p.vy, -3.9); }

  // ducka
  const vill = inp.ner && p.stor > 0 && (p.mark || p.ducka) && !simmar;
  if (vill && !p.ducka) { p.ducka = true; p.y += G.STORA - G.SMA; p.h = G.SMA; }
  else if (p.ducka && !vill && (p.mark || simmar || !inp.ner)) {
    p.y -= G.STORA - G.SMA; p.h = G.STORA;
    const y0 = golv((p.y + EPS) / RUTA), x0 = golv((p.x + EPS) / RUTA), x1 = golv((p.x + p.w - EPS) / RUTA);
    let trangt = false; for (let cx = x0; cx <= x1; cx++) if (FAST[rut(R, cx, y0)] === 1) trangt = true;
    if (trangt) { p.y += G.STORA - G.SMA; p.h = G.SMA; if (p.mark && !p.vx) p.vx = p.rikt * .5; } else p.ducka = false;
  }

  // i sidled
  let r = (inp.h ? 1 : 0) - (inp.v ? 1 : 0);
  if (p.ducka && p.mark) r = 0;
  const is = p.mark && p.underlag === T.IS;
  p.vander = false;
  if (simmar) {
    const max = inp.spring ? 1.65 : 1.25;
    if (r) { p.vx += r * .06; if (Math.abs(p.vx) > max) p.vx -= Math.sign(p.vx) * Math.min(.1, Math.abs(p.vx) - max); p.rikt = r; }
    else p.vx *= .965;
  } else if (p.mark) {
    const max = inp.spring ? G.SPRING : G.GA, acc = (inp.spring ? G.ACC_S : G.ACC) * (is ? .5 : 1), broms = G.BROMS * (is ? .16 : 1), vand = G.VAND * (is ? .3 : 1);
    if (r) {
      if (p.vx * r < 0) { p.vx += r * vand; p.vander = Math.abs(p.vx) > .8; }
      else if (Math.abs(p.vx) < max) p.vx = r * Math.min(max, Math.abs(p.vx) + acc);
      else p.vx = r * Math.max(max, Math.abs(p.vx) - .06);
      p.rikt = r;
    } else p.vx = Math.abs(p.vx) <= broms ? 0 : p.vx - Math.sign(p.vx) * broms;
  } else {
    const max = Math.max(inp.spring ? G.SPRING : G.GA, Math.min(Math.abs(p.vx), G.SPRING));
    if (r) {
      if (p.vx * r < 0) p.vx += r * G.LUFT_ACC * 1.7;
      else if (Math.abs(p.vx) < max) p.vx = r * Math.min(max, Math.abs(p.vx) + G.LUFT_ACC);
      p.rikt = r;
    } else p.vx *= .985;
    if (W.vind) p.vx = Math.max(-3.2, Math.min(3.2, p.vx + W.vind * .035));
  }

  // hoppa
  if (p.mark) p.coyote = 6; else if (p.coyote > 0) p.coyote--;
  if (simmar) {
    if (p.buffert > 0) {
      const yta = R.d.vatten > 32 && p.y < R.d.vatten + 3;
      p.vy = yta ? -4.3 : Math.max(-2.3, p.vy - 2.1); p.buffert = 0; p.mark = false; p.hoppar = yta; ev(W, 'simtag', p.x, p.y);
    }
    p.vy = Math.min(p.vy + (inp.ner ? .11 : .058), inp.ner ? 2 : 1.15);
    for (const s of R.d.strommar) if (p.x + p.w > s.x0 && p.x < s.x1 && p.y + p.h > s.y0 && p.y < s.y1) { p.vx = Math.max(-2.6, Math.min(2.6, p.vx + s.fx)); p.vy = Math.max(-2.6, Math.min(2.6, p.vy + s.fy)); }
  } else {
    if (p.buffert > 0 && p.coyote > 0) {
      p.vy = -(G.HOPP + G.HOPP_FART * Math.min(Math.abs(p.vx), G.SPRING)); p.buffert = 0; p.coyote = 0; p.mark = false; p.hoppar = true; p.plat = -1;
      ev(W, 'hopp', p.x, p.y + p.h, p.stor);
    }
    const upp = p.vy < 0 && p.hoppar && inp.hopp;
    p.vy = Math.min(p.vy + (upp ? G.G_UPP : G.G_NER), G.FALL);
    if (p.vy >= 0) p.hoppar = false;
  }

  // ånga som lyfter
  for (const a of R.d.anga) {
    if (p.x + p.w / 2 > a.x && p.x + p.w / 2 < a.x + a.w && p.y + p.h > a.y0 && p.y + p.h <= a.y1 + 2 && angaPa(W, a)) {
      p.vy = Math.max(a.kraft, p.vy - (p.vy > 0 ? .8 : .42)); p.mark = false; p.hoppar = false; p.coyote = 0; p.kombo = 0;
      if (W.f % 14 === 0) ev(W, 'anga', p.x, p.y + p.h);
    }
  }

  // kasta köttbullar
  if (tryckSpring && p.stor === 2 && !p.ducka) {
    let n = 0; for (const e of R.ents) if (e.t === 'bulle') n++;
    if (n < 2) {
      const b = nyFiende({ t: 'bulle', x: p.x + p.w / 2 - 4 + p.rikt * 7, y: p.y + 9 });
      b.vx = p.rikt * 3.7; b.vy = 1.2; b.aktiv = true; b.rikt = p.rikt;
      if (fastVid(R, b.x + 4, b.y + 4) !== 1) { R.ents.push(b); p.kasta = 14; ev(W, 'kast', p.x, p.y); }
    }
  }

  // flytta: först med plattformen, sedan av egen kraft
  if (p.plat >= 0) {
    const q = R.plat[p.plat];
    if (q.hopp) p.plat = -1;
    else { kollX(R, p, q.dx); p.y += q.dy; if (q.dy < 0) { const cy = golv((p.y + EPS) / RUTA), cx = golv((p.x + p.w / 2) / RUTA); if (FAST[rut(R, cx, cy)] === 1) { p.y -= q.dy; p.plat = -1; } } }
  }
  if (p.mark && (p.underlag === T.BAND_H || p.underlag === T.BAND_V)) kollX(R, p, p.underlag === T.BAND_H ? .75 : -.75);
  const vagg = kollX(R, p, p.vx);
  if (vagg) { if (p.vx * vagg > 0) p.vx = 0; }

  const foreY = p.y, foreFot = p.y + p.h, varMark = p.mark, fart = p.vy;
  p.mark = false; p.plat = -1;
  if (p.vy < 0) { p.y += p.vy; huvudstot(W, p, foreY); }
  else if (kollY(R, p, p.vy) === 1) {
    p.mark = true;
    const cy = golv((p.y + p.h + 2) / RUTA); let u = rut(R, golv((p.x + p.w / 2) / RUTA), cy);
    if (!FAST[u]) { const v = rut(R, golv((p.x + 1) / RUTA), cy); u = FAST[v] ? v : rut(R, golv((p.x + p.w - 1) / RUTA), cy); }
    p.underlag = u;
    if (u === T.GELE && fart > 0) {
      { const hog = inp.hopp || p.buffert > 0; p.vy = hog ? -6.4 : -4.6; p.hoppar = hog; } p.mark = false; p.buffert = 0; p.kombo = 0;
      ev(W, 'gele', p.x + p.w / 2, p.y + p.h, golv((p.y + p.h + 2) / RUTA) * R.b + golv((p.x + p.w / 2) / RUTA));
    } else p.vy = 0;
  }
  if (p.vy >= 0 && !p.mark) {
    for (let i = 0; i < R.plat.length; i++) {
      const q = R.plat[i];
      if (p.x + p.w > q.x + 1 && p.x < q.x + q.w - 1 && foreFot <= q.y - q.dy + 4.5 && p.y + p.h >= q.y && p.y + p.h < q.y + 12) {
        p.y = q.y - p.h; p.vy = 0; p.mark = true; p.plat = i; p.underlag = T.GREN; q.last = true; break;
      }
    }
  }
  if (p.mark) { if (!varMark) { p.kombo = 0; if (fart > 3) ev(W, 'landa', p.x + p.w / 2, p.y + p.h); } p.ga += Math.abs(p.vx); }
  if (simmar) {
    if (R.d.vatten <= 32 && p.y < R.d.vatten - 6) { p.y = R.d.vatten - 6; if (p.vy < 0) p.vy = 0; }
    p.ga += .6 + Math.abs(p.vx) * .5;
  }

  // bär, taggar, gröt
  const x0 = golv(p.x / RUTA), x1 = golv((p.x + p.w) / RUTA), y0 = golv(p.y / RUTA), y1 = golv((p.y + p.h - 1) / RUTA);
  for (let cy = y0; cy <= y1; cy++) for (let cx = x0; cx <= x1; cx++) {
    const t = rut(R, cx, cy);
    if (t === T.BAR) { R.rutor[cy * R.b + cx] = T.LUFT; tagBar(W, 1, cx * RUTA, cy * RUTA); }
    else if (t === T.TAGG) { if (p.x + p.w > cx * RUTA + 3 && p.x < cx * RUTA + 13 && p.y + p.h > cy * RUTA + 5) { W.orsak = 'tagg'; skadaSpelare(W); } }
    else if (t === T.GROT) { if (p.y + p.h > cy * RUTA + 7) { ev(W, 'grotplask', p.x + 6, cy * RUTA + 4); W.orsak = 'gröt'; skadaSpelare(W, true); return; } }
  }
  if (p.y > R.h * RUTA + 12 && R.d.fallTill) { bytRum(W, R.d.fallTill, 1); return; }
  if (p.y > R.h * RUTA + 12) { W.orsak = 'fall'; skadaSpelare(W, true); p.t = 34; return; }
  if (R.d.himmel && p.y < -26) {               // ångan bar hela vägen upp till molnen
    const h = R.d.himmel; bytRum(W, h.till, h); return;
  }

  // rör
  if (p.mark && (inp.ner || inp.h || inp.v)) {
    for (const r of R.d.ror) {
      if (!r.till) continue;
      if (r.r === 'upp' && inp.ner && Math.abs(p.x + p.w / 2 - (r.x * RUTA + 16)) < 9 && Math.abs(p.y + p.h - r.y * RUTA) < 1) {
        p.lage = 'ror'; p.t = 0; p.mal = r; p.vx = 0; p.vy = 0; ev(W, 'ror', p.x, p.y); if (p.ducka) { p.ducka = false; p.y -= G.STORA - G.SMA; p.h = G.STORA; } return;
      }
      if (r.r === 'v' && inp.h && Math.abs(p.x + p.w - r.x * RUTA) < 1.5 && p.y + p.h > r.y * RUTA + 16 && p.y + p.h <= r.y * RUTA + 32.5) {
        p.lage = 'ror'; p.t = 0; p.mal = r; p.vx = 0; p.vy = 0; ev(W, 'ror', p.x, p.y); if (p.ducka) { p.ducka = false; p.y -= G.STORA - G.SMA; p.h = G.STORA; } return;
      }
    }
  }
}
export function angaPa(W, a) { return !a.av || (W.f + (a.fas || 0)) % (a.pa + a.av) < a.pa; }

/* ---------- byta rum ---------- */
function bytRum(W, till, extra) {
  const p = W.p;
  if (till.varld) { W.slut = { typ: 'genvag', till: till.varld }; return; }
  oppnaRum(W, W.bana.rumNr[till.rum]);
  const R = W.R; p.vx = 0; p.vy = 0; p.plat = -1; p.sim = false; p.mark = false;
  if (till.ror !== undefined) {
    const r = R.d.ror.find(q => q.id === till.ror);
    p.ut = r; p.lage = 'rorut'; p.t = 0;
    if (r.r === 'upp') { p.x = r.x * RUTA + 16 - p.w / 2; p.y = r.y * RUTA; }
    else if (r.r === 'ner') { p.x = r.x * RUTA + 16 - p.w / 2; p.y = (r.y + r.h) * RUTA - p.h; }
    else if (r.r === 'v') { p.x = r.x * RUTA + 2; p.y = (r.y + 2) * RUTA - p.h; p.rikt = -1; }
    else { p.x = (r.x + r.l) * RUTA - p.w - 2; p.y = (r.y + 2) * RUTA - p.h; p.rikt = 1; }
  } else {
    const s = till.x !== undefined ? { x: till.x * RUTA, y: till.y * RUTA } : R.d.start;
    p.x = s.x + 2; p.y = s.y - p.h; p.lage = 'spel'; if (extra) { p.skydd = Math.max(p.skydd, 60); }
  }
  ev(W, 'rum', 0, 0, R.d.tema);
  kamera(W, true);
}

/* ---------- mellanspel: rör, klocka, seger ---------- */
function stegScen(W) {
  const p = W.p, R = W.R; p.t++;
  if (p.lage === 'ror') {
    const r = p.mal;
    if (r.r === 'upp') { p.x += (r.x * RUTA + 16 - p.w / 2 - p.x) * .25; p.y += .85; }
    else { p.x += .7; p.ga += .7; }
    if (p.t > 44) bytRum(W, r.till);
  } else if (p.lage === 'rorut') {
    const r = p.ut;
    if (r.r === 'upp') { p.y -= p.h / 36; if (p.t >= 36) { p.y = r.y * RUTA - p.h; p.lage = 'spel'; p.mark = true; } }
    else if (r.r === 'ner') { p.y += .9; if (p.y > (r.y + r.h) * RUTA + 2) p.lage = 'spel'; }
    else { p.x += (r.r === 'v' ? -1 : 1) * .7; p.ga += .7; if (r.r === 'v' ? p.x + p.w <= r.x * RUTA : p.x >= (r.x + r.l) * RUTA) p.lage = 'spel'; }
    if (p.t === 1) ev(W, 'ror', p.x, p.y);
  } else if (p.lage === 'klocka') {
    const k = R.d.klocka, fot = k.y * RUTA, lagst = fot - p.h - 8;
    const h = 26 + p.klocka * 62, tag = p.t - 14, varv = 46;
    if (tag < 0) p.y += (lagst - p.y) * .2;                                  // dra ner repet
    else if (tag < varv * 3) { p.y = lagst - Math.sin((tag % varv) / varv * Math.PI) * h * (1 - Math.floor(tag / varv) * .34); if (tag % varv === 0) ev(W, 'klang', k.x * RUTA, (k.y - k.hojd) * RUTA, p.klocka); }
    else { p.lage = 'gar'; p.t = 0; p.rikt = 1; p.x += 9; p.vy = 0; ev(W, 'klar', p.x, p.y); }
  } else if (p.lage === 'gar') {
    const k = R.d.klocka;
    p.vx = 1.35; p.ga += 1.35;
    kollX(R, p, p.vx); p.vy = Math.min(p.vy + .4, 4); if (kollY(R, p, p.vy) === 1) p.vy = 0;
    if (p.x + p.w / 2 >= k.dorr * RUTA + 8) { p.dolj = true; p.lage = 'inne'; p.t = 0; }
  } else if (p.lage === 'inne') {
    if (p.t > 30) {
      if (W.tid > 0) { const s = Math.min(W.tid, 120); W.tid -= s; W.poang += Math.round(s / 60 * 50); if (p.t % 4 === 0) ev(W, 'tick', p.x, p.y); p.tagtid = p.t; }
      else if (p.t > p.tagtid + 90) W.slut = { typ: 'klar' };
    }
  } else if (p.lage === 'dod') {
    if (p.t === 34) p.vy = -5.6;
    if (p.t > 34) { p.vy = Math.min(p.vy + .2, 5); p.y += p.vy; }
    if (p.t > 170) W.slut = { typ: 'dod' };
  } else if (p.lage === 'seger') {
    p.vx = 0; p.vy = Math.min(p.vy + .37, 4); if (kollY(R, p, p.vy) === 1) { p.vy = 0; p.mark = true; }
    if (p.t > 40 && W.tid > 0) { const s = Math.min(W.tid, 180); W.tid -= s; W.poang += Math.round(s / 60 * 50); if (p.t % 4 === 0) ev(W, 'tick', p.x, p.y); p.tagtid = p.t; }
    else if (p.t > p.tagtid + 100 && p.t > 150) W.slut = { typ: 'klar', boss: true };
  }
}

/* ---------- ett steg = 1/60 sekund ---------- */
export function steg(W, inp) {
  W.f++;
  if (W.slut) return;
  const p = W.p, R0 = W.R;
  if (W.skak > 0) W.skak--;
  for (let i = R0.stotar.length - 1; i >= 0; i--) if (++R0.stotar[i].t > 14) R0.stotar.splice(i, 1);
  if (W.frys > 0) { W.frys--; p.fh = !!inp.hopp; p.fs = !!inp.kasta; return; }
  if (p.lage === 'dod') { stegScen(W); return; }

  if (p.lage === 'spel') {
    if (!W.boss || W.segerT === 0) W.tid--;
    if (W.tid === 60 * 60) ev(W, 'brattom', p.x, p.y);
    if (W.tid <= 0) { W.orsak = 'tid'; doda(W); return; }
  }
  const v = R0.d.vind;
  if (v && p.x > (v.x0 || 0) * RUTA) { const u = (W.f % v.per) / v.per; W.vind = u < v.del ? v.kraft * Math.min(1, Math.sin(u / v.del * Math.PI) * 1.6) : 0; } else W.vind = 0;

  for (const q of R0.plat) stegPlattform(W, q);
  if (p.lage === 'spel') stegSpelare(W, inp); else stegScen(W);
  if (W.slut || p.lage === 'dod') return;
  const R = W.R;

  // väck och stega fiender
  const vx0 = W.kx - 72, vx1 = W.kx + VB + 40, vy0 = W.ky - 90, vy1 = W.ky + VH + 90;
  for (let i = 0; i < R.ents.length; i++) {
    let e = R.ents[i];
    if (!e.aktiv) { if (ART[e.t].alltid || (e.x < vx1 && e.x + e.w > vx0 && e.y < vy1 && e.y + e.h > vy0)) { e = R.ents[i] = kopiera(e); e.aktiv = true; } else continue; }
    else if (!ART[e.t].alltid && !ART[e.t].boss && (e.x > vx1 + 170 || e.x + e.w < vx0 - 170 || e.y > vy1 + 200 || e.y < vy0 - 200)) {
      if (ART[e.t].skott || e.lage === 'bort' || e.t === 'boll') e.dod = true; else if (e.x > vx1) e.aktiv = false;
      if (e.x < vx0) continue;
    }
    UPPD[e.t](W, e);
  }
  // snöbollar rullar nerför berget
  if (p.lage === 'spel') for (const l of R.d.snobollar) if (p.x > l.x0 && p.x < l.x1 && ++R.snoT > l.takt / (W.svar ? 1.3 : 1)) {
    R.snoT = 0; const e = nyFiende({ t: 'snoboll', x: l.x, y: l.y - 22, rikt: l.rikt || -1 }); e.aktiv = true; R.ents.push(e); ev(W, 'snoboll', e.x, e.y);
  }
  // gröten stiger i fyren
  const st = R.d.stiger;
  if (st && p.lage === 'spel' && !R.arena) {
    if (!R.stig) { if (p.y < st.fran) R.stig = Math.min(R.h * RUTA + 30, p.y + 250); }
    else {
      R.stig = Math.min(R.stig - st.v * (W.svar ? 1.25 : 1), W.ky + VH + 170);
      if (p.y + p.h > R.stig + 8) { ev(W, 'grotplask', p.x + 6, R.stig + 4); W.orsak = 'stigande'; skadaSpelare(W, true); }
    }
  }
  // laxar hoppar upp ur vattnet
  if (p.lage === 'spel') for (const l of R.d.laxar) if (p.x > l.x0 && p.x < l.x1 && ++R.laxT > l.takt / (W.svar ? 1.35 : 1)) {
    R.laxT = Math.floor(slump(W) * 26);
    const e = nyFiende({ t: 'lax', x: Math.max(l.x0, Math.min(l.x1, p.x + p.vx * 46 + slump(W) * 250 - 125)), y: (R.d.vatten || R.h * RUTA) + 14, vy: -5 - slump(W) * 1.5 });
    e.vx = (slump(W) < .5 ? -1 : 1) * (.25 + slump(W) * .9); e.aktiv = true; R.ents.push(e); ev(W, 'plask', e.x, R.d.vatten || R.h * RUTA - 12);
  }
  if (p.lage === 'spel') motFiender(W);
  let n = 0; for (let i = 0; i < R.ents.length; i++) if (!R.ents[i].dod) R.ents[n++] = R.ents[i]; R.ents.length = n;

  // lägereld, klocka, arena
  if (p.lage === 'spel') {
    for (const k of R.d.eldar) if (Math.abs(p.x + p.w / 2 - k.x * RUTA - 8) < 12 && Math.abs(p.y + p.h - k.y * RUTA) < 48 && !(W.kontroll && W.kontroll.nr >= k.nr)) {
      W.kontroll = { rum: W.ri, x: k.x * RUTA, y: k.y * RUTA, nr: k.nr, poang: W.poang + 500 }; ev(W, 'kontroll', k.x * RUTA, k.y * RUTA - 16); poang(W, 500, k.x * RUTA, k.y * RUTA - 24);
    }
    const k = R.d.klocka;
    if (k && p.x + p.w / 2 >= k.x * RUTA + 6 && p.y + p.h <= k.y * RUTA + 4) {
      const styrka = Math.min(1, Math.abs(p.vx) / G.SPRING) * .65 + Math.max(0, Math.min(1, (k.y * RUTA - p.y - p.h) / 80)) * .35;
      p.lage = 'klocka'; p.t = 0; p.x = k.x * RUTA + 8 - p.w; p.vx = p.vy = 0; p.rikt = 1; p.stjarna = 0; p.plat = -1; p.klocka = styrka;
      if (p.ducka) { p.ducka = false; p.y -= G.STORA - G.SMA; p.h = G.STORA; }
      p.y = Math.max(p.y, (k.y - k.hojd) * RUTA);
      const s = styrka > .97 ? 5000 : styrka > .8 ? 2000 : styrka > .55 ? 1000 : styrka > .3 ? 500 : 100;
      poang(W, s, p.x + 14, p.y); ev(W, 'klocka', k.x * RUTA, (k.y - k.hojd) * RUTA, styrka);
    }
    const a = R.d.arena;
    if (a && !R.arena && (a.lucka ? p.mark && p.y + p.h <= a.golv * RUTA + .5 && (p.x > (a.lucka[0] + a.lucka[1]) * RUTA || p.x + p.w < a.lucka[0] * RUTA) : p.x > (a.x0 + 2) * RUTA && p.y + p.h > a.y0 * RUTA)) {
      R.arena = 1; W.boss = 1; ev(W, 'boss', p.x, p.y, a.boss);
      if (a.lucka) { for (let i = 0; i < a.lucka[1]; i++) R.rutor[a.golv * R.b + a.lucka[0] + i] = T.GALLER; }
      else for (let cy = a.y0; cy < a.golv; cy++) if (!FAST[rut(R, a.x0, cy)]) R.rutor[cy * R.b + a.x0] = T.GALLER;
    }
    if (W.boss === 1 && !R.ents.some(e => ART[e.t].boss)) {
      W.boss = 2; W.segerT = 0; ev(W, 'bossklar', p.x, p.y);
      for (const e of R.ents) if (!ART[e.t].fynd) { if (ART[e.t].skott) e.dod = true; }
      const s = nyFiende({ t: 'skatt', x: (a.x0 + 12) * RUTA, y: a.y0 * RUTA + 8 }); s.aktiv = true; R.ents.push(s);
    }
  }
  kamera(W, false);
}

/* ---------- möten mellan spelare, fiender och skott ---------- */
function motFiender(W) {
  const p = W.p, R = W.R, es = R.ents;
  for (let i = 0; i < es.length; i++) {
    const e = es[i], a = ART[e.t];
    if (!e.aktiv || e.dod || e.lage === 'bort' || e.lage === 'platt') continue;
    // rullande gråsugga och köttbullar träffar andra
    if (e.t === 'boll' && Math.abs(e.vx) > 1 || e.t === 'bulle') {
      for (let j = 0; j < es.length; j++) {
        const o = es[j];
        if (o === e || !o.aktiv || o.dod || o.lage === 'bort' || o.lage === 'platt' || ART[o.t].fynd || ART[o.t].skott && o.t !== 'kork' || o.t === 'bulle' || o.lage === 'gomd') continue;
        if (!overlappar(e, o)) continue;
        if (e.t === 'bulle') { traffaFiende(W, o, 'bulle', Math.sign(e.vx)); e.dod = true; ev(W, 'puff', e.x, e.y); break; }
        if (o.t === 'boll' && Math.abs(o.vx) > 1) { traffaFiende(W, e, 'boll', -Math.sign(e.vx)); traffaFiende(W, o, 'boll', Math.sign(e.vx)); break; }
        if (traffaFiende(W, o, 'boll', Math.sign(e.vx), true)) { komboPoang(W, Math.min(e.n1++, 10), o.x, o.y); }
      }
      if (e.t === 'bulle' || e.dod) continue;
    }
    if (a.egen || p.lage !== 'spel') continue;
    if (a.fynd) {
      if (e.lage === 'upp' && e.tt < 12 || !overlappar(p, e)) continue;
      e.dod = true;
      if (e.t === 'honung') { if (p.stor === 0) vaxa(W, 1); else ev(W, 'vaxer', p.x, p.y); poang(W, 1000, e.x, e.y); }
      else if (e.t === 'slev') { if (p.stor < 2) vaxa(W, 2); else ev(W, 'vaxer', p.x, p.y); poang(W, 1000, e.x, e.y); }
      else if (e.t === 'stjarna') { p.stjarna = 620; p.tagtid = 0; ev(W, 'stjarna', p.x, p.y); poang(W, 1000, e.x, e.y); }
      else if (e.t === 'liv') extraLiv(W, e.x, e.y);
      else if (e.t === 'skatt') { p.lage = 'seger'; p.t = 0; p.tagtid = 0; p.skydd = 0; p.stjarna = 0; ev(W, 'skatt', e.x, e.y); poang(W, 5000, e.x, e.y); }
      if (p.lage !== 'spel' || W.frys) return;
      continue;
    }
    // lite snällare träffyta än bilden
    const m = a.marg === undefined ? 2 : a.marg;
    if (!(p.x < e.x + e.w - m && p.x + p.w > e.x + m && p.y < e.y + e.h - m && p.y + p.h > e.y + (a.stampa ? 0 : m))) continue;
    if (e.lage === 'gomd') continue;
    if (p.stjarna > 0) { if (traffaFiende(W, e, 'stjarna', p.x < e.x ? 1 : -1, true)) komboPoang(W, Math.min(p.tagtid++, 10), e.x, e.y); continue; }
    const uppifran = !p.sim && p.vy > .2 && p.y + p.h - p.vy <= e.y + e.h * .55 + Math.max(0, e.vy);
    if (uppifran && a.stampa) {
      if (e.spark > 0) continue;
      stampa(W, e);
      continue;
    }
    if (e.t === 'boll' && Math.abs(e.vx) < .1) { // sparka i väg en ihoprullad gråsugga
      e.vx = (p.x + p.w / 2 < e.x + e.w / 2 ? 1 : -1) * 3.3; e.spark = 12; e.n1 = 2; poang(W, 300, e.x, e.y); ev(W, 'spark', e.x, e.y); continue;
    }
    if (e.spark > 0 || a.snall) continue;
    W.orsak = e.t; skadaSpelare(W);
    if (a.skott && e.t !== 'kork' && e.t !== 'visp' && e.t !== 'bubbla') e.dod = true;
    if (p.lage !== 'spel' || W.frys) return;
  }
}

/* ---------- kopiera hela läget (för provspelaren) ---------- */
export function klona(W) {
  const N = Object.assign({}, W);
  N.p = Object.assign({}, W.p); N.ev = [];
  N.rum = W.rum.map(R => {
    if (!R) return null;
    const r = Object.assign({}, R); r.rutor = R.rutor.slice();
    r.ents = new Array(R.ents.length); for (let i = 0; i < R.ents.length; i++) { const e = R.ents[i]; r.ents[i] = e.aktiv ? kopiera(e) : e; } // sovande fiender ändras aldrig och kan delas
    r.plat = new Array(R.plat.length); for (let i = 0; i < R.plat.length; i++) r.plat[i] = Object.assign({}, R.plat[i]);
    r.stotar = R.stotar.map(s => Object.assign({}, s)); r.fler = {}; for (const k in R.fler) r.fler[k] = Object.assign({}, R.fler[k]);
    return r;
  });
  N.R = N.rum[W.ri];
  return N;
}
