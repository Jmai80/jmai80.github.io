// Marken i varje värld målas pixel för pixel när banan laddas.
import { T, FAST, RUTA } from './rutor.js';
import { F, hash, brus, raster, Yta } from './yta.js';
import { DATA } from './pixlar.js';

const P = (...f) => f.map(F);
/* Varje tema: funktion som ger färgen för en pixel.
   u,n,v,h = avstånd till luft uppåt, nedåt, vänster, höger (99 = långt), x,y = plats i banan, is = isruta */
const stenar = (x, y, sx, sy, s) => { // stenar i jorden: ger 0 = jord, 1 = kant, 2 = sten, 3 = ljus sten
  const cy = Math.floor(y / sy), cx = Math.floor((x + (cy & 1) * sx / 2) / sx); if (hash(cx, cy, s) > .42) return 0;
  const mx = (cx + .5 + (hash(cx, cy, s + 1) - .5) * .5) * sx - (cy & 1) * sx / 2, my = (cy + .5 + (hash(cx, cy, s + 2) - .5) * .4) * sy, rx = sx * (.2 + hash(cx, cy, s + 3) * .2), ry = sy * (.2 + hash(cx, cy, s + 4) * .18);
  const d = ((x - mx) / rx) ** 2 + ((y - my) / ry) ** 2; return d > 1 ? 0 : d > .62 ? 1 : (x - mx) + (y - my) * 1.4 < -ry * .5 ? 3 : 2;
};
const tegel = (x, y, w, h) => { const r = Math.floor(y / h), fx = (x + (r & 1) * w / 2) % w; return { fog: y % h === 0 || Math.floor(fx) === 0, topp: y % h === 1, vit: Math.floor(fx) === 1, nr: hash(Math.floor((x + (r & 1) * w / 2) / w), r, 5) }; };
const kant = (q, c, r) => (q.v === 1 || q.h === 1 || q.n === 1) ? c : r;

const C = {
  skog: P('#24423a', '#cfe56a', '#9cc447', '#6f9f3a', '#467a37', '#8a5a3c', '#744830', '#5f3a29', '#4d2e24', '#a98468', '#c9a88a', '#5a4038'),
  rot: P('#1c1226', '#7ff0cf', '#3fbfa0', '#2a7f78', '#205a5c', '#5a3b52', '#4a2f47', '#3b253b', '#2e1c30', '#7b5a70', '#9c7a8c', '#3a2436'),
  kust: P('#3a2f45', '#fff3cf', '#e7c98f', '#c79f7c', '#a3818a', '#b6939a', '#98788a', '#7c6179', '#5f4a66', '#e8c65a', '#8fae5b', '#54415c'),
  vatten: P('#0c2f45', '#f3dfa0', '#d9b974', '#b08d62', '#6d6f77', '#5b7d86', '#46667a', '#355269', '#27405a', '#7fd0c0', '#e58a8a', '#1d3450'),
  fjall: P('#28355c', '#ffffff', '#eef8ff', '#cfe6f7', '#a7c8e6', '#7f90b4', '#66769d', '#515f87', '#3f4a70', '#b9c6de', '#d9e3f0', '#333d60'),
  is: P('#143158', '#ffffff', '#d8f5ff', '#a5dff3', '#74bfe2', '#4f93c4', '#3c76aa', '#2e5d92', '#244a7a', '#e9fbff', '#8fd3ee', '#1c3c66'),
  kvarn: P('#2a1a1e', '#f0c98a', '#d59f5c', '#b27a43', '#8a5733', '#7b6a63', '#665650', '#524440', '#403433', '#9a877c', '#b7a497', '#332828'),
  fyr: P('#2b2236', '#ffffff', '#f1ece2', '#d8d0c6', '#b9afab', '#e0574a', '#c23c3a', '#9c2c33', '#7a2230', '#fff8ee', '#f08a72', '#5c1c2a'),
  bastu: P('#3a1d14', '#ffdf9d', '#f0b968', '#d9964a', '#b87435', '#d08a45', '#b9743a', '#a0602f', '#824a26', '#8a4e25', '#e8aa5e', '#6b3a1e'),
  natt: P('#150d24', '#fff6dc', '#efe0bc', '#cbb48c', '#8f7b66', '#5b4b78', '#4a3c66', '#3b2f55', '#2d2344', '#75639a', '#8f7db3', '#231a38'),
  verk: P('#1b1420', '#ffd9a3', '#f1a765', '#cf7a3f', '#9a5230', '#b96a3b', '#a05832', '#84462b', '#683624', '#e39a5c', '#63b99e', '#4d281f'),
  kok: P('#1d1a2e', '#ffffff', '#f2f0ea', '#3b3a55', '#2a2940', '#eaf1f4', '#cfdde6', '#aebfd0', '#8b9db5', '#5b8fc7', '#3f6ca8', '#77889f'),
  kallare: P('#1d1520', '#d9c3a0', '#b99d7e', '#95795f', '#745b4a', '#8a7566', '#746053', '#5f4d45', '#4b3c39', '#a8917f', '#c4ae9a', '#392c2d'),
  stuga: P('#2c1a18', '#f2cf94', '#d9a765', '#b98247', '#946134', '#b5793f', '#9a6233', '#7e4d29', '#633a22', '#cf9450', '#e8b774', '#4d2c1c'),
};
C.kron = C.skog; C.kustkvall = C.kust; C.lift = C.fjall; C.isgrotta = C.is; C.tak = C.natt; C.moln = C.fjall;

