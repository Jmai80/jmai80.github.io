import { bana } from './banor.js';
import { Sim } from './sim.js';
import { skapaScen } from './scen.js';
import * as L from './ljud.js';

const $ = id => document.getElementById(id), duk = $('duk'), kropp = document.body;
let sparat = { klar:{}, rek:{}, ljud:true };
try { sparat = { ...sparat, ...JSON.parse(localStorage.getItem('glitterormen') || '{}') }; } catch (e) {}
// Med ett valt namn (vem.js) sparas framstegen hos spelaren, och här bara ljudet
const lokalt = () => { try { const o = JSON.parse(localStorage.getItem('glitterormen')); return o && { klar:o.klar || {}, rek:o.rek || {}, ovad:!!o.ovad }; } catch (e) { return null; } };
const vem = window.VemSpelar?.enkel?.({ spel:'glitterormen', las:lokalt, har:d => Object.keys(d.klar || {}).length,
  beskriv:d => `${Object.keys(d.klar).length} av 24 luckor`,
  sammanfoga:(a, b) => ({ klar:VemSpelar.storst(a.klar, b.klar), rek:VemSpelar.storst(a.rek, b.rek), ovad:!!(a.ovad || b.ovad) }),
  satt:d => { sparat.klar = { ...d.klar }; sparat.rek = { ...d.rek }; sparat.ovad = !!d.ovad; if (lage === 'meny') kalender(); },
  knapp:b => { b.className = 'lapp'; document.querySelector('#meny nav').prepend(b); },
  tema:{ bg:'#0d2a33', ink:'#f8ead0', acc:'#ffc62e', paAcc:'#3b1a10', kort:'#1b414c', kant:'#c9ad7c', font:'Sansita,Georgia,serif', rund:'8px' } });
const spara = () => { try { const namn = vem?.spara({ klar:sparat.klar, rek:sparat.rek, ovad:!!sparat.ovad }); localStorage.setItem('glitterormen', JSON.stringify(namn ? { ...sparat, klar:{}, rek:{}, ovad:false, ...lokalt() } : sparat)); } catch (e) {} };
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
function tillMeny(){ lage = 'meny'; sim = ov = null; slackHjalp(); kropp.className = 'meny'; $('ruta').classList.remove('syns'); L.musik(false); G.ny(null); G.tandLampor(130); kalender(); storlek(); }
const forluster = {};     // den som har förlorat en lucka får en snällare orm nästa gång
function borja(n, ova){
  nr = n; sim = new Sim(bana(n, n === 1 && (ova || !sparat.ovad), (grov ? .5 : 0) + .15 * Math.min(3, forluster[n] || 0))); ov = sim.b.ovning ? { l:'', t:0 } : null; sim.halt = !!ov; lage = 'spelar'; $('hud').dataset.ov = ov ? 'kom' : ''; kropp.className = 'spelar'; $('ruta').classList.remove('syns'); $('svavar').innerHTML = ''; tanke = ljus = lucT = hintT = 0; rord = false; par = [];
  rot = -sim.ormar[0].stig.start - .5; rv = spinn = visad = zoom = sakta = 0; G.ny(sim); storlek(); siktat = null;
  $('lucka').textContent = `Lucka ${n}`; $('poang').textContent = 0; document.querySelector('.tva').hidden = !sim.b.dubbel; document.querySelector('.tva').style.display = sim.b.dubbel ? '' : 'none';
  L.musik(true); $('pek').className = ''; if (ov) ovSteg('kom'); else if (forluster[n] > 1) tips('Ormen är lite snällare den här gången.', 4); else tips(sim.b.tips || sim.b.namn, sim.b.tips ? 6 : 2);
}
let tipsT; function lapp(t, k){ const e = $('tips'); clearTimeout(tipsT); e.style.transition = 'none'; e.textContent = t; e.className = ''; void e.offsetWidth; e.style.transition = ''; e.className = k; }
function tips(t, s = 3){ lapp(t, 'syns'); tipsT = setTimeout(() => $('tips').classList.remove('syns'), s * 1000); }
function svav(t, p, k){ const [x, y] = G.px(p), b = document.createElement('b'); b.textContent = t; if (k) b.className = 'k'; const m = Math.min(innerWidth / 2, 16 + t.length * (k ? 11 : 9)); b.style.left = Math.max(m, Math.min(innerWidth - m, x)) + 'px'; b.style.top = Math.max(80, y) + 'px'; $('svavar').append(b); setTimeout(() => b.remove(), 1100); }

