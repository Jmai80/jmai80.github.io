// Alla som rör sig utom Morris: gröteländen, skogens djur, fynd, skott och bossar.
import { T, FAST, RUTA, VB, VH } from './rutor.js';
import { kollX, kollY, rut, fastVid, slump, ev, poang, komboPoang, skadaSpelare, G } from './sim.js';

const golv = Math.floor;

// stampa: går att hoppa på. eld: tål inte köttbullar. fynd: saker man tar. skott: sådant som flyger omkring.
// egen: sköter sina möten själv. alltid: rör sig även utanför bild. marg: hur snäll träffytan är.
export const ART = {
  klump:   { w: 14, h: 13, stampa: 1, eld: 1, p: 100 },
  sugga:   { w: 14, h: 12, stampa: 1, eld: 1, p: 100 },
  sugga2:  { w: 14, h: 12, stampa: 1, eld: 1, p: 200 },            // vänder vid kanten
  boll:    { w: 13, h: 13, stampa: 1, eld: 1, p: 300 },
  igelkott:{ w: 14, h: 12, eld: 1, p: 300 },
  mygg:    { w: 14, h: 12, stampa: 1, eld: 1, p: 200, marg: 3 },
  al:      { w: 14, h: 22, eld: 1, p: 300, marg: 3, egenY: 1 },
  ekorre:  { w: 14, h: 20, stampa: 1, eld: 1, p: 500 },
  skata:   { w: 20, h: 12, stampa: 1, eld: 1, p: 800, marg: 3 },
  gadda:   { w: 26, h: 10, eld: 1, p: 300, marg: 3 },
  manet:   { w: 14, h: 16, eld: 1, p: 200, marg: 3 },
  krafta:  { w: 18, h: 11, stampa: 1, eld: 1, p: 400 },
  lammel:  { w: 13, h: 10, stampa: 1, eld: 1, p: 200 },
  lax:     { w: 14, h: 14, stampa: 1, eld: 1, p: 200, marg: 3 },
  kanon:   { w: 16, h: 16, snall: 1, egen: 1 },
  snoboll: { w: 20, h: 20, eld: 1, p: 200, marg: 4 },
  kork:    { w: 14, h: 10, stampa: 1, skott: 1, p: 200, marg: 2 },
  bubbla:  { w: 12, h: 12, skott: 1, alltid: 1, marg: 2 },
  istapp:  { w: 8, h: 14, skott: 1, marg: 2 },
  visp:    { w: 1, h: 1, skott: 1, egen: 1 },
  kotte:   { w: 9, h: 9, skott: 1, marg: 1 },
  flinga:  { w: 8, h: 8, skott: 1, marg: 1 },
  sten:    { w: 10, h: 10, skott: 1, marg: 1 },
  klick:   { w: 12, h: 12, skott: 1, marg: 2 },
  burr:    { w: 11, h: 11, skott: 1, marg: 1 },
  vag:     { w: 14, h: 14, skott: 1, marg: 3 },
  bulle:   { w: 8, h: 8, skott: 1, egen: 1 },
  honung:  { w: 14, h: 15, fynd: 1 },
  slev:    { w: 14, h: 15, fynd: 1 },
  stjarna: { w: 14, h: 14, fynd: 1 },
  liv:     { w: 14, h: 14, fynd: 1 },
  skatt:   { w: 22, h: 18, fynd: 1 },
  havre:   { w: 34, h: 32, stampa: 1, boss: 1, eld: 1, p: 5000, marg: 4 },
  manna:   { w: 36, h: 32, stampa: 1, boss: 1, eld: 1, p: 2000, marg: 4 },
  rag:     { w: 32, h: 36, stampa: 1, boss: 1, eld: 1, p: 5000, marg: 4 },
  greve:   { w: 40, h: 40, stampa: 1, boss: 1, eld: 1, p: 10000, marg: 5 },
};

export function nyFiende(d) {
  const a = ART[d.t];
  return {
    t: d.t, d, x: d.x, y: d.y, w: d.w || a.w, h: d.h || a.h, vx: d.vx || 0, vy: d.vy || 0, rikt: d.rikt || -1,
    lage: d.lage || '', tt: d.fas || 0, tid: 0, n1: 0, n2: 0, bx: d.x, by: d.y, aktiv: false, dod: false, mark: false, spark: 0,
    skydd: 0, liv: d.liv || 1, v: d.v || 0,
  };
}

// snabb kopia, samma fält i samma ordning som nyFiende
export function kopiera(e) {
  return {
    t: e.t, d: e.d, x: e.x, y: e.y, w: e.w, h: e.h, vx: e.vx, vy: e.vy, rikt: e.rikt,
    lage: e.lage, tt: e.tt, tid: e.tid, n1: e.n1, n2: e.n2, bx: e.bx, by: e.by, aktiv: e.aktiv, dod: e.dod, mark: e.mark, spark: e.spark,
    skydd: e.skydd, liv: e.liv, v: e.v,
  };
}