const jord = (c, q) => { // mossa och jord
  const { u, x, y } = q, dj = 5 + Math.floor(brus(x * .22, 3) * 5 + hash(x, 1) * 1.6);
  if (u === 1) return c[0]; if (u === 2) return hash(x >> 1, 7) < .55 ? c[1] : c[2]; if (u <= dj) return u === dj ? c[4] : u > dj - 2 ? (hash(x, y) < .6 ? c[3] : c[4]) : hash(x, y, 2) < .18 ? c[1] : c[2]; if (u === dj + 1) return c[8];
  const s = stenar(x, y, 21, 15, 3); if (s) return s === 1 ? c[11] : s === 2 ? c[9] : c[10];
  const rot = Math.abs(Math.sin(x * .05 + brus(x * .03, y * .04, 9) * 7) * 9 - (y % 38) + 18); if (rot < .9 && u > 14) return c[8];
  const b = brus(x * .11, y * .16, 4) + (hash(x, y) - .5) * .22 - Math.min(u, 70) * .004; return b > .62 ? c[5] : b > .4 ? c[6] : b > .2 ? c[7] : c[8];
};
const granit = (c, q) => {
  const { u, x, y } = q; if (u === 1) return c[0];
  const lav = brus(x * .16, 11); if (u <= 2) return lav > .62 ? c[10] : c[1]; if (u <= 4 + brus(x * .2, 5) * 3) return lav > .62 ? c[10] : lav < .2 ? c[9] : c[2];
  const spr = Math.abs(brus(x * .045, y * .09, 21) - .5); if (spr < .018 && u > 5) return c[8];
  const b = brus(x * .07 + y * .03, y * .1, 6) + (raster(x, y) - .5) * .16; return b > .66 ? c[4] : b > .5 ? c[5] : b > .33 ? c[6] : b > .18 ? c[7] : c[8];
};
const sand = (c, q) => {
  const { u, x, y } = q; if (u === 1) return c[0]; if (u <= 3) return c[1]; if (u <= 6 + brus(x * .12, 2) * 4) return hash(x, y) < .1 ? c[3] : (x + y * 3) % 9 === 0 ? c[3] : c[2];
  const s = stenar(x, y, 24, 17, 8); if (s) return s === 1 ? c[11] : s === 2 ? c[5] : c[9];
  const b = brus(x * .09, y * .12, 5) + (raster(x, y) - .5) * .14; return b > .6 ? c[5] : b > .4 ? c[6] : b > .22 ? c[7] : c[8];
};
const sno = (c, q) => {
  const { u, x, y } = q, dj = 6 + Math.floor(brus(x * .1, 4) * 7); if (u === 1) return q.is ? c[0] : F('#8fb4dc'); 
  if (q.is && u <= 14) { const g = (x + y * 1.6) % 26; return u === 2 ? c[1] : u === 14 ? c[0] : g < 3 ? F('#ffffff') : g < 5 ? F('#d8f5ff') : u < 6 ? F('#a5e2f5') : u < 10 ? F('#7cc8e8') : F('#5aa9d6'); }
  if (u <= dj) return u <= 4 ? c[1] : u === dj ? c[4] : u > dj - 2 ? c[3] : hash(x >> 1, y) < .1 ? c[3] : c[2]; if (u === dj + 1) return c[8];
  const spr = Math.abs(brus(x * .05 + y * .03, y * .07, 31) - .5); if (spr < .02) return c[11];
  const b = brus(x * .06, y * .11, 7) + (raster(x, y) - .5) * .15; return b > .74 ? c[9] : b > .55 ? c[5] : b > .37 ? c[6] : b > .2 ? c[7] : c[8];
};
const isen = (c, q) => {
  const { u, x, y } = q; if (u === 1) return c[0];
  if (q.is && u <= 13) { const g = (x + y * 1.6) % 24; return u === 2 ? c[1] : g < 3 ? c[1] : g < 5 ? c[2] : u < 6 ? c[2] : u < 10 ? c[3] : c[4]; }
  if (!q.is && u <= 4) return u === 4 ? c[3] : c[1];
  const a = Math.floor((x + y * .7) / 19), b = Math.floor((x - y * .9 + 400) / 23), t = hash(a, b, 3); const e = (x + y * .7) % 19 < 1 || (x - y * .9 + 400) % 23 < 1; if (e) return t > .5 ? c[4] : c[7];
  return t > .8 ? c[4] : t > .55 ? c[5] : t > .28 ? c[6] : c[7];
};
const brador = (c, q) => { // kvarngolv: plankor ovanpå natursten
  const { u, x, y } = q; if (u === 1) return c[0]; if (u <= 7) { const f = (x + 7) % 34; return f === 0 ? c[0] : u === 2 ? c[1] : u === 7 ? c[4] : hash(x >> 3, y) < .2 ? c[3] : f === 3 && u === 4 ? c[4] : c[2]; } if (u === 8) return c[0];
  if (q.n <= 7) { const f = (x + 3) % 30; return q.n === 7 ? c[1] : f === 0 ? c[4] : hash(x >> 3, y) < .22 ? c[4] : c[3]; } if (q.n === 8) return c[0];
  const t = tegel(x, y, 22, 11); return t.fog ? c[8] : t.topp || t.vit ? c[9] : t.nr > .7 ? c[5] : t.nr > .3 ? c[6] : c[7];
};
const fyrsten = (c, q) => { const { x, y } = q, rod = Math.floor(y / 96) & 1, t = tegel(x, y, 16, 8); if (q.u === 1) return c[0]; if (rod) return t.fog ? c[8] : t.topp ? c[5] : t.nr > .5 ? c[6] : c[7]; return t.fog ? c[4] : t.topp ? c[1] : t.nr > .5 ? c[2] : c[3]; };
const panel = (c, q) => { // bastupanel
  const { u, x, y } = q; if (u === 1) return c[0]; if (u <= 6) return u === 2 ? c[1] : u === 6 ? c[4] : (x + 5) % 46 === 0 ? c[4] : hash(x >> 2, y, 4) < .16 ? c[3] : c[2]; if (u === 7) return c[0];
  const f = y % 12, k = hash(Math.floor(x / 37), Math.floor(y / 12), 6); if (f === 0) return c[8]; if (f === 1) return c[10]; const kx = (Math.floor(x / 37) + .5) * 37, ky = Math.floor(y / 12) * 12 + 6; if (k < .3 && ((x - kx) / 2.6) ** 2 + ((y - ky) / 2) ** 2 < 1) return c[9]; return hash(x >> 3, y, 2) < .22 ? c[7] : f === 11 ? c[7] : k > .6 ? c[5] : c[6];
};
const gatsten = (c, q) => { // slottets sten med gröt som rinner över kanten
  const { u, x, y } = q, dj = 3 + Math.floor(brus(x * .17, 6) * brus(x * .07, 8) * 17); if (u === 1) return c[0]; if (u <= dj) return u === 2 ? c[1] : u === dj ? c[4] : hash(x, y) < .05 ? c[3] : u > dj - 2 ? c[3] : c[2]; if (u === dj + 1) return c[0];
  const t = tegel(x, y, 20, 12); return t.fog ? c[8] : t.topp ? c[9] : t.nr > .72 ? c[5] : t.nr > .32 ? c[6] : c[7];
};
const koppar = (c, q) => { // rörverkets plåt
  const { u, x, y } = q; if (u === 1) return c[0]; if (u <= 5) return u === 2 ? c[1] : u === 5 ? c[4] : ((x + y) >> 2) & 1 ? c[2] : c[3]; if (u === 6) return c[0];
  const fx = x % 32, fy = y % 32; if (fx === 0 || fy === 0) return c[8]; if (fx === 1 || fy === 1) return c[9]; const nx = Math.min(fx, 32 - fx), ny = Math.min(fy, 32 - fy); if (nx > 3 && nx < 6 && ny > 3 && ny < 6) return nx + ny < 9 ? c[1] : c[8];
  const g = brus(x * .07, y * .07, 12); if (g > .73) return c[10]; return g > .5 ? c[5] : g > .28 ? c[6] : c[7];
};
const kakel = (c, q) => { const { u, x, y } = q; if (u === 1) return c[0]; if (u <= 8) return u === 8 ? c[0] : ((x >> 3) + ((u - 2) >> 2)) & 1 ? (u === 2 ? c[1] : c[2]) : (u === 2 ? F('#55547a') : c[3]); const fx = x % 12, fy = y % 12; if (fx === 0 || fy === 0) return c[8]; if (fx === 1 || fy === 1) return c[1]; const m = hash(Math.floor(x / 12), Math.floor(y / 12), 9); if (m < .16) { const a = Math.abs(fx - 6), b = Math.abs(fy - 6); if (a + b < 4) return a + b < 2 ? c[1] : c[9]; } return fx > 9 || fy > 9 ? c[6] : c[5]; };
const kallsten = (c, q) => { const { u, x, y } = q; if (u === 1 || q.n === 1) return c[0]; if (u === 2) return c[1]; if (u === 3) return c[2]; const cy = Math.floor(y / 13), fx = x + (cy & 1) * 10, cx = Math.floor(fx / 20), mx = (cx + .5) * 20, my = (cy + .5) * 13, d = (Math.abs(fx - mx) / 9.6) ** 3 + (Math.abs(y - my) / 6.2) ** 3; if (d > 1) return c[11]; const t = hash(cx, cy, 14); return d > .7 ? c[8] : (fx - mx) + (y - my) < -6 ? c[9] : t > .66 ? c[5] : t > .33 ? c[6] : c[7]; };
const timmer = (c, q) => { const { u, x, y } = q; if (u === 1) return c[0]; const f = y % 14; if (f === 0) return c[0]; if (f === 13) return c[8]; return f === 2 || f === 1 ? c[10] : f < 6 ? (hash(x >> 3, y) < .2 ? c[5] : c[9]) : f < 10 ? (hash(x >> 3, y) < .2 ? c[6] : c[5]) : c[7]; };
const MALA = { skog: jord, kron: jord, rot: jord, kust: granit, kustkvall: granit, vatten: sand, fjall: sno, lift: sno, isgrotta: isen, kvarn: brador, fyr: fyrsten, bastu: panel, natt: gatsten, tak: gatsten, verk: koppar, kok: kakel, kallare: kallsten, stuga: timmer, moln: sno };

