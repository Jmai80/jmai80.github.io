// Ett litet språk för att bygga banor. Allt anges i rutor, inte pixlar.
import { T, FAST, RUTA } from './rutor.js';
import { ART } from './fiender.js';

const TECKEN = {
  '#': [T.MARK], 'B': [T.BLOCK], '=': [T.KNACKE], '?': [T.BURK, 'bar'], 'F': [T.BURK, 'fler'], 'K': [T.BURK, 'kraft'], 'S': [T.BURK, 'stjarna'], 'L': [T.BURK, 'liv'],
  'k': [T.KNACKE, 'kraft'], 's': [T.KNACKE, 'stjarna'], 'l': [T.KNACKE, 'liv'], 'f': [T.KNACKE, 'fler'], 'd': [T.DOLD, 'bar'], 'D': [T.DOLD, 'liv'], 'q': [T.DOLD, 'kraft'],
  '-': [T.GREN], 'o': [T.BAR], '^': [T.TAGG], '~': [T.GROT], 'i': [T.IS], 'g': [T.GELE], '>': [T.BAND_H], '<': [T.BAND_V], '_': [T.LUFT], 'T': [T.TOM],
};

export class Rum {
  constructor(namn, b, h, tema) {
    Object.assign(this, { namn, b, h, tema, rutor: new Uint8Array(b * h), innehall: {}, ents: [], plat: [], ror: [], anga: [], eldar: [], dekor: [], laxar: [], snobollar: [], strommar: [], skyltar: [], vajrar: [], klocka: null, arena: null, start: { x: 2 * RUTA, y: (h - 2) * RUTA } });
  }
  satt(x, y, t, inne) { if (x < 0 || y < 0 || x >= this.b || y >= this.h) return; const i = y * this.b + x; this.rutor[i] = t; if (inne) this.innehall[i] = inne; else delete this.innehall[i]; }
  las(x, y) { return x < 0 || y < 0 || x >= this.b || y >= this.h ? 0 : this.rutor[y * this.b + x]; }
  mark(x, n, topp = this.h - 2, t = T.MARK) { for (let i = x; i < x + n; i++) for (let y = topp; y < this.h; y++) this.satt(i, y, t); return this; }
  fyll(x, y, w, h, t = T.MARK) { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) this.satt(i, j, t); return this; }
  rad(x, y, s) { for (let i = 0; i < s.length; i++) { const c = TECKEN[s[i]]; if (c) this.satt(x + i, y, c[0], c[1]); } return this; }
  bild(x, y, rader) { rader.forEach((s, j) => this.rad(x, y + j, s)); return this; }
  golv(x, fran = this.h - 1) { let y = fran; while (y >= 0 && FAST[this.las(x, y)] !== 1) y--; if (y < 0) return this.h - 2; while (y > 0 && FAST[this.las(x, y - 1)] === 1) y--; return y; }
  start_(x, y) { this.start = { x: x * RUTA, y: (y === undefined ? this.golv(x) : y) * RUTA }; return this; }
  fi(t, x, y, v = {}) { // fiende som står på rad y (eller på marken)
    const a = ART[t], fot = (y === undefined || y === null ? this.golv(Math.floor(x)) : y) * RUTA;
    this.ents.push({ t, x: x * RUTA + (16 - (v.w || a.w)) / 2, y: fot - (v.h || a.h), ...v }); return this;
  }
  flera(t, xs, y, v) { xs.forEach(x => this.fi(t, x, y, v)); return this; }
  // rör: x = vänster kolumn, h = höjd i rutor. till: {rum, ror} eller {varld}
  rorupp(x, h, v = {}) {
    const fot = v.fot === undefined ? this.golv(x) : v.fot, y = fot - h;
    this.fyll(x, y, 2, h, T.ROR); this.ror.push({ x, y, h, r: 'upp', l: 2, id: v.id, till: v.till, puff: !!v.till });
    if (v.al) this.ents.push({ t: 'al', x: x * RUTA + 9, y: y * RUTA - 22, fas: v.fas || 40 });
    return this;
  }
  rorner(x, h, v = {}) { const y = v.y || 0; this.fyll(x, y, 2, h, T.ROR); this.ror.push({ x, y, h, r: 'ner', l: 2, id: v.id, till: v.till }); if (v.al) this.ents.push({ t: 'al', x: x * RUTA + 9, y: (y + h) * RUTA, ner: 1, fas: v.fas || 40 }); return this; }
  rorv(x, y, l, v = {}) { this.fyll(x, y, l, 2, T.ROR); this.ror.push({ x, y, h: 2, l, r: 'v', id: v.id, till: v.till, puff: !!v.till }); return this; } // öppning åt vänster
  rorh(x, y, l, v = {}) { this.fyll(x, y, l, 2, T.ROR); this.ror.push({ x, y, h: 2, l, r: 'h', id: v.id, till: v.till }); return this; }                 // öppning åt höger
  flotte(x, y, w, dx, dy, per, fas = 0, v = {}) { this.plat.push({ t: 'flotte', x: x * RUTA, y: y * RUTA, w: w * RUTA, dx: dx * RUTA, dy: dy * RUTA, per, fas, ...v }); return this; }
  cirkel(x, y, w, r, per, fas = 0) { this.plat.push({ t: 'cirkel', x: x * RUTA, y: y * RUTA, w: w * RUTA, r: r * RUTA, per, fas }); return this; }
  hiss(x, y, w, fart, v = {}) { this.plat.push({ t: 'hiss', x: x * RUTA, y: y * RUTA, w: w * RUTA, v: fart, y0: -16, y1: this.h * RUTA + 8, ...v }); return this; }
  faller(x, y, w, v = {}) { this.plat.push({ t: 'fall', x: x * RUTA, y: y * RUTA, w: w * RUTA, ...v }); return this; }
  stol(x, y, w, fart, x0, x1, lut = 0) { this.plat.push({ t: 'stol', x: x * RUTA, y: y * RUTA, w: w * RUTA, v: fart, x0: x0 * RUTA, x1: x1 * RUTA, lut }); return this; }
  vaga(xa, xb, y, w, spel) { const n = this.plat.length; this.plat.push({ t: 'vag', x: xa * RUTA, y: y * RUTA, w: w * RUTA, spel: spel * RUTA, par: n + 1, led: 1 }, { t: 'vag', x: xb * RUTA, y: y * RUTA, w: w * RUTA, spel: spel * RUTA, par: n }); return this; }
  angpelare(x, w, y0, y1, v = {}) { this.anga.push({ x: x * RUTA, w: w * RUTA, y0: y0 * RUTA, y1: y1 * RUTA, kraft: v.kraft || -3.1, pa: v.pa || 0, av: v.av || 0, fas: v.fas || 0 }); return this; }
  visp(x, y, antal, hast, v = {}) { this.satt(x, y, T.BLOCK); this.ents.push({ t: 'visp', x: x * RUTA, y: y * RUTA, langd: antal * 8 + 8, hast, armar: v.armar || 1, v0: v.v0 || 0 }); return this; }
  kanon(x, h = 1, v = {}) { const g = v.y === undefined ? this.golv(x) : v.y; for (let i = 1; i <= h; i++) this.satt(x, g - i, T.BLOCK); this.ents.push({ t: 'kanon', x: x * RUTA, y: (g - h) * RUTA, ...v, y_: 0 }); this.ents[this.ents.length - 1].y = (g - h) * RUTA; return this; }
  bubbla(x, hojd, per, fas = 0) { this.ents.push({ t: 'bubbla', x: x * RUTA + 2, y: this.h * RUTA + 2, hojd: hojd * RUTA, per, fas }); return this; }
  istapp(xs, y) { xs.forEach(x => this.ents.push({ t: 'istapp', x: x * RUTA + 4, y: y * RUTA })); return this; }
  gadda(x, y, v = {}) { this.ents.push({ t: 'gadda', x: x * RUTA, y: y * RUTA, ...v }); return this; }
  manet(x, y, v = {}) { this.ents.push({ t: 'manet', x: x * RUTA, y: y * RUTA, ...v }); return this; }
  mygg(x, y, v = {}) { this.ents.push({ t: 'mygg', x: x * RUTA, y: y * RUTA, ...v }); return this; }
  skata(x, x0, x1, y = 2.4) { this.ents.push({ t: 'skata', x: x * RUTA, y: y * RUTA, x0: x0 * RUTA, x1: x1 * RUTA }); return this; }
  lax(x0, x1, takt = 62) { this.laxar.push({ x0: x0 * RUTA, x1: x1 * RUTA, takt }); return this; }
  sno(x, y, x0, x1, takt = 150, rikt = -1) { this.snobollar.push({ x: x * RUTA, y: y * RUTA, x0: x0 * RUTA, x1: x1 * RUTA, takt, rikt }); return this; }
  strom(x, y, w, h, fx, fy) { this.strommar.push({ x0: x * RUTA, x1: (x + w) * RUTA, y0: y * RUTA, y1: (y + h) * RUTA, fx, fy }); return this; }
  eld(x, y) { this.eldar.push({ x, y: y === undefined ? this.golv(x) : y, nr: 0 }); return this; }
  dek(t, x, y, v) { this.dekor.push({ t, x, y: y === undefined ? this.golv(Math.floor(x)) : y, ...v }); return this; }
  skylt(x, text, y) { this.skyltar.push({ x, y: y === undefined ? this.golv(x) : y, text }); return this; }
  klocka_(x, v = {}) { const y = v.y === undefined ? this.golv(x) : v.y; this.klocka = { x, y, hojd: v.hojd || 9, dorr: x + (v.dorr || 7) }; return this; }
  arena_(x0, golvrad, bossen, v = {}) { this.arena = { x0, y0: v.y0 || 0, golv: golvrad, boss: bossen }; return this; }
}

