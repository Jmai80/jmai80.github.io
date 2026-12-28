'use strict';
/* Kvartsvarv: skärmar, styrning, ljud och slinga */
const $ = id => document.getElementById(id), cb = $('bak'), cg = $('torn'), cf = $('fram'), kb = cb.getContext('2d'), kf = cf.getContext('2d');
const las = (k, d) => { try { return JSON.parse(localStorage.getItem('kvartsvarv_' + k)) ?? d; } catch (e) { return d; } }, skriv = (k, v) => { try { localStorage.setItem('kvartsvarv_' + k, JSON.stringify(v)); } catch (e) {} };
let klarade = las('klara', {}); let tyst = las('tyst', false), S = null, nr = 0, lage = 'meny', T = 0, W = 0, H = 0, D = 1, K = { x: 0, my: 5, u: 30 }, damm = [], ver = -1, tand = 0, klarT = 0, extra = 0, skak = 0;
const lugn = matchMedia('(prefers-reduced-motion:reduce)').matches, glOk = startaGl(cg);

/* ljud */
let ac = null; function vack() { if (tyst) return; try { ac ??= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch (e) {} }
function ton(f, f2, tid, typ = 'triangle', vol = .12, nar = 0) { if (!ac || tyst) return; const t = ac.currentTime + nar, o = ac.createOscillator(), g = ac.createGain(); o.type = typ; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f2, t + tid); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + tid); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + tid + .02); }
const SKALA = [523, 587, 659, 784, 880, 1047, 1175, 1319], LJUD = {
  hopp: () => ton(260, 480, .13, 'triangle', .1), landa: h => h.kraft > 5 && ton(130, 70, .08, 'sine', .2), vrid: () => { ton(180, 340, .3, 'sine', .12); ton(270, 510, .34, 'sine', .06, .04); }, vriden: () => ton(700, 690, .05, 'triangle', .06), grepp: () => ton(320, 260, .06, 'triangle', .08),
  fluga: () => { const n = S.flugor.filter(f => f.tagen).length - 1; ton(SKALA[n], SKALA[n], .5, 'sine', .16); ton(SKALA[n] * 2, SKALA[n] * 2, .3, 'triangle', .05, .06); }, skakar: () => ton(90, 60, .3, 'sawtooth', .05), rasar: () => ton(150, 45, .22, 'square', .05), plums: () => ton(420, 90, .35, 'sine', .2), saknas: () => ton(300, 240, .2, 'triangle', .1), klar: () => [523, 659, 784, 1047, 1319, 1568].forEach((f, i) => ton(f, f, 1.1, 'triangle', .11, i * .13)) };

function matt() { W = innerWidth; H = innerHeight; D = Math.min(devicePixelRatio || 1, 2); for (const c of [cb, cg, cf]) { c.width = W * D; c.height = H * D; } K.W = W; K.H = H; K.u = Math.max(20, Math.min(W / 13.2, H / 15, 58)); K.cy = H * (pek ? .47 : .56); }
const pek = matchMedia('(pointer:coarse)').matches || location.hash === '#pek'; document.body.classList.toggle('pek', pek); addEventListener('resize', matt);