/* ---------- träffar ---------- */
function bort(W, e, r) { e.lage = 'bort'; e.vx = (r || 1) * 1.1; e.vy = -3.2; e.tt = 0; }

// Morris landar på någon
export function stampa(W, e) {
  const p = W.p, a = ART[e.t];
  let hopp = p.fh ? G.STUDS_HOG : G.STUDS;
  if (a.boss) { if (!bossTraff(W, e, 3)) { p.vy = -5.4; p.hoppar = false; ev(W, 'klong', e.x + e.w / 2, e.y); e.spark = 14; return; } p.vy = -5; p.hoppar = true; p.vx += (p.x + p.w / 2 < e.x + e.w / 2 ? -1 : 1) * .8; return; }
  if (e.t === 'boll') {
    if (Math.abs(e.vx) > .1) { e.vx = 0; e.tt = 0; e.spark = 10; ev(W, 'stampa', e.x, e.y); komboPoang(W, p.kombo++, e.x, e.y); }
    else { e.vx = (p.x + p.w / 2 < e.x + e.w / 2 ? 1 : -1) * 3.3; e.spark = 12; e.n1 = 2; ev(W, 'spark', e.x, e.y); poang(W, 300, e.x, e.y); hopp = G.STUDS; }
  } else {
    ev(W, 'stampa', e.x + e.w / 2, e.y);
    komboPoang(W, p.kombo++, e.x, e.y);
    if (e.t === 'klump') { e.lage = 'platt'; e.tt = 0; e.vx = 0; }
    else if (e.t === 'sugga' || e.t === 'sugga2') { const y = e.y + e.h; e.n2 = e.t === 'sugga2' ? 1 : 0; e.t = 'boll'; e.w = 13; e.h = 13; e.y = y - 13; e.vx = 0; e.tt = 0; e.lage = ''; e.spark = 10; }
    else if (e.t === 'krafta' && e.lage !== 'rygg') { e.lage = 'rygg'; e.tt = 0; e.vx = 0; e.spark = 14; }
    else bort(W, e, p.rikt);
  }
  p.vy = -hopp; p.hoppar = !!p.fh; p.mark = false; p.coyote = 0;
}

// Annan träff: 'bulle', 'boll', 'stjarna' eller 'stot' (underifrån). Ger true om den dog.
export function traffaFiende(W, e, hur, r, tyst) {
  const a = ART[e.t];
  if (a.egen || a.fynd || e.lage === 'bort') return false;
  if (a.boss) { if (hur === 'bulle') { bossTraff(W, e, 1); ev(W, 'duns', e.x, e.y); } else if (hur === 'stjarna') { if (e.skydd === 0) bossTraff(W, e, 3); } return false; }
  if (a.skott && e.t !== 'kork') { if (hur === 'stjarna') e.dod = true; return false; }
  if (hur === 'bulle' && !a.eld) return false;
  bort(W, e, r); ev(W, 'traff', e.x + e.w / 2, e.y + e.h / 2);
  if (!tyst) poang(W, a.p || 100, e.x, e.y);
  return true;
}

/* ---------- gemensamma steg ---------- */
function ga(W, e, kant) {
  const R = W.R;
  e.vy = Math.min(e.vy + .3, 4.2);
  if (R.d.vatten !== undefined && e.y > R.d.vatten) e.vy = Math.min(e.vy, 1.2);
  if (e.vx && kollX(R, e, e.vx)) { e.vx = -e.vx; e.rikt = Math.sign(e.vx); }
  e.mark = kollY(R, e, e.vy) === 1;
  if (e.mark) {
    e.vy = 0;
    if (kant && e.vx) { const fx = e.vx > 0 ? e.x + e.w - 1 : e.x + 1; if (!fastVid(R, fx, e.y + e.h + 3)) { e.vx = -e.vx; e.x += e.vx * 2; e.rikt = Math.sign(e.vx); } }
  }
  if (e.y > R.h * RUTA + 30) e.dod = true;
}
function motAndra(W, e) { // fiender som går vänder när de möts
  for (const o of W.R.ents) {
    if (o === e || !o.aktiv || o.lage || !VANDRARE[o.t] || o.vx * e.vx >= 0) continue;
    if (o.x < e.x + e.w && o.x + o.w > e.x && Math.abs(o.y - e.y) < 10 && (o.x - e.x) * e.vx > 0) { e.vx = -e.vx; o.vx = -o.vx; e.rikt = Math.sign(e.vx); o.rikt = Math.sign(o.vx); return; }
  }
}
const VANDRARE = { klump: 1, sugga: 1, sugga2: 1, igelkott: 1, krafta: 1 };
function falla(W, e, g, max) { e.vy = Math.min(e.vy + g, max || 5); e.x += e.vx; e.y += e.vy; if (e.y > W.R.h * RUTA + 40) e.dod = true; }
function hem(W) { return W.svar ? 1.35 : 1; }