/* ---------- hårda block, plattformar, taggar ---------- */
const BL = {
  stock: ['kkkkkkkkkkkkkkkk', 'keeeeeeeeeeeeeek', 'keaaaaaaaaaaaaek', 'keaAAAAAAAAAAaek', 'keaAaaaaaaaaAaek', 'keaAaAAAAAAaAaek', 'keaAaAaaaaAaAaek', 'keaAaAaAAaAaAaek', 'keaAaAaAeaAaAaek', 'keaAaAaaaaAaAaek', 'keaAaAAAAAAaAaek', 'keaAaaaaaaaaAaek', 'keaAAAAAAAAAAaek', 'keaaaaaaaaaaaaek', 'keeeeeeeeeeeeeek', 'kkkkkkkkkkkkkkkk'],
  sten: ['kkkkkkkkkkkkkkkk', 'kWWWWWWWWWWWWWgk', 'kWgggggggggggGgk', 'kWggGgggggggggGk', 'kWgggggggGgggGGk', 'kWgggggggggggGGk', 'kWgGgggggggggGGk', 'kWgggggGgggggGGk', 'kWgggggggggggGGk', 'kWgggggggggGgGGk', 'kWggGggggggggGGk', 'kWgggggggggggGGk', 'kWgggggGgggggGGk', 'kgGgGGGGGGGGGGGk', 'kgGGGGGGGGGGGGGk', 'kkkkkkkkkkkkkkkk'],
  planka: ['kkkkkkkkkkkkkkkk', 'AaaaaaaaaaaaaaaA', 'AAAAeAAAAAAAeAAA', 'eAAAAAAAAAAAAAAe', 'eeeeeeeeeeeeeeee', 'kkkkkkkkkkkkkkkk', 'aaaaaaaaaaaaaaaa', 'AAAAAAAAeAAAAAAA', 'AAeAAAAAAAAAAeAA', 'eeeeeeeeeeeeeeee', 'kkkkkkkkkkkkkkkk', 'AaaaaaaaaaaaaaaA', 'AAAAAAAeAAAAAAAA', 'eAAeAAAAAAAeAAAe', 'eeeeeeeeeeeeeeee', 'kkkkkkkkkkkkkkkk'],
  is: ['kkkkkkkkkkkkkkkk', 'kwwwwwwwwwwwwwIk', 'kwiiiiwwiiiiiIjk', 'kwiiiwwiiiiiIIjk', 'kwiiwwiiiiiIIIjk', 'kwiwwiiiiiiIIIjk', 'kwwwiiiiiiIIIIjk', 'kwwiiiiiiiIIIIjk', 'kwiiiiiiiIIIwIjk', 'kwiiiiiiIIIwwIjk', 'kwiiiiiIIIwwIIjk', 'kwiiiiIIIwwIIIjk', 'kwiiiIIIIwIIIIjk', 'kIIIIIIIIIIIIjjk', 'kjjjjjjjjjjjjjjk', 'kkkkkkkkkkkkkkkk'],
  koppar: ['kkkkkkkkkkkkkkkk', 'kSSSSSSSSSSSSSsk', 'kSsssssssssssqqk', 'kSsYqsssssYqsqqk', 'kSsqqsssssqqsqqk', 'kSsssssssssssqqk', 'kSssqqqqqqqssqqk', 'kSssqssssssssqqk', 'kSssqssssssssqqk', 'kSssssssssSssqqk', 'kSssssssssSssqqk', 'kSsYqsssssYqsqqk', 'kSsqqsssssqqsqqk', 'ksqqqqqqqqqqqqqk', 'kqqqqqqqqqqqqqqk', 'kkkkkkkkkkkkkkkk'],
  snosten: ['..kkkkkkkkkkkk..', '.kwwwwwwwwwwwwk.', 'kwwwwwwwwwwwwwWk', 'kwwwwwwwwwwwWWik', 'kWwiiwwwiiwwWiik', 'kGiikiiikkiiikkk', 'kgGkGkkkGGkkkGGk', 'kgggggggggGgGGGk', 'kggggGgggggggGGk', 'kggggggggggggGGk', 'kgGggggggGgggGGk', 'kggggggggggggGGk', 'kggggGgggggggGGk', 'kGGGGGGGGGGGGGGk', 'kGGGGGGGGGGGGGGk', 'kkkkkkkkkkkkkkkk'],
  tak: ['kkkkkkkkkkkkkkkk', 'krPrkrPrkrPrkrPr', 'krrrkrrrkrrrkrrr', 'krRrkrRrkrRrkrRr', 'kRRRkRRRkRRRkRRR', 'kkkkkkkkkkkkkkkk', 'PrkrPrkrPrkrPrkr', 'rrkrrrkrrrkrrrkr', 'RrkrRrkrRrkrRrkr', 'RRkRRRkRRRkRRRkR', 'kkkkkkkkkkkkkkkk', 'KKKKKKKKKKKKKKKK', 'KeeeeeeeeeeeeeeK', 'KKKKKKKKKKKKKKKK', '................', '................'],
  kakel: ['kkkkkkkkkkkkkkkk', 'kwwwwwwwwwwwwwWk', 'kwWWWWWWWWWWWWgk', 'kwWuWWWWWWWWuWgk', 'kwWWuWWWWWWuWWgk', 'kwWWWWuWWuWWWWgk', 'kwWWWuwuuwuWWWgk', 'kwWWWWuyyuWWWWgk', 'kwWWWWuyyuWWWWgk', 'kwWWWuwuuwuWWWgk', 'kwWWWWuWWuWWWWgk', 'kwWWuWWWWWWuWWgk', 'kwWuWWWWWWWWuWgk', 'kwWWWWWWWWWWWWgk', 'kWgggggggggggggk', 'kkkkkkkkkkkkkkkk'],
};
const BLOCKTEMA = { skog: 'stock', kron: 'stock', rot: 'sten', kust: 'planka', kustkvall: 'planka', vatten: 'planka', fjall: 'snosten', lift: 'snosten', isgrotta: 'is', kvarn: 'stock', fyr: 'sten', bastu: 'planka', natt: 'sten', tak: 'tak', verk: 'koppar', kok: 'kakel', kallare: 'sten', stuga: 'stock', moln: 'is' };
const TAGGTEMA = { vatten: 'sjoborre', kust: 'sjoborre', kustkvall: 'sjoborre', fjall: 'istagg', isgrotta: 'istagg', lift: 'istagg', bastu: 'hetsten', kvarn: 'hetsten', kok: 'hetsten', verk: 'hetsten' };

