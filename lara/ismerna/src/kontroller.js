// Att se sig om och gå: mus, finger, hjul och tangentbord.
import {klamp, blanda} from './verktyg.js';

export class Gang {
  constructor(duk){
    Object.assign(this, {duk, x: 0, z: 0, y: 0, gir: 0, lut: 0, fov: 56, fart: {gir: 0, lut: 0, fram: 0, sida: 0}, pa: true, tangenter: new Set(), pekare: new Map(), knapp: 0, rort: false, malPunkt: null, klick: null, hover: null, forstaRorelse: null});
    let nyp = 0;
    duk.addEventListener('pointerdown', e => {
      if (e.button > 0) return; duk.focus({preventScroll: true});
      try { duk.setPointerCapture(e.pointerId); } catch {}
      this.pekare.set(e.pointerId, {x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t: performance.now(), drag: false}); this.fart.gir = this.fart.lut = 0; nyp = 0;
    });
    duk.addEventListener('pointermove', e => {
      const p = this.pekare.get(e.pointerId);
      if (!p){ if (e.pointerType === 'mouse') this.hover?.(e.clientX, e.clientY); return; }
      const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
      if (Math.hypot(e.clientX - p.x0, e.clientY - p.y0) > 7) p.drag = true;
      if (!p.drag || !this.pa) return;
      if (this.pekare.size === 1){
        const k = this.fov * Math.PI / 180 / duk.clientHeight; this.gir += dx * k; this.lut = klamp(this.lut + dy * k, -1.15, 1.25);
        this.fart.gir = blanda(this.fart.gir, dx * k * 60, .4); this.fart.lut = blanda(this.fart.lut, dy * k * 60, .4); this.malPunkt = null; this.markera();
      } else if (this.pekare.size === 2){                    // nyp med två fingrar för att gå framåt eller bakåt
        const [a, b] = [...this.pekare.values()], d = Math.hypot(a.x - b.x, a.y - b.y); if (nyp) this.fart.fram += (d - nyp) * .035; nyp = d; this.malPunkt = null; this.markera();
      }
    });
    const slapp = e => {
      const p = this.pekare.get(e.pointerId); if (!p) return; this.pekare.delete(e.pointerId); nyp = 0;
      if (e.type === 'pointerup' && !p.drag && performance.now() - p.t < 600 && this.pa) this.klick?.(e.clientX, e.clientY);
      if (performance.now() - p.t < 60) this.fart.gir = this.fart.lut = 0;
    };
    for (const n of ['pointerup', 'pointercancel']) duk.addEventListener(n, slapp);
    duk.addEventListener('wheel', e => { e.preventDefault(); if (!this.pa) return; this.fart.fram = klamp(this.fart.fram - Math.sign(e.deltaY) * Math.min(1.1, Math.abs(e.deltaY) * .012), -5, 5); this.malPunkt = null; this.markera(); }, {passive: false});
    const skriver = () => { const a = document.activeElement; return a && (a.tagName === 'INPUT' || a.tagName === 'SELECT'); };
    addEventListener('keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey) return; const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (!/^(Arrow(Up|Down|Left|Right)|[wasd])$/.test(k) || (skriver() && k[0] === 'A')) return;
      this.tangenter.add(k); this.malPunkt = null; this.markera(); if (k[0] === 'A') e.preventDefault();
    });
    addEventListener('keyup', e => this.tangenter.delete(e.key.length === 1 ? e.key.toLowerCase() : e.key));
    addEventListener('blur', () => { this.tangenter.clear(); this.pekare.clear(); this.knapp = 0; });
  }
  markera(){ if (!this.rort){ this.rort = true; this.forstaRorelse?.(); } }
  ga(x, z){ this.malPunkt = {x, z}; this.markera(); }
  stanna(){ this.fart = {gir: 0, lut: 0, fram: 0, sida: 0}; this.malPunkt = null; this.knapp = 0; this.tangenter.clear(); }
  uppdatera(dt, plats, stilla){
    if (this.pa){
      const T = this.tangenter, h = k => T.has(k) ? 1 : 0, vrid = h('ArrowLeft') - h('ArrowRight'), fram = h('ArrowUp') + h('w') - h('ArrowDown') - h('s') + this.knapp, sida = h('d') - h('a');
      const nytt = !this.pekare.size; if (nytt){ this.gir += this.fart.gir * dt; this.lut = klamp(this.lut + this.fart.lut * dt, -1.15, 1.25); }
      const br = Math.exp(-dt * 5.5); this.fart.gir *= br; this.fart.lut *= br; if (vrid) this.gir += vrid * 1.25 * dt;
      const kf = 1 - Math.exp(-dt * 7); this.fart.fram += ((fram ? klamp(fram, -1, 1) * 2.9 : 0) - this.fart.fram) * (fram ? kf : 1 - Math.exp(-dt * 3.4)); this.fart.sida += (sida * 2.4 - this.fart.sida) * kf;
      let dx = -Math.sin(this.gir) * this.fart.fram + Math.cos(this.gir) * this.fart.sida, dz = -Math.cos(this.gir) * this.fart.fram - Math.sin(this.gir) * this.fart.sida;
      if (this.malPunkt){ const mx = this.malPunkt.x - this.x, mz = this.malPunkt.z - this.z, d = Math.hypot(mx, mz); if (d < .08) this.malPunkt = null; else { const v = Math.min(3.4, d * 2.4); dx += mx / d * v; dz += mz / d * v; } }
      const x0 = this.x, z0 = this.z; this.x += dx * dt; this.z += dz * dt; plats.hall?.(this); if (this.malPunkt && Math.hypot(this.x - x0, this.z - z0) < .0008) this.malPunkt = null;
    }
    const mal = (plats.hojd?.(this.x, this.z) ?? 0) + (plats.ogon ?? 1.65); this.y = stilla ? mal : this.y + (mal - this.y) * (1 - Math.exp(-dt * 6));
  }
  stall({x, z, gir, lut}, plats){ this.stanna(); this.x = x; this.z = z; this.gir = gir; this.lut = lut; this.y = (plats?.hojd?.(x, z) ?? 0) + (plats?.ogon ?? 1.65); }
  till(kamera){ kamera.position.set(this.x, this.y, this.z); kamera.rotation.set(this.lut, this.gir, 0, 'YXZ'); }
}
