'use strict';
/* Camino de la Sombra: skärmar, flyttande, ljud och spelslinga */
const $ = id => document.getElementById(id), cv = $('c'), ctx = cv.getContext('2d'), NYCK = 'camino_';
const lugn = matchMedia('(prefers-reduced-motion:reduce)').matches;
const lager = { las(k, d) { try { const v = localStorage.getItem(NYCK + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, skriv(k, v) { try { localStorage.setItem(NYCK + k, JSON.stringify(v)); } catch (e) {} } };
let sparat = lager.las('stjarnor', {}), tyst = lager.las('tyst', false), lage = 'meny', nr = 0, B = null, U = null, G = null, T = 0, S = 1, ox = 0, oy = 0, D = 1, W = 0, H = 0, grepp = null, smul = [], skak = {}, golvet = null, rort = false;
const skugga = document.createElement('canvas'), hjalp = document.createElement('canvas');

/* ---------- ljud ---------- */
let ac = null; function vack() { if (tyst) return; try { ac ??= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch (e) {} }
/** En knäppt gitarrsträng */
function strang(f, nar = 0, vol = .2, tid = 1.1) { if (!ac || tyst) return; const n = Math.round(ac.sampleRate / f), l = Math.floor(ac.sampleRate * tid), b = ac.createBuffer(1, l, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < l; i++) d[i] = i < n ? Math.random() * 2 - 1 : (d[i - n] + (d[i - n + 1] ?? 0)) * .497; const s = ac.createBufferSource(), g = ac.createGain(), k = ac.createBiquadFilter(), t = ac.currentTime + nar; k.type = 'lowpass'; k.frequency.value = 3200; s.buffer = b; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + tid); s.connect(k).connect(g).connect(ac.destination); s.start(t); }
function duns(f = 190, vol = .22) { if (!ac || tyst) return; const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * .55, t + .07); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + .09); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .1); }
const LJUD = { satt: () => duns(), vrid: () => duns(300, .15), fast: () => { duns(120, .25); }, ga: () => [165, 208, 247, 330].forEach((f, i) => strang(f, i * .04, .16)), mal: () => [659, 831].forEach((f, i) => strang(f, i * .08, .2)), aj: () => [349, 330, 262, 247].forEach((f, i) => strang(f, i * .09, .16)), klar: () => [330, 415, 494, 659, 831, 988].forEach((f, i) => strang(f, i * .1, .18, 1.6)) };

/* ---------- mått ---------- */
function matt() {
  W = innerWidth; H = innerHeight; D = Math.min(devicePixelRatio || 1, 2.5); cv.width = W * D; cv.height = H * D; const nere = $('nere').offsetHeight || 118, uppe = $('uppe').offsetHeight || 50, ph = H - nere - uppe - 10; S = Math.min((W - 14) / BB, ph / BH); ox = (W - BB * S) / 2; oy = uppe + (ph - BH * S) / 2;
  if (B) { const w = Math.ceil(BB * S * D), h = Math.ceil(BH * S * D); for (const k of [skugga, hjalp]) { k.width = w; k.height = h; } golvet = document.createElement('canvas'); golvet.width = w; golvet.height = h; const c = golvet.getContext('2d'); c.scale(S * D, S * D); ritaGolv(c, B, nr); }
}
addEventListener('resize', matt);

