import { start, Ras, DT, FORDR } from './sim.js';
import { BANOR, VISNING } from './banor.js';
import { F, bakgrund, bit, rum, skydd, gunvor, laddning, tom } from './rita.js';
import { ljud, vack, satt, ar } from './ljud.js';
const $ = i => document.getElementById(i), cv = $('duk'), c = cv.getContext('2d'), las = (k, d) => { try { return JSON.parse(localStorage.getItem('rasrisk_' + k)) ?? d; } catch (e) { return d; } }, skriv = (k, v) => { try { localStorage.setItem('rasrisk_' + k, JSON.stringify(v)); } catch (e) {} }, sl = (a, b) => a + Math.random() * (b - a), val = a => a[Math.floor(Math.random() * a.length)];
let klara = las('klara', {}); let W, H, D, K = {}, bg, T = 0, lage = 'meny', nr = 0, bana = VISNING, S = null, L = [], damm = [], skarv = [], skak = 0, rest = 0, ner = 0, min = 'lugn', visT = 0, repris = false, snabb = false, over = null, tander = 0;
const lugn = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- kamera ---------- */
function matt() {
  W = innerWidth; H = innerHeight; D = Math.min(devicePixelRatio || 1, 2); cv.width = W * D; cv.height = H * D; const b = bana; let x0 = 99, x1 = -99, y1 = 0; for (const d of b.delar) { x0 = Math.min(x0, d.x - d.w / 2); x1 = Math.max(x1, d.x + d.w / 2); y1 = Math.max(y1, d.y + d.h / 2); } for (const s of b.skydd) { x0 = Math.min(x0, s.x - s.w / 2); x1 = Math.max(x1, s.x + s.w / 2); }
  const demo = b === VISNING, staende = H > W, nere = demo ? H * .34 : staende ? Math.max(190, H * .27) : H < 480 ? 74 : 168, uppe = staende ? 104 : 66; x0 -= demo ? 5 : 1.6; x1 += demo ? 5 : 2.7; const s = Math.min(W / (x1 - x0), (H - nere - uppe) / (y1 + .9), 58), my = staende ? Math.max(H - nere, 0) : H - nere;
  K = { s, y0: my, x0: W / 2 - (x0 + x1) / 2 * s, h: x1, v: x0 }; K.gx = Math.min((W - K.x0) / s - .9, demo ? 99 : x1 + (W / s - (x1 - x0)) * .35 - .4); bg = bakgrund(W, H, D, K);
}
addEventListener('resize', () => { matt(); });
const sk = (x, y) => [K.x0 + x * K.s, K.y0 - y * K.s];

/* ---------- laddningar ---------- */
const ny = b => { S?.bort(); S = new Ras(b); for (let i = 0; i < 30; i++) S.steg(); S.handelser = []; };
function traff(x, y) { let b = null, m = 30; for (const o of S.bitar) if (o.id && !o.los) { const p = o.b.translation(), [X, Y] = sk(p.x, p.y), dx = Math.max(0, Math.abs(x - X) - o.w / 2 * K.s), dy = Math.max(0, Math.abs(y - Y) - o.h / 2 * K.s); let d = Math.hypot(dx, dy) + (o.w > o.h ? 3 : 0); if (d < m) { m = d; b = o; } } return b; }
function tryck(x, y) {
  let l = null, m = 24; for (const q of L) { const o = S.bitar.find(b => b.id === q.id), p = o.b.translation(), [X, Y] = sk(p.x, p.y), d = Math.hypot(x - X, y - Y); if (d < m) { m = d; l = q; } } const o = l ? null : traff(x, y); if (!l && o) l = L.find(q => q.id === o.id);
  if (l) { if (l.f < FORDR.length - 1) { l.f++; ljud.byt(); } else { L = L.filter(q => q !== l); ljud.bort(); } } else if (o) { if (o.mat === 'stal' || o.mat === 'tank') { ljud.nej(); sag(o.mat === 'stal' ? 'Stål biter ingenting på.' : 'Tanken är för tjock. Ta benen i stället.'); return; } if (L.length >= bana.max) { ljud.nej(); sag(`Bara ${bana.max} laddningar här.`); return; } L.push({ id: o.id, f: 0 }); ljud.satt(); if (navigator.vibrate) navigator.vibrate(8); } else return; hud();
}
cv.addEventListener('pointerdown', e => { vack(); if (lage === 'plan') { e.preventDefault(); tryck(e.clientX, e.clientY); } else if (lage === 'ras') snabb = true; }); addEventListener('pointerup', () => snabb = false); addEventListener('pointercancel', () => snabb = false);
cv.addEventListener('pointermove', e => { over = lage === 'plan' && e.pointerType === 'mouse' ? traff(e.clientX, e.clientY) : null; cv.style.cursor = over ? 'pointer' : ''; }); document.addEventListener('contextmenu', e => e.preventDefault());

