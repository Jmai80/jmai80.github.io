'use strict';
/* Refigerator: skärmar, byggande, ljud och spelslinga */
const $ = id => document.getElementById(id), cv = $('c'), ctx = cv.getContext('2d'), NYCK = 'refigerator_';
const lugn = matchMedia('(prefers-reduced-motion:reduce)').matches;
const lager = { las(k, d) { try { const v = localStorage.getItem(NYCK + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, skriv(k, v) { try { localStorage.setItem(NYCK + k, JSON.stringify(v)); } catch (e) {} } };
let sparat = lager.las('stjarnor', {}), tyst = lager.las('tyst', false), lage = 'meny', nr = 0, B = null, satta = [], K = null, T = 0, S = 1, ox = 0, oy = 0, D = 1, W = 0, H = 0, ly = 0, grepp = null, vald = null, spar = [], gammalt = [], smul = [], dorren = null, vant = 0, rest = 0;
const LADH = 72, SMATT = { linjal: .5, gem: .95, frukt: 1, magnet: 1.15 }, NAMN = { linjal: 'linjal', gem: 'gem', frukt: 'citron', magnet: 'magnet' };

/* ---------- ljud ---------- */
let ac = null; function vack() { if (tyst) return; try { ac ??= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch (e) {} }
function ton(f, f2, tid, typ = 'sine', vol = .15, nar = 0) { if (!ac || tyst) return; const t = ac.currentTime + nar, o = ac.createOscillator(), g = ac.createGain(); o.type = typ; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f2, t + tid); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + tid); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + tid + .02); }
const v_ = (k, m = .3) => Math.min(m, .03 + k / 2200);
const LJUD = {
  linjal: k => ton(820, 760, .07, 'triangle', v_(k)), gem: k => ton(2100, 1900, .11, 'sine', v_(k, .14)), frukt: k => ton(230, 560, .17, 'sine', v_(k) + .06), korv: k => ton(190, 130, .09, 'triangle', v_(k)), dorr: k => ton(130, 90, .1, 'sine', v_(k)), magnet: k => ton(1300, 1250, .13, 'triangle', v_(k, .14)), visare: k => ton(1000, 940, .1, 'triangle', v_(k, .16)), skal: k => ton(1450, 1430, .3, 'sine', v_(k, .12)),
  stjarna: () => [880, 1175, 1568].forEach((f, i) => ton(f, f, .16, 'triangle', .13, i * .06)), klar: () => [523, 659, 784, 1047, 1319].forEach((f, i) => ton(f, f, .24, 'triangle', .14, i * .09)), golv: () => { [0, .14, .24, .31].forEach((n, i) => ton(900, 850, .05, 'triangle', .16 / (i + 1), n)); }, fast: () => ton(260, 150, .3, 'triangle', .13), klick: () => { ton(1500, 700, .035, 'square', .06); ton(200, 110, .06, 'sine', .2); }, bort: () => ton(420, 240, .1, 'triangle', .1), slapp: () => ton(300, 620, .1, 'triangle', .12),
};

/* ---------- mått ---------- */
function matt() {
  W = innerWidth; H = innerHeight; D = Math.min(devicePixelRatio || 1, 2.5); cv.width = W * D; cv.height = H * D; const nere = $('nere').offsetHeight || 112, uppe = $('uppe').offsetHeight || 48, ph = H - nere - uppe - LADH - 14; S = Math.min((W - 16) / BB, ph / BH); ox = (W - BB * S) / 2; oy = uppe + Math.max(0, (ph - BH * S) / 2); ly = oy + BH * S + 8;
  if (B) { dorren = document.createElement('canvas'); dorren.width = Math.ceil(BB * S * D); dorren.height = Math.ceil(BH * S * D); const c = dorren.getContext('2d'); c.scale(S * D, S * D); ritaDorr(c, B, nr); }
}
addEventListener('resize', matt); document.fonts?.ready.then(() => { if (B) matt(); }); document.fonts?.addEventListener?.('loadingdone', () => { if (B) matt(); });

/* ---------- bygga ---------- */
const punkt = e => [(e.clientX - ox) / S, (e.clientY - oy) / S], kvar = t => B.lada[t] - satta.filter(s => s.typ === t).length;
const fack = () => { const t = Object.keys(B.lada), b = Math.min(W - 16, 460), k = b / t.length; return t.map((typ, i) => ({ typ, x: (W - b) / 2 + k * i, w: k })); };
function avst(s, x, y) { const [a, b] = andar(s); if (!b) return Math.hypot(x - a[0], y - a[1]) - TING[s.typ].rad; const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy))); return Math.hypot(x - a[0] - dx * t, y - a[1] - dy * t) - TING[s.typ].tj; }
const pekarlyft = e => e.pointerType === 'touch' ? 44 / S : 0; // det man drar ut ur lådan hamnar ovanför fingret
cv.addEventListener('pointerdown', e => {
  if (lage !== 'spel' || K || grepp || e.button > 0) return; vack(); const [x, y] = punkt(e);
  if (e.clientY > ly - 4 && e.clientY < ly + LADH + 4) { const f = fack().find(f => e.clientX >= f.x && e.clientX < f.x + f.w); if (!f) return; if (kvar(f.typ) < 1) { tips(`Slut på ${{ linjal: 'linjaler', gem: 'gem', frukt: 'citroner', magnet: 'magneter' }[f.typ]}. Flytta en som redan sitter uppe.`); return; } const s = { typ: f.typ, x, y: y - pekarlyft(e), v: TING[f.typ].l ? 20 : 0 }; satta.push(s); vald = s; grepp = { id: e.pointerId, s, dx: 0, dy: -pekarlyft(e), ny: true }; cv.setPointerCapture(e.pointerId); status(); return; }
  if (vald) for (const [hx, hy, k] of handtag(vald)) if (Math.hypot(x - hx, y - hy) * S < 25) { grepp = { id: e.pointerId, s: vald, vrid: k, fran: { ...vald } }; cv.setPointerCapture(e.pointerId); return; }
  let bast = null, bd = 17 / S; for (const s of satta) { const d = avst(s, x, y); if (d < bd) { bd = d; bast = s; } } vald = bast; if (!bast) return; grepp = { id: e.pointerId, s: bast, dx: bast.x - x, dy: bast.y - y, fran: { ...bast } }; cv.setPointerCapture(e.pointerId);
});
cv.addEventListener('pointermove', e => {
  if (!grepp || e.pointerId !== grepp.id) return; const [x, y] = punkt(e), s = grepp.s; grepp.rort = true; if (grepp.vrid) { let v = Math.atan2((y - s.y) * grepp.vrid, (x - s.x) * grepp.vrid) * 180 / Math.PI; v = Math.round(v); s.v = v; } else { s.x = x + grepp.dx; s.y = y + grepp.dy; } grepp.fel = !farSitta(B, s);
});
function slapp(e) {
  if (!grepp || e.pointerId !== grepp.id) return; const { s, fran, ny } = grepp, ute = s.y > BH - 8 || s.x < -10 || s.x > BB + 10; grepp = null; if (farSitta(B, s)) { s.x = Math.round(s.x * 2) / 2; s.y = Math.round(s.y * 2) / 2; if (!farSitta(B, s)) Object.assign(s, fran); LJUD.klick(); status(); return; }
  if (ny || ute) { satta = satta.filter(o => o !== s); vald = null; LJUD.bort(); if (!ute) tips(pappret(s) ? 'Magneter fäster inte på papper.' : 'Där får den inte plats.'); } else { Object.assign(s, fran); LJUD.bort(); tips(pappret(s) ? 'Magneter fäster inte på papper.' : 'Där får den inte plats.'); } status();
}
const pappret = s => (B.papper || []).some(([x, y, w, h]) => andar(s).concat([[s.x, s.y]]).some(([a, b]) => a > x - 12 && a < x + w + 12 && b > y - 12 && b < y + h + 12));
for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, slapp); cv.addEventListener('contextmenu', e => e.preventDefault());
function status() { $('om').disabled = !satta.length || !!K; $('ga').textContent = K ? 'Stopp' : 'Släpp kulan!'; } const tips = t => { $('tips').textContent = t; };

