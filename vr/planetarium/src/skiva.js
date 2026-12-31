/* Skyltar i rummet som man pekar på med strålen. Varje skylt ritas på en duk och har egna tryckytor. */
import * as THREE from 'three';
import { skylt, rundruta, rader } from '../../src/bas.js';
const V3 = THREE.Vector3; export const FT = "'Familjen Grotesk',system-ui,sans-serif", PAPPER = '#f5ecd7', BLACK = '#1d2140', KORALL = '#d8432c', GULD = '#ffc94d', DOV = '#565a78';
export class Skiva {
  constructor(b, h, meter, ordn = 50) { Object.assign(this, skylt(b, h, meter, ordn)); this.meter = meter; this.ytor = []; this.over = -1; this.m.visible = false; this.m.material.depthTest = false; }
  /** Var strålen träffar, i bildpunkter, och hur långt bort i meter */
  traff(o, e, inv) { const a = o.clone().applyMatrix4(inv), d = o.clone().add(e).applyMatrix4(inv).sub(a), t = -a.z / d.z; if (!(t > 0 && t < 30) || a.z < 0) return null; const x = a.x + d.x * t, y = a.y + d.y * t, px = (x / this.meter + .5) * this.b, py = (.5 - y / this.meter * this.b / this.h) * this.h; return px >= 0 && px <= this.b && py >= 0 && py <= this.h ? { t, px, py } : null; }
  yta(px, py) { return this.ytor.findIndex(r => px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h); }
  /** Ritar om bara när innehållet har ändrats */
  rita(nyckel, f) { nyckel += '|' + this.over; if (nyckel === this.nyckel) return; this.nyckel = nyckel; this.g.clearRect(0, 0, this.b, this.h); this.ytor = []; f(this.g, this); this.t.needsUpdate = true; }
  knapp(x, y, w, h, text, gor, { bg = KORALL, ink = '#fff', st = 46, r = 22, av = false } = {}) { const g = this.g, i = this.ytor.length, pa = this.over === i && !av; if (!av) this.ytor.push({ x, y, w, h, gor }); g.fillStyle = pa ? GULD : bg; rundruta(g, x, y, w, h, r); g.fill(); g.fillStyle = pa ? BLACK : ink; g.font = `700 ${st}px ${FT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, x + w / 2, y + h / 2 + 2, w - 24); g.textAlign = 'left'; g.textBaseline = 'alphabetic'; }
}
/** Stämpeln, samma som i skärmversionen */
export function stampel(g, x, y, r, d, farg, guld) {
  g.save(); g.translate(x, y); g.rotate(-.15); g.strokeStyle = g.fillStyle = farg; if (guld) { g.strokeStyle = GULD; g.lineWidth = r * .2; g.beginPath(); g.arc(0, 0, r * .81, 0, 7); g.stroke(); g.strokeStyle = farg; } g.lineWidth = r * .07; g.beginPath(); g.arc(0, 0, r * .96, 0, 7); g.stroke(); g.lineWidth = r * .035; g.beginPath(); g.arc(0, 0, r * .66, 0, 7); g.stroke(); g.beginPath(); g.arc(0, 0, r * .33, 0, 7); g.fill(); if (d.ring) { g.lineWidth = r * .07; g.beginPath(); g.ellipse(0, 0, r * .58, r * .14, -.3, 0, 7); g.stroke(); }
  const bage = (t, st, uppe) => { g.font = `700 ${st}px ${FT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; const R = r * .81, l = [...t].map(c => g.measureText(c).width + st * .12), tot = l.reduce((a, b) => a + b, 0); let a = -tot / 2; [...t].forEach((c, i) => { const v = (a + l[i] / 2) / R; g.save(); g.rotate(uppe ? v : -v); g.translate(0, uppe ? -R : R); g.fillText(c, 0, 0); g.restore(); a += l[i]; }); }; bage(d.namn.toUpperCase(), r * .23, true); bage(guld ? 'SKREV SJÄLV' : 'BESÖKT', r * .19, false); g.restore();
}
export { rundruta, rader };
/** Text i 3D som alltid vänder sig mot spelaren */
export class Lapp {
  constructor(st = 64) { this.c = document.createElement('canvas'); this.c.width = 512; this.c.height = 160; this.g = this.c.getContext('2d'); this.t = new THREE.CanvasTexture(this.c); this.t.colorSpace = THREE.SRGBColorSpace; this.s = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.t, transparent: true, depthTest: false, depthWrite: false, toneMapped: false })); this.s.renderOrder = 30; this.st = st; this.n = ''; this.s.visible = false; }
  text(a, b = '', farg = '#f3efe2') { const n = a + '|' + b + farg; if (n === this.n) return; this.n = n; const g = this.g; g.clearRect(0, 0, 512, 160); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; for (const [t, y, px, f] of [[a, b ? 52 : 80, this.st, farg], [b, 118, 40, '#c7cbe6']]) { if (!t) continue; g.font = `700 ${px}px ${FT}`; g.strokeStyle = 'rgba(5,7,22,.85)'; g.lineWidth = 14; g.strokeText(t, 256, y, 500); g.fillStyle = f; g.fillText(t, 256, y, 500); } this.t.needsUpdate = true; }
}