/* ---------- sprängning ---------- */
function spring() { if (lage !== 'plan') return; vack(); if (!L.length) { ljud.nej(); sag('Sätt minst en laddning först.'); return; } $('sag').classList.remove('pa'); lage = 'tand'; tander = 1.05; min = 'orolig'; $('pip').textContent = ''; document.body.dataset.lage = lage; }
function small() { const lad = L.map(l => ({ ...l })); if (repris || S.t > .3) ny(bana); S.spranger(lad); lage = 'ras'; visT = 0; rest = 0; document.body.dataset.lage = lage; }
function dammoln(x, y, n, r, f, fart = 1) { if (damm.length > 260) return; for (let i = 0; i < n; i++) damm.push({ x: x + sl(-r, r) * .5, y: y + sl(-r, r) * .4, vx: sl(-1, 1) * 2.2 * fart, vy: sl(.1, 1) * 1.6 * fart, r: r * sl(.4, .9), l: 1, k: sl(.28, .55), f }); }
const DF = { betong: '222,214,198', tegel: '205,150,120', tra: '214,178,128', stal: '200,205,212', tank: '214,206,180' };
function handelse(h) {
  if (h.typ === 'small') { ljud.small(); skak = Math.min(1, skak + .55); dammoln(h.x, h.y, 9, 1.1, DF.betong, 1.6); for (let i = 0; i < 14; i++) skarv.push({ x: h.x, y: h.y, vx: sl(-9, 9), vy: sl(-2, 9), a: 0, w: sl(-9, 9), l: sl(.25, .6), gnista: 1 }); damm.push({ x: h.x, y: h.y, vx: 0, vy: 0, r: 1.3, l: 1, k: 7, blixt: 1 }); if (navigator.vibrate) navigator.vibrate(35); }
  if (h.typ === 'duns') { ljud.duns(h.k); if (h.k > .15) { skak = Math.min(1, skak + h.k * .14); if (Math.random() < .3 + h.k) dammoln(h.x, h.y - .2, 1 + Math.floor(h.k * 3), .5 + h.k * .9, DF.betong, .7); } }
  if (h.typ === 'sprack') { ljud.brott(); dammoln(h.x, h.y, 2, 1, DF.betong, .7); } if (h.typ === 'brott') ljud.brott();
  if (h.typ === 'rum' && h.o.rum) { const o = h.o, im = rum(o), { w, h: hh } = o.rum, n = 4, m = 3, ca = Math.cos(h.a), sa = Math.sin(h.a); for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const dx = -w / 2 + (i + .5) * w / n, dy = -o.h / 2 - (j + .5) * hh / m; skarv.push({ x: h.x + ca * dx - sa * dy, y: h.y + sa * dx + ca * dy, vx: sl(-1.4, 1.4), vy: sl(-.5, 1.2), a: h.a, w: sl(-2.4, 2.4), l: sl(1.6, 3), im, sx: i / n, sy: j / m, sw: 1 / n, sh: 1 / m, bw: w / n, bh: hh / m }); } dammoln(h.x, h.y - 1.2, 2, 1.5, '226,210,180', .5); }
  if (h.typ === 'kross') { min = 'arg'; h.s.typ === 'vaxthus' ? ljud.glas() : ljud.duns(1); skak = Math.min(1, skak + .2); if (h.s.typ === 'vaxthus') for (let i = 0; i < 40; i++) skarv.push({ x: h.s.x + sl(-1, 1) * h.s.w / 2, y: sl(.3, h.s.h), vx: sl(-4, 4), vy: sl(0, 6), a: sl(0, 6), w: sl(-12, 12), l: sl(.6, 1.6), glas: 1 }); if (!repris) { const e = $('pip'); e.textContent = val(['Mina tomater!', 'Men HALLÅ!', 'Det där såg jag!']); if (h.s.typ !== 'vaxthus') e.textContent = 'Det där såg jag!'; } }
  if (h.typ === 'slut' && lage === 'ras' && bana !== VISNING) setTimeout(dom, repris ? 500 : 650);
}