function vandrare(fart, kant) {
  return (W, e) => {
    e.tid++;
    if (e.lage === 'bort') return falla(W, e, .2);
    if (e.lage === 'platt') { if (++e.tt > 30) e.dod = true; return; }
    if (!e.vx) { e.vx = e.rikt * fart * hem(W); }
    ga(W, e, kant || e.d.kant); motAndra(W, e);
  };
}
function skjut(W, t, x, y, vx, vy) { const s = nyFiende({ t, x, y, vx, vy }); s.aktiv = true; W.R.ents.push(s); return s; }

/* ---------- varje sort ---------- */
export const UPPD = {
  klump: vandrare(.5),
  sugga: vandrare(.52),
  sugga2: vandrare(.6, true),
  igelkott: vandrare(.42, true),

  boll(W, e) {
    e.tid++;
    if (e.spark > 0) e.spark--;
    if (e.lage === 'bort') return falla(W, e, .2);
    const R = W.R;
    if (Math.abs(e.vx) > .1) {
      e.vy = Math.min(e.vy + .3, 4.2);
      const x0 = e.x, vagg = kollX(R, e, e.vx);
      if (vagg) {
        const cx = golv((vagg > 0 ? e.x + e.w + 2 : e.x - 2) / RUTA), cy = golv((e.y + 6) / RUTA), t = rut(R, cx, cy);
        if (t === T.KNACKE || t === T.BURK) knuffa(W, cx, cy);
        e.vx = -e.vx; ev(W, 'duns', e.x, e.y);
      }
      if (kollY(R, e, e.vy) === 1) e.vy = 0;
      if (e.y > R.h * RUTA + 30) e.dod = true;
    } else {
      e.vx = 0; e.vy = Math.min(e.vy + .3, 4.2); if (kollY(R, e, e.vy) === 1) e.vy = 0;
      if (++e.tt > 420) { e.t = e.n2 ? 'sugga2' : 'sugga'; e.w = 14; e.y += e.h - 12; e.h = 12; e.tt = 0; e.vx = 0; e.rikt = W.p.x < e.x ? -1 : 1; e.n1 = 0; }
    }
  },

  mygg(W, e) {
    e.tid++;
    if (e.lage === 'bort') return falla(W, e, .2);
    if (e.d.sicksack) { // hänger kvar och svävar upp och ner
      e.y = e.by + Math.sin((e.tid + e.tt) * .035) * e.d.sicksack; e.rikt = W.p.x < e.x ? -1 : 1; e.x = e.bx + Math.sin(e.tid * .021) * 6;
    } else { e.x += e.rikt * .85 * hem(W); e.y = e.by + Math.sin((e.tid + e.tt) * .06) * 20; }
  },

  al(W, e) { // bor i ett rör
    if (e.lage === 'bort') return falla(W, e, .2);
    const ner = e.d.ner ? -1 : 1, d = e.d, c = 205;
    if (e.lage === '') { e.lage = 'gomd'; e.tt = d.fas || 40; }
    e.tt++;
    const nara = Math.abs(W.p.x + W.p.w / 2 - (e.x + e.w / 2)) < 27;
    if (e.lage === 'gomd') { e.y = d.y + 24 * ner; if (e.tt > 80) { if (nara) e.tt = 60; else { e.lage = 'upp'; e.tt = 0; } } }
    else if (e.lage === 'upp') { e.y = d.y + 24 * ner * (1 - e.tt / 26); if (e.tt >= 26) { e.lage = 'ute'; e.tt = 0; } }
    else if (e.lage === 'ute') { e.y = d.y; if (e.tt > (W.svar ? 80 : 62)) { e.lage = 'ner'; e.tt = 0; } }
    else if (e.lage === 'ner') { e.y = d.y + 24 * ner * (e.tt / 26); if (e.tt >= 26) { e.lage = 'gomd'; e.tt = 0; } }
    e.tid++;
  },

  ekorre(W, e) {
    e.tid++;
    if (e.lage === 'bort') return falla(W, e, .2);
    const p = W.p; e.rikt = p.x < e.x ? -1 : 1;
    e.vy = Math.min(e.vy + .22, 4.2);
    if (kollX(W.R, e, e.vx)) e.vx = -e.vx;
    e.mark = kollY(W.R, e, e.vy) === 1; if (e.mark) e.vy = 0;
    if (e.y > W.R.h * RUTA + 30) { e.dod = true; return; }
    if (e.mark) {
      const steg = golv(e.tid / 50) % 4; e.vx = steg === 0 ? .4 : steg === 2 ? -.4 : 0;
      const fx = e.vx > 0 ? e.x + e.w : e.x; if (e.vx && !fastVid(W.R, fx, e.y + e.h + 3)) e.vx = 0;
      if (e.tid % 170 === 169) { e.vy = -4.4; e.mark = false; e.vx = 0; }
    }
    const takt = W.svar ? 62 : 100;
    if (e.tt > 0) e.tt--;
    if (++e.n1 >= takt && Math.abs(p.x - e.x) < 220) {
      e.n1 = golv(slump(W) * 24); e.tt = 16;
      const dx = p.x - e.x, tid = 58, vx = Math.max(-2.5, Math.min(2.5, dx / tid + (slump(W) - .5) * .5));
      skjut(W, 'kotte', e.x + 3, e.y - 2, vx, -3.4 - slump(W) * .8); ev(W, 'kast2', e.x, e.y);
    }
  },

  skata(W, e) {
    e.tid++;
    if (e.lage === 'bort') return falla(W, e, .2);
    const p = W.p, d = e.d, inne = p.x > d.x0 && p.x < d.x1;
    const mal = inne ? p.x + p.vx * 34 + Math.sin(e.tid * .017) * 60 : e.x + 300;
    e.vx += Math.max(-.07, Math.min(.07, (mal - e.x) * .004)); e.vx = Math.max(-2.7, Math.min(2.7, e.vx)) * .985;
    e.x += e.vx; e.y = d.y + Math.sin(e.tid * .05) * 7; e.rikt = Math.abs(e.vx) > .2 ? Math.sign(e.vx) : e.rikt;
    if (e.tt > 0) e.tt--;
    if (inne && ++e.n1 > (W.svar ? 100 : 140)) { let n = 0; for (const o of W.R.ents) if (o.t === 'burr') n++; if (n < 3) { e.n1 = 0; e.tt = 20; skjut(W, 'burr', e.x + 5, e.y + 10, e.vx * .3, -1); ev(W, 'skratt', e.x, e.y); } }
    if (!inne && e.tid > 200 && Math.abs(e.x - W.kx - VB / 2) > VB) e.aktiv = false;
  },
  burr(W, e) {
    e.tid++;
    if (!e.mark) { e.vy = Math.min(e.vy + .13, 3.4); if (kollX(W.R, e, e.vx)) e.vx = -e.vx; if (kollY(W.R, e, e.vy) === 1) { e.mark = true; e.vx = 0; e.vy = 0; } }
    if (e.tid > 330 || e.y > W.R.h * RUTA + 30) e.dod = true;
  },

  gadda(W, e) {
    e.tid++;
    if (e.lage === 'bort') return falla(W, e, .08, 1.6);
    const p = W.p; let v = .85;
    if (e.d.hugg) { // ligger still, hugger när någon simmar förbi
      if (e.lage === '') { e.vx = 0; if (Math.abs(p.y - e.y) < 26 && p.x < e.x && e.x - p.x < 150) { e.lage = 'hugg'; e.tt = 0; ev(W, 'hugg', e.x, e.y); } e.y = e.by + Math.sin(e.tid * .05) * 2; return; }
      if (++e.tt < 24) return; v = 2.7;
    } else e.y += Math.max(-.22, Math.min(.22, (p.y - e.y) * .01));
    e.x -= v * hem(W); e.rikt = -1;
    if (e.x < -40) e.dod = true;
  },
  manet(W, e) {
    e.tid++;
    if (e.lage === 'bort') return falla(W, e, .08, 1.6);
    const p = W.p, c = (e.tid + e.tt) % 88;
    if (c === 0) { const upp = p.y < e.y + 6; e.vx = Math.sign(p.x - e.x) * .95; e.vy = upp ? -2.1 : -.55; e.n1 = 20; }
    if (e.n1 > 0) e.n1--;
    e.vx *= .972; e.vy = Math.min(e.vy + .045, .75); e.x += e.vx; e.y += e.vy;
    const yta = (W.R.d.vatten || 0) + 6; if (e.y < yta) { e.y = yta; e.vy = 0; }
    if (e.y > W.R.h * RUTA - 40) { e.y = W.R.h * RUTA - 40; e.vy = -.4; }
  },
  krafta(W, e) {
    e.tid++;
    if (e.spark > 0) e.spark--;
    if (e.lage === 'bort') return falla(W, e, .2);
    if (e.lage === 'rygg') { e.vx = 0; ga(W, e); if (++e.tt > 230) { e.lage = ''; e.vy = -2; } return; }
    const c = e.tid % 150; e.vx = c < 100 ? e.rikt * .62 * hem(W) : 0;
    ga(W, e, true); if (c === 149 && slump(W) < .5) e.rikt = -e.rikt;
  },
  lammel(W, e) {
    e.tid++;
    if (e.lage === 'bort') return falla(W, e, .2);
    const p = W.p;
    if (e.lage === '') { e.vx = 0; ga(W, e); e.rikt = p.x < e.x ? -1 : 1; if (Math.abs(p.x - e.x) < (e.d.syn || 150) && Math.abs(p.y - e.y) < 80) { e.lage = 'arg'; e.tt = 0; e.vy = -2; ev(W, 'pip', e.x, e.y); } return; }
    if (++e.tt < 30) { e.vx = 0; ga(W, e); return; }
    if (e.tt === 30) e.vx = e.rikt * 1.75 * hem(W);
    ga(W, e);
  },
  lax(W, e) {
    e.tid++;
    if (e.lage === 'bort') return falla(W, e, .2);
    e.vy = Math.min(e.vy + .125, 4.6); e.x += e.vx; e.y += e.vy; if (e.vx) e.rikt = Math.sign(e.vx);
    if (e.y > (W.R.d.vatten || W.R.h * RUTA) + 20 && e.vy > 0) e.dod = true;
  },

  snoboll(W, e) {
    e.tid++;
    if (e.lage === 'bort') { e.dod = true; ev(W, 'snokross', e.x + 10, e.y + 10); return; }
    const m = e.rikt * 1.55 * hem(W); e.vx += Math.sign(m - e.vx) * .06; e.vy = Math.min(e.vy + .26, 4.6);
    if (kollX(W.R, e, e.vx)) { e.dod = true; ev(W, 'snokross', e.x + 10, e.y + 10); return; }
    if (kollY(W.R, e, e.vy) === 1) { if (e.vy > 2.5) { ev(W, 'duns', e.x, e.y); e.vy = -1.3; } else e.vy = 0; }
    if (e.y > W.R.h * RUTA + 30 || e.x < -40) e.dod = true;
  },
  kanon(W, e) {
    e.tid++;
    const p = W.p, dx = p.x + p.w / 2 - e.x - 8;
    if (e.tt > 0) e.tt--;
    if (++e.n1 > (e.d.takt || 150) / hem(W)) {
      const at = e.d.rikt || (dx < 0 ? -1 : 1);
      if (Math.abs(dx) > 44 && Math.abs(dx) < 330 && (e.d.rikt ? dx * at > 0 : true) && Math.abs(e.x - W.kx - VB / 2) < VB / 2 + 40) {
        e.n1 = 0; e.tt = 14; skjut(W, 'kork', e.x + (at > 0 ? 14 : -12), e.y + 3, at * 1.75 * hem(W), 0).rikt = at; ev(W, 'kork', e.x + 8, e.y);
      } else e.n1 -= 20;
    }
  },
  kork(W, e) { e.tid++; if (e.lage === 'bort') return falla(W, e, .2); e.x += e.vx; if (e.x < W.kx - 200 || e.x > W.kx + VB + 200) e.dod = true; },

  bubbla(W, e) {
    const d = e.d;
    if (e.lage === '') { e.lage = 'gomd'; e.tt = d.fas || 0; e.y = d.y; }
    e.tid++;
    if (e.lage === 'gomd') { e.y = d.y; if (++e.tt > (d.per || 130)) { e.lage = 'hopp'; e.vy = -Math.sqrt(2 * .13 * d.hojd); e.tt = 0; ev(W, 'bubbla', e.x, e.y); } }
    else { e.vy += .13; e.y += e.vy; if (e.y >= d.y && e.vy > 0) { e.y = d.y; e.lage = 'gomd'; e.tt = 0; } }
  },
  istapp(W, e) {
    const p = W.p; e.tid++;
    if (e.lage === '') { if (Math.abs(p.x + p.w / 2 - e.x - 4) < 26 && p.y > e.y) { e.lage = 'darr'; e.tt = 0; ev(W, 'is', e.x, e.y); } }
    else if (e.lage === 'darr') { if (++e.tt > (W.svar ? 16 : 26)) { e.lage = 'fall'; e.vy = 0; } }
    else { e.vy = Math.min(e.vy + .26, 4.8); if (kollY(W.R, e, e.vy) === 1) { e.dod = true; ev(W, 'iskross', e.x, e.y + 8); } if (e.y > W.R.h * RUTA + 20) e.dod = true; }
  },
  visp(W, e) { // stor grötvisp som snurrar runt ett nav
    const d = e.d, p = W.p; e.tid++; e.v += (d.hast || .024) * (W.svar ? 1.25 : 1);
    if (e.tid === 1) e.v = d.v0 || 0;
    if (p.lage !== 'spel' || p.skydd > 0 || p.stjarna > 0) return;
    const cx = d.x + 8, cy = d.y + 8;
    for (let arm = 0; arm < (d.armar || 1); arm++) {
      const v = e.v + arm * Math.PI * 2 / (d.armar || 1), ca = Math.cos(v), sa = Math.sin(v);
      for (let r = 12; r <= d.langd; r += 8) {
        const x = cx + ca * r, y = cy + sa * r;
        if (x > p.x - 2 && x < p.x + p.w + 2 && y > p.y - 1 && y < p.y + p.h + 1) { W.orsak = 'visp'; skadaSpelare(W); return; }
      }
    }
  },
  kotte(W, e) { e.tid++; e.vy = Math.min(e.vy + .13, 4); e.x += e.vx; e.y += e.vy; if (fastVid(W.R, e.x + 4, e.y + 8) === 1 && e.vy > 0) { e.dod = true; ev(W, 'smul', e.x, e.y); } if (e.y > W.R.h * RUTA + 20) e.dod = true; },
  flinga(W, e) { UPPD.kotte(W, e); },
  sten(W, e) { e.tid++; e.vy = Math.min(e.vy + .17, 4.4); e.x += e.vx; e.y += e.vy; if (fastVid(W.R, e.x + 5, e.y + 9) === 1 && e.vy > 0) { e.dod = true; ev(W, 'smul', e.x, e.y); } if (e.y > W.R.h * RUTA + 20) e.dod = true; },
  klick(W, e) { e.tid++; e.vy = Math.min(e.vy + .15, 4); e.x += e.vx; e.y += e.vy; if (fastVid(W.R, e.x + 6, e.y + 11) === 1 && e.vy > 0) { e.dod = true; ev(W, 'splatt', e.x + 6, e.y + 10); } if (e.y > W.R.h * RUTA + 20) e.dod = true; },
  vag(W, e) { e.tid++; e.x += e.vx; e.h = 14; if (fastVid(W.R, e.vx > 0 ? e.x + e.w : e.x, e.y + 6) === 1 || e.tid > 400) e.dod = true; },

  bulle(W, e) {
    e.tid++; const R = W.R;
    const vatt = R.d.vatten !== undefined && e.y > R.d.vatten;
    e.vy = Math.min(e.vy + (vatt ? .08 : .28), vatt ? 1.4 : 3.6);
    if (kollX(R, e, e.vx)) { e.dod = true; ev(W, 'puff', e.x + 4, e.y + 4); return; }
    if (kollY(R, e, e.vy) === 1) e.vy = vatt ? -1.2 : -2.7;
    if (e.x < W.kx - 20 || e.x > W.kx + VB + 20 || e.y > R.h * RUTA + 20) e.dod = true;
  },

  honung(W, e) { fynd(W, e, .95); },
  liv(W, e) { fynd(W, e, 1.1); },
  slev(W, e) { fynd(W, e, 0); },
  stjarna(W, e) { fynd(W, e, 1.25, -4.1); },
  skatt(W, e) { e.tid++; e.vy = Math.min(e.vy + .12, 2); if (kollY(W.R, e, e.vy) === 1) e.vy = e.n1++ < 2 ? -1.8 : 0; if (e.y > W.R.h * RUTA) e.y = 0; },

  /* ---------- bossar ---------- */
  havre(W, e) { // Baron Havre hoppar runt och strör havregryn
    if (boss(W, e)) return;
    const p = W.p, ilska = 3 - e.liv;
    if (e.lage === '') { e.lage = 'vila'; e.tt = 0; }
    if (e.lage === 'vila') {
      e.vx = 0; e.rikt = p.x < e.x + 10 ? -1 : 1;
      if (++e.tt > 52 - ilska * 11) { e.lage = 'hopp'; e.vy = -5.1 - ilska * .3; const dx = p.x - e.x - 10; e.vx = Math.max(-2, Math.min(2, dx / 62)); if (Math.abs(e.vx) < .5) e.vx = e.rikt * .7; ev(W, 'bosshopp', e.x, e.y); }
    }
    e.vy = Math.min(e.vy + .16, 4.6);
    if (kollX(W.R, e, e.vx)) e.vx = -e.vx * .5;
    if (kollY(W.R, e, e.vy) === 1) {
      if (e.lage === 'hopp') {
        e.lage = 'vila'; e.tt = 0; e.vx = 0; W.skak = 10; ev(W, 'bossland', e.x + e.w / 2, e.y + e.h);
        if (++e.n1 % 2 === 0) { ev(W, 'kast2', e.x, e.y); for (let k = -1; k <= 1; k++) skjut(W, 'flinga', e.x + e.w / 2 - 4, e.y, e.rikt * (1.3 + k * .55), -3.6 + k * .2); }
      }
      e.vy = 0;
    }
  },

  manna(W, e) { // Fröken Manna är mannagrynspudding: varje träff delar henne i två
    if (boss(W, e)) return;
    const st = e.d.st || 3;
    e.vy = Math.min(e.vy + .15, 4.4);
    if (!e.vx) e.vx = e.rikt * (st === 3 ? .8 : st === 2 ? 1.2 : 1.55);
    if (kollX(W.R, e, e.vx)) { e.vx = -e.vx; e.rikt = Math.sign(e.vx); }
    if (kollY(W.R, e, e.vy) === 1) {
      if (e.tt === 0) ev(W, 'geleljud', e.x, e.y, st);
      e.vy = 0; if (++e.tt > (st === 3 ? 22 : 10)) { e.tt = 0; e.vy = st === 3 ? -4.7 : st === 2 ? -4.9 : -4.1; if (st < 3 && slump(W) < .35) { e.vx = -e.vx; e.rikt = Math.sign(e.vx); } }
      e.mark = true;
    } else e.mark = false;
  },

  rag(W, e) { // Herr Råg har stekpanna på huvudet. Locka honom att springa in i väggen!
    if (boss(W, e)) return;
    const p = W.p, ilska = 3 - e.liv;
    e.vy = Math.min(e.vy + .22, 4.6);
    if (e.lage === '') { e.lage = 'sikta'; e.tt = 0; }
    e.tt++;
    if (e.lage === 'sikta') { e.vx = 0; e.rikt = p.x + p.w / 2 < e.x + e.w / 2 ? -1 : 1; if (e.tt > 56 - ilska * 9) { e.lage = 'rusa'; e.tt = 0; ev(W, 'rusa', e.x, e.y); } }
    else if (e.lage === 'rusa') {
      e.vx = e.rikt * Math.min(2.3 + ilska * .5, .4 + e.tt * .09);
      if (e.tt % 9 === 0) ev(W, 'damm', e.x + e.w / 2, e.y + e.h);
      if (kollX(W.R, e, e.vx)) {
        e.lage = 'yr'; e.tt = 0; e.vx = -e.rikt * .9; e.vy = -2.6; W.skak = 22; ev(W, 'krock', e.x + e.w / 2, e.y + 10);
        const a = W.R.d.arena; for (let k = 0; k < 2 + ilska; k++) { const s = skjut(W, 'sten', (a.x0 + 3 + slump(W) * 18) * RUTA, a.y0 * RUTA + 4, 0, -.5 - k * .9); s.n1 = 1; }
      }
      if (kollY(W.R, e, e.vy) === 1) e.vy = 0;
      return;
    } else if (e.lage === 'yr') {
      e.vx *= .94; if (e.tt > 150 - ilska * 16) { e.lage = 'sikta'; e.tt = 0; }
    }
    if (kollX(W.R, e, e.vx)) e.vx = 0;
    if (kollY(W.R, e, e.vy) === 1) e.vy = 0;
  },

  greve(W, e) { // Greve Gröt: flygande gryta, sedan stora skutt, sist rent raseri
    if (boss(W, e)) return;
    const p = W.p, R = W.R, a = R.d.arena, fas = e.liv > 4 ? 1 : e.liv > 2 ? 2 : 3;
    const mitt = e.x + e.w / 2, golvY = a.golv * RUTA;
    if (e.n2 !== fas) { e.n2 = fas; e.lage = fas === 1 ? 'flyg' : 'landa'; e.tt = 0; e.vx = 0; if (fas > 1) ev(W, 'vral', mitt, e.y); }
    e.tt++;
    if (fas === 1) {
      const m = (a.x0 + 12.5) * RUTA; e.x = m + Math.sin(e.tid * .0125) * 118 - e.w / 2; e.y = a.y0 * RUTA + 34 + Math.sin(e.tid * .043) * 9; e.rikt = Math.cos(e.tid * .0125) > 0 ? 1 : -1; e.vy = 0;
      if (e.tid % (e.liv === 6 ? 84 : 64) === 40) { skjut(W, 'klick', mitt - 6, e.y + e.h - 6, 0, .4); ev(W, 'kast2', e.x, e.y); }
      return;
    }
    e.vy = Math.min(e.vy + .19, 5);
    if (e.lage === 'landa') { if (kollY(R, e, e.vy) === 1) { e.vy = 0; if (e.tt > 60) { e.lage = 'vila'; e.tt = 0; } } return; }
    if (e.lage === 'vila') {
      e.vx = 0; e.rikt = p.x + p.w / 2 < mitt ? -1 : 1;
      if (e.tt > (fas === 2 ? 50 : 34)) {
        e.tt = 0; const val = fas === 3 && e.n1 % 3 === 2 ? 'rusa' : 'skutt'; e.lage = val; e.n1++;
        if (val === 'skutt') { e.vy = fas === 2 ? -6.1 : -5.4; e.vx = Math.max(-2.5, Math.min(2.5, (p.x - mitt) / 62)); ev(W, 'bosshopp', e.x, e.y); } else ev(W, 'rusa', e.x, e.y);
      }
    } else if (e.lage === 'rusa') { e.vx = e.tt < 18 ? 0 : e.rikt * 2.9; if (e.tt % 8 === 0 && e.tt > 18) ev(W, 'damm', mitt, e.y + e.h); if (e.tt > 90) { e.lage = 'vila'; e.tt = 0; } }
    if (kollX(R, e, e.vx)) { if (e.lage === 'rusa') { e.lage = 'vila'; e.tt = 0; W.skak = 14; ev(W, 'krock', mitt, e.y + 20); } e.vx = 0; }
    if (kollY(R, e, e.vy) === 1) {
      e.vy = 0;
      if (e.lage === 'skutt' && e.tt > 4) {
        e.lage = 'vila'; e.tt = 0; W.skak = 16; ev(W, 'bossland', mitt, e.y + e.h);
        const v = fas === 2 ? 1.9 : 2.3; skjut(W, 'vag', mitt - 24, golvY - 14, -v, 0); skjut(W, 'vag', mitt + 10, golvY - 14, v, 0);
      }
    }
  },
};

