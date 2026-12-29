'use strict';
/* Blyerts: skärmar, ritande, ljud och spelslinga */
const $ = id => document.getElementById(id), cv = $('c'), ctx = cv.getContext('2d');
const lugn = matchMedia('(prefers-reduced-motion:reduce)').matches;
const lager = { las(k, d) { try { const v = localStorage.getItem('blyerts_' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, skriv(k, v) { try { localStorage.setItem('blyerts_' + k, JSON.stringify(v)); } catch (e) {} } };
let sparat = lager.las('stjarnor', {}); let tyst = lager.las('tyst', false);
let lage = 'meny', nr = 0, V = null, aktiv = null, fort = false, T = 0, S = 1, ox = 0, oy = 0, D = 1, W = 0, H = 0, fasta = [], smul = [], vantar = 0, pekare = [420, 300], fjaderT = 0, klarT = 0;
const forbrukat = () => V.linjer.reduce((s, l) => s + l.langd, 0) / CM, komma = v => v.toFixed(1).replace('.', ',');

/* ---------- ljud ---------- */
let ac = null, rasp = null;
function vack() { if (tyst) return; try { ac ??= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch (e) {} }
function ton(f, f2, tid, typ = 'triangle', vol = .14, nar = 0) { if (!ac || tyst) return; const t = ac.currentTime + nar, o = ac.createOscillator(), g = ac.createGain(); o.type = typ; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f2, t + tid); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + tid); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + tid + .02); }
let brusB = null; function brusljud(tid, frek, vol, q = 1) { if (!ac || tyst) return null; if (!brusB) { brusB = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = brusB.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), t = ac.currentTime; s.buffer = brusB; s.loop = true; f.type = 'bandpass'; f.frequency.value = frek; f.Q.value = q; g.gain.value = vol; s.connect(f).connect(g).connect(ac.destination); s.start(t, Math.random() * .8); if (tid) { g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + tid); s.stop(t + tid); } return { s, g }; }
const LJUD = {
  landa: h => brusljud(.09, 260, Math.min(.5, .1 + (h.kraft || 0) / 700)), vand: () => ton(330, 260, .08), fjader: () => { ton(150, 620, .28, 'sine', .25); fjaderT = T; }, stjarna: () => [880, 1175, 1568].forEach((f, i) => ton(f, f, .14, 'triangle', .13, i * .07)), nyckel: () => [660, 990].forEach((f, i) => ton(f, f, .12, 'square', .05, i * .08)),
  knapp: () => { ton(420, 300, .06, 'square', .07); brusljud(.4, 500, .16); byggFast(); }, klet: () => { brusljud(.25, 700, .4); ton(240, 60, .25, 'sawtooth', .08); }, plask: () => brusljud(.04, 1500, .05, 4), hal: () => ton(700, 120, .35, 'sine', .2), duns: h => brusljud(.07, 180, Math.min(.5, h.kraft / 900)), suddat: () => { if (Math.random() < .3) brusljud(.08, 2600, .07); }, dorr: () => brusljud(.12, 340, .3),
  knak: () => brusljud(.05, 1800, .12, 3), ras: () => brusljud(.16, 520, .22), paraply: () => ton(420, 840, .14, 'sine', .16), fallihop: () => ton(620, 300, .12, 'sine', .12),
  klar: () => [523, 659, 784, 1047, 1319].forEach((f, i) => ton(f, f, .22, 'triangle', .15, i * .1)), dog: () => [330, 262, 196].forEach((f, i) => ton(f, f * .94, .16, 'triangle', .14, i * .11)),
};

