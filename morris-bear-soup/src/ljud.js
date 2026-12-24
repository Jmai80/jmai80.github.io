// All musik och alla ljud skapas direkt i webbläsaren.
import { LATAR } from './musik.js';
const NOT = { c: 0, 'c#': 1, d: 2, 'd#': 3, e: 4, f: 5, 'f#': 6, g: 7, 'g#': 8, a: 9, 'a#': 10, b: 11 };
const midi = s => { const m = /^([a-g]#?)(\d)$/.exec(s); return NOT[m[1]] + 12 * (+m[2] + 1); }, hz = m => 440 * 2 ** ((m - 69) / 12);
const TYP = { '': [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 7, 10], m7: [0, 3, 7, 10], maj7: [0, 4, 7, 11] };
const ackord = s => { const m = /^([A-G]#?)(m7|maj7|m|7|)$/.exec(s); return { r: NOT[m[1].toLowerCase()], t: TYP[m[2]] }; };
const tolka = s => { let t = 0; const ut = []; for (const o of s.trim().split(/\s+/)) { const [n, l] = o.split(':'), d = +l || 1; if (n !== '-') ut.push([t, d, midi(n)]); t += d; } return { ut, t }; };

export function bygg(namn) { // låten som en lista händelser: [steg, längd, stämma, midi, styrka]
  const L = LATAR[namn], H = [], m = tolka(L.melodi); m.ut.forEach(([t, d, n]) => H.push([t, d, 'm', n, 1])); let lang = m.t;
  if (L.h) tolka(L.h).ut.forEach(([t, d, n]) => H.push([t, d, 'h', n, .5]));
  if (L.bas) { const b = tolka(L.bas); for (let v = 0; v < (L.en ? 1 : Math.round(lang / b.t)); v++) b.ut.forEach(([t, d, n]) => H.push([t + v * b.t, d, 'b', n, 1])); }
  if (L.ackord) L.ackord.forEach((a, i) => {
    const l = a.split(' '), T = L.takt, d = T / l.length; l.forEach((x, k) => {
      const { r, t } = ackord(x), t0 = i * T + k * d, rot = 36 + r + (r > 7 ? -12 : 0), kv = rot + 7, A = t.map(q => { let n = 60 + r + q; while (n > 71) n -= 12; return n; }).sort((p, q) => p - q), slag = (tt, dd, v = .3) => A.slice(0, 3).forEach(n => H.push([t0 + tt, dd, 'a', n, v]));
      if (L.komp === 'schottis') { H.push([t0, 1.4, 'b', rot, 1]); slag(2, .8); if (d > 4) { H.push([t0 + 4, 1.4, 'b', kv, 1]); slag(6, .6); slag(7, .5, .2); } }
      else if (L.komp === 'sextakt') { H.push([t0, 1.6, 'b', rot, 1]); slag(2, .7); if (d > 3) { H.push([t0 + 3, 1.6, 'b', kv, .9]); slag(5, .7); } }
      else if (L.komp === 'vals') { H.push([t0, 1.8, 'b', i % 2 ? kv : rot, 1]); if (d > 3) { slag(2, 1); slag(4, 1); } else slag(k ? 1 : 2, .9); }
      else if (L.komp === 'halling') { H.push([t0, .9, 'b', rot, 1]); H.push([t0 + 1.5, .5, 'b', rot + 12, .6]); slag(2, .5, .26); if (d > 4) { H.push([t0 + 4, .9, 'b', kv, 1]); H.push([t0 + 5.5, .5, 'b', rot + 12, .6]); slag(6, .5, .26); slag(7, .4, .16); } else slag(3, .4, .16); }
      else if (L.komp === 'tango') { H.push([t0, 2, 'b', rot, 1]); if (d > 4) { H.push([t0 + 3, .8, 'b', rot, .8]); H.push([t0 + 4, 1.5, 'b', kv, 1]); H.push([t0 + 6, 1.5, 'b', rot + 12, .8]); slag(0, .5, .3); slag(3, .4, .24); slag(4, .5, .3); slag(6, .5, .3); slag(7, .4, .2); } else { H.push([t0 + 2, 1.5, 'b', kv, 1]); slag(0, .5, .3); slag(2, .5, .3); } }
      else if (L.komp === 'bubbel') { H.push([t0, d * .9, 'b', rot, .9]); const v = [...A, A[1] + 12, A[2], A[1], A[2], A[0] + 12]; for (let q = 0; q < d; q++) H.push([t0 + q, 1.6, 'p', v[q % v.length] + 12, .28]); }
    }); });
  const T = L.takt; if (T && !L.en) for (let t = 0; t < lang; t += T) {
    const s = (x, vad, v = 1) => H.push([t + x, 0, 't', vad, v]), sista = (t / T) % 4 === 3;
    if (L.komp === 'schottis') { s(0, 'k'); s(2, 'h', .7); s(4, 'k', .8); s(6, 's', .6); s(7, 'h', .5); if (sista) { s(5, 's', .4); s(7, 's', .5); } }
    else if (L.komp === 'sextakt') { s(0, 'k'); s(2, 'h', .5); s(3, 's', .55); s(5, 'h', .6); if (sista) s(4, 's', .35); }
    else if (L.komp === 'vals') { s(0, 'k', .7); s(2, 'h', .5); s(4, 'h', .5); }
    else if (L.komp === 'halling') { s(0, 'k'); s(2, 's', .5); s(3, 'h', .5); s(4, 'k', .9); s(6, 's', .5); s(7, 'h', .5); s(0, 'b', .5); }
    else if (L.komp === 'tango') { s(0, 'k'); s(3, 's', .35); s(4, 'k', .7); s(6, 's', .5); s(7, 's', sista ? .5 : .25); }
    else if (L.trum === 'drypp') { s(0, 'k', .8); s(6, 'd', .5); s(8, 's', .3); s(13, 'd', .35); }
    else if (L.trum === 'smide') { s(0, 'k'); s(2, 'h', .5); s(4, 's', .7); s(6, 'h', .5); if ((t / T) % 2) s(5, 'h', .4); }
    else if (L.trum === 'jakt') { for (let i = 0; i < 8; i++) s(i, i % 4 === 0 ? 'k' : i % 4 === 2 ? 's' : 'h', i % 2 ? .5 : .9); }
    else if (L.trum === 'jakt2') { for (let i = 0; i < 16; i += 2) s(i, i % 4 === 0 ? 'k' : 's', .7); }
    else if (L.trum === 'maskin') { s(0, 'k'); s(3, 'h', .5); s(4, 's', .6); s(6, 'h', .5); s(8, 'k'); s(10, 'k', .6); s(12, 's', .7); s(14, 'a', .6); s(15, 'h', .5); }
  }
  H.sort((a, b) => a[0] - b[0]); return { H, lang, sek: 60 / L.bpm / L.steg, L };
}

export class Ljud {
  constructor() { this.pa = true; this.c = null; this.nu = null; this.onskad = null; this.fart = 1; this.klara = {}; }
  start(ctx) { // måste ske i ett klick eller en knapptryckning
    if (!this.c) {
      const K = ctx || new (window.AudioContext || window.webkitAudioContext)(); this.c = K;
      this.ut = K.createGain(); this.ut.gain.value = this.pa ? .8 : 0; const p = K.createDynamicsCompressor(); p.threshold.value = -14; p.ratio.value = 5; this.ut.connect(p); p.connect(K.destination);
      this.mus = K.createGain(); this.mus.gain.value = .5; const lp = K.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 7200; this.mus.connect(lp); lp.connect(this.ut); this.fx = K.createGain(); this.fx.gain.value = .62; this.fx.connect(this.ut);
      this.eko = K.createDelay(1); this.eko.delayTime.value = .29; const fb = K.createGain(); fb.gain.value = .36; const eg = K.createGain(); eg.gain.value = .4; this.eko.connect(fb); fb.connect(this.eko); this.eko.connect(eg); eg.connect(this.mus);
      const puls = d => { const n = 40, a = new Float32Array(n), b = new Float32Array(n); for (let i = 1; i < n; i++) b[i] = 4 / (i * Math.PI) * Math.sin(Math.PI * i * d) * (1 - i / n * .5), a[i] = 0; return K.createPeriodicWave(b, a); }; this.vag = { puls12: puls(.125), puls25: puls(.25), puls50: puls(.5) };
      const b = K.createBuffer(1, K.sampleRate, K.sampleRate), d = b.getChannelData(0); let s = 1; for (let i = 0; i < d.length; i++) { s = Math.imul(s, 48271) % 2147483647; d[i] = s / 1073741824 - 1; } this.brusb = b;
      if (!ctx) this.tid = setInterval(() => this.fyllpa(), 50); if (this.onskad) this.spela(this.onskad);
    }
    if (!ctx && this.c.state !== 'running') { const q = this.c.resume(); if (q && q.catch) q.catch(() => {}); }
  }
  tyst(pa) { this.pa = pa; if (this.c) this.ut.gain.setTargetAtTime(pa ? .8 : 0, this.c.currentTime, .02); }
  vila(v) { if (!this.c) return; if (v) this.c.suspend(); else this.c.resume(); }
  osc(vag, f, t, d, v, mal, a = .004, slapp = .05, f1) { const K = this.c, o = K.createOscillator(), g = K.createGain(); if (this.vag[vag]) o.setPeriodicWave(this.vag[vag]); else o.type = vag === 'triangel' ? 'triangle' : vag; o.frequency.setValueAtTime(f, t); if (f1) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + d); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.setValueAtTime(v, t + Math.max(a, d - slapp)); g.gain.linearRampToValueAtTime(0.0001, t + d); o.connect(g); g.connect(mal); o.start(t); o.stop(t + d + .02); return { o, g }; }
  brus(t, d, v, f, mal, typ = 'bandpass', q = .8, f1) { const K = this.c, s = K.createBufferSource(), g = K.createGain(), l = K.createBiquadFilter(); s.buffer = this.brusb; s.loop = true; l.type = typ; l.Q.value = q; l.frequency.setValueAtTime(f, t); if (f1) l.frequency.exponentialRampToValueAtTime(f1, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0008, t + d); s.connect(l); l.connect(g); g.connect(mal); s.start(t, Math.random() * .8); s.stop(t + d + .02); }

  /* ---------- musik ---------- */
  spela(namn, sedan) { this.onskad = namn; if (!this.c) return; if (this.nu && this.nu.namn === namn && !this.nu.B.L.en) return; this.nu = namn ? { namn, B: this.klara[namn] || (this.klara[namn] = bygg(namn)), i: 0, t0: this.c.currentTime + .06, varv: 0, sedan } : null; if (this.grupp) { const g = this.grupp; g.gain.setTargetAtTime(0, this.c.currentTime, .02); setTimeout(() => g.disconnect(), 400); } this.grupp = this.c.createGain(); this.grupp.connect(this.mus); this.fyllpa(); }
  fyllpa(till) {
    const n = this.nu, K = this.c; if (!n || !K) return; const { H, lang, L } = n.B, slut = till || K.currentTime + .22;
    for (let k = 0; k < 4000; k++) {
      const s = n.B.sek / (L.en ? 1 : this.fart);
      if (n.i >= H.length) { if (L.en) { if (K.currentTime > n.t0 + lang * s && n.sedan) { const f = n.sedan; n.sedan = null; f(); } return; } n.i = 0; n.t0 += lang * s; }
      const [t, d, st, m, v] = H[n.i], sv = L.svang && t % 2 === 1 ? L.svang : 0, tt = n.t0 + (t + sv) * s; if (tt > slut) return; n.i++; if (tt < K.currentTime - .1) continue; this.not(L, st, m, Math.max(tt, K.currentTime), d * s, v);
    }
  }
  not(L, st, m, t, d, v) {
    const G = this.grupp, ek = L.eko ? this.eko : null;
    if (st === 't') { if (m === 'k') this.osc('sine', 130, t, .13, .5 * v, G, .002, .1, 42); else if (m === 's') { this.brus(t, .11, .2 * v, 1900, G); this.osc('triangel', 210, t, .06, .12 * v, G, .002, .04, 130); } else if (m === 'h') this.brus(t, .035, .11 * v, 8200, G, 'highpass'); else if (m === 'd') this.osc('sine', 1500, t, .07, .12 * v, ek || G, .002, .05, 2300); else if (m === 'a') this.brus(t, .22, .09 * v, 3200, G, 'highpass', .5, 6500); else if (m === 'b') this.osc('sine', 2637, t, .3, .03 * v, G, .002, .28); return; }
    const f = hz(m);
    if (st === 'b') { this.osc('triangel', f, t, Math.max(.06, d * .92), .34 * v, G, .004, .03); return; }
    if (st === 'a') { this.osc('puls25', f, t, Math.max(.05, d * .8), .085 * v / .3, G, .003, .04); return; }
    if (st === 'p') { this.osc('triangel', f, t, d * .9, .1, G, .003, d * .8); if (ek) this.osc('triangel', f, t, d * .5, .04, ek, .003, .1); return; }
    const k = st === 'h' ? .5 : 1, lg = Math.max(.05, d * .9);
    if (L.m === 'klocka') { this.osc('triangel', f, t, lg + .16, .2 * k, G, .002, lg); this.osc('sine', f * 2, t, lg * .8, .1 * k, G, .002, lg * .7); this.osc('sine', f * 5.4, t, .08, .022 * k, G, .001, .07); }
    else if (L.m === 'triangel') { const o = this.osc('triangel', f, t, lg, .26 * k, G, .03, .1); if (d > .5) { o.o.frequency.setValueAtTime(f, t + .25); for (let q = 0; q < d / .09 - 3; q++) o.o.frequency.linearRampToValueAtTime(f * (1 + (q & 1 ? .006 : -.006)), t + .3 + q * .09); } if (ek) this.osc('triangel', f, t, lg * .6, .08, ek, .02, .1); }
    else { this.osc(L.m || 'puls25', f, t, lg, .15 * k, G, .004, Math.min(.06, lg * .5)); if (ek) this.osc('triangel', f, t, lg * .7, .1, ek, .004, .04); }
  }

  /* ---------- effekter ---------- */
  fx_(namn, d) {
    if (!this.c || !this.pa) return; const t = this.c.currentTime, F = this.fx, o = (...a) => this.osc(a[0], a[1], t + (a[5] || 0), a[2], a[3], F, .003, Math.min(.05, a[2] * .6), a[4]), b = (dd, v, f, typ, f1, s = 0, q = .8) => this.brus(t + s, dd, v, f, F, typ, q, f1);
    switch (namn) {
      case 'hopp': o('puls25', d ? 210 : 290, .17, .13, d ? 420 : 610); break;
      case 'bar': o('sine', 520, .055, .28, 1250); o('triangel', 1560, .09, .1, 1500, .045); break; // plupp
      case 'burkbar': o('triangel', 900, .05, .16, 600); break;
      case 'stot': o('triangel', 170, .09, .32, 90); b(.05, .12, 900); break;
      case 'duns': o('triangel', 130, .07, .24, 70); break;
      case 'kross': b(.09, .34, 2600, 'highpass'); b(.13, .22, 900, 'bandpass', 400, .03); o('triangel', 240, .06, .16, 110); break;
      case 'stampa': o('sine', 330, .1, .36, 90); b(.07, .16, 700, 'lowpass'); break;
      case 'spark': o('puls50', 150, .07, .16, 420); b(.05, .12, 2200); break;
      case 'traff': o('puls25', 480, .09, .13, 160); break;
      case 'fynd': [330, 415, 494, 622].forEach((f, i) => o('triangel', f, .09, .18, f * 1.1, i * .055)); break;
      case 'vaxer': [262, 330, 392, 523, 659, 784].forEach((f, i) => o('puls25', f, .075, .13, f * 1.03, i * .05)); break;
      case 'aj': [520, 390, 300, 220].forEach((f, i) => o('puls50', f, .07, .13, f * .8, i * .06)); break;
      case 'kast': o('puls12', 500, .09, .12, 240); b(.05, .07, 3000); break;
      case 'kast2': o('triangel', 420, .1, .13, 250); break;
      case 'ror': [0, .1, .2, .3].forEach((s, i) => { o('sine', 240 - i * 30, .1, .26, 420 - i * 40, s); }); b(.42, .1, 500, 'bandpass', 1600); break;
      case 'liv': [587, 740, 880, 740, 1175].forEach((f, i) => o('puls25', f, .09, .14, f, i * .075)); break;
      case 'kontroll': b(.4, .16, 600, 'bandpass', 2400); [392, 494, 587].forEach((f, i) => o('triangel', f, .3, .15, f, .05 + i * .06)); break;
      case 'klang': { const s = .5 + (d || 0) * .6; [[1, .3, 1.7], [2.01, .16, 1.2], [2.76, .12, .8], [4.1, .07, .5], [5.4, .04, .3]].forEach(([k, v, l]) => this.osc('sine', 392 * k, t, l, v * s, F, .002, l * .95)); b(.03, .16, 3000); break; }
      case 'gele': case 'geleljud': o('sine', 150, .24, .32, 520); o('sine', 300, .12, .12, 180, .1); break;
      case 'plask': b(.26, .26, 1500, 'bandpass', 500); break;
      case 'simtag': o('sine', 240, .11, .2, 420); b(.09, .06, 900); break;
      case 'kork': o('sine', 260, .06, .4, 900); b(.05, .2, 1800); break;
      case 'pip': o('puls12', 1500, .07, .1, 2100); o('puls12', 1700, .08, .1, 2300, .09); break;
      case 'skratt': for (let i = 0; i < 5; i++) b(.045, .22, 1700, 'bandpass', 1300, i * .06, 5); break;
      case 'bubbla': o('sine', 160, .16, .22, 340); break;
      case 'grotplask': case 'splatt': b(.2, .24, 500, 'lowpass', 200); o('sine', 190, .16, .26, 70); break;
      case 'is': o('triangel', 2400, .05, .07, 2600); break;
      case 'iskross': [2400, 3100, 1900].forEach((f, i) => o('triangel', f, .07, .1, f * .8, i * .025)); b(.12, .15, 5000, 'highpass'); break;
      case 'snoboll': b(.5, .09, 200, 'lowpass', 400); break;
      case 'snokross': b(.16, .24, 1100, 'lowpass', 400); break;
      case 'smul': case 'puff': b(.06, .11, 1600); break;
      case 'hugg': o('puls50', 130, .16, .16, 300); break;
      case 'knak': b(.07, .2, 1200, 'bandpass', 600); break;
      case 'anga': b(.2, .035, 2600, 'highpass'); break;
      case 'tick': o('triangel', 1200, .025, .12, 1300); break;
      case 'bosshopp': o('triangel', 110, .2, .3, 260); break;
      case 'bossland': o('sine', 95, .3, .6, 34); b(.2, .22, 300, 'lowpass'); break;
      case 'bossont': [300, 240, 190].forEach((f, i) => o('puls50', f, .1, .17, f * .6, i * .08)); b(.2, .2, 800); break;
      case 'bosspet': o('puls50', 220, .06, .1, 160); break;
      case 'bossdod': for (let i = 0; i < 9; i++) { b(.16, .3, 900 - i * 70, 'lowpass', 200, i * .13); o('puls50', 320 - i * 24, .12, .13, 90, i * .13); } break;
      case 'rusa': o('puls50', 90, .4, .16, 230); break;
      case 'krock': o('sine', 120, .3, .55, 40); b(.28, .32, 1400, 'lowpass', 300); break;
      case 'klong': [520, 1310, 2190].forEach((f, i) => this.osc('sine', f, t, .5 - i * .12, .2 - i * .05, F, .002, .4 - i * .1)); break;
      case 'vral': o('puls50', 160, .5, .2, 70); b(.5, .2, 500, 'lowpass', 200); break;
      case 'boss': [110, 104, 98].forEach((f, i) => o('puls50', f, .22, .18, f * .94, i * .24)); break;
      case 'skatt': [523, 659, 784, 1047].forEach((f, i) => o('triangel', f, .16, .2, f, i * .09)); break;
      case 'meny': o('triangel', 520, .04, .16, 620); break;
      case 'valj': o('puls25', 523, .06, .12, 523); o('puls25', 784, .1, .12, 784, .06); break;
      case 'paus': o('puls50', 660, .06, .1, 660); o('puls50', 495, .1, .1, 495, .08); break;
      case 'brattom': for (let i = 0; i < 6; i++) o('puls25', i & 1 ? 880 : 740, .07, .13, i & 1 ? 880 : 740, i * .1); break;
      case 'dodljud': o('puls25', 600, .28, .15, 150); break;
      case 'bokstav': o('triangel', 340 + (d || 0) * 34, .09, .16, 480 + (d || 0) * 34); break;
    }
  }
}