/* ---------- flytta ---------- */
const punkt = e => [(e.clientX - ox) / S, (e.clientY - oy) / S], lampFast = () => B.lampa.length < 4 && !B.fri;
function vad(x, y) {
  if (Math.hypot(x - U.lampa.x, y - U.lampa.y) < 27) return -1; let bast = null, bd = 21; // en bit marginal för fingret
  U.saker.forEach((s, i) => { const h = SAKER[s.typ].delar.at(-1)[2] * LUT, py = Math.max(s.y - h, Math.min(s.y, y)), dx = x - s.x, dy = y - py, a = -s.r * Math.PI / 4, lx = dx * Math.cos(a) - dy * Math.sin(a), ly = dx * Math.sin(a) + dy * Math.cos(a), hb = { bok: 26, bibel: 28, domino: 9, ask: 16 }[s.typ] || 0, d = Math.hypot(Math.max(0, Math.abs(lx) - hb), ly); if (d < bd) { bd = d; bast = i; } });
  return bast ?? (Math.hypot(x - U.lampa.x, y - U.lampa.y) < 36 ? -1 : null);
}
cv.addEventListener('pointerdown', e => {
  if (lage !== 'spel' || G || grepp || e.button > 0) return; vack(); const [x, y] = punkt(e), i = vad(x, y); if (i === null) return; const o = i < 0 ? U.lampa : U.saker[i];
  if (i < 0 ? lampFast() : o.fast) { skak[i] = T; LJUD.fast(); tips(i < 0 ? 'Lampan sitter fast här.' : 'Den är fastskruvad i bordet.'); return; }
  grepp = { id: e.pointerId, i, dx: o.x - x, dy: o.y - y, x0: x, y0: y, drog: false }; cv.setPointerCapture(e.pointerId);
});
cv.addEventListener('pointermove', e => {
  if (!grepp || e.pointerId !== grepp.id) return; const [x, y] = punkt(e); if (!grepp.drog && Math.hypot(x - grepp.x0, y - grepp.y0) * S < 6) return; grepp.drog = true; rort = true; const mx = x + grepp.dx, my = y + grepp.dy;
  if (grepp.i < 0) U.lampa = lampPlats(B, mx, my); else { const s = U.saker[grepp.i], prova = (x, y) => { const n = { ...s, x, y }; if (!farSta(B, U, grepp.i, n)) return false; s.x = x; s.y = y; return true; }; grepp.mal = [mx, my]; if (!prova(mx, my)) { const n = Math.ceil(Math.hypot(mx - s.x, my - s.y) / 3), sx = (mx - s.x) / n, sy = (my - s.y) / n; for (let k = 0; k < n; k++) if (!prova(s.x + sx, s.y + sy) && !prova(s.x + sx, s.y) && !prova(s.x, s.y + sy)) break; } }
  antal_();
});
function slapp(e) {
  if (!grepp || e.pointerId !== grepp.id) return; const { i, drog } = grepp; grepp = null; if (drog) { LJUD.satt(); return; } if (i < 0 || e.type !== 'pointerup') return; const s = U.saker[i]; if (SAKER[s.typ].rund) return;
  for (let k = 1; k < 8; k++) { const n = { ...s, r: (s.r + k) % 8 }; if (farSta(B, U, i, n)) { s.r = n.r; rort = true; LJUD.vrid(); break; } } antal_();
}
for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, slapp); cv.addEventListener('contextmenu', e => e.preventDefault());
const saker_ = n => n === 1 ? '1 sak' : `${n} saker`;
function antal_() { const n = flyttade(B, U); $('antal').innerHTML = `Flyttat <b>${n}</b><br>★ högst ${B.guld}`; $('antal').classList.toggle('over', n > B.guld); $('om').disabled = !rort && !G; $('om').style.opacity = $('om').disabled ? .45 : 1; }
function tips(t) { $('tips').textContent = t; }