/* styrning */
const i = { v: false, h: false, upp: false, ner: false, hoppNy: false, uppNy: false }; let ko = 0;
const TANG = { ArrowLeft: 'v', KeyA: 'v', ArrowRight: 'h', KeyD: 'h', ArrowUp: 'upp', KeyW: 'upp', Space: 'upp', ArrowDown: 'ner', KeyS: 'ner' };
function ned(k) { vack(); if (k === 'upp' && !i.upp) i.hoppNy = i.uppNy = true; i[k] = true; }
function vrid(r) { if (lage !== 'spel') return; vack(); if (!S.vrid(r)) ko = r; else ko = 0; if (nr === 0) S.harVridit = true; }
addEventListener('keydown', e => { if (lage !== 'spel') return; const k = TANG[e.code]; if (k) { e.preventDefault(); if (!e.repeat) ned(k); } else if (e.repeat) return; else if (e.code === 'KeyQ' || e.code === 'Comma') vrid(-1); else if (e.code === 'KeyE' || e.code === 'Period') vrid(1); else if (e.code === 'Escape') meny(); });
addEventListener('keyup', e => { const k = TANG[e.code]; if (k) i[k] = false; }); addEventListener('blur', () => { i.v = i.h = i.upp = i.ner = false; });
// en och samma tumme kan glida mellan vänster och höger
const fing = new Map(); function pekare() { i.v = i.h = false; let u = false; for (const k of fing.values()) { if (k === 'upp') u = true; else i[k] = true; } i.upp = u; for (const [id, k] of [['bv', 'v'], ['bh', 'h'], ['bu', 'upp']]) $(id).classList.toggle('ned', i[k]); }
$('gang').addEventListener('pointerdown', e => { e.preventDefault(); vack(); $('gang').setPointerCapture(e.pointerId); sida(e); }); $('gang').addEventListener('pointermove', e => fing.has(e.pointerId) && sida(e));
function sida(e) { const r = $('gang').getBoundingClientRect(); fing.set(e.pointerId, e.clientX < r.left + r.width / 2 ? 'v' : 'h'); pekare(); }
$('bu').addEventListener('pointerdown', e => { e.preventDefault(); $('bu').setPointerCapture(e.pointerId); ned('upp'); fing.set(e.pointerId, 'upp'); pekare(); });
for (const id of ['gang', 'bu']) for (const n of ['pointerup', 'pointercancel']) $(id).addEventListener(n, e => { fing.delete(e.pointerId); pekare(); });
$('vv').addEventListener('pointerdown', e => { e.preventDefault(); vrid(-1); }); $('vh').addEventListener('pointerdown', e => { e.preventDefault(); vrid(1); });
let svep = null; cf.addEventListener('pointerdown', e => { svep = { x: e.clientX, id: e.pointerId }; vack(); }); cf.addEventListener('pointermove', e => { if (svep?.id === e.pointerId && Math.abs(e.clientX - svep.x) > 38) { vrid(e.clientX < svep.x ? 1 : -1); svep = null; } }); addEventListener('pointerup', () => svep = null);
document.addEventListener('contextmenu', e => e.preventDefault()); document.addEventListener('touchmove', e => { if (lage === 'spel') e.preventDefault(); }, { passive: false });

/* skärmar */
const vem = window.VemSpelar?.enkel?.({ spel: 'kvartsvarv', las: () => ({ klara: las('klara', {}) }), har: d => Object.keys(d.klara || {}).length,
  beskriv: d => `${Object.keys(d.klara).length} av ${BANOR.length} fyrar`, sammanfoga: (a, b) => ({ klara: { ...a.klara, ...b.klara } }),
  satt: d => { klarade = { ...d.klara }; if (lage === 'meny') meny(); }, knapp: b => $('fyrar').after(b),
  tema: { bg: '#141c42', ink: '#fff', acc: '#ffe08a', paAcc: '#141c42', kort: '#26315f', kant: '#5c6aa8', font: "'Baloo 2','Trebuchet MS',system-ui,sans-serif", rund: '12px' } });
