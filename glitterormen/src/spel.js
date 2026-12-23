import { bana } from './banor.js';
import { Sim } from './sim.js';
import { skapaScen } from './scen.js';
import * as L from './ljud.js';

const $ = id => document.getElementById(id), duk = $('duk'), kropp = document.body;
let sparat = { klar:{}, rek:{}, ljud:true };
try { sparat = { ...sparat, ...JSON.parse(localStorage.getItem('glitterormen') || '{}') }; } catch (e) {}
const spara = () => { try { localStorage.setItem('glitterormen', JSON.stringify(sparat)); } catch (e) {} };
L.satt(sparat.ljud);

let G;
try { G = skapaScen(duk); } catch (e) { $('luckor').textContent = 'Spelet behöver 3D-grafik (WebGL), och den verkar vara avstängd i den här webbläsaren.'; throw e; }
let sim = null, nr = 0, lage = 'meny', tid = 0, rot = .4, rv = 0, spinn = 0, slutTid = 0, visad = 0, zoom = 0, sakta = 0;
const lugn = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- kalendern ---------- */
const stjarnor = n => [1,2,3].map(i => `<svg class="stj${i <= n ? ' pa' : ''}" viewBox="0 0 24 24"><path d="M12 1.5l3.1 6.8 7.4.8-5.5 5 1.5 7.3L12 17.7l-6.5 3.7L7 14.1l-5.5-5 7.4-.8z"/></svg>`).join('');
const senaste = () => { let n = 1; while (n < 24 && sparat.klar[n]) n++; return n; };
function kalender(){
  const s = senaste(); $('luckor').innerHTML = '';
  for (let n = 1; n <= 24; n++){
    const b = document.createElement('button'), k = sparat.klar[n]; b.className = 'lucka' + (k ? ' klar' : n === s ? ' nu' : ''); b.disabled = n > s && !k;
    b.innerHTML = n + (k ? `<i>${stjarnor(k)}</i>` : ''); b.setAttribute('aria-label', `Lucka ${n}, ${bana(n).namn}${k ? `, ${k} av 3 stjärnor` : b.disabled ? ', låst' : ''}`);
    b.onclick = () => { L.starta(); L.spela('lucka'); borja(n); }; $('luckor').append(b);
  }
  $('ljud').textContent = sparat.ljud ? 'Ljud på' : 'Ljud av';
}
function tillMeny(){ lage = 'meny'; sim = null; kropp.className = 'meny'; $('ruta').classList.remove('syns'); L.musik(false); G.ny(null); G.tandLampor(130); kalender(); storlek(); }
function borja(n){
  nr = n; sim = new Sim(bana(n)); lage = 'spelar'; kropp.className = 'spelar'; $('ruta').classList.remove('syns'); $('svavar').innerHTML = '';
  rot = -sim.ormar[0].stig.start - .5; rv = spinn = visad = zoom = sakta = 0; G.ny(sim); storlek(); siktat = null;
  $('lucka').textContent = `Lucka ${n}`; $('poang').textContent = 0; document.querySelector('.tva').hidden = !sim.b.dubbel; document.querySelector('.tva').style.display = sim.b.dubbel ? '' : 'none';
  L.musik(true); tips(sim.b.tips || sim.b.namn, sim.b.tips ? 6 : 2);
  if (n === 1) snurrtips = 7;
}
let tipsT, snurrtips = 0; function tips(t, s = 3){ $('tips').textContent = t; $('tips').classList.add('syns'); clearTimeout(tipsT); tipsT = setTimeout(() => $('tips').classList.remove('syns'), s * 1000); }
function svav(t, p, k){ const [x, y] = G.px(p), b = document.createElement('b'); b.textContent = t; if (k) b.className = 'k'; const m = Math.min(innerWidth / 2, 16 + t.length * (k ? 11 : 9)); b.style.left = Math.max(m, Math.min(innerWidth - m, x)) + 'px'; b.style.top = Math.max(80, y) + 'px'; $('svavar').append(b); setTimeout(() => b.remove(), 1100); }