/* ---------- släpp kulan ---------- */
function ga() { if (lage !== 'spel') return; vack(); if (K) { if (!K.klar) stopp(); return; } if (grepp) return; vald = null; K = new Kula(B, satta.map(s => ({ ...s }))); spar = []; rest = 0; vant = 0; LJUD.slapp(); status(); }
function stopp() { gammalt = spar; K = null; status(); }
const ROP = { golv: ['Klonk!', 'I golvet!', 'Hoppsan!'], fast: ['Den fastnade!'] };
function rulla(dt) {
  if (!K) return; if (!K.slut) { rest += dt; while (rest >= DT && !K.slut) { rest -= DT; K.steg(); if (Math.round(K.t / DT) % 9 === 0 && !K.klar) spar.push([K.x, K.y]); }
    for (const [i, k] of K.ljud) { const typ = typeof i === 'number' ? K.satta[i].typ : i; LJUD[typ]?.(k); if (typ === 'stjarna') pluff(B.stjarna[0], B.stjarna[1], '#ffc21a', 16); if (typ === 'klar') pluff(B.skal, SKAL[1], '#fff', 18); if (typ === 'frukt') pluff(K.x, K.y, '#fff1a0', 5); } K.ljud = []; return; }
  if (K.slut === 'hem') { if (lage === 'spel') klart(); return; } if (!vant) { LJUD[K.slut]?.(); rop(ROP[K.slut][Math.floor(Math.random() * ROP[K.slut].length)]); } vant += dt; if (vant > .9) stopp();
}
const pluff = (x, y, f, n) => { for (let i = 0; i < n; i++) { const a = Math.random() * TAU, v = 40 + Math.random() * 130; smul.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 40, l: .35 + Math.random() * .4, f }); } };