export const BANOR = {};
export const ORDNING = [];
export function bana(id, v, bygg) {
  const b = { id, namn: v.namn, tid: v.tid || 240, musik: v.musik, varld: +id[0], nr: +id[2], rum: [], rumNr: {} };
  const rum = (namn, br, h, tema, fn) => { const r = new Rum(namn, br, h, tema); b.rumNr[namn] = b.rum.length; b.rum.push(r); fn(r); let n = 0; r.eldar.forEach(e => e.nr = ++n + b.rumNr[namn] * 10); return r; };
  bygg(rum);
  BANOR[id] = b; ORDNING.push(id);
  return b;
}

/* Små bonusrum som flera banor delar på formen av. mal = {rum, ror} dit utgången leder. */
const ORD = {
  B: ['ooo.', 'o..o', 'ooo.', 'o..o', 'ooo.'], 'Ä': ['.oo.', 'o..o', 'oooo', 'o..o', 'o..o'], R: ['ooo.', 'o..o', 'ooo.', 'o.o.', 'o..o'],
  S: ['.ooo', 'o...', '.oo.', '...o', 'ooo.'], O: ['.oo.', 'o..o', 'o..o', 'o..o', '.oo.'], P: ['ooo.', 'o..o', 'ooo.', 'o...', 'o...'], A: ['.oo.', 'o..o', 'oooo', 'o..o', 'o..o'],
  G: ['.ooo', 'o...', 'o.oo', 'o..o', '.ooo'], T: ['oooo', '.oo.', '.oo.', '.oo.', '.oo.'], M: ['o..o', 'oooo', 'oooo', 'o..o', 'o..o'], U: ['o..o', 'o..o', 'o..o', 'o..o', '.oo.'], K: ['o..o', 'o.o.', 'oo..', 'o.o.', 'o..o'],
};
export function barOrd(r, x, y, ord) { [...ord].forEach((c, i) => { r.bild(x + i * 5, y, ORD[c]); if (c === 'Ä') r.rad(x + i * 5, y - 1, 'o..o'); }); }