/* ---------- papprets mått ---------- */
function matt() {
  W = innerWidth; H = innerHeight; D = Math.min(devicePixelRatio || 1, 2); cv.width = W * D; cv.height = H * D;
  const nere = $('nere').offsetHeight || 96, uppe = 52, ph = H - nere - uppe - 6; S = Math.min((W - 10) / PB, ph / PH); ox = (W - PB * S) / 2; oy = uppe + (ph - PH * S) / 2; if (V) byggFast();
}
function byggFast() {
  const ut = [], gammal = ruta; for (let i = 0; i < (lugn ? 1 : 3); i++) { ruta = i; const k = document.createElement('canvas'); k.width = Math.ceil(PB * S * D); k.height = Math.ceil(PH * S * D); const c = k.getContext('2d'); c.scale(S * D, S * D); ritaFast(c, BANOR[nr], nr + 1, V); ut.push(k); } ruta = gammal; fasta = ut;
}
addEventListener('resize', matt); document.fonts?.ready.then(() => { if (V) byggFast(); }); document.fonts?.addEventListener?.('loadingdone', () => { if (V) byggFast(); });

/* ---------- rita med pennan ---------- */
const punkt = e => [Math.max(4, Math.min(PB - 4, (e.clientX - ox) / S)), Math.max(4, Math.min(PH - 4, (e.clientY - oy) / S))];
let finger = null;
cv.addEventListener('pointerdown', e => {
  if (lage !== 'spel' || V.klar || V.dod || finger !== null || e.button > 0) return; vack(); const p = punkt(e); pekare = p;
  if (forbrukat() >= BANOR[nr].cm - .05) { slutPenna(); return; }
  finger = e.pointerId; cv.setPointerCapture(finger); aktiv = { seg: [], langd: 0, sist: p, fro: V.linjer.length * 13 + 5 }; V.linjer.push(aktiv); rasp = brusljud(0, 2300, 0, .8);
});
cv.addEventListener('pointermove', e => {
  if (lage !== 'spel') return; const mal = punkt(e); pekare = mal; if (e.pointerId !== finger || !aktiv) return;
  for (const h of e.getCoalescedEvents?.() ?? [e]) {
    const p = punkt(h.clientX === undefined ? e : h), [x, y] = aktiv.sist, d = Math.hypot(p[0] - x, p[1] - y); if (d < 8) continue;
    if ((BANOR[nr].plast || []).length) { if (!draPlast(p)) return; continue; }
    const kvar = (BANOR[nr].cm - forbrukat()) * CM, k = Math.min(1, kvar / d), q = [x + (p[0] - x) * k, y + (p[1] - y) * k], ny = nyLinje([[x, y], q]); aktiv.seg.push(...ny.seg); aktiv.langd += d * k; aktiv.sist = q;
    if (Math.random() < .3) smul.push({ x: q[0], y: q[1], vx: (Math.random() - .5) * 60, vy: -Math.random() * 40, l: .4, f: GRAFIT });
    if (k < 1) { slutPenna(); slapp(); return; }
  }
  if (rasp) { rasp.g.gain.value = .05; clearTimeout(rasp.t); rasp.t = setTimeout(() => { if (rasp) rasp.g.gain.value = 0; }, 70); } penna_();
});
/** På blad med plastfickor dras strecket i små steg, och stegen över plasten hoppas över utan att kosta penna */
function draPlast(p) {
  const b = BANOR[nr], [x, y] = aktiv.sist, n = Math.ceil(Math.hypot(p[0] - x, p[1] - y) / 8);
  for (let i = 1; i <= n; i++) {
    const a = aktiv.sist, q = [x + (p[0] - x) * i / n, y + (p[1] - y) * i / n]; aktiv.sist = q; if (iPlast(b, ...a) || iPlast(b, ...q)) { halka(); continue; }
    const d = Math.hypot(q[0] - a[0], q[1] - a[1]); if (d > (b.cm - forbrukat()) * CM) { slutPenna(); slapp(); return false; }
    aktiv.seg.push(...nyLinje([a, q]).seg); aktiv.langd += d;
  }
  return true;
}
let halkT = -9; function halka() { if (T - halkT > .5) ton(900, 1500, .07, 'sine', .05); halkT = T; }
function slapp() { finger = null; if (rasp) { try { rasp.s.stop(); } catch (e) {} rasp = null; } if (aktiv && aktiv.langd < 14) V.linjer = V.linjer.filter(l => l !== aktiv); aktiv = null; penna_(); }
for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, e => { if (e.pointerId === finger) slapp(); });
cv.addEventListener('contextmenu', e => e.preventDefault());
let slutT = 0; function slutPenna() { if (T - slutT > 1) { slutT = T; rott('Pennan är slut!'); ton(200, 150, .15, 'square', .06); } }
function penna_() { const b = BANOR[nr], k = Math.max(0, b.cm - forbrukat()); $('penna').querySelector('b').style.width = `${k / b.cm * 100}%`; $('kvar').textContent = `${komma(k)} cm kvar`; $('penna').classList.toggle('slut', k < .1); $('penna').setAttribute('aria-label', `${komma(k)} cm penna kvar`); $('ga').classList.toggle('vinka', nr < 3 && !!V.linjer.length && !aktiv && !V.gar); $('angra').disabled = $('sudda').disabled = !V.linjer.length; }

