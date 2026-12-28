// Illustrationen på skylten om pointillism: en apelsin av röda och gula prickar, och samma prickar i förstoring.
import {slump, klamp} from './verktyg.js';
import {palett} from './maleri.js';

const ROD = '#ee3424', GUL = '#ffd21e';
const SOL = palett([[ROD, 46], [GUL, 54]]), GLANS = palett([[GUL, 74], ['#fff3b8', 14], [ROD, 12]]), SKUGG = palett([[ROD, 58], ['#6a3a9c', 28], [GUL, 14]]);
const DUK = palett([['#8fb6ea', 40], ['#c9d9f6', 34], ['#a99be0', 26]]), SLAG = palett([['#4a58b4', 46], ['#6a4aa8', 34], ['#3a80b8', 20]]), BLAD = palett([['#2f9a4a', 50], ['#a8d040', 30], ['#1f6a78', 20]]);

export function apelsin(B = 640, H = 400){
  const c = document.createElement('canvas'); c.width = B; c.height = H; const x = c.getContext('2d'), r = slump(1886), s = B / 640;
  x.fillStyle = '#fbf6ea'; x.fillRect(0, 0, B, H); x.scale(s, s);
  const prick = (px, py, rad, f) => { x.fillStyle = `rgb(${f.map(v => v * 255 | 0)})`; x.beginPath(); x.arc(px, py, rad, 0, 7); x.fill(); };
  const cx = 200, cy = 205, R = 132;
  const farg = (px, py) => {
    const u = (px - cx) / R, v = (py - cy) / R, d = u * u + v * v;
    const bu = (px - 238) / 50, bv = (py - 70) / 20, a = -.5, bx = bu * Math.cos(a) - bv * Math.sin(a) * .4, by = bv * Math.cos(a) + bu * Math.sin(a) * 2.5;
    if (bx * bx + by * by < 1) return BLAD;
    if (d < 1){ const l = -u * .55 - v * .62 + Math.sqrt(1 - d) * .56 + (r() - .5) * .22; return l > .84 ? GLANS : l > .2 ? SOL : SKUGG; }
    const su = (px - cx - 62) / 168, sv = (py - cy - 124) / 34; return su * su + sv * sv < 1 + (r() - .5) * .2 ? SLAG : DUK;
  };
  for (let j = 0, rad = 0; j < 400 + 5; j += 5.1, rad++) for (let i = rad % 2 * 2.9; i < 645; i += 5.8){ const px = i + (r() - .5) * 1.6, py = j + (r() - .5) * 1.6; prick(px, py, 2.75 + r() * .5, farg(px, py).val(r())); }
  // Förstoringen: samma färger som i solen på apelsinen
  const lx = 478, ly = 205, L = 138;
  x.strokeStyle = '#191613'; x.lineWidth = 3; x.beginPath(); x.arc(172, 178, 21, 0, 7); x.stroke();
  x.beginPath(); x.moveTo(178, 157.5); x.lineTo(lx - 34, ly - L + 5); x.moveTo(178, 198.5); x.lineTo(lx - 34, ly + L - 5); x.stroke();
  x.save(); x.beginPath(); x.arc(lx, ly, L, 0, 7); x.fillStyle = '#fbf6ea'; x.fill(); x.clip();
  for (let j = ly - L, rad = 0; j < ly + L + 30; j += 29, rad++) for (let i = lx - L + rad % 2 * 17; i < lx + L + 34; i += 34) prick(i + (r() - .5) * 6, j + (r() - .5) * 6, 15 + r() * 1.6, SOL.val(r()));
  x.restore(); x.lineWidth = 7; x.beginPath(); x.arc(lx, ly, L, 0, 7); x.stroke();
  return c;
}

// Ord satta av prickar. Används i rubriken och på skylten.
export function prickskrift(ord, {bredd = 330, hojd = 47, px = 2.5, fro = 4} = {}){
  const c = document.createElement('canvas'), x = c.getContext('2d'), F = s => `700 ${s}px "Familjen Grotesk", sans-serif`; x.font = F(hojd); const st = Math.min(hojd, hojd * (bredd - 6) / x.measureText(ord).width); x.font = F(st);
  const w = Math.ceil(x.measureText(ord).width) + 6, h = Math.ceil(st * 1.24), m = document.createElement('canvas'); m.width = w; m.height = h; const y = m.getContext('2d'); y.font = x.font; y.fillText(ord, 1, Math.round(st * .9)); const d = y.getImageData(0, 0, w, h).data;
  c.width = w * px; c.height = h * px; c.style.width = w + 'px'; x.scale(px, px); const r = slump(fro), p = palett([['#16266e', 46], ['#4a2478', 26], ['#86184a', 12], ['#0b4a4e', 12], ['#c2481f', 4]]), k = klamp(st / 47, .8, 1), steg = 1.9 * k;
  for (let j = 0; j < h; j += steg) for (let i = 0; i < w; i += steg){ const X = i + r() * .7 * k, Y = j + r() * .7 * k; if (!(d[((Y | 0) * w + (X | 0)) * 4 + 3] >= 110)) continue; x.fillStyle = `rgb(${p.val(r()).map(v => v * 255 | 0)})`; x.beginPath(); x.arc(X, Y, (1.02 + r() * .32) * k, 0, 7); x.fill(); }
  return c;
}

// Hela skylten på staffliet
export function skyltbild(){
  const c = document.createElement('canvas'); c.width = 1024; c.height = 860; const x = c.getContext('2d'); x.fillStyle = '#fffdf8'; x.fillRect(0, 0, 1024, 860);
  x.drawImage(apelsin(944, 590), 40, 40); const o = prickskrift('Pointillism', {bredd: 330, hojd: 47, px: 2.5}), b = 700, h = b * o.height / o.width; x.drawImage(o, (1024 - b) / 2, 745 - h / 2, b, h); return c;
}
