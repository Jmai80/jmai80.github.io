// En liten pixelyta att rita på, utan kantutjämning. Används för mark, träd, hus och bakgrunder.
import { PAL, duk } from './pixlar.js';
const minne = {};
export function F(h) { // '#rrggbb' eller en bokstav ur paletten blir ett heltal
  if (typeof h === 'number') return h;
  if (minne[h] !== undefined) return minne[h];
  const s = h.length === 1 ? PAL[h] : h; return minne[h] = (0xff000000 | parseInt(s.slice(5, 7), 16) << 16 | parseInt(s.slice(3, 5), 16) << 8 | parseInt(s.slice(1, 3), 16)) >>> 0;
}
export function hash(x, y = 0, s = 0) { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(s | 0, 1274126177) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; }
export function brus(x, y, s = 0) { // mjukt brus 0..1
  const xi = Math.floor(x), yi = Math.floor(y), u = x - xi, v = y - yi, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v);
  return (hash(xi, yi, s) * (1 - a) + hash(xi + 1, yi, s) * a) * (1 - b) + (hash(xi, yi + 1, s) * (1 - a) + hash(xi + 1, yi + 1, s) * a) * b;
}
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
export const raster = (x, y) => (BAYER[(y & 3) * 4 + (x & 3)] + .5) / 16;

export class Yta {
  constructor(w, h) { this.w = w; this.h = h; this.d = new Uint32Array(w * h); }
  p(x, y, c) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.d[y * this.w + x] = F(c); }
  las(x, y) { return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.d[y * this.w + x] : 0; }
  r(x, y, w, h, c) { c = F(c); x = Math.round(x); y = Math.round(y); const x1 = Math.min(this.w, x + w), y1 = Math.min(this.h, y + h); for (let j = Math.max(0, y); j < y1; j++) for (let i = Math.max(0, x); i < x1; i++) this.d[j * this.w + i] = c; return this; }
  ram(x, y, w, h, c) { this.r(x, y, w, 1, c); this.r(x, y + h - 1, w, 1, c); this.r(x, y, 1, h, c); this.r(x + w - 1, y, 1, h, c); return this; }
  lada(x, y, w, h, c, kant = 'k') { this.r(x, y, w, h, kant); this.r(x + 1, y + 1, w - 2, h - 2, c); return this; }
  ell(cx, cy, rx, ry, c) { c = F(c); for (let y = Math.floor(cy - ry); y <= cy + ry; y++) { const t = 1 - ((y - cy) / ry) ** 2; if (t < 0) continue; const b = Math.sqrt(t) * rx; for (let x = Math.ceil(cx - b); x <= cx + b; x++) if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.d[y * this.w + x] = c; } return this; }
  skiva(cx, cy, r, c) { return this.ell(cx, cy, r, r, c); }
  linje(x0, y0, x1, y1, c, t = 1) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, y = y0 + (y1 - y0) * i / n; if (t === 1) this.p(x, y, c); else this.r(x - (t >> 1), y - (t >> 1), t, t, c); } return this; }
  poly(pts, c) { let y0 = 1e9, y1 = -1e9; for (const q of pts) { y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); } for (let y = Math.ceil(y0); y <= y1; y++) { const xs = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= y && b[1] > y) || (b[1] <= y && a[1] > y)) xs.push(a[0] + (y - a[1]) / (b[1] - a[1]) * (b[0] - a[0])); } xs.sort((a, b) => a - b); for (let i = 0; i + 1 < xs.length; i += 2) this.r(Math.round(xs[i]), y, Math.round(xs[i + 1]) - Math.round(xs[i]) + 1, 1, c); } return this; }
  spr(rader, x, y, byt, vand) { rader.forEach((s, j) => { for (let i = 0; i < s.length; i++) { const t = s[vand ? s.length - 1 - i : i]; if (t !== '.' && t !== ' ' && t !== undefined) this.p(x + i, y + j, (byt && byt[t]) || t); } }); return this; }
  // mörk kontur runt allt som är ritat
  kontur(c) { c = F(c); const k = new Uint32Array(this.d), w = this.w, h = this.h; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (k[i]) continue; if ((x > 0 && k[i - 1]) || (x < w - 1 && k[i + 1]) || (y > 0 && k[i - w]) || (y < h - 1 && k[i + w])) this.d[i] = c; } return this; }
  pa(o, x, y) { for (let j = 0; j < o.h; j++) for (let i = 0; i < o.w; i++) { const c = o.d[j * o.w + i]; if (c) { const a = x + i, b = y + j; if (a >= 0 && b >= 0 && a < this.w && b < this.h) this.d[b * this.w + a] = c; } } return this; }
  duk() { const c = duk(this.w, this.h), g = c.getContext('2d'); g.putImageData(new ImageData(new Uint8ClampedArray(this.d.buffer), this.w, this.h), 0, 0); return c; }
  dukar(bit = 512) { // uppdelad i bitar, så att gamla telefoner orkar
    const ut = []; for (let x = 0; x < this.w; x += bit) for (let y = 0; y < this.h; y += bit) {
      const w = Math.min(bit, this.w - x), h = Math.min(bit, this.h - y), b = new Uint32Array(w * h); let nagot = false;
      for (let j = 0; j < h; j++) { const s = this.d.subarray((y + j) * this.w + x, (y + j) * this.w + x + w); b.set(s, j * w); if (!nagot) for (let i = 0; i < w; i++) if (s[i]) { nagot = true; break; } }
      if (!nagot) continue; const c = duk(w, h); c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(b.buffer), w, h), 0, 0); ut.push({ c, x, y, w, h });
    } return ut;
  }
}