/* ---------- dom ---------- */
const kom = v => v.toFixed(1).replace('.', ',');
function dom() {
  if (lage !== 'ras') return; const r = S.resultat; if (repris) { repris = false; visaDom(); return; } const st = r.klar ? [true, r.sparsamt, r.prydligt] : [false, false, false], f = klara[nr] || [false, false, false]; if (r.klar) { klara[nr] = f.map((v, i) => v || st[i]); if (!vem?.spara({ klara })) skriv('klara', klara); } min = r.klar ? 'glad' : r.helt ? 'lugn' : 'arg'; sista = { r, st }; visaDom(); if (r.klar) st.forEach((v, i) => v && setTimeout(() => ljud.stjarna(i), 220 + i * 260)); else ljud.miss();
}
let sista = null; function visaDom() {
  const { r, st } = sista; lage = 'dom'; document.body.dataset.lage = lage; $('dom').hidden = false; $('dom').classList.toggle('klar', r.klar); $('rubrik').textContent = r.klar ? (st.every(Boolean) ? 'Mästerligt' : 'Rivet!') : !r.helt ? 'Ajdå' : 'Inte nere än'; const vad = bana.skydd.filter((s, i) => !S.skydd[i].hel).map(s => ({ vaxthus: 'växthuset', tomte: 'tomten', dass: 'dasset', epa: 'epatraktorn' })[s.typ]);
  $('varfor').textContent = r.klar ? val(['Gunvor: "Nå, det där gick ju fint."', 'Gunvor: "Så ska det se ut."', 'Gunvor: "Jag spillde inte ens kaffet."']) : !r.helt ? `Du träffade ${vad.join(' och ')}. Gunvor: ${val(['"Vem ska betala det här?"', '"Jag ringer kommunen."', '"Fyrtio år har det stått där!"'])}` : `Högen är ${kom(r.hog)} m hög och linjen går vid ${kom(bana.linje)} m.`;
  $('stj').innerHTML = [['Rivet', 'allt under linjen'], ['Sparsamt', `högst ${bana.guld} ${bana.guld === 1 ? 'laddning' : 'laddningar'}`], ['Prydligt', 'allt kvar på tomten']].map(([a, b], i) => `<li class="${st[i] ? 'ja' : ''}"><i></i><b>${a}</b><span>${b}</span></li>`).join(''); $('nasta').hidden = !klara[nr]?.[0]; $('nasta').textContent = nr < BANOR.length - 1 ? 'Nästa hus' : 'Alla hus'; $('tillmeny').hidden = nr === BANOR.length - 1 && !!klara[nr]?.[0]; $(r.klar ? 'nasta' : 'igen').focus({ preventScroll: true });
}