function gren(Y, R, cx, cy, tema) { // plattform man kan hoppa igenom
  const x = cx * 16, y = cy * 16, vk = R.las(cx - 1, cy) !== T.GREN, hk = R.las(cx + 1, cy) !== T.GREN;
  if (tema === 'kron') { // lövkrona
    for (let i = 0; i < 16; i++) { const gx = x + i, a = Math.floor(brus(gx * .3, 2) * 3), b = 12 + Math.floor(brus(gx * .16, 7) * 9 + Math.sin(gx * .4) * 2); const in_ = (vk ? i : 99), ut = (hk ? 15 - i : 99), rund = Math.min(in_, ut); const y0 = rund < 3 ? 3 - rund : 0, y1 = rund < 6 ? b - (6 - rund) * 1.6 : b; for (let j = y0; j < y1; j++) { const h = hash(gx, y + j, 3); Y.p(gx, y + j, j === y0 || j >= y1 - 1 ? '#24423a' : j < 3 + a ? (h < .35 ? '#e4f08a' : '#b2d560') : h < .22 ? '#b2d560' : h < .3 ? '#3e6d37' : j > y1 - 5 ? '#4b8038' : '#72a13d'); } }
    return;
  }
  if (tema === 'moln' ) { for (let i = 0; i < 16; i++) { const gx = x + i, b = 11 + Math.floor(Math.abs(Math.sin(gx * .21)) * 7), rund = Math.min(vk ? i : 99, hk ? 15 - i : 99), y0 = rund < 4 ? 4 - rund : 0; for (let j = y0; j < b - (rund < 4 ? 4 - rund : 0); j++) Y.p(gx, y + j, j === y0 ? '#9db8e8' : j < 5 ? '#ffffff' : j < b - 4 ? '#f1f6ff' : j < b - 1 ? '#d3e0fa' : '#9db8e8'); } return; }
  if (tema === 'verk' || tema === 'fyr' || tema === 'kok') { Y.r(x, y, 16, 7, 'k'); Y.r(x, y + 1, 16, 2, tema === 'verk' ? 'S' : 'W'); for (let i = 0; i < 16; i += 4) Y.r(x + i, y + 3, 3, 3, tema === 'verk' ? 's' : 'g'); if (vk) Y.r(x, y, 1, 7, 'k'); if (hk) Y.r(x + 15, y, 1, 7, 'k'); return; }
  if (tema === 'lift') { Y.r(x, y, 16, 9, '#28355c'); Y.r(x, y, 16, 4, '#ffffff'); Y.r(x, y + 3, 16, 1, '#cfe6f7'); Y.r(x, y + 5, 16, 3, 'G'); Y.r(x, y + 5, 16, 1, 'g'); if (vk) { Y.p(x, y, 0); Y.r(x, y + 1, 1, 8, '#28355c'); } if (hk) { Y.p(x + 15, y, 0); Y.r(x + 15, y + 1, 1, 8, '#28355c'); } return; }
  // plankor
  const l = tema === 'natt' ? ['#5a4a6e', '#85739b', '#46385a'] : ['A', 'a', 'e']; Y.r(x, y, 16, 7, 'k'); Y.r(x, y + 1, 16, 5, l[0]); Y.r(x, y + 1, 16, 1, l[1]); Y.r(x, y + 5, 16, 1, l[2]); const f = cx % 2 ? 5 : 12; Y.r(x + f, y + 1, 1, 5, 'k'); Y.p(x + f - 2, y + 3, l[2]); Y.p(x + f + 2, y + 3, l[2]); if (hash(cx, cy) < .4) Y.r(x + 7, y + 3, 4, 1, l[2]); if (vk) Y.r(x, y, 1, 7, 'k'); if (hk) Y.r(x + 15, y, 1, 7, 'k');
  if (tema === 'fjall') { Y.r(x, y - 2, 16, 3, '#ffffff'); }
}