/* ---------- vandringen ---------- */
function ga() {
  if (lage !== 'spel') return; vack(); if (G) { if (!G.klar) avbryt(); return; } grepp = null; const v = vandra(B, U), p = v.vag, L = [0]; for (let i = 1; i < p.length; i++) L.push(L[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
  G = { ...v, L, lang: L.at(-1), s: 0, tagit: false, vant: 0 }; if (v.mal) { let b = 0, bd = 1e9; p.forEach(([x, y], i) => { const d = Math.hypot(x - B.mal[0], y - B.mal[1]); if (d < bd) { bd = d; b = L[i]; } }); G.malS = b; } LJUD.ga(); $('ga').textContent = 'Stopp'; antal_();
}
function avbryt() { G = null; $('ga').textContent = '¡Vamos!'; antal_(); }
/** Punkten s pixlar in på vägen. Före början ligger kroppen bakåt längs bladet. */
function paVag(s) { const { vag: p, L } = G; if (s <= 0 || p.length < 2) { const a = p[0], b = p[1] || [a[0], a[1] - 1], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [a[0] + (b[0] - a[0]) / d * s, a[1] + (b[1] - a[1]) / d * s]; } let i = 1; while (i < L.length - 1 && L[i] < s) i++; const k = Math.min(1, (s - L[i - 1]) / (L[i] - L[i - 1] || 1)); return [p[i - 1][0] + (p[i][0] - p[i - 1][0]) * k, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * k]; }
const ROP = ['¡Ay, qué luz!', '¡Uf, qué sol!', '¡No puedo!'];
function vandring(dt) {
  if (!G) return; if (G.s < G.lang) { G.s = Math.min(G.lang, G.s + 125 * dt); if (G.mal && !G.tagit && G.s >= G.malS - 6) { G.tagit = true; LJUD.mal(); pluff(B.mal[0], B.mal[1], '#fff6d8', 14); } if (Math.floor(G.s / 16) !== Math.floor((G.s - 125 * dt) / 16)) duns(520 + Math.random() * 120, .035); return; }
  if (!G.klar) { G.klar = true; G.vant = 0; if (G.hem) { LJUD.klar(); pluff(B.hem[0], B.hem[1], '#ffd98a', 22); } else { LJUD.aj(); rop(ROP[Math.floor(Math.random() * 3)]); tips('Här tar skuggan slut. Lola vänder om.'); } }
  G.vant += dt; if (G.hem && G.vant > 1 && lage === 'spel') klart(); else if (!G.hem && G.vant > 1.7) avbryt();
}
const pluff = (x, y, f, n) => { for (let i = 0; i < n; i++) { const a = Math.random() * TAU, v = 30 + Math.random() * 90; smul.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: .4 + Math.random() * .5, f }); } };

