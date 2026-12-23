// Medar mot snö, vind, dunsar och en liten melodi i målet. Allt görs med Web Audio.
let ac, ut, skrap, vind, skrapF, vindF, brus, pa = true;
export function starta(){ if (ac){ if (ac.state !== 'running') ac.resume(); return; } try {
  ac = new (window.AudioContext || window.webkitAudioContext)(); const k = ac.createDynamicsCompressor(); k.connect(ac.destination); ut = ac.createGain(); ut.gain.value = pa ? .9 : 0; ut.connect(k);
  brus = ac.createBuffer(1, ac.sampleRate * 3, ac.sampleRate); const d = brus.getChannelData(0); let b = 0; for (let i = 0; i < d.length; i++){ const w = Math.random()*2 - 1; b = b*.96 + w*.04; d[i] = w*.45 + b*2.2; }
  const slinga = (typ, f, q) => { const s = ac.createBufferSource(); s.buffer = brus; s.loop = true; const fi = ac.createBiquadFilter(); fi.type = typ; fi.frequency.value = f; fi.Q.value = q; const g = ac.createGain(); g.gain.value = 0; s.connect(fi); fi.connect(g); g.connect(ut); s.start(0, Math.random()*2); return [g, fi]; };
  [skrap, skrapF] = slinga('bandpass', 900, .7); [vind, vindF] = slinga('lowpass', 400, .4); } catch (e) { ac = null; } }
export const satt = v => { pa = v; if (ut) ut.gain.setTargetAtTime(v ? .9 : 0, ac.currentTime, .04); };
export const vila = v => { if (ac) v ? ac.suspend() : ac.resume(); };
export function fard(fart, mark, slir, puder){ if (!ac) return; const t = ac.currentTime, v = Math.min(1, fart / 24); skrap.gain.setTargetAtTime(mark ? v*(.16 + Math.min(.4, slir*.7)) + puder*v*.14 : 0, t, .05); skrapF.frequency.setTargetAtTime(500 + v*1500 + slir*1200 - puder*500, t, .06); vind.gain.setTargetAtTime(v*v*.42, t, .12); vindF.frequency.setTargetAtTime(220 + v*900, t, .15); }
function ton(f, t, l, v, typ = 'sine', f2){ const o = ac.createOscillator(), g = ac.createGain(); o.type = typ; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + l); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + l); o.connect(g); g.connect(ut); o.start(t); o.stop(t + l + .03); }
function sus(t, l, v, f, typ = 'lowpass', f2){ const s = ac.createBufferSource(), i = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = brus; i.type = typ; i.frequency.setValueAtTime(f, t); if (f2) i.frequency.exponentialRampToValueAtTime(f2, t + l); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + l); s.connect(i); i.connect(g); g.connect(ut); s.start(t, Math.random()*2); s.stop(t + l + .03); }
const klang = (n, t, v = .14) => { const f = 440*2**((n - 69)/12); ton(f, t, 1.2, v); ton(f*2.76, t, .5, v*.3); ton(f*5.4, t, .2, v*.15); };
export function spela(n, x = 0){ if (!ac || ac.state !== 'running') return; const t = ac.currentTime;
  if (n === 'duns'){ const k = Math.min(1, x/9); ton(110, t, .22, .3 + .4*k, 'sine', 42); sus(t, .28 + .25*k, .3 + .5*k, 1400, 'lowpass', 220); }
  if (n === 'krock'){ ton(90, t, .4, .7, 'sine', 32); sus(t, .7, .9, 2600, 'lowpass', 160); for (let i = 0; i < 3; i++) sus(t + .3 + i*.28, .2, .35 - i*.08, 900, 'lowpass', 200); }
  if (n === 'puff') sus(t, .4, .7, 2200, 'lowpass', 260); if (n === 'poang') klang(84 + x*2, t, .09); if (n === 'nara') sus(t, .3, .5, 500, 'bandpass', 2600);
  if (n === 'pip') ton(x ? 1046 : 523, t, x ? .5 : .16, .16, 'triangle'); if (n === 'knapp') ton(660, t, .06, .07, 'triangle'); if (n === 'tut'){ for (const f of [349, 440]) ton(f, t, .5, .09, 'sawtooth'); }
  if (n === 'mal') [72,76,79,84,79,84,88].forEach((m, i) => klang(m, t + i*.13, .15)); if (n === 'mal2') [72,74,76,72].forEach((m, i) => klang(m, t + i*.17, .12)); }