/* ---------- skärmar ---------- */
function hud() { $('laddn').innerHTML = '<i></i>'.repeat(bana.max - L.length) + '<i class="tom"></i>'.repeat(L.length); $('laddn').setAttribute('aria-label', `${bana.max - L.length} laddningar kvar`); }
let sagT; function sag(t, tid = 2600) { const e = $('sag'); e.textContent = t; e.classList.add('pa'); clearTimeout(sagT); sagT = setTimeout(() => e.classList.remove('pa'), tid); }
function plan(behall) { lage = 'plan'; repris = false; if (!behall) L = []; damm = []; skarv = []; min = 'lugn'; ner = 0; $('dom').hidden = $('meny').hidden = true; $('hud').hidden = false; $('pip').textContent = ''; document.body.dataset.lage = lage; ny(bana); hud(); }
function oppna(i) { vack(); nr = i; bana = BANOR[i]; tom(); matt(); plan(); $('namn').textContent = `${i + 1}. ${bana.namn}`; if (bana.tips) sag(bana.tips, 6500); else $('sag').classList.remove('pa'); }
const vem = window.VemSpelar?.enkel?.({ spel: 'rasrisk', las: () => ({ klara: las('klara', {}) }), har: d => Object.keys(d.klara || {}).length,
  beskriv: d => `${Object.values(d.klara).flat().filter(Boolean).length} av ${BANOR.length * 3} stjärnor`,
  sammanfoga: (a, b) => { const klara = { ...a.klara }; for (const i in b.klara) klara[i] = [0, 1, 2].map(j => !!(klara[i]?.[j] || b.klara[i][j])); return { klara }; },
  satt: d => { klara = { ...d.klara }; if (lage === 'meny') meny(); }, knapp: b => $('husen').after(b),
  tema: { bg: '#93cbc6', ink: '#23212b', acc: '#ffcc1f', paAcc: '#23212b', kort: '#fbf7ea', kant: '#23212b', font: "Overpass,'Trebuchet MS',system-ui,sans-serif", rund: '9px' } });
function meny() { lage = 'meny'; bana = VISNING; tom(); matt(); L = []; damm = []; skarv = []; ny(bana); visT = -1.6; $('meny').hidden = false; $('hud').hidden = $('dom').hidden = true; document.body.dataset.lage = lage; const nasta = BANOR.findIndex((_, i) => !klara[i]?.[0]); $('husen').replaceChildren(...BANOR.map((b, i) => { const k = document.createElement('button'), st = klara[i] || [], last = nasta >= 0 && i > nasta; k.disabled = last; k.className = i === nasta ? 'nu' : ''; k.innerHTML = `<b>${i + 1}</b><em>${[0, 1, 2].map(q => `<i class="${st[q] ? 'ja' : ''}"></i>`).join('')}</em>`; k.setAttribute('aria-label', `${b.namn}, ${last ? 'låst' : st.filter(Boolean).length + ' av 3 stjärnor'}`); k.title = b.namn; k.onclick = () => oppna(i); return k; })); $('borja').textContent = Object.keys(klara).length ? 'Fortsätt' : 'Börja riva'; $('borja').onclick = () => oppna(nasta < 0 ? 0 : nasta); }
$('handtag').onclick = spring; $('igen').onclick = () => plan(true); $('omigen').onclick = () => { if (lage === 'plan') { L = []; hud(); ljud.bort(); } else plan(true); }; $('tillmeny').onclick = $('kartan').onclick = meny; $('nasta').onclick = () => nr < BANOR.length - 1 ? oppna(nr + 1) : meny(); $('repris').onclick = () => { $('dom').hidden = true; repris = true; damm = []; skarv = []; min = 'lugn'; small(); };
const lj = () => $('ljud').textContent = ar() ? 'Ljud av' : 'Ljud på'; $('ljud').onclick = () => { satt(!ar()); skriv('tyst', ar()); lj(); }; if (las('tyst', false)) satt(true); lj();
addEventListener('keydown', e => { if (e.code === 'Space' && lage === 'plan') { e.preventDefault(); spring(); } else if (e.code === 'KeyR' && (lage === 'dom' || lage === 'ras')) plan(true); else if (e.code === 'Escape' && lage !== 'meny') meny(); });