/* ---------- skärmar ---------- */
function rop(t) { const e = $('rop'); e.textContent = t; e.classList.remove('pa'); void e.offsetWidth; e.classList.add('pa'); if (lugn) setTimeout(() => e.classList.remove('pa'), 1600); }
const antal = s => s ? s.filter(Boolean).length : 0, allaStj = d => Object.values(d).reduce((s, v) => s + antal(v), 0); let spelare = null;
const vem = window.VemSpelar?.({
  spel: 'camino-de-la-sombra', beskriv: d => `${allaStj(d)} av ${BANOR.length * 3} ★`,
  sammanfoga: (a, b) => { const ut = { ...a }; for (const i in b) ut[i] = [0, 1, 2].map(j => !!(a[i]?.[j] || b[i][j])); return ut; },
  lokala: () => { const d = lager.las('stjarnor', {}); return allaStj(d) ? [{ id: 'har', data: d }] : []; }, andrad: d => { sparat = d; if (lage === 'meny') meny(); },
  tema: { bg: '#1d2350', ink: '#f5e6c8', acc: '#eaa41f', paAcc: '#1d2350', kort: '#2b3270', kant: '#6f79c4', font: "'Alegreya Sans','Gill Sans',sans-serif", rund: '6px' },
});
async function valjSpelare() { const s = await vem.valj(); spelare = s; sparat = s ? s.data || {} : lager.las('stjarnor', {}); meny(); }
document.querySelector('h1').innerHTML = [['CAMINO', ''], ['DE LA', 'liten'], ['SOMBRA', '']].map(([t, k]) => `<span class="${k}">${[...t].map(b => b === ' ' ? '<b style="width:10px"></b>' : `<i>${b}</i>`).join('')}</span>`).join('');
function meny() {
  lage = 'meny'; B = U = G = grepp = null; $('meny').hidden = false; $('spel').hidden = $('klart').hidden = true; const upp = BANOR.findIndex((_, i) => !sparat[i]);
  $('banor').replaceChildren(...BANOR.map((b, i) => { const li = document.createElement('li'), k = document.createElement('button'), last = upp >= 0 && i > upp, n = antal(sparat[i]); k.disabled = last; if (i === upp) k.className = 'nasta'; k.style.setProperty('--k', kapitel(i).k); k.innerHTML = `<b>${i + 1}</b><span>${b.namn}</span><em>${last ? '&nbsp;' : '★'.repeat(n) + '☆'.repeat(3 - n)}</em>`; k.setAttribute('aria-label', `Bana ${i + 1}, ${b.namn}, ${last ? 'låst' : n + ' av 3 stjärnor'}`); k.onclick = () => starta(i); li.append(k); return li; }));
  if (vem) { const k = document.createElement('button'); k.textContent = spelare ? `${spelare.figur} ${spelare.namn}. Byt spelare` : 'Vem spelar?'; k.onclick = valjSpelare; $('vem').replaceChildren(k); }
  const tot = allaStj(sparat); $('summa').textContent = tot ? `${tot} av ${BANOR.length * 3} stjärnor.` : '';
}
function starta(i) { vack(); nr = i; lage = 'spel'; B = BANOR[i]; $('meny').hidden = $('klart').hidden = true; $('spel').hidden = false; $('namn').innerHTML = `${i + 1}. ${B.namn}<small>${B.sv}</small>`; borja(); tips(B.tips || ''); matt(); document.activeElement?.blur(); }
function borja() { U = borjan(B); U.saker.forEach((s, i) => { s.n = i + nr; }); G = grepp = null; smul = []; rort = false; $('ga').textContent = '¡Vamos!'; antal_(); }
function klart() {
  lage = 'klart'; const n = flyttade(B, U), s = [true, G.tagit, n <= B.guld], a = antal(s), f = sparat[nr] || []; sparat[nr] = s.map((v, i) => v || !!f[i]); if (spelare) vem.spara(sparat); else lager.skriv('stjarnor', sparat);
  $('betyg').textContent = a === 3 ? ['¡Perfecto!', '¡Olé!', '¡Fantástico!'][nr % 3] : a === 2 ? '¡Muy bien!' : '¡Bien!'; $('flyttext').textContent = n <= B.guld ? `Du flyttade bara ${saker_(n)}` : `Du flyttade ${saker_(n)}. Klara det med ${B.guld}!`; document.querySelectorAll('#klart li').forEach((e, i) => e.classList.toggle('ja', !!s[i])); $('nasta').textContent = nr < BANOR.length - 1 ? 'Nästa bana' : 'Alla banor'; $('klart').hidden = false; $('klart').focus();
}
$('ga').onclick = () => { ga(); $('ga').blur(); }; $('om').onclick = () => { borja(); tips(B.tips || ''); LJUD.satt(); $('om').blur(); }; $('hem').onclick = $('tillbanor').onclick = meny; $('nasta').onclick = () => nr < BANOR.length - 1 ? starta(nr + 1) : meny();
$('igen').onclick = () => { $('klart').hidden = true; lage = 'spel'; avbryt(); }; // sakerna står kvar, så att man kan putsa på lösningen
function ljudIkon() { $('ljud').setAttribute('aria-label', tyst ? 'Slå på ljudet' : 'Stäng av ljudet'); $('ljud').innerHTML = `<svg viewBox="0 0 20 20"><path d="M2 7h4l5-4v14l-5-4H2z"/><path d="${tyst ? 'M13 7l5 6M18 7l-5 6' : 'M13.5 7v6M16.5 5v10'}" stroke="currentColor" stroke-width="2" fill="none"/></svg>`; }
$('ljud').onclick = () => { tyst = !tyst; lager.skriv('tyst', tyst); if (tyst) ac?.suspend(); else vack(); ljudIkon(); $('ljud').blur(); };
addEventListener('keydown', e => { if (lage !== 'spel' || e.repeat) return; if (e.code === 'Space') { e.preventDefault(); ga(); } else if (e.code === 'Escape') meny(); });