/* ---------- skärmar ---------- */
let rt; function rott(t) { const e = $('rott'); e.textContent = t; e.classList.remove('pa'); void e.offsetWidth; e.classList.add('pa'); }
const antal = s => s ? s.filter(Boolean).length : 0;
/* Vem spelar? Den som har ett namn i listan får med sig stjärnorna mellan enheter. Utan namn sparas de bara här. */
let spelare = null; const allaStj = d => Object.values(d).reduce((s, v) => s + antal(v), 0);
const vem = window.VemSpelar?.({
  spel: 'blyerts', beskriv: d => `${allaStj(d)} av ${BANOR.length * 3} ★`,
  sammanfoga: (a, b) => { const ut = { ...a }; for (const i in b) ut[i] = [0, 1, 2].map(j => !!(a[i]?.[j] || b[i][j])); return ut; },
  lokala: () => { const d = lager.las('stjarnor', {}); return allaStj(d) ? [{ id: 'har', data: d }] : []; },
  andrad: d => { sparat = d; if (lage === 'meny') meny(); },
  tema: { bg: '#fff', ink: '#2d2d33', acc: '#c92f28', kort: '#fff', kant: '#2d2d33', font: "'Patrick Hand','Segoe Print',cursive", rund: '255px 18px 225px 18px/18px 225px 18px 255px' },
});
async function valjSpelare() { const s = await vem.valj(); spelare = s; sparat = s ? s.data || {} : lager.las('stjarnor', {}); meny(); }
function meny() {
  lage = 'meny'; V = null; finger = aktiv = null; $('meny').hidden = false; $('spel').hidden = $('klart').hidden = true; const upp = BANOR.findIndex((_, i) => !sparat[i]);
  $('blad').replaceChildren(...BANOR.map((b, i) => { const li = document.createElement('li'), k = document.createElement('button'), last = upp >= 0 && i > upp; k.disabled = last; if (i === upp) k.className = 'nasta'; const n = antal(sparat[i]); k.innerHTML = `<b>${i + 1}</b><span></span><em>${last ? '' : '★'.repeat(n) + '☆'.repeat(3 - n)}</em>`; k.querySelector('span').textContent = b.namn; k.setAttribute('aria-label', `Blad ${i + 1}, ${b.namn}, ${last ? 'låst' : n + ' av 3 stjärnor'}`); k.onclick = () => starta(i); li.append(k); return li; }));
  if (vem) { const k = document.createElement('button'); k.textContent = spelare ? `${spelare.figur} ${spelare.namn}. Byt spelare` : 'Vem spelar?'; k.onclick = valjSpelare; $('vem').replaceChildren(k); }
  const tot = allaStj(sparat); $('summa').textContent = tot ? `${tot} av ${BANOR.length * 3} stjärnor.` : '';
}
function starta(i) { vack(); nr = i; lage = 'spel'; V = new Varld(BANOR[i]); smul = []; vantar = 0; $('meny').hidden = $('klart').hidden = true; $('spel').hidden = false; matt(); penna_(); knappText(); document.activeElement?.blur(); }
function knappText() { $('ga').textContent = V.gar ? 'Stopp' : 'Gå!'; penna_(); }
function ga() { if (lage !== 'spel' || V.klar || V.dod) return; vack(); if (V.gar) { V.nollstall(); byggFast(); } else { V.gar = true; ton(520, 700, .08); } knappText(); }
const DOD = { fall: ['Aj!', 'För högt!', 'Oj, oj!'], ut: ['Hoppsan!', 'Var tog han vägen?'], tagg: ['Aj! Vasst!'], monster: ['Mums, sa klottret'], black: ['Bläck!', 'Usch, blött!'], kula: ['Pang!', 'Se upp för kulan!'] };
function klart() {
  const b = BANOR[nr], cm = forbrukat(), s = [true, V.stjarna, cm <= b.guld + .001], n = antal(s), f = sparat[nr] || []; sparat[nr] = s.map((v, i) => v || !!f[i]); if (spelare) vem.spara(sparat); else lager.skriv('stjarnor', sparat); lage = 'klart';
  $('betyg').textContent = n === 3 ? ['Toppen!', 'Utmärkt!', 'Mästerligt!'][nr % 3] : n === 2 ? 'Snyggt ritat!' : 'Godkänt!'; $('cmtext').textContent = cm <= b.guld + .001 ? `Du ritade bara ${komma(cm)} cm` : `Du ritade ${komma(cm)} cm. Klara det på ${komma(b.guld)}!`;
  document.querySelectorAll('#klart li').forEach((e, i) => { e.classList.toggle('ja', !!s[i]); }); $('nasta').textContent = nr < BANOR.length - 1 ? 'Nästa blad' : 'Alla blad'; if (b.start[0].length) document.querySelector('#klart li').lastChild.textContent = 'Båda kom hem'; else document.querySelector('#klart li').lastChild.textContent = 'Sture kom hem'; $('klart').hidden = false; $('klart').focus();
}
$('ga').onclick = () => { ga(); $('ga').blur(); }; $('angra').onclick = () => { V.linjer.pop(); penna_(); ton(300, 220, .06); }; $('sudda').onclick = () => { for (const l of V.linjer) for (const s of l.seg) if (Math.random() < .4) smul.push({ x: s.x1, y: s.y1, vx: (Math.random() - .5) * 90, vy: Math.random() * 60, l: .7, f: ROSA }); V.linjer = []; penna_(); brusljud(.25, 2200, .15); };
$('fort').onclick = () => { fort = !fort; $('fort').setAttribute('aria-pressed', fort); $('fort').blur(); }; $('hem').onclick = $('tillblad').onclick = meny; $('igen').onclick = () => starta(nr); $('nasta').onclick = () => nr < BANOR.length - 1 ? starta(nr + 1) : meny();
function ljudIkon() { $('ljud').setAttribute('aria-label', tyst ? 'Slå på ljudet' : 'Stäng av ljudet'); $('ljud').innerHTML = `<svg viewBox="0 0 20 20"><path d="M2 7h4l5-4v14l-5-4H2z"/><path d="${tyst ? 'M13 7l5 6M18 7l-5 6' : 'M13.5 7v6M16.5 5v10'}" stroke="currentColor" stroke-width="2" fill="none"/></svg>`; }
$('ljud').onclick = () => { tyst = !tyst; lager.skriv('tyst', tyst); if (tyst) ac?.suspend(); else vack(); ljudIkon(); $('ljud').blur(); };
addEventListener('keydown', e => { if (lage !== 'spel' || e.repeat) return; if (e.code === 'Space') { e.preventDefault(); ga(); } else if (e.code === 'KeyZ' && V.linjer.length) $('angra').click(); else if (e.code === 'Escape') meny(); });

