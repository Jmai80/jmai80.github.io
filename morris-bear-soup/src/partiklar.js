// Småsaker som bara är för ögat: gnistor, smulor, ånga, poängsiffror, snö.
import { text } from './typsnitt.js';
import { PAL } from './pixlar.js';
export class Partiklar {
  constructor() { this.l = []; }
  ny(o) { if (this.l.length < 420) this.l.push({ vx: 0, vy: 0, g: 0, liv: 30, t: 0, s: 2, f: PAL.w, ...o }); }
  skur(x, y, n, f, v = 1.6, g = .12, liv = 26, s = 2) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, h = v * (.4 + Math.random() * .8); this.ny({ x, y, vx: Math.cos(a) * h, vy: Math.sin(a) * h - v * .5, g, liv: liv * (.6 + Math.random() * .7), f: Array.isArray(f) ? f[Math.floor(Math.random() * f.length)] : f, s: Math.random() < .5 ? s : Math.max(1, s - 1) }); } }
  puff(x, y, n, f = '#ffffff', r = 5) { for (let i = 0; i < n; i++) this.ny({ typ: 'puff', x: x + (Math.random() - .5) * 10, y: y + (Math.random() - .5) * 5, vx: (Math.random() - .5) * .8, vy: -.2 - Math.random() * .5, liv: 18 + Math.random() * 16, f, s: r * (.5 + Math.random() * .6) }); }
  siffra(x, y, s, f = PAL.w) { this.ny({ typ: 'text', x, y, vy: -.75, liv: 46, s, f }); }
  steg() { const l = this.l; let n = 0; for (let i = 0; i < l.length; i++) { const p = l[i]; p.t++; p.vy += p.g; p.x += p.vx; p.y += p.vy; if (p.sving) p.x += Math.sin(p.t * .08 + p.sving) * .4; if (p.t < p.liv) l[n++] = p; } l.length = n; }
  rita(g, kx, ky, bakom) {
    for (const p of this.l) { if (!!p.bakom !== !!bakom) continue; const x = Math.round(p.x - kx), y = Math.round(p.y - ky); if (x < -20 || y < -20 || x > 420 || y > 244) continue;
      if (p.typ === 'text') text(g, p.s, x, y, p.f, { lage: 'm' });
      else if (p.typ === 'puff') { const u = p.t / p.liv, r = Math.max(1, Math.round(p.s * (.5 + u * .7) * (u > .6 ? 1.6 - u : 1))); g.fillStyle = p.f; g.globalAlpha = u > .55 ? .55 : .85; g.fillRect(x - r, y - Math.round(r * .55), r * 2, Math.round(r * 1.1)); g.fillRect(x - Math.round(r * .55), y - r, Math.round(r * 1.1), r * 2); g.fillRect(x - Math.round(r * .8), y - Math.round(r * .8), Math.round(r * 1.6), Math.round(r * 1.6)); g.globalAlpha = 1; }
      else if (p.typ === 'ring') { const r = Math.round(p.s * p.t / p.liv); g.strokeStyle = p.f; g.lineWidth = 1; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); }
      else { g.fillStyle = p.f; g.fillRect(x, y, p.s, p.s); } }
  }
}