/* ---------- slinga ---------- */
let forra = 0;
function bild(ms) {
  requestAnimationFrame(bild); const dt = Math.min((ms - forra) / 1000, .05); forra = ms; T += dt; if (lage === 'meny') { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height); return; }
  vandring(dt); for (const p of smul) { p.l -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= .96; p.vy *= .96; } smul = smul.filter(p => p.l > 0); if (B) rita();
}
function rita() {
  const c = ctx; c.setTransform(D, 0, 0, D, 0, 0); c.clearRect(0, 0, W, H); c.fillStyle = '#0f1333'; rr(c, ox - 5, oy - 3, BB * S + 10, BH * S + 11, 12); c.fill(); c.fillStyle = '#a5643a'; rr(c, ox - 5, oy - 5, BB * S + 10, BH * S + 10, 12); c.fill();
  c.save(); rr(c, ox, oy, BB * S, BH * S, 7); c.clip(); c.drawImage(golvet, ox, oy, BB * S, BH * S); c.save(); c.translate(ox, oy); c.scale(S, S);
  const g = c.createRadialGradient(U.lampa.x, U.lampa.y, 20, U.lampa.x, U.lampa.y, 260); g.addColorStop(0, 'rgba(255,205,95,.34)'); g.addColorStop(1, 'rgba(255,205,95,0)'); c.fillStyle = g; c.fillRect(0, 0, BB, BH);
  for (const [x, y] of B.ljus || []) { const k = c.createRadialGradient(x, y, 5, x, y, LJUSR); k.addColorStop(0, 'rgba(255,150,40,.5)'); k.addColorStop(1, 'rgba(255,150,40,.1)'); cirkel(c, x, y, LJUSR, k); }
  c.restore(); ritaSkuggor(skugga, hjalp, B, U, S * D); c.globalAlpha = .8; c.drawImage(skugga, ox, oy, BB * S, BH * S); c.globalAlpha = 1; c.translate(ox, oy); c.scale(S, S); // skuggorna sist, så att de är lika mörka överallt
  for (const [x, y] of B.ljus || []) { c.setLineDash([5, 6]); c.strokeStyle = 'rgba(205,92,20,.8)'; c.lineWidth = 1.6; cirkel(c, x, y, LJUSR); c.stroke(); c.setLineDash([]); }
  blad(c, ...B.start); kruka(c, ...B.hem); if (!G?.tagit) fjaril(c, B.mal[0], B.mal[1] - (lugn ? 0 : Math.abs(Math.sin(T * 1.7)) * 3), lugn ? 0 : T);
  const alla = U.saker.map((s, i) => ({ y: s.y, f: () => { const sk = T - (skak[i] ?? -9) < .3 ? Math.sin(T * 60) * 2 : 0; if (grepp?.i === i) { c.strokeStyle = '#ffc94d'; c.lineWidth = 4; form(c, grund(s)); c.stroke(); } RITA[s.typ](c, { ...s, x: s.x + sk }); if (s.fast) nal(c, s); } })).concat((B.ljus || []).map(([x, y]) => ({ y, f: () => ljusstake(c, x, y, lugn ? 0 : T) }))); alla.sort((a, b) => a.y - b.y).forEach(a => a.f());
  if (G) { const hemma = G.hem && G.klar, k = hemma ? Math.max(0, 1 - G.vant * 1.6) : 1, sk = G.klar && !G.hem && G.vant < .9 ? Math.sin(G.vant * 26) * 3 : 0, bak = G.klar && !G.hem ? Math.min(12, G.vant * 40) : 0; if (k > .05) lola(c, i => { const p = paVag(G.s - i - bak); return [p[0] + (i < 16 ? sk * (1 - i / 16) : 0), p[1]]; }, T, { gar: G.klar ? 0 : G.s, skala: 1.05 * k, blink: G.klar && !G.hem }); }
  else { const mot = Math.atan2(B.hem[1] - B.start[1], B.hem[0] - B.start[0]), [x, y] = B.start; lola(c, i => [x + Math.cos(mot) * (15 - i), y + Math.sin(mot) * (15 - i)], lugn ? 0 : T, { skala: 1.05, blink: T % 4 < .13 }); }
  for (const p of smul) { c.globalAlpha = Math.min(1, p.l * 2.5); cirkel(c, p.x, p.y, 2.6, p.f); } c.globalAlpha = 1; lampa(c, { x: U.lampa.x + (T - (skak[-1] ?? -9) < .3 ? Math.sin(T * 60) * 2 : 0), y: U.lampa.y }, B, T, grepp?.i === -1); c.restore();
}
ljudIkon(); matt(); meny(); requestAnimationFrame(bild); if (vem) valjSpelare();