/* ---------- slinga ---------- */
const DT = 1 / 120; let forra = 0, rest = 0;
function bild(ms) {
  requestAnimationFrame(bild); const dt = Math.min((ms - forra) / 1000, .1); forra = ms; T += dt; if (!lugn) ruta = Math.floor(T * 6) % 3;
  if (V && (lage === 'spel' || lage === 'klart')) {
    rest += dt * (fort && V.gar ? 2 : 1); while (rest >= DT) { rest -= DT; V.steg(DT); }
    for (const h of V.handelser) { LJUD[h.typ]?.(h); handelse(h); } V.handelser = [];
    const n = V.linjer.length; V.linjer = V.linjer.filter(l => l.seg.length || l === aktiv); if (V.linjer.length !== n) penna_();
    if (V.dod && !vantar) { vantar = 1.3; const t = DOD[V.dod]; rott(t[Math.floor(Math.random() * t.length)]); if (aktiv) slapp(); }
    if (vantar > 0 && V.dod) { vantar -= dt; if (vantar <= 0) { vantar = 0; V.nollstall(); byggFast(); knappText(); } }
    if (V.klar && lage === 'spel') { klarT += dt; if (klarT > 1.1) { klarT = 0; klart(); } }
  }
  for (const p of smul) { p.l -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 300 * dt; } smul = smul.filter(p => p.l > 0);
  ctx.setTransform(D, 0, 0, D, 0, 0); ctx.clearRect(0, 0, W, H); if (lage === 'meny') ritaMeny(); else ritaBlad();
}
function handelse(h) { const m = (n, f, k = 80) => { for (let i = 0; i < n; i++) smul.push({ x: h.x, y: h.y, vx: (Math.random() - .5) * 2 * k, vy: -Math.random() * k * 1.4, l: .3 + Math.random() * .4, f }); }; if (h.typ === 'plask') m(3, BLA, 50); if (h.typ === 'stjarna') m(12, GUL, 130); if (h.typ === 'ras') m(6, BLA, 60); if (h.typ === 'klet') m(24, ROD, 170); if (h.typ === 'suddat') m(1, ROSA, 60); if (h.typ === 'landa' && h.kraft > 60) m(5, SVAG, 60); if (h.typ === 'dog' && h.hur === 'black') m(14, BLA, 110); }
function ritaBlad() {
  const b = BANOR[nr], c = ctx, f = fasta[lugn ? 0 : ruta]; if (f) c.drawImage(f, ox, oy, PB * S, PH * S); c.save(); c.translate(ox, oy); c.scale(S, S); c.beginPath(); c.rect(0, 0, PB, PH); c.clip();
  (b.hal || []).forEach(([x, y, x2, y2]) => { hal(c, x, y, false, T); hal(c, x2, y2, true, T); });
  for (const f of b.flaktar || []) flakt(c, ...f, lugn ? 0 : T);
  dorr(c, ...b.dorr, { last: !V.nyckel, oppen: V.gubbar.some(g => g.inne) });
  for (const [x, y] of b.fjadrar || []) fjader(c, x, y, T - fjaderT < .12); (b.knappar || []).forEach(([x, y, i]) => knapp(c, x, y, V.grindar.has(i)));
  for (const p of b.pilar || []) vandpil(c, ...p); for (const s of V.skor) skorBit(c, s, T); for (const p of V.paraplyer) if (!p.tagen) paraply(c, p.x, p.y + Math.sin(T * 2.4 + 2) * 3);
  if (b.stjarna) stjarna(c, b.stjarna[0], b.stjarna[1] + Math.sin(T * 2.4) * 3, 21, V.stjarna); if (nr === 0 && !V.linjer.length && !V.gar) visaHur(c); if (b.nyckel && !V.nyckel) nyckel(c, b.nyckel[0], b.nyckel[1] + Math.sin(T * 2.4 + 1) * 3);
  for (const l of V.linjer) { let del = []; const ut = () => { if (del.length > 1) streck(c, del, { b: 5.4, fro: l.fro, darr: 1 }); del = []; }; for (const s of l.seg) { if (del.length && Math.hypot(del.at(-1)[0] - s.x1, del.at(-1)[1] - s.y1) > 2) ut(); if (!del.length) del.push([s.x1, s.y1]); del.push([s.x2, s.y2]); } ut(); }
  for (const m of V.monster) klotter(c, m, T); for (const k of V.kulor) kula(c, k);
  for (const g of V.gubbar) if (!g.inne && g.paraply && !g.dog) paraply(c, g.x + g.d * 12, g.y - 82, 5);
  for (const g of V.gubbar) if (!g.inne) { const dx = pekare[0] - g.x, dy = pekare[1] - g.y + 50, L = Math.hypot(dx, dy) || 1; gubbe(c, g, { t: T + g.i * 2, stina: g.i === 1, blick: [dx / L, dy / L], lage: g.dog && V.dod !== 'ut' ? 'dog' : g.luft ? 'luft' : V.gar ? 'gar' : 'star', farg: g.dog && V.dod === 'black' ? BLA : GRAFIT }); }
  for (const s of b.sudd || []) { const p = V.suddPos(s), q = V.suddPos.call({ t: V.t + .02 }, s); suddgummi(c, p.x, p.y, s.b, Math.sign(q.x - p.x), Math.sign(q.y - p.y)); }
  for (const d of V.droppar) { const p = [[d.x, d.y - 13], [d.x + 5, d.y - 2], [d.x, d.y + 3], [d.x - 5, d.y - 2]]; fyll(c, p, BLA); }
  for (const p of smul) { c.globalAlpha = Math.min(1, p.l * 3); c.fillStyle = p.f; c.fillRect(p.x - 2, p.y - 2, 4.5, 4.5); } c.globalAlpha = 1; c.restore();
}
/** Första bladet: en penna visar var man kan dra ett streck */
function visaHur(c) {
  const P = [[305, 800], [420, 742], [535, 800]], k = lugn ? 1 : Math.min(1, (T % 3) / 1.8), vid = u => { const i = u < .5 ? 0 : 1, v = u * 2 - i; return [P[i][0] + (P[i + 1][0] - P[i][0]) * v, P[i][1] + (P[i + 1][1] - P[i][1]) * v]; };
  for (let u = 0; u < k; u += .075) streck(c, [vid(u), vid(Math.min(k, u + .04))], { farg: '#8b8e99', b: 4, dubbel: false, fro: u * 100 });
  const [x, y] = vid(k); c.save(); c.translate(x, y); c.rotate(.6); const q = [[0, 0], [-10, -26], [-10, -120], [10, -120], [10, -26], [0, 0]]; fyll(c, q, '#fff'); skraffera(c, [[-10, -26], [-10, -104], [10, -104], [10, -26]], { farg: GUL, glest: 6, b: 4 }); skraffera(c, [[-10, -104], [-10, -120], [10, -120], [10, -104]], { farg: ROSA, glest: 5, b: 4 }); streck(c, q, { b: 3 }); streck(c, [[-10, -26], [10, -26]], { b: 2.4 }); fyll(c, [[0, 0], [-4, -10], [4, -10]], GRAFIT); c.restore();
}
/* Menyn: Sture går fram och tillbaka på strecket under rubriken */
const mg = { x: 60, y: 0, d: 1, fas: 0 };
function ritaMeny() {
  const c = ctx, B = Math.min(W - 40, 560), x0 = (W - B) / 2, s = B / 424, y = Math.max(20, 150 - 80 * s) - $('meny').scrollTop, mark = y + 80 * s + 92; if (mark < -10) return;
  rubrik(c, 'BLYERTS', x0 + 6, y, s); streck(c, [[x0, mark], [x0 + B, mark]], { farg: BLA, b: 3.6 }); for (let i = 0; i * 14 < B - 8; i++) streck(c, [[x0 + 10 + i * 14, mark + 5], [x0 + 3 + i * 14, mark + 14]], { farg: BLA, b: 1.7, dubbel: false, alfa: .5, fro: i });
  if (!lugn) { mg.fas += 1 / 60; mg.x += mg.d * 1.1; } if (mg.x > B - 18) mg.d = -1; if (mg.x < 18) mg.d = 1; gubbe(c, { x: x0 + Math.min(mg.x, B), y: mark - 1, d: mg.d, fas: mg.fas }, { t: T, lage: lugn ? 'star' : 'gar' });
}
ljudIkon(); matt(); meny(); requestAnimationFrame(bild); if (vem) valjSpelare();