function knuffa(W, cx, cy) { const R = W.R, i = cy * R.b + cx; if (R.rutor[i] === T.KNACKE && !R.d.innehall[i]) { R.rutor[i] = T.LUFT; W.poang += 50; ev(W, 'kross', cx * RUTA, cy * RUTA); } }

function fynd(W, e, fart, studs) {
  e.tid++;
  if (e.lage === 'upp') { e.y = e.by - e.tt * .5; if (++e.tt > 32) { e.lage = ''; e.y = e.by - 16; e.vx = e.rikt * fart; if (studs) e.vy = studs; } return; }
  const R = W.R;
  if (e.t === 'slev') { e.vy = Math.min(e.vy + .2, 3); if (kollY(R, e, e.vy) === 1) e.vy = 0; return; }
  e.vy = Math.min(e.vy + (studs ? .17 : .24), 4);
  if (kollX(R, e, e.vx)) { e.vx = -e.vx; e.rikt = -e.rikt; }
  const k = kollY(R, e, e.vy); if (k === 1) e.vy = studs || 0; else if (k === -1) e.vy = .5;
  if (e.y > R.h * RUTA + 30) e.dod = true;
}

// Gemensamt för bossar. Ger true när bossen inte ska tänka själv.
function boss(W, e) {
  e.tid++;
  if (e.spark > 0) e.spark--;
  if (e.skydd > 0) e.skydd--;
  if (e.lage === 'bort') { e.vy += .16; e.x += e.vx * .4; e.y += e.vy; if (e.tid % 5 === 0) ev(W, 'splatt', e.x + slump(W) * e.w, e.y + slump(W) * e.h); if (e.y > W.R.h * RUTA + 60) e.dod = true; return true; }
  if (!W.boss) { e.tid = 0; e.vy = Math.min(e.vy + .2, 4); if (e.t !== 'greve' && kollY(W.R, e, e.vy) === 1) e.vy = 0; e.rikt = -1; return true; }
  return false;
}
// kraft 3 = stamp, 1 = köttbulle. Ger false om han står emot.
function bossTraff(W, e, kraft) {
  if (e.lage === 'bort') return true;
  if (e.t === 'rag' && e.lage !== 'yr') return false;
  if (e.skydd > 0) return true;
  e.v += kraft; if (e.v < 3) { ev(W, 'bosspet', e.x, e.y); return true; }
  e.v = 0;
  const st = e.d.st || 3;
  if (e.t === 'manna' && st > 1) {
    ev(W, 'bossont', e.x + e.w / 2, e.y + e.h / 2, e.t); poang(W, 1000, e.x, e.y); e.dod = true;
    const w = st === 3 ? 25 : 15, h = st === 3 ? 22 : 13;
    for (const r of [-1, 1]) {
      const n = nyFiende({ t: 'manna', x: e.x + e.w / 2 - w / 2 + r * 8, y: e.y + e.h - h - 4, w, h, st: st - 1, rikt: r }); n.aktiv = true; n.skydd = 40; n.vy = -4; n.vx = r * (st === 3 ? 1.2 : 1.55);
      kollX(W.R, n, .01); kollX(W.R, n, -.01); W.R.ents.push(n);
    }
    return true;
  }
  e.liv--; e.skydd = 80;
  if (e.liv <= 0) { e.lage = 'bort'; e.vy = -4; e.vx = 0; e.tt = 0; ev(W, 'bossdod', e.x + e.w / 2, e.y + e.h / 2, e.t); poang(W, ART[e.t].p, e.x, e.y); }
  else {
    ev(W, 'bossont', e.x + e.w / 2, e.y + e.h / 2, e.t); poang(W, 1000, e.x, e.y);
    if (e.t === 'rag') { e.lage = 'sikta'; e.tt = -30; } else if (e.t === 'havre') { e.lage = 'vila'; e.tt = -10; } else if (e.t === 'greve' && e.liv < 5) { e.lage = 'vila'; e.tt = -10; }
  }
  return true;
}