function meny() {
  lage = 'meny'; $('meny').hidden = false; $('hud').hidden = $('slut').hidden = true; const nasta = BANOR.findIndex((_, j) => !klarade[j]); nr = nasta < 0 ? 7 : nasta; laddaTorn(nr);
  $('fyrar').replaceChildren(...BANOR.map((b, j) => { const k = document.createElement('button'), last = nasta >= 0 && j > nasta; k.disabled = last; k.className = klarade[j] ? 'tand' : j === nasta ? 'nasta' : ''; k.innerHTML = `<i></i><b>${j + 1}</b>`; k.setAttribute('aria-label', `${b.namn}, ${klarade[j] ? 'tänd' : last ? 'låst' : 'släckt'}`); k.onclick = () => starta(j); return k; })); $('borja').textContent = Object.keys(klarade).length ? 'Fortsätt' : 'Börja';
}
function laddaTorn(j) { nr = j; S = new Spel(BANOR[j]); ver = -1; tand = lage === 'meny' && klarade[j] ? 1 : 0; damm = []; klarT = extra = 0; ko = 0; K.my = 6; }
function starta(j) { vack(); lage = 'spel'; laddaTorn(j); $('meny').hidden = $('slut').hidden = true; $('hud').hidden = false; $('namn').textContent = BANOR[j].namn; flugrad(); tips(); document.activeElement?.blur(); }
function flugrad() { $('flugor').innerHTML = S.flugor.map(f => `<i class="${f.tagen ? 'har' : ''}"></i>`).join(''); $('flugor').setAttribute('aria-label', `${S.flugor.filter(f => f.tagen).length} av ${S.flugor.length} eldflugor`); }
let sagT = 0; function sag(t, tid = 4) { $('tips').textContent = t; $('tips').classList.add('pa'); sagT = tid; }
function tips() { $('tips').classList.remove('pa'); sagT = 0; if (nr === 0) sag(pek ? 'Svep åt sidan för att vrida världen ett kvarts varv.' : 'Q och E vrider världen ett kvarts varv. Gå med pilarna, hoppa med mellanslag.', 9); if (nr === 1) sag('Det som ser nära ut är nära. Vrid tills gluggen försvinner.', 7); if (nr === 3) sag('Spruckna stenar håller bara en liten stund.', 6); }
$('borja').onclick = () => starta(nr); $('hem').onclick = meny; $('nastaK').onclick = () => nr < 7 ? starta(nr + 1) : meny(); $('allaK').onclick = meny;
function ljudikon() { $('ljud').textContent = tyst ? 'Ljud av' : 'Ljud på'; } $('ljud').onclick = () => { tyst = !tyst; skriv('tyst', tyst); if (tyst) ac?.suspend(); else vack(); ljudikon(); $('ljud').blur(); };