/* ---------- rutan ---------- */
function ruta(typ){
  $('stj').innerHTML = typ === 'vinst' ? stjarnor(sim.stjarnor) : '';
  $('rub').textContent = typ === 'vinst' ? (nr === 24 ? 'God jul!' : `Lucka ${nr} klar!`) : typ === 'forlust' ? 'Den åt stjärnan!' : 'Paus';
  $('txt').textContent = typ === 'vinst' ? `${sim.poang} poäng${sim.rekord ? ', nytt rekord!' : `. Rekord: ${sparat.rek[nr]}`}${nr === 24 ? ' Alla luckor är öppnade och stjärnan sitter kvar.' : ''}`
    : typ === 'forlust' ? `Den rapade glitter också. ${kvar()}` : 'Ormen väntar snällt.';
  $('ja').textContent = typ === 'vinst' ? (nr === 24 ? 'Till kalendern' : `Öppna lucka ${nr + 1}`) : typ === 'forlust' ? 'Försök igen' : 'Fortsätt';
  $('ja').onclick = () => { L.starta(); L.spela('knapp'); if (typ === 'vinst') nr === 24 ? tillMeny() : borja(nr + 1); else if (typ === 'forlust') borja(nr); else fortsatt(); };
  $('om').style.display = typ === 'forlust' ? 'none' : ''; $('ruta').classList.add('syns');
}
const kvar = () => { const n = sim.ormar.reduce((s, o) => s + o.ko.length + o.kulor.length - 1, 0); return `Du hade ${n} ${n === 1 ? 'kula' : 'kulor'} kvar.`; };
function pausa(){ if (lage !== 'spelar') return; lage = 'paus'; L.musik(false); ruta('paus'); }
function fortsatt(){ lage = 'spelar'; $('ruta').classList.remove('syns'); L.musik(true); }
$('paus').onclick = pausa; $('om').onclick = () => { L.starta(); borja(nr); }; $('till').onclick = tillMeny;
$('ljud').onclick = () => { sparat.ljud = !sparat.ljud; L.starta(); L.satt(sparat.ljud); spara(); kalender(); L.spela('knapp'); };
document.addEventListener('visibilitychange', () => { if (document.hidden) pausa(); L.vila(document.hidden); });

/* ---------- styrning ---------- */
let drag = null, siktat = null, mus = null; const ner = { v:0, h:0 };
const perRad = () => Math.min(innerWidth, innerHeight * .62) * .36;   // bildpunkter per radian, så att granen följer fingret
duk.addEventListener('pointerdown', e => { L.starta(); if (lage !== 'spelar' || drag) return; drag = { id:e.pointerId, x:e.clientX, y:e.clientY, x0:e.clientX, y0:e.clientY, dra:false, tum:e.pointerType !== 'mouse', t:performance.now() }; try { duk.setPointerCapture(e.pointerId); } catch (_) {} if (drag.tum) mus = { x:e.clientX, y:e.clientY, tum:true }; });
duk.addEventListener('pointermove', e => {
  if (e.pointerType === 'mouse') mus = { x:e.clientX, y:e.clientY };
  if (!drag || e.pointerId !== drag.id) return;
  if (!drag.dra && Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) > (drag.tum ? 12 : 7)){ drag.dra = true; drag.x = e.clientX; drag.t = performance.now(); if (drag.tum) mus = null; snurrtips = 0; }
  if (drag.dra){ const d = (e.clientX - drag.x) / perRad(), nu = performance.now(), dt = Math.max(4, nu - drag.t) / 1000; rot += d; rv = rv * .5 + (d / dt) * .5; drag.x = e.clientX; drag.t = nu; }
});
const slapp = e => { if (!drag || e.pointerId !== drag.id) return; const d = drag; drag = null; if (d.tum) mus = null; if (e.type === 'pointercancel' || lage !== 'spelar') return; if (!d.dra) kasta(e.clientX, e.clientY, d.tum); else { if (performance.now() - d.t > 80) rv = 0; rv = Math.max(-9, Math.min(9, rv)); } };
duk.addEventListener('pointerup', slapp); duk.addEventListener('pointercancel', slapp); duk.addEventListener('contextmenu', e => { e.preventDefault(); byt(); });
duk.addEventListener('wheel', e => { e.preventDefault(); if (lage === 'spelar') rv += Math.max(-1.5, Math.min(1.5, (e.deltaY || e.deltaX) * .012)); }, { passive:false });
function kasta(x, y, tum){ const k = sim.kasta(G.sikta(sim, x, y, tum)); if (k) G.kasta(k); }
function byt(){ if (lage !== 'spelar') return; sim.byt(); L.spela('knapp'); }
$('byt').addEventListener('pointerdown', e => { e.preventDefault(); L.starta(); byt(); }); $('byt').addEventListener('click', e => { if (e.detail === 0) byt(); });
for (const s of ['v','h']){ const b = $(s), f = v => e => { e.preventDefault(); ner[s] = v; b.classList.toggle('ner', !!v); if (v) snurrtips = 0; }; b.addEventListener('pointerdown', f(1)); for (const n of ['pointerup','pointerleave','pointercancel']) b.addEventListener(n, f(0)); b.addEventListener('contextmenu', e => e.preventDefault()); }
const TANG = { ArrowLeft:'v', a:'v', ArrowRight:'h', d:'h' };
addEventListener('keydown', e => { const k = e.key.length === 1 ? e.key.toLowerCase() : e.key; if (lage === 'spelar' && TANG[k]){ ner[TANG[k]] = 1; snurrtips = 0; e.preventDefault(); } if (e.repeat) return; if (lage === 'spelar' && (k === ' ' || k === 'ArrowUp')){ e.preventDefault(); byt(); } if (k === 'Escape' || k === 'p') lage === 'paus' ? fortsatt() : pausa(); });
addEventListener('keyup', e => { const k = e.key.length === 1 ? e.key.toLowerCase() : e.key; if (TANG[k]) ner[TANG[k]] = 0; }); addEventListener('blur', () => { ner.v = ner.h = 0; });