/* ---------- hjälpen: var kulan passar och åt vilket håll man ska snurra ---------- */
const grov = matchMedia('(pointer:coarse)').matches;
let par = [], tanke = 0, ljus = 0, lucT = 0, hintT = 0, rord = false;     // tanke = tid sedan senaste kastet
const drojer = () => ov ? .1 : nr <= 8 ? .25 : Math.min(2.2, .5 + (nr - 8) * .11);     // de första luckorna visar direkt, sedan får man leta en stund själv
const mittS = g => (g.kulor[0].s + g.kulor[g.kulor.length - 1].s) / 2, iBild = g => { const s = mittS(g); if (G.synlig(g.orm, s) < .32) return false; const x = G.px(G.varld(g.orm, s))[0]; return x > 26 && x < innerWidth - 26; };
const framst = L => L.reduce((b, g) => !b || Math.abs(G.vinkel(g.orm, mittS(g))) < Math.abs(G.vinkel(b.orm, mittS(b))) ? g : b, null);
function slackHjalp(){ G.visaPar([], 0, tid); for (const k of ['v','h','byt']) $(k).classList.remove('puls'); $('pek').className = ''; }
function hjalp(dt){
  tanke += dt; par = sim.par(sim.nu); const annan = !par.length && sim.par(sim.nasta).length > 0, ensam = !par.length && !annan && !sim.nu.sort && nr <= 6, pa = tanke > drojer() && sim.vila <= 0 && (!ov || ov.l !== 'kom');
  ljus += ((pa ? ensam ? .4 : 1 : 0) - ljus) * (1 - Math.exp(-dt * 7)); G.visaPar(ensam ? sim.par(sim.nu, 1) : par, ljus, tid);
  const syns = par.some(iBild), g = syns ? null : framst(par), hall = g ? (G.vinkel(g.orm, mittS(g)) > 0 ? 'v' : 'h') : '', visa = pa && !(drag && drag.dra) && (!ov || ov.l !== 'kasta');
  for (const k of ['v','h']) $(k).classList.toggle('puls', visa && hall === k); $('byt').classList.toggle('puls', visa && annan && (!ov || ov.l === 'byt'));
  if (!ov && (hintT -= dt) < 0 && tanke > 8){ hintT = 13; tips(par.length ? syns ? 'Tryck på kulorna som lyser.' : 'Snurra åt pilen som blinkar.' : annan ? 'Byt till den lilla kulan, den passar.' : sim.nu.sort === 'bomb' ? 'Smällkulan spränger allt i närheten. Kasta!' : 'Kasta intill en kula i samma färg.', 4.5); }
}

