// Allt ljud görs här med Web Audio, inga ljudfiler.
let ac, ut, mus, brus, pa = true, spelar = false, nasta = 0, takt = 0;
export const fara = { v:0 };
const hz = n => 440 * 2 ** ((n - 69) / 12);
export function starta(){
  if (ac){ if (ac.state !== 'running') ac.resume(); return; }
  try {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    const k = ac.createDynamicsCompressor(); k.connect(ac.destination);
    ut = ac.createGain(); ut.gain.value = pa ? .8 : 0; ut.connect(k);
    mus = ac.createGain(); mus.gain.value = .5; mus.connect(ut);
    const eko = ac.createDelay(1), f = ac.createGain(); eko.delayTime.value = .29; f.gain.value = .26; mus.connect(eko); eko.connect(f); f.connect(eko); f.connect(ut);
    const b = ac.createBuffer(1, ac.sampleRate, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; brus = b;
    setInterval(tick, 60);
  } catch (e) { ac = null; }
}
export function satt(v){ pa = v; if (ut) ut.gain.setTargetAtTime(v ? .8 : 0, ac.currentTime, .03); }
export function musik(v){ spelar = v; if (ac) nasta = Math.max(nasta, ac.currentTime + .1); }
export function vila(v){ if (ac) v ? ac.suspend() : ac.resume(); }

function ton(f, t, l, v, typ = 'sine', mal = ut, f2){
  const o = ac.createOscillator(), g = ac.createGain(); o.type = typ; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + l);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .005); g.gain.exponentialRampToValueAtTime(.0001, t + l); o.connect(g); g.connect(mal); o.start(t); o.stop(t + l + .02);
}
function sus(t, l, v, fr, typ = 'bandpass', q = 1, mal = ut, fr2){
  const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = brus; f.type = typ; f.frequency.setValueAtTime(fr, t); if (fr2) f.frequency.exponentialRampToValueAtTime(fr2, t + l); f.Q.value = q;
  g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + l); s.connect(f); f.connect(g); g.connect(mal); s.start(t, Math.random() * .5); s.stop(t + l + .02);
}
const klocka = (n, t, v, mal = ut, l = 1.1) => { ton(hz(n), t, l, v, 'sine', mal); ton(hz(n) * 3.01, t, l * .4, v * .28, 'sine', mal); ton(hz(n) * 5.4, t, l * .15, v * .14, 'sine', mal); };

// Egen speldoseslinga. Går fortare när ormen närmar sig stjärnan.
const ACK = [[48,60,64,67],[45,57,60,64],[41,57,60,65],[43,59,62,67],[48,60,64,67],[40,59,64,67],[41,57,60,65],[43,59,62,65]];
const MEL = [[79,0,76,0,72,0,74,76],[76,0,72,0,69,0,0,0],[77,0,76,74,72,0,69,0],[74,0,0,71,67,0,0,0],[79,0,76,0,84,0,83,79],[76,0,79,0,71,0,0,0],[77,0,81,0,79,77,76,74],[74,0,76,0,71,0,74,0]];
function tick(){
  if (!spelar || ac.state !== 'running') return;
  while (nasta < ac.currentTime + .18){
    const st = 60 / (104 + 46 * fara.v) / 2, i = takt % 8, a = ACK[(takt >> 3) % 8], t = nasta;
    if (i % 4 === 0) ton(hz(a[0] - (i ? 0 : 0)), t, .5, .2, 'triangle', mus);
    if (i % 2) for (const n of a.slice(1)) ton(hz(n), t, .16, .045, 'triangle', mus);
    const m = MEL[(takt >> 3) % 8][i]; if (m && (takt >> 6) % 3 !== 2) klocka(m, t, .1, mus);
    if ((takt >> 6) % 3 === 2 && i % 2 === 0) klocka(a[1 + (i / 2 % 3)] + 12, t, .07, mus);
    sus(t, .07, i % 2 ? .03 : .06, 8200, 'bandpass', 5, mus); sus(t, .05, .03, 6100, 'bandpass', 8, mus);
    if (fara.v > .5 && i % 2 === 0) ton(70, t, .12, .22 * fara.v, 'sine', mus, 45);
    nasta += st; takt++;
  }
}
const PENTA = [72,74,76,79,81,84,86,88,91,93,96];
export function spela(n, x = 0){
  if (!ac || !pa || ac.state !== 'running') return; const t = ac.currentTime;
  if (n === 'kast') sus(t, .2, .16, 700, 'bandpass', 1.5, ut, 2600);
  if (n === 'fast'){ ton(1900, t, .07, .12, 'sine'); ton(620, t, .06, .12, 'triangle'); }
  if (n === 'klack'){ ton(1500, t, .06, .14, 'triangle'); ton(300, t, .09, .2, 'sine'); }
  if (n === 'small'){ const b = Math.min(x - 1, 5); for (let i = 0; i < 3; i++) klocka(PENTA[b + i * 2] || 96, t + i * .055, .17); sus(t, .3, .15, 5200, 'highpass'); }
  if (n === 'tina') for (let i = 0; i < 4; i++) ton(2600 + Math.random() * 2600, t + i * .025, .14, .06, 'sine');
  if (n === 'bomb'){ ton(140, t, .6, .6, 'sine', ut, 34); sus(t, .6, .5, 1600, 'lowpass', 1, ut, 120); }
  if (n === 'miss'){ ton(420, t, .16, .12, 'triangle', ut, 240); }
  if (n === 'oppna') [76,79,84,88].forEach((m, i) => klocka(m, t + i * .07, .14));
  if (n === 'jama') jama(t, 1);
  if (n === 'spinn') for (let i = 0; i < 12; i++) sus(t + i * .045, .05, .12, 260, 'lowpass', 2);
  if (n === 'tass'){ jama(t, 1.5); sus(t, .5, .3, 900, 'bandpass', .7, ut, 3000); }
  if (n === 'knapp') ton(880, t, .07, .1, 'triangle');
  if (n === 'lucka'){ sus(t, .12, .2, 500, 'bandpass', 2); klocka(84, t + .08, .12); }
  if (n === 'forlust') [67,66,65,64,60].forEach((m, i) => { ton(hz(m - 12), t + i * .2, .3, .2, 'triangle'); });
  if (n === 'ater') { ton(300, t, .18, .3, 'square', ut, 90); sus(t + .08, .16, .3, 1800); }
  // Refrängen ur Jingle Bells (James Pierpont, 1857)
  if (n === 'vinst') [[76,0],[76,1],[76,2],[76,4],[76,5],[76,6],[76,8],[79,9],[72,10],[74,11.5],[76,12]].forEach(([m, i]) => { klocka(m, t + .15 + i * .15, .2); ton(hz(m - 12), t + .15 + i * .15, .2, .07, 'triangle'); });
}
function jama(t, h){
  const o = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter(); o.type = 'sawtooth'; f.type = 'bandpass'; f.Q.value = 3;
  o.frequency.setValueAtTime(420 * h, t); o.frequency.linearRampToValueAtTime(720 * h, t + .15); o.frequency.linearRampToValueAtTime(390 * h, t + .5);
  f.frequency.setValueAtTime(900, t); f.frequency.linearRampToValueAtTime(2100, t + .18); f.frequency.linearRampToValueAtTime(800, t + .5);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.28, t + .06); g.gain.linearRampToValueAtTime(0, t + .52); o.connect(f); f.connect(g); g.connect(ut); o.start(t); o.stop(t + .55);
}