/* ---------- händelser ---------- */
const GAVA = { frys:'Ormen fryser!', back:'Ormen backar!', joker:'Regnbågskula!', bomb:'Smällkula!' };
function handelse(h){
  switch (h.typ){
    case 'kast': L.spela('kast'); break;
    case 'fast': L.spela('fast'); break;
    case 'klack': L.spela('klack'); break;
    case 'miss': G.studsa(h.kast); L.spela('miss'); break;
    case 'tina': { const p = G.varld(h.orm, h.s); G.smack(p, '#d8f2ff', 9, 2.4, .8); L.spela('tina'); break; }
    case 'small': {
      let m = h.kulor[h.kulor.length >> 1]; for (const k of h.kulor){ const p = G.varld(h.orm, k.s); G.smack(p, G.FARG[k.f], 9); G.blixt(p, G.FARG[k.f], 2.4); }
      G.tandLampor(Math.ceil(h.kulor.length * 110 / (sim.b.antal * sim.ormar.length))); L.spela('small', h.kedja); G.skaka(lugn ? 0 : .12 * h.kedja + h.kulor.length * .03);
      const p = G.varld(h.orm, m.s); svav(h.kedja > 1 ? `Kedja ×${h.kedja}  +${h.poang}` : `+${h.poang}`, p, h.kedja > 1); break;
    }
    case 'bomb': { const p = G.lokal(h.p); G.blixt(p, '#ffb040', 9); G.smack(p, '#ffb040', 30, 7); G.skaka(lugn ? 0 : .8); L.spela('bomb'); break; }
    case 'oppna': { const p = G.fall.position.clone(); G.smack(p, '#e3182d', 14, 5); G.smack(p, '#fff3d8', 14, 5); G.blixt(p, '#ffd76a', 5); L.spela('oppna'); svav(GAVA[h.vad], p, true); break; }
    case 'katt': L.spela('jama'); break;
    case 'lek': L.spela('jama'); svav('+50', G.kattP); break;
    case 'tass': spinn = 1.15 * (h.sida > 0 ? -1 : 1); L.spela('tass'); L.spela('spinn'); G.skaka(lugn ? 0 : .7); break;
    case 'besegrad': { const p = G.varld(h.orm, h.orm.kulor[0].s); G.smack(p, h.orm.k ? '#ffd23c' : '#ff5fc0', 40, 5); G.fallHuvud(h.orm.k); svav('+200', p, true); L.spela('bomb'); break; }
    case 'vinst': lage = 'slut'; slutTid = 0; G.tandLampor(130); L.musik(false); L.spela('vinst'); sim.rekord = sim.poang > (sparat.rek[nr] || 0); if (sim.rekord) sparat.rek[nr] = sim.poang; sparat.klar[nr] = Math.max(sparat.klar[nr] || 0, sim.stjarnor); spara(); break;
    case 'forlust': lage = 'slut'; slutTid = 0; L.musik(false); L.spela('ater'); { const p = G.stjarna.position.clone(); G.smack(p, '#ffc62e', 50, 6); G.blixt(p, '#ffd76a', 8); G.stjarna.visible = false; } setTimeout(() => L.spela('forlust'), 350); break;
  }
}

