// Tangentbord, pekskärm och handkontroll.
const T = { ArrowLeft: 'v', KeyA: 'v', ArrowRight: 'h', KeyD: 'h', ArrowDown: 'ner', KeyS: 'ner', ArrowUp: 'upp', KeyW: 'upp', Space: 'hopp', KeyZ: 'hopp', KeyK: 'hopp', KeyX: 'spring', KeyC: 'spring', KeyJ: 'spring', ShiftLeft: 'spring', ShiftRight: 'spring', Enter: 'ok', NumpadEnter: 'ok', Escape: 'paus', KeyP: 'paus' };
export class Styr {
  constructor({ pad, tryck, vakna }) {
    this.t = {}; this.p = {}; this.gp = {}; this.pek = false; this.riktTid = 0; this.tryck = tryck; this.vakna = vakna; this.pad = pad; this.fingrar = new Map();
    addEventListener('keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey) return; if (e.target.tagName === 'INPUT') { if (e.code === 'Escape') e.target.blur(); else if (e.code === 'ArrowDown' || e.code === 'ArrowUp') { e.preventDefault(); tryck(T[e.code], 'tangent'); } return; } const n = T[e.code]; if (e.target.closest && e.target.closest('a,button') && (n === 'ok' || n === 'hopp')) return;
      if (n) { e.preventDefault(); this.vakna(); if (this.pek) this.satPek(false); if (!e.repeat) { this.t[e.code] = n; tryck(n, 'tangent'); } } else if (e.code === 'KeyM') tryck('ljud'); else if (e.code === 'KeyF') tryck('helskarm');
    });
    addEventListener('keyup', e => { delete this.t[e.code]; }); addEventListener('blur', () => { this.t = {}; this.slapp(); });
    // pekknappar: fingret får glida mellan dem
    const satt = e => { const el = document.elementFromPoint(e.clientX, e.clientY), k = el && el.closest('[data-k]'), n = k && pad.contains(k) ? k.dataset.k : null, f = this.fingrar.get(e.pointerId); if (n !== f) { this.fingrar.set(e.pointerId, n); this.rakna(n); } };
    pad.addEventListener('pointerdown', e => { e.preventDefault(); this.vakna(); try { pad.setPointerCapture(e.pointerId); } catch (x) {} satt(e); }); pad.addEventListener('pointermove', e => { if (this.fingrar.has(e.pointerId)) satt(e); });
    for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) pad.addEventListener(n, e => { if (this.fingrar.delete(e.pointerId)) this.rakna(); });
    for (const n of ['touchstart', 'touchmove', 'touchend']) pad.addEventListener(n, e => e.preventDefault(), { passive: false }); pad.addEventListener('contextmenu', e => e.preventDefault());
    addEventListener('pointerdown', e => { if (e.pointerType === 'touch' && !this.pek) this.satPek(true); }, true);
    for (const n of ['pointerup', 'touchend', 'click']) addEventListener(n, () => this.vakna(), { capture: true, passive: true }); // iPhone släpper bara igång ljudet när fingret lyfts
    if (matchMedia('(pointer: coarse)').matches) this.satPek(true);
  }
  satPek(v) { this.pek = v; document.body.classList.toggle('pek', v); dispatchEvent(new Event('resize')); }
  slapp() { this.fingrar.clear(); this.rakna(); }
  rakna(ny) { const p = {}; for (const n of this.fingrar.values()) if (n) p[n] = 1; for (const k of this.pad.querySelectorAll('[data-k]')) k.classList.toggle('nere', !!p[k.dataset.k]); if (ny && !this.p[ny]) { this.tryck(ny, 'pek'); if (navigator.vibrate && ny === 'hopp') try { navigator.vibrate(8); } catch (x) {} } this.p = p; }
  polla() { // handkontroll
    let g = null; try { g = [...(navigator.getGamepads ? navigator.getGamepads() : [])].find(x => x && x.connected); } catch (e) {} if (!g) { this.gp = {}; return; }
    const b = i => g.buttons[i] && g.buttons[i].pressed, n = { v: g.axes[0] < -.4 || b(14), h: g.axes[0] > .4 || b(15), ner: g.axes[1] > .5 || b(13), upp: g.axes[1] < -.6 || b(12), hopp: b(0), spring: b(2) || b(1) || b(5), paus: b(9), ok: false };
    for (const k in n) if (n[k] && !this.gp[k]) { this.vakna(); this.tryck(k, 'kontroll'); } this.gp = n;
  }
  lage() { // det som simuleringen vill ha
    const har = n => { for (const k in this.t) if (this.t[k] === n) return true; return !!this.p[n] || !!this.gp[n]; };
    const v = har('v'), h = har('h'), s = har('spring'), pekar = this.p.v || this.p.h; this.riktTid = pekar && v !== h ? this.riktTid + 1 : 0;
    return { v, h, ner: har('ner'), hopp: har('hopp') || (har('upp') && !this.gp.upp), kasta: s, spring: s || this.riktTid > 26 };
  }
}