/* ---------- skärmar ---------- */
function rop(t) { const e = $('rop'); e.textContent = t; e.classList.remove('pa'); void e.offsetWidth; e.classList.add('pa'); if (lugn) setTimeout(() => e.classList.remove('pa'), 1300); }
const antal = s => s ? s.filter(Boolean).length : 0, allaStj = d => Object.values(d).reduce((s, v) => s + antal(v), 0); let spelare = null;
const vem = window.VemSpelar?.({
  spel: 'refigerator', beskriv: d => `${allaStj(d)} av ${BANOR.length * 3} ★`,
  sammanfoga: (a, b) => { const ut = { ...a }; for (const i in b) ut[i] = [0, 1, 2].map(j => !!(a[i]?.[j] || b[i][j])); return ut; },
  lokala: () => { const d = lager.las('stjarnor', {}); return allaStj(d) ? [{ id: 'har', data: d }] : []; }, andrad: d => { sparat = d; if (lage === 'meny') meny(); },
  tema: { bg: '#a9dccb', ink: '#16393e', acc: '#c93320', paAcc: '#fff', kort: '#fffdf6', kant: '#16393e', font: "'Baloo 2','Trebuchet MS',sans-serif", rund: '10px' },
});
async function valjSpelare() { const s = await vem.valj(); spelare = s; sparat = s ? s.data || {} : lager.las('stjarnor', {}); meny(); }
const SIFFRA = ['#d63a26', '#1f6fd0', '#e08a00', '#2f8f46', '#8a3fb0'];
function meny() {
  lage = 'meny'; B = K = grepp = vald = null; document.documentElement.style.removeProperty('--dorr'); $('meny').hidden = false; $('spel').hidden = $('klart').hidden = true; const upp = BANOR.findIndex((_, i) => !sparat[i]);
  $('banor').replaceChildren(...BANOR.map((b, i) => { const li = document.createElement('li'), k = document.createElement('button'), last = upp >= 0 && i > upp, n = antal(sparat[i]); k.disabled = last; if (i === upp) k.className = 'nasta'; k.style.setProperty('--k', SIFFRA[i % 5]); k.innerHTML = `<b>${i + 1}</b><span>${b.namn}</span><em>${last ? '&nbsp;' : '★'.repeat(n) + '☆'.repeat(3 - n)}</em>`; k.setAttribute('aria-label', `Bana ${i + 1}, ${b.namn}, ${last ? 'låst' : n + ' av 3 stjärnor'}`); k.onclick = () => starta(i); li.append(k); return li; }));
  if (vem) { const k = document.createElement('button'); k.textContent = spelare ? `${spelare.figur} ${spelare.namn}. Byt spelare` : 'Vem spelar?'; k.onclick = valjSpelare; $('vem').replaceChildren(k); }
  const tot = allaStj(sparat); $('summa').textContent = tot ? `${tot} av ${BANOR.length * 3} stjärnor.` : '';
}
const ledtrad = () => B.tips || `Stjärna om du klarar dig med ${B.guld} ${B.guld === 1 ? 'sak' : 'saker'}.`;
function starta(i) { vack(); nr = i; lage = 'spel'; B = BANOR[i]; satta = []; K = grepp = vald = null; spar = gammalt = []; smul = []; document.documentElement.style.setProperty('--dorr', DORR[Math.floor(i / 6) % 4]); $('meny').hidden = $('klart').hidden = true; $('spel').hidden = false; $('namn').textContent = `${i + 1}. ${B.namn}`; tips(ledtrad()); status(); matt(); document.activeElement?.blur(); }
function klart() {
  lage = 'klart'; const n = satta.length, s = [true, K.stjarna, n <= B.guld], a = antal(s), f = sparat[nr] || []; sparat[nr] = s.map((v, i) => v || !!f[i]); if (spelare) vem.spara(sparat); else lager.skriv('stjarnor', sparat); const o = n => n === 1 ? '1 sak' : `${n} saker`;
  $('betyg').textContent = a === 3 ? ['Iskallt bra!', 'Rena drömmen!', 'Full pott!'][nr % 3] : a === 2 ? 'Snyggt byggt!' : 'I skålen!'; $('sakText').textContent = n <= B.guld ? `Du använde bara ${o(n)}` : `Du använde ${o(n)}. Klara det med ${B.guld}!`; document.querySelectorAll('#klart li').forEach((e, i) => e.classList.toggle('ja', !!s[i])); $('nasta').textContent = nr < BANOR.length - 1 ? 'Nästa bana' : 'Alla banor'; $('klart').hidden = false; $('klart').focus();
}
$('ga').onclick = () => { ga(); $('ga').blur(); }; $('om').onclick = () => { satta = []; vald = null; gammalt = []; LJUD.bort(); status(); tips(ledtrad()); }; $('hem').onclick = $('tillbanor').onclick = meny; $('nasta').onclick = () => nr < BANOR.length - 1 ? starta(nr + 1) : meny();
$('igen').onclick = () => { $('klart').hidden = true; lage = 'spel'; stopp(); };
function ljudIkon() { $('ljud').setAttribute('aria-label', tyst ? 'Slå på ljudet' : 'Stäng av ljudet'); $('ljud').innerHTML = `<svg viewBox="0 0 20 20"><path d="M2 7h4l5-4v14l-5-4H2z"/><path d="${tyst ? 'M13 7l5 6M18 7l-5 6' : 'M13.5 7v6M16.5 5v10'}" stroke="currentColor" stroke-width="2" fill="none"/></svg>`; }
$('ljud').onclick = () => { tyst = !tyst; lager.skriv('tyst', tyst); if (tyst) ac?.suspend(); else vack(); ljudIkon(); $('ljud').blur(); };
addEventListener('keydown', e => { if (lage !== 'spel') return; const pil = { ArrowLeft: -1, ArrowRight: 1 }[e.code]; if (e.code === 'Space' && !e.repeat) { e.preventDefault(); ga(); } else if (e.code === 'Escape') meny(); else if (pil && vald && !K && TING[vald.typ].l) { vald.v += pil; if (!farSitta(B, vald)) vald.v -= pil; } else if ((e.code === 'Delete' || e.code === 'Backspace') && vald && !K) { satta = satta.filter(s => s !== vald); vald = null; status(); } });