/* ---------- övningen i lucka 1: varje steg väntar tills spelaren har gjort det ---------- */
let ov = null;
const TRYCK = grov ? 'Tryck' : 'Klicka';
const SAG = {
  kom:'Ormen vill äta upp stjärnan!', kasta:`Du har en gul kula. ${TRYCK} på de två gula!`, klart1:'Smack! Tre lika smäller.',
  snurra:`De röda är bakom granen. ${grov ? 'Dra åt sidan!' : 'Dra åt sidan eller använd piltangenterna!'}`, kasta2:`Där är de! ${TRYCK} på dem.`, klart2:'Snyggt!',
  byt:'Den blå passar inte. Byt till den lilla gula!', kasta3:`Nu passar den! ${TRYCK} på de gula.`, klart3:'Nu kan du allt!',
};
const sag = t => lapp(t, 'syns prat');
function ovSteg(l){ ov.l = l; ov.t = ov.fel = ov.kast = ov.bort = 0; $('hud').dataset.ov = l; sag(SAG[l]); }
function ovSlut(){ if (!ov) return; ov = null; sparat.ovad = true; spara(); sim.halt = false; sim.given = []; tanke = 0; $('hud').dataset.ov = ''; $('pek').className = ''; tips('Nu kryper ormen. Smäll alla kulor innan den når stjärnan!', 5); }
$('ova').onclick = () => { L.starta(); L.spela('lucka'); borja(1, true); };
$('hoppa').onclick = () => { L.starta(); L.spela('knapp'); ovSlut(); };
const farSnurra = () => !ov || !['kom','kasta','klart1'].includes(ov.l);
function pek(typ, x, y, ned){ const p = $('pek'); p.className = 'syns ' + typ + (ov.fel ? ' mer' : ''); p.style.transform = `translate(${x}px,${y}px)` + (ned ? ' rotate(180deg)' : ''); }
function pekaPa(g){ const a = G.px(G.varld(g.orm, g.kulor[0].s)), b = G.px(G.varld(g.orm, g.kulor[g.kulor.length - 1].s)); pek('tryck', (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }
function stegOv(dt){
  ov.t += dt; const g = framst(sim.par(sim.nu)), a = g ? G.vinkel(g.orm, mittS(g)) : 0, dolj = () => { $('pek').className = ''; };
  switch (ov.l){
    case 'kom': dolj(); if (!sim.ormar[0].intro && ov.t > 3.6) ovSteg('kasta'); break;
    case 'kasta': if (!g || ov.kast) return dolj(); rot += Math.atan2(Math.sin(-.12 - a), Math.cos(-.12 - a)) * (1 - Math.exp(-dt * 3)); ov.t > .7 ? pekaPa(g) : dolj(); break;
    case 'kasta2': case 'kasta3': if (!g || ov.kast) return dolj(); if (iBild(g) && Math.abs(a) < 1){ if (ov.bort > .5) sag(SAG[ov.l]); ov.bort = 0; if (!(drag && drag.dra) && !ner.v && !ner.h) rot += (Math.sign(a) * .5 * Math.min(1, Math.abs(a) / .5) - a) * (1 - Math.exp(-dt * 2.5)); pekaPa(g); }
      else { const f = ov.bort; ov.bort += dt; if (f <= .5 && ov.bort > .5) sag(ov.l === 'kasta2' ? 'De röda försvann bakom granen. Snurra tillbaka!' : 'De gula är bakom granen. Snurra fram dem!'); drag && drag.dra ? dolj() : svep(a); } break;
    case 'snurra': if (!g) return; if (iBild(g) && Math.abs(a) < .8){ rv *= .15; ovSteg('kasta2'); } else drag && drag.dra ? dolj() : svep(a); break;
    case 'byt': { const r = $('byt').getBoundingClientRect(); pek('tryck', r.left + r.width / 2, r.top + 16, true); break; }
    default: dolj(); if (ov.t > (ov.l === 'klart3' ? 1.6 : 1.5)){ if (ov.l === 'klart1') ovSteg('snurra'); else if (ov.l === 'klart2') ovSteg('byt'); else ovSlut(); }
  }
}
function svep(a){ pek(a > 0 ? 'svep v' : 'svep h', innerWidth / 2, innerHeight * .60); }
function ovFel(){ ov.fel++; L.spela('miss'); if (ov.l === 'snurra') sag(grov ? 'Håll fingret på granen och dra åt sidan.' : 'Håll nere musknappen och dra åt sidan.'); else if (ov.l === 'byt') sag(`${TRYCK} på den lilla kulan där handen pekar.`); else if (ov.l.startsWith('kasta') && !ov.bort) sag(`Nästan! ${TRYCK} där handen pekar.`); }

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
$('paus').onclick = pausa; $('om').onclick = () => { L.starta(); borja(nr, !!ov); }; $('till').onclick = tillMeny;
$('ljud').onclick = () => { sparat.ljud = !sparat.ljud; L.starta(); L.satt(sparat.ljud); spara(); kalender(); L.spela('knapp'); };
document.addEventListener('visibilitychange', () => { if (document.hidden) pausa(); L.vila(document.hidden); });

/* ---------- styrning ---------- */
let drag = null, siktat = null, mus = null; const ner = { v:0, h:0 };
const perRad = () => Math.max(Math.min(innerWidth, innerHeight * .62) * .36, G.perMeter * 2.2);   // bildpunkter per radian, så att granen följer fingret
duk.addEventListener('pointerdown', e => { L.starta(); if (lage !== 'spelar' || drag) return; drag = { id:e.pointerId, x:e.clientX, y:e.clientY, x0:e.clientX, y0:e.clientY, dra:false, tum:e.pointerType !== 'mouse', t:performance.now() }; try { duk.setPointerCapture(e.pointerId); } catch (_) {} if (drag.tum) mus = { x:e.clientX, y:e.clientY, tum:true }; });
duk.addEventListener('pointermove', e => {
  if (e.pointerType === 'mouse') mus = { x:e.clientX, y:e.clientY };
  if (!drag || e.pointerId !== drag.id) return;
  if (!drag.dra && Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) > (drag.tum ? 14 : 7)){ drag.dra = true; drag.x = e.clientX; drag.t = performance.now(); if (drag.tum) mus = null; rord = true; }
  if (drag.dra && farSnurra()){ const d = (e.clientX - drag.x) / perRad(), nu = performance.now(), dt = Math.max(4, nu - drag.t) / 1000; rot += d; rv = rv * .5 + (d / dt) * .5; drag.x = e.clientX; drag.t = nu; }
});
const slapp = e => { if (!drag || e.pointerId !== drag.id) return; const d = drag; drag = null; if (d.tum) mus = null; if (e.type === 'pointercancel' || lage !== 'spelar') return; if (!d.dra) kasta(e.clientX, e.clientY, d.tum); else { if (performance.now() - d.t > 80) rv = 0; rv = Math.max(-9, Math.min(9, rv)); } };
duk.addEventListener('pointerup', slapp); duk.addEventListener('pointercancel', slapp); duk.addEventListener('contextmenu', e => { e.preventDefault(); byt(); });
duk.addEventListener('wheel', e => { e.preventDefault(); if (lage === 'spelar' && farSnurra()) rv += Math.max(-1.5, Math.min(1.5, (e.deltaY || e.deltaX) * .012)); }, { passive:false });
function kasta(x, y, tum){
  if (ov && ov.kast) return; if (ov && !ov.l.startsWith('kasta')){ if (['snurra','byt'].includes(ov.l)) ovFel(); return; }
  const m = G.sikta(sim, x, y, tum || !!ov, par); if (ov && !(m.orm && par.some(g => g.kulor.some(k => k.id === m.id)))) return ovFel();
  const k = sim.kasta(m); if (k){ G.kasta(k); tanke = ljus = 0; rord = true; if (ov) ov.kast = 1; }
}
function byt(){ if (lage !== 'spelar' || ov && ov.l !== 'byt') return; sim.byt(); L.spela('knapp'); tanke = 0; if (ov) ovSteg('kasta3'); }
$('byt').addEventListener('pointerdown', e => { e.preventDefault(); L.starta(); byt(); }); $('byt').addEventListener('click', e => { if (e.detail === 0) byt(); });
for (const s of ['v','h']){ const b = $(s), f = v => e => { e.preventDefault(); ner[s] = v; b.classList.toggle('ner', !!v); if (v) rord = true; }; b.addEventListener('pointerdown', f(1)); for (const n of ['pointerup','pointerleave','pointercancel']) b.addEventListener(n, f(0)); b.addEventListener('contextmenu', e => e.preventDefault()); }
const TANG = { ArrowLeft:'v', a:'v', ArrowRight:'h', d:'h' };
addEventListener('keydown', e => { const k = e.key.length === 1 ? e.key.toLowerCase() : e.key; if (lage === 'spelar' && TANG[k]){ ner[TANG[k]] = 1; rord = true; e.preventDefault(); } if (e.repeat) return; if (lage === 'spelar' && (k === ' ' || k === 'ArrowUp')){ e.preventDefault(); byt(); } if (k === 'Escape' || k === 'p') lage === 'paus' ? fortsatt() : pausa(); });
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
      if (ov && ov.l.startsWith('kasta')) ovSteg(ov.l === 'kasta' ? 'klart1' : ov.l === 'kasta2' ? 'klart2' : 'klart3');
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
    case 'forlust': forluster[nr] = (forluster[nr] || 0) + 1; lage = 'slut'; slutTid = 0; L.musik(false); L.spela('ater'); { const p = G.stjarna.position.clone(); G.smack(p, '#ffc62e', 50, 6); G.blixt(p, '#ffd76a', 8); G.stjarna.visible = false; } setTimeout(() => L.spela('forlust'), 350); break;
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
    lucT += dt; const vill = farSnurra() ? (ner.h - ner.v) * 3.4 : 0; if (vill) rv += (vill - rv) * Math.min(1, dt * 14); else if (!drag || !drag.dra) rv *= Math.exp(-dt * 5);
    if (!drag || !drag.dra) rot += rv * dt; if (Math.abs(spinn) > .02){ rot += spinn * 9 * dt; spinn *= Math.exp(-dt * 1.6); }
    // Granen följer med ormen in, så att man börjar mitt framför den
    { const o = sim.ormar[0]; if (o.intro && !rord){ const a = G.vinkel(o, Math.max(.2, o.kulor[0].s - 3)); rot += Math.atan2(Math.sin(-a), Math.cos(-a)) * (1 - Math.exp(-dt * 5)); } }
    G.gran.rotation.y = rot; sim.steg(dt); for (const h of sim.handelser.splice(0)) handelse(h);
    if (lage === 'spelar'){ hjalp(dt); if (ov) stegOv(dt); }
    sim.ormar.forEach((o, i) => { const u = o.besegrad ? 0 : o.kulor[0].s / o.stig.L; fara = Math.max(fara, u); orm[i].style.bottom = u * 100 + '%'; orm[i].style.opacity = o.besegrad ? 0 : 1; }); fyll.style.height = fara * 100 + '%'; mat.classList.toggle('fara', fara > .75); L.fara.v = Math.max(0, (fara - .4) / .6);
    siktat = mus && !(drag && drag.dra) && (!ov || ov.l.startsWith('kasta')) ? G.sikta(sim, mus.x, mus.y, mus.tum || !!ov, par) : null; if (siktat) siktat.tum = mus.tum; G.visaRing(sim, siktat, tid); duk.style.cursor = drag && drag.dra ? 'grabbing' : siktat && !siktat.punkt ? 'pointer' : 'grab';
  } else if (lage === 'slut'){
    slackHjalp();
    const f = slutTid; slutTid += dt; G.visaRing(sim, null); rot += dt * (sim.slut === 'vinst' ? 1.1 : .1); G.gran.rotation.y = rot; const m = sim.slut === 'vinst' ? 2.6 : 1.7;
    zoom += ((sim.slut === 'forlust' ? .55 : 0) - zoom) * Math.min(1, dt * 3);
    if (sim.slut === 'vinst' && Math.floor(slutTid * 7) !== Math.floor(f * 7) && slutTid < 3){ const p = G.stjarna.position.clone(); p.x += (Math.random() - .5) * 7; p.y -= Math.random() * 6; p.z += 3; G.smack(p, G.FARG[Math.random() * 6 | 0], 9, 4); }
    if (f < m && slutTid >= m) ruta(sim.slut);
  } else if (lage === 'meny'){ rot += dt * .22; G.gran.rotation.y = rot; }
  if (sim && visad !== sim.poang){ visad += Math.ceil((sim.poang - visad) * .2); $('poang').textContent = visad; }
  kropp.classList.toggle('slut', lage === 'slut');
  G.rita(sim, tid, lage === 'paus' ? 0 : dt, { fara, zoom, hand:lage === 'spelar' || lage === 'paus', nara:(lage === 'spelar' || lage === 'paus') && lucT > (ov ? 3 : 1.8), utanNasta:!!ov && ['kom','kasta','klart1','snurra','kasta2','klart2'].includes(ov.l) });
}
function bild(nu){
  requestAnimationFrame(bild); const rd = (nu - forra) / 1000; forra = nu; steg(Math.max(.001, Math.min(.05, rd)));
  // Sänk upplösningen på långsamma enheter
  if (rd < .5){ langsam = langsam * .97 + rd * .03; if (langsam > .027 && kv > .5){ kv -= .15; langsam = .016; G.satKvalitet(kv, lage === 'meny'); } }
}
tillMeny();
window.glitterormen = { G, borja, steg, L, bana, get sim(){ return sim; }, get rot(){ return rot; }, set rot(v){ rot = v; }, sparat };
requestAnimationFrame(bild);
vem?.valj();