/* slinga */
const DT = 1 / 120; let forra = 0, rest = 0; const puff = (x, y, n, f, k = 60) => { for (let j = 0; j < n; j++) damm.push({ x, y, vx: (Math.random() - .5) * 2 * k, vy: -Math.random() * k, l: .4 + Math.random() * .5, f }); };
const skarm = (s, y) => [W / 2 + (s - K.x) * K.u, K.cy - (y - K.y) * K.u];
function bild(ms) {
  requestAnimationFrame(bild); const dt = Math.min((ms - forra) / 1000, .08); forra = ms; T += dt; const F = FARG[nr];
  if (lage === 'spel') { rest += dt; while (rest >= DT) { rest -= DT; if (ko && !S.vridning && S.vrid(ko)) ko = 0; S.steg(DT, i); i.hoppNy = i.uppNy = false; } if (sagT > 0 && (sagT -= dt) <= 0) $('tips').classList.remove('pa'); for (const h of S.handelser) { LJUD[h.typ]?.(h); handelse(h); } }
  S.handelser = []; if (S.klar) { tand = Math.min(1, tand + dt * .8); klarT += dt; extra += dt * .16 * Math.min(1, klarT); if (klarT > 2.4 && lage === 'spel') { lage = 'slut'; $('slutnamn').textContent = nr < 7 ? `${BANOR[nr].namn} lyser` : 'Alla fyrar lyser'; $('nastaK').textContent = nr < 7 ? 'Nästa fyr' : 'Till kartan'; $('allaK').hidden = nr === 7; $('slut').hidden = false; $('hud').hidden = true; } }
  if (lage === 'meny') extra += lugn ? 0 : dt * .1; const vink = S.vinkel() + extra, a = vink * Math.PI / 2, C = Math.cos(a), Z = Math.sin(a), g = S.g;
  // figurens plats i 3D, så att den följer med när världen vrids
  const w0 = S.v, [px, pz] = tillVarld(w0, g.s, g.d), P = (x, y, z) => [...skarm(C * x - Z * z, y), Z * x + C * z];
  const malY = lage === 'meny' ? BANOR[nr].hojd * .55 : S.klar ? BANOR[nr].hojd - 1.5 : Math.max(2.2, g.y + 1.2); K.y = K.y === undefined || Math.abs(K.y - malY) > 14 ? malY : K.y + (malY - K.y) * Math.min(1, dt * 5); const sx = C * px - Z * pz, kant = Math.max(0, 6.6 - W / K.u / 2); K.x = lage === 'spel' && !S.klar ? Math.max(-kant, Math.min(kant, sx * .4)) : 0; K.my = K.y + (K.cy - H / 2) / K.u;
  kb.setTransform(D, 0, 0, D, 0, 0); kf.setTransform(D, 0, 0, D, 0, 0); kf.clearRect(0, 0, W, H); const havY = skarm(0, -.45)[1]; ritaHimmel(kb, W, H, vink, F, nr, T, Math.min(H * .98, Math.max(H * .52, H * .66 + K.y * 5)));
  if (S.version !== ver) { byggMesh(S); ver = S.version; } ritaTorn(vink, K, F, Math.max(0, tand) * .3);
  const skymd = (x, y, z) => { const dx = Z, dz = C; for (let q = .6; q < 14; q += .3) if (S.fast(Math.round(x + dx * q), Math.floor(y), Math.round(z + dz * q))) return true; return false; };
  const L = S.b.lykta, [lx, ly] = P(L.x, L.y, L.z); ritaLykta(kf, lx, ly, K.u, tand, T, vink, W);
  S.flugor.forEach((f, j) => { if (f.tagen) return; const [x, y] = P(f.x, f.y + .55, f.z), mal = skymd(f.x, f.y + .5, f.z) ? 0 : 1; f.a = f.a === undefined ? mal : f.a + (mal - f.a) * Math.min(1, dt * 14); if (f.a > .02) ritaFluga(kf, x, y, K.u, T, j, f.a); });
  if (lage !== 'meny') { const [x, y] = P(px, g.y, pz), n = S.flugor.filter(f => f.tagen).length, gom = S.vridning ? skymd(px, g.y + .5, pz) : g.dold; ritaLo(kf, x, y, K.u, { vand: g.vand, fas: g.fas, t: T, ljus: n / S.flugor.length, skugga: gom, lage: g.klattrar ? 'klattrar' : !g.mark ? 'luft' : Math.abs(g.vs) > .6 && !S.vridning ? 'gar' : 'star' });
    for (let j = 0; j < n; j++) { const q = T * 1.6 + j * 6.28 / S.flugor.length; if (tand < .3) ritaFluga(kf, x + Math.cos(q) * K.u * .95, y - K.u * .8 + Math.sin(q * 1.3) * K.u * .5, K.u * .5, T, j); } }
  for (const p of damm) { p.l -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 160 * dt; kf.globalAlpha = Math.max(0, Math.min(1, p.l * 2.5)); kf.fillStyle = p.f; kf.beginPath(); kf.arc(p.x, p.y, 3, 0, 7); kf.fill(); } kf.globalAlpha = 1; damm = damm.filter(p => p.l > 0); if (havY < H + 20) ritaHav(kf, W, H, havY, K.u, F, T);
}
function handelse(h) {
  const [x, y] = skarm(S.g.s, S.g.y); if (h.typ === 'landa' && h.kraft > 7) puff(x, y, 6, 'rgba(255,255,255,.6)', 50); if (h.typ === 'fluga') { puff(x, y - K.u * .6, 16, '#ffe88a', 130); flugrad(); if (S.flugor.every(f => f.tagen)) sag('Alla eldflugor är här. Upp till fyren!', 4); }
  if (h.typ === 'rasar') { const [s] = tillVy(S.v, h.x, h.z), q = skarm(s, h.y + .5); puff(q[0], q[1], 9, FARG[nr][4], 80); } if (h.typ === 'plums') { const q = skarm(h.s, -.4); puff(q[0], q[1], 18, 'rgba(230,240,255,.8)', 190); if (!(sagT > 0)) sag('Plask! Du är tillbaka där du stod.', 2.5); }
  if (h.typ === 'saknas') { const n = S.flugor.filter(f => !f.tagen).length; sag(n === 1 ? 'En eldfluga saknas. Titta på alla fyra sidorna.' : `${n} eldflugor saknas. Titta på alla fyra sidorna.`, 4); } if (h.typ === 'klar') { klarade[nr] = 1; if (!vem?.spara({ klara: klarade })) skriv('klara', klarade); i.v = i.h = i.upp = false; fing.clear(); $('tips').classList.remove('pa'); }
}
if (!glOk) $('meny').innerHTML = '<h1>Kvartsvarv</h1><p>Webbläsaren kan inte visa 3D-grafik. Prova en annan webbläsare eller en nyare telefon.</p>'; else { matt(); ljudikon(); meny(); requestAnimationFrame(bild); vem?.valj(); }