/* ---------- loopen ---------- */
function storlek(){ G.storlek(lage === 'meny'); const a = innerWidth / innerHeight, b = $('byt'); b.style.left = (50 + .15 / Math.max(.75, a) * 1.25 * 50) + '%'; b.style.top = 'calc(' + 93.5 + '% - 2px)'; }
addEventListener('resize', storlek);
const fyll = $('fyll'), orm = document.querySelectorAll('#matare b'), mat = $('matare');
let forra = performance.now(), langsam = 0, kv = 1;
function steg(dt){
  tid += dt; let fara = 0;
  if (lage === 'spelar'){
    const vill = (ner.h - ner.v) * 3.4; if (vill) rv += (vill - rv) * Math.min(1, dt * 14); else if (!drag || !drag.dra) rv *= Math.exp(-dt * 5);
    if (!drag || !drag.dra) rot += rv * dt; if (Math.abs(spinn) > .02){ rot += spinn * 9 * dt; spinn *= Math.exp(-dt * 1.6); }
    G.gran.rotation.y = rot; sim.steg(dt); for (const h of sim.handelser.splice(0)) handelse(h);
    if (snurrtips > 0 && (snurrtips -= dt) <= 0) tips(matchMedia('(pointer:coarse)').matches ? 'Dra åt sidan för att snurra granen.' : 'Dra åt sidan eller använd piltangenterna för att snurra granen.', 5);
    sim.ormar.forEach((o, i) => { const u = o.besegrad ? 0 : o.kulor[0].s / o.stig.L; fara = Math.max(fara, u); orm[i].style.bottom = u * 100 + '%'; orm[i].style.opacity = o.besegrad ? 0 : 1; }); fyll.style.height = fara * 100 + '%'; mat.classList.toggle('fara', fara > .75); L.fara.v = Math.max(0, (fara - .4) / .6);
    siktat = mus && !(drag && drag.dra) ? G.sikta(sim, mus.x, mus.y, mus.tum) : null; G.visaRing(sim, siktat, tid); duk.style.cursor = drag && drag.dra ? 'grabbing' : siktat && !siktat.punkt ? 'pointer' : 'grab';
  } else if (lage === 'slut'){
    const f = slutTid; slutTid += dt; G.visaRing(sim, null); rot += dt * (sim.slut === 'vinst' ? 1.1 : .1); G.gran.rotation.y = rot; const m = sim.slut === 'vinst' ? 2.6 : 1.7;
    zoom += ((sim.slut === 'forlust' ? .55 : 0) - zoom) * Math.min(1, dt * 3);
    if (sim.slut === 'vinst' && Math.floor(slutTid * 7) !== Math.floor(f * 7) && slutTid < 3){ const p = G.stjarna.position.clone(); p.x += (Math.random() - .5) * 7; p.y -= Math.random() * 6; p.z += 3; G.smack(p, G.FARG[Math.random() * 6 | 0], 9, 4); }
    if (f < m && slutTid >= m) ruta(sim.slut);
  } else if (lage === 'meny'){ rot += dt * .22; G.gran.rotation.y = rot; }
  if (sim && visad !== sim.poang){ visad += Math.ceil((sim.poang - visad) * .2); $('poang').textContent = visad; }
  kropp.classList.toggle('slut', lage === 'slut');
  G.rita(sim, tid, lage === 'paus' ? 0 : dt, { fara, zoom, hand:lage === 'spelar' || lage === 'paus' });
}
function bild(nu){
  requestAnimationFrame(bild); const rd = (nu - forra) / 1000; forra = nu; steg(Math.max(.001, Math.min(.05, rd)));
  // Sänk upplösningen på långsamma enheter
  if (rd < .5){ langsam = langsam * .97 + rd * .03; if (langsam > .027 && kv > .5){ kv -= .15; langsam = .016; G.satKvalitet(kv, lage === 'meny'); } }
}
tillMeny();
window.glitterormen = { G, borja, steg, L, bana, get sim(){ return sim; }, get rot(){ return rot; }, set rot(v){ rot = v; }, sparat };
requestAnimationFrame(bild);