/* ---------- kopparrör ---------- */
export function malaRor(Y, r, tema) {
  const is = tema === 'fjall' || tema === 'lift' || tema === 'isgrotta', c = P('k', '#ffd9a3', '#f1a765', '#d5844a', '#b0633a', '#84432b', '#63b99e', '#8fdcc0');
  const tvar = (t, langd) => { // t = 0..31 tvärs över röret, langd = plats längs röret
    if (t === 0 || t === 31) return c[0]; const pat = brus(langd * .13 + r.x, t * .12, 17); if (pat > .72 && t > 3) return pat > .8 ? c[7] : c[6]; return t < 3 ? c[3] : t < 6 ? c[2] : t < 9 ? c[1] : t < 13 ? c[2] : t < 21 ? c[3] : t < 27 ? c[4] : c[5];
  };
  const X = r.x * 16, Yy = r.y * 16;
  if (r.r === 'upp' || r.r === 'ner') {
    const H = r.h * 16; for (let j = 0; j < H; j++) { const d = r.r === 'upp' ? j : H - 1 - j; for (let i = 0; i < 32; i++) { if (d < 12) { let f = tvar(i, 0 + j * .2); if (d === 0 || d === 11) f = c[0]; else if (d === 1) f = i === 0 || i === 31 ? c[0] : c[1]; else if (d === 10) f = i === 0 || i === 31 ? c[0] : c[5]; Y.p(X + i, Yy + j, f); } else { if (i < 2 || i > 29) continue; let f = tvar(Math.round((i - 2) * 31 / 27), j); const s = (d - 12) % 32; if (s === 26 || s === 29) f = c[0]; else if (s === 27) f = c[1]; else if (s === 28) f = c[4]; if (i === 2 || i === 29) f = c[0]; if (s > 26 && s < 29 && i % 6 === 4) f = c[5]; if (d === 12) f = c[5]; Y.p(X + i, Yy + j, f); } } }
    if (is && r.r === 'upp') for (let i = -1; i < 33; i++) { const h = 3 + Math.round(brus(i * .3 + r.x, 2) * 3); Y.r(X + i, Yy - 2, 1, h, '#ffffff'); Y.p(X + i, Yy - 2 + h, '#cfe6f7'); }
  } else {
    const L = r.l * 16; for (let i = 0; i < L; i++) { const d = r.r === 'v' ? i : L - 1 - i; for (let j = 0; j < 32; j++) { if (d < 12) { let f = tvar(j, i * .2); if (d === 0 || d === 11) f = c[0]; else if (d === 1) f = j === 0 || j === 31 ? c[0] : c[1]; else if (d === 10) f = j === 0 || j === 31 ? c[0] : c[5]; Y.p(X + i, Yy + j, f); } else { if (j < 2 || j > 29) continue; let f = tvar(Math.round((j - 2) * 31 / 27), i); const s = (d - 12) % 32; if (s === 26 || s === 29) f = c[0]; else if (s === 27) f = c[1]; else if (s === 28) f = c[4]; if (j === 2 || j === 29) f = c[0]; Y.p(X + i, Yy + j, f); } } }
  }
}