/* ---------- slinga ---------- */
let forra = 0;
function bild(ms) {
  requestAnimationFrame(bild); const dt = Math.min((ms - forra) / 1000, .05); forra = ms; T += dt; if (lage === 'meny') return; rulla(dt);
  for (const p of smul) { p.l -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 320 * dt; } smul = smul.filter(p => p.l > 0); if (B) rita();
}
function rita() {
  const c = ctx, t = K ? K.t : 0; c.setTransform(D, 0, 0, D, 0, 0); c.clearRect(0, 0, W, H); rr(c, ox - 5, oy - 5, BB * S + 10, BH * S + 11, 28 * S, '#5e757b'); rr(c, ox - 3.5, oy - 4, BB * S + 7, BH * S + 7, 27 * S, '#eef3f4'); c.drawImage(dorren, ox, oy, BB * S, BH * S); c.save(); c.translate(ox, oy); c.scale(S, S);
  c.fillStyle = 'rgba(22,57,62,.34)'; for (const [x, y] of K ? [] : gammalt) cirkel(c, x, y, 2.1, 'rgba(22,57,62,.42)');
  for (const [x, y] of B.magneter || []) falt(c, x, y, lugn ? .2 : T, '#2f3f52'); for (const s of satta) if (s.typ === 'magnet') falt(c, s.x, s.y, lugn ? .2 : T, '#d63a26');
  if (!K?.stjarna) stjarna(c, ...B.stjarna, lugn ? 0 : T); for (const v of B.visare || []) klocka(c, v, t); skal(c, B.skal, true);
  for (const s of satta) { if (s === vald && !K) { c.save(); c.globalAlpha = .55; const e = andar(s); streck(c, e.length > 1 ? e : [e[0], e[0]], '#fff', (TING[s.typ].rad || TING[s.typ].tj) * 2 + 10); c.restore(); } if (grepp?.s === s) continue; ting(c, s); }
  const syns = K && K.y > SKAL[1] - 2; if (K && !(K.slut === 'golv')) kula(c, K.x, K.y, K.rull); else if (!K) kula(c, B.kula[0], B.kula[1] - 3, 0); ror(c, B.kula[0]); skal(c, B.skal, false);
  if (vald && !K && !grepp?.ny && (!grepp || grepp.vrid)) for (const [x, y, k] of handtag(vald)) if (!grepp || grepp.vrid === k) vridknapp(c, x, y); for (const p of smul) { c.globalAlpha = Math.min(1, p.l * 3); cirkel(c, p.x, p.y, 2.6, p.f); } c.globalAlpha = 1; c.restore();
  // lådan
  const f = fack(), b = f.length * f[0].w; rr(c, (W - b) / 2, ly, b, LADH, 10, '#fffdf6'); c.strokeStyle = 'rgba(22,57,62,.35)'; c.lineWidth = 1.5; c.stroke(); f.forEach((g, i) => { if (i) { c.beginPath(); c.moveTo(g.x, ly + 10); c.lineTo(g.x, ly + LADH - 10); c.stroke(); } const n = kvar(g.typ); c.save(); c.globalAlpha = n ? 1 : .25; c.translate(g.x + g.w / 2, ly + 27); const q = Math.min(SMATT[g.typ], (g.w - 16) / 136 * (g.typ === 'linjal' ? 1 : 2.2)); c.scale(q, q); TINGRITA[g.typ](c); c.restore(); c.fillStyle = '#16393e'; c.globalAlpha = n ? 1 : .55; c.textAlign = 'center'; c.font = "600 15px 'Baloo 2',sans-serif"; c.fillText(`${n} ${n === 1 || g.typ === 'gem' ? NAMN[g.typ] : { linjal: 'linjaler', frukt: 'citroner', magnet: 'magneter' }[g.typ]}`, g.x + g.w / 2, ly + 62); c.globalAlpha = 1; });
  if (grepp && !grepp.vrid || grepp?.fel) { c.save(); c.translate(ox, oy); c.scale(S, S); c.globalAlpha = grepp.fel || !farSitta(B, grepp.s) ? .45 : 1; ting(c, grepp.s); c.restore(); } else if (grepp) { c.save(); c.translate(ox, oy); c.scale(S, S); ting(c, grepp.s); c.restore(); }
}
ljudIkon(); matt(); meny(); requestAnimationFrame(bild); if (vem) valjSpelare();