/* ---------- slinga ---------- */
let forra = 0; function bild(ms) { requestAnimationFrame(bild); const dt = Math.min((ms - forra) / 1000, .05); forra = ms; tick(dt); rita(); }
function tick(dt) {
  T += dt; const demo = lage === 'meny';
  if (lage === 'tand') { const f = Math.ceil(tander * 3); tander -= dt; ner = Math.min(1, (1.05 - tander) / .25); if (Math.ceil(tander * 3) !== f && tander > 0) ljud.pip(); if (tander <= 0) small(); }
  if (demo) { if (visT < 0) { visT += dt; if (visT >= 0) { S.spranger([{ id: '0b', f: 0 }, { id: '0c', f: 0 }, { id: '0a', f: 1 }, { id: '0d', f: 1 }, { id: '1b', f: 2 }, { id: '1c', f: 2 }]); visT = 0; } } else if (S.resultat && (visT += dt) > 8 + 2.5) { ny(bana); damm = []; skarv = []; visT = -1.8; } else visT += dt; }
  const kor = lage === 'ras' || demo && visT >= 0 || lage === 'dom'; if (kor) { visT += demo ? 0 : dt; const fart = lugn ? 1 : repris ? .32 : demo ? .55 : snabb ? 2.4 : visT < 1.6 ? .5 : 1; rest += Math.min(dt, .034) * fart; let n = 0; while (rest >= DT && n++ < 10) { rest -= DT; S.steg(); if (demo) { for (const h of S.handelser) if (h.typ === 'rum' || h.typ === 'small' || h.typ === 'duns') tystH(h); S.handelser = []; } else { const q = S.handelser; S.handelser = []; for (const h of q) handelse(h); } } if (n >= 10) rest = 0; }
  skak = Math.max(0, skak - dt * 1.6); for (const d of damm) { d.l -= dt * d.k; d.x += (d.vx + .35) * dt; d.y += d.vy * dt; const q = Math.exp(-dt * 1.7); d.vx *= q; d.vy *= q; if (!d.blixt) d.r += dt * .55; if (d.y < d.r * .3) d.y = d.r * .3; } damm = damm.filter(d => d.l > 0);
  for (const p of skarv) { p.l -= dt; p.vy -= 9.8 * dt * (p.im ? .7 : 1); p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.w * dt; if (p.y < .06) { p.y = .06; p.vx *= .6; p.vy = 0; p.w *= .5; } } skarv = skarv.filter(p => p.l > 0);
}
let tysta = false; function tystH(h) { const a = ljud.small, b = ljud.duns; ljud.small = ljud.duns = () => {}; const v = navigator.vibrate; const s = skak; handelse(h); skak = Math.min(.3, s + .03); ljud.small = a; ljud.duns = b; }
function rita() {
  c.setTransform(D, 0, 0, D, 0, 0); const q = lugn ? 0 : skak * skak * 13; if (q > .2) { const k = 1 + 2.2 * q / Math.min(W, H); c.translate(W / 2 + Math.sin(T * 61) * q, H / 2 + Math.cos(T * 53) * q); c.scale(k, k); c.translate(-W / 2, -H / 2); } c.drawImage(bg, 0, 0, W, H); const demo = bana === VISNING, plan_ = lage === 'plan' || lage === 'tand';
  c.save(); c.translate(K.x0, K.y0); c.scale(K.s, K.s); if (!demo) gunvor(c, K.gx, T, min);
  for (const o of S.bitar) if (o.rum) { const p = o.b.translation(); c.save(); c.translate(p.x, -p.y); c.rotate(-o.b.rotation()); c.drawImage(rum(o), -o.rum.w / 2, o.h / 2, o.rum.w, o.rum.h); c.restore(); }
  for (const s of S.skydd) skydd(c, s, T); for (const l of [false, true]) for (const o of S.bitar) if (!!o.los === l) { const p = o.b.translation(); bit(c, o, p.x, -p.y, o.b.rotation()); }
  if (over && plan_ && S.bitar.includes(over)) { const p = over.b.translation(); c.strokeStyle = F.gul; c.lineWidth = .12; c.strokeRect(p.x - over.w / 2 - .08, -p.y - over.h / 2 - .08, over.w + .16, over.h + .16); }
  for (const p of skarv) { c.save(); c.translate(p.x, -p.y); c.rotate(-p.a); c.globalAlpha = Math.min(1, p.l * 2); if (p.im) { c.drawImage(p.im, p.sx * p.im.width, p.sy * p.im.height, p.sw * p.im.width, p.sh * p.im.height, -p.bw / 2, -p.bh / 2, p.bw, p.bh); } else if (p.gnista) { c.fillStyle = '#ffd34a'; c.fillRect(-.09, -.03, .18, .06); } else { c.fillStyle = 'rgba(210,242,244,.9)'; c.beginPath(); c.moveTo(-.14, -.1); c.lineTo(.16, -.04); c.lineTo(-.02, .15); c.fill(); } c.restore(); } c.globalAlpha = 1;
  if (!demo) { const y = -bana.linje, x0 = -K.x0 / K.s, x1 = (W - K.x0) / K.s; c.strokeStyle = F.rod; c.lineWidth = 2.4 / K.s; c.setLineDash([.45, .28]); c.beginPath(); c.moveTo(x0, y); c.lineTo(x1, y); c.stroke(); c.setLineDash([]);
    for (const x of bana.tomt) if (x > x0 && x < x1) { c.fillStyle = F.vit; c.fillRect(x - .07, -.95, .14, .95); c.fillStyle = F.rod; c.fillRect(x - .07, -.95, .14, .24); c.fillRect(x - .07, -.48, .14, .24); } }
  for (const d of damm) { const f = d.blixt ? '255,244,200' : d.f, a = d.blixt ? d.l : Math.min(.62, d.l * .75); const g = c.createRadialGradient(d.x, -d.y, 0, d.x, -d.y, d.r); g.addColorStop(0, `rgba(${f},${a})`); g.addColorStop(.6, `rgba(${f},${a * .6})`); g.addColorStop(1, `rgba(${f},0)`); c.fillStyle = g; c.fillRect(d.x - d.r, -d.y - d.r, d.r * 2, d.r * 2); }
  c.restore();
  if (!demo) { const [, y] = sk(0, bana.linje); c.font = '800 13px Overpass, "Arial Black", sans-serif'; const t = 'Allt ska ner hit', w = c.measureText(t).width + 16; c.fillStyle = F.rod; c.beginPath(); c.roundRect(8, y - 25, w, 21, 4); c.fill(); c.fillStyle = F.vit; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(t, 16, y - 13.5); }
  if (plan_) { const b = $('handtag').getBoundingClientRect(), hx = b.left + b.width / 2, hy = b.top + 26; for (const l of L) { const o = S.bitar.find(q => q.id === l.id); if (!o) continue; const p = o.b.translation(), [x, y] = sk(p.x, p.y); for (const [f, w] of [[F.svart, 3.2], ['#e8d9b5', 1.2]]) { c.strokeStyle = f; c.lineWidth = w; c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + 14, y + 46, x * .6 + hx * .4, K.y0 + 6, x * .45 + hx * .55, K.y0 + 12); c.quadraticCurveTo(hx, K.y0 + 16, hx, hy); c.stroke(); } } for (const l of L) { const o = S.bitar.find(q => q.id === l.id); if (!o) continue; const p = o.b.translation(), [x, y] = sk(p.x, p.y); laddning(c, x, y, Math.max(12, Math.min(17, K.s * .55)), l.f, T, true); } $('stang').style.transform = `translateY(${ner * 26}px)`; }
}
start().then(() => { $('laddar').hidden = true; meny(); window.__ras = { tick, rita, oppna, spring, get S() { return S; }, get lage() { return lage; }, satt: l => { L = l; hud(); }, get L() { return L; }, K: () => K, sk }; requestAnimationFrame(bild); vem?.valj(); }).catch(e => { $('laddar').textContent = 'Spelet kunde inte startas. ' + e.message; });
document.fonts?.ready.then(() => { tom(); });