/* ---------- måla hela rummets fasta delar ---------- */
export function malaMark(d) {
  const Y = new Yta(d.b * 16, d.h * 16), tema = d.tema, c = C[tema] || C.skog, f = MALA[tema] || jord;
  const m = (x, y) => { if (x < 0 || x >= d.b || y >= d.h) return true; if (y < 0) return d.rutor[x] === T.MARK || d.rutor[x] === T.IS; const t = d.rutor[y * d.b + x]; return t === T.MARK || t === T.IS || t === T.BAND_H || t === T.BAND_V; };
  for (let cy = 0; cy < d.h; cy++) for (let cx = 0; cx < d.b; cx++) {
    const t = d.rutor[cy * d.b + cx];
    if (t === T.MARK || t === T.IS || t === T.BAND_H || t === T.BAND_V) {
      let up = 99; for (let k = 1; k < 7; k++) if (!m(cx, cy - k)) { up = (k - 1) * 16; break; }
      let ner = 99; for (let k = 1; k < 3; k++) if (!m(cx, cy + k)) { ner = (k - 1) * 16; break; }
      const vo = !m(cx - 1, cy), ho = !m(cx + 1, cy), uo = up === 0, no = ner === 0, isr = up < 90 && d.rutor[Math.max(0, cy - up / 16) * d.b + cx] === T.IS;
      const q = { x: 0, y: 0, u: 0, n: 0, v: 0, h: 0, is: isr };
      for (let j = 0; j < 16; j++) for (let i = 0; i < 16; i++) {
        // runda hörn
        if (uo && vo && i + j < 2 || uo && ho && 15 - i + j < 2 || no && vo && i + 15 - j < 2 || no && ho && 30 - i - j < 2) continue;
        q.x = cx * 16 + i; q.y = cy * 16 + j; q.u = up === 99 ? 99 : up + j + 1; q.n = ner === 99 ? 99 : ner + 16 - j; q.v = vo ? i + 1 : 99; q.h = ho ? 16 - i : 99;
        let col = q.u === 1 ? f(c, q) : kant(q, c[0], 0) || f(c, q);
        if (uo && vo && i + j === 2 || uo && ho && 15 - i + j === 2 || no && vo && i + 15 - j === 2 || no && ho && 30 - i - j === 2) col = c[0];
        Y.d[q.y * Y.w + q.x] = col;
      }
    } else if (t === T.BLOCK) Y.spr(BL[BLOCKTEMA[tema] || 'sten'], cx * 16, cy * 16);
    else if (t === T.GREN) gren(Y, d, cx, cy, tema);
    else if (t === T.TAGG) Y.spr(DATA.R[TAGGTEMA[tema] || 'nassla'], cx * 16, cy * 16);
  }
  // strån, rötter och istappar längs kanterna
  for (let cy = 0; cy < d.h; cy++) for (let cx = 0; cx < d.b; cx++) {
    const t = d.rutor[cy * d.b + cx]; if (t !== T.MARK) continue; const X = cx * 16, Yy = cy * 16;
    if (!m(cx, cy - 1) && cy > 0) {
      if (tema === 'skog' || tema === 'kron') for (let i = 1; i < 15; i++) { const h = hash(X + i, cy, 41); if (h < .3) { const l = 1 + Math.floor(h * 9); for (let j = 0; j < l; j++) Y.p(X + i, Yy - j, j === l - 1 ? '#cfe56a' : '#6f9f3a'); } else if (h > .975) { Y.p(X + i, Yy - 1, '#467a37'); Y.p(X + i, Yy - 2, '#467a37'); Y.p(X + i, Yy - 3, h > .987 ? '#fffaf0' : '#f393a6'); } }
      else if (tema === 'rot') for (let i = 0; i < 16; i++) if (hash(X + i, cy, 41) < .12) { Y.p(X + i, Yy - 1, '#3fbfa0'); if (hash(X + i, cy, 42) < .5) Y.p(X + i, Yy - 2, '#7ff0cf'); }
      if (tema === 'kust' || tema === 'kustkvall') for (let i = 1; i < 15; i++) if (brus((X + i) * .16, 11) > .66 && hash(X + i, 5, 3) < .5) { Y.p(X + i, Yy, '#8fae5b'); Y.p(X + i, Yy - 1, '#a9c96b'); if (hash(X + i, 6) < .4) Y.p(X + i, Yy - 2, '#a9c96b'); }
      if (tema === 'vatten') for (let i = 0; i < 16; i++) if (hash(X + i, cy, 43) < .05) Y.r(X + i, Yy - 2, 2, 2, hash(X + i, 2) < .5 ? '#e58a8a' : '#f3dfa0');
    }
    if (!m(cx, cy + 1) && cy < d.h - 1) {
      if (tema === 'rot' || tema === 'skog') for (let i = 1; i < 15; i++) { const h = hash(X + i, cy, 44); if (h < .13) { const l = 4 + Math.floor(h * 110); let x = X + i; for (let j = 0; j < l; j++) { x += hash(X + i, j, 45) < .2 ? 1 : hash(X + i, j, 46) < .2 ? -1 : 0; Y.p(x, Yy + 16 + j, j > l - 3 ? c[9] : c[6]); if (j < 4) Y.p(x + 1, Yy + 16 + j, c[7]); } } }
      if (tema === 'isgrotta' || tema === 'fjall' || tema === 'lift') for (let i = 1; i < 14; i += 3) { const h = hash(X + i, cy, 47); if (h < .5) { const l = 3 + Math.floor(h * 14); for (let j = 0; j < l; j++) { const w = j < l * .4 ? 3 : j < l * .75 ? 2 : 1; for (let k = 0; k < w; k++) Y.p(X + i + k, Yy + 16 + j, k === 0 ? '#ffffff' : '#a5dff3'); } } }
      if (tema === 'natt' || tema === 'tak') for (let i = 1; i < 15; i++) { const h = hash(X + i, cy, 48); if (h < .1) Y.r(X + i, Yy + 16, 1, 3 + Math.floor(h * 60), '#cbb48c'); }
    }
  }
  return Y;
}
