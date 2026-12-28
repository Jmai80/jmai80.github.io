// Morris Bear Soup: håller ihop allt. Startskärm, omgångar, ljud, sparning och paus.
import { BANOR, ORDNING } from './banor.js';
import { VB, VH, T } from './rutor.js';
import { skapaVarld, steg } from './sim.js';
import { laddaSprajtar, ritaVarld, ritaHud, forbered } from './rita.js';
import { Partiklar } from './partiklar.js';
import { Ljud } from './ljud.js';
import { Styr } from './styr.js';
import { Skarm } from './skarm.js';
import { ritaTitel, ritaSaga, SAGA, ritaKort, ritaSlutkort, ritaPaus, ritaFynd, ritaFinal, ritaHjalp, ritaSvep, ritaToppkort } from './scener.js';
import { Topplista, tal, finns, satSpelare } from './topp.js';
import { PAL, duk as nyDuk } from './pixlar.js';

const $ = id => document.getElementById(id), skarm = $('duk'), ut = skarm.getContext('2d', { alpha: false }), buf = nyDuk(VB, VH), g = buf.getContext('2d', { alpha: false }); g.imageSmoothingEnabled = false;
laddaSprajtar();
const ljud = new Ljud(), part = new Partiklar();

/* ---------- sparat ---------- */
const NYCKEL = 'morrisbearsoup'; let spar = { hogst: 0, rekord: 0, klarat: false, ljud: true, sett: false };
try { spar = { ...spar, ...JSON.parse(localStorage.getItem(NYCKEL) || '{}') }; } catch (e) {}
// Med ett valt namn (vem.js) sparas framstegen hos spelaren, och här bara ljud och tips
const lokalt = () => { try { const o = JSON.parse(localStorage.getItem(NYCKEL)); return o && { hogst: o.hogst || 0, rekord: o.rekord || 0, klarat: !!o.klarat }; } catch (e) { return null; } };
const vem = window.VemSpelar?.enkel?.({ spel: 'morris-bear-soup', las: lokalt, har: d => d.hogst || d.rekord,
  beskriv: d => d.klarat ? 'Har räddat soppan' : `Bana ${ORDNING[Math.min(d.hogst || 0, ORDNING.length - 1)]}`,
  sammanfoga: (a, b) => ({ hogst: Math.max(a.hogst || 0, b.hogst || 0), rekord: Math.max(a.rekord || 0, b.rekord || 0), klarat: !!(a.klarat || b.klarat) }),
  satt: (d, bytt) => { Object.assign(spar, { hogst: 0, rekord: 0, klarat: false }, d); if (bytt) { satSpelare(vem.namn); stark = false; } if (scen === 'titel') { valdBana = Math.min(spar.hogst, ORDNING.length - 1); byt('titel'); } },
  knapp: b => $('uppe').prepend(b), kort: true,
  tema: { bg: '#1a1220', ink: '#fff4dc', acc: '#ffd23f', paAcc: '#1a1220', kort: '#35273f', kant: '#6d5480', font: 'system-ui,sans-serif', rund: '10px' } });
const spara = () => { try { const namn = vem?.spara({ hogst: spar.hogst, rekord: spar.rekord, klarat: spar.klarat }); localStorage.setItem(NYCKEL, JSON.stringify(namn ? { ...spar, hogst: 0, rekord: 0, klarat: false, ...lokalt() } : spar)); } catch (e) {} };

/* ---------- läget ---------- */
const prov = { fro: 0, inmat: null }; // används bara av testerna
let scen = 'titel', f = 0, W = null, S = null, hit = [], vald = 0, valdBana = Math.min(spar.hogst, ORDNING.length - 1), stark = false, iris = null, latnu = null, efter = null, nytt = false;
const styr = new Styr({ pad: $('pad'), vakna: () => ljud.start(), tryck });
const sag = t => { $('sag').textContent = t; };
const spelare = () => S.l[S.tur];
const skarmen = new Skarm({ andrad: () => storlek(), upp: () => { kortf = 0; pausa(); ritaKortet(); sag('Svep uppåt så försvinner webbläsarens menyer.'); }, ner: () => { sist = 0; storlek(); }, fri: () => scen !== 'spel' }); let kortf = 0;
let nyssTid; // knappar som just dykt upp ska inte råka ta emot samma tryck
function byt(s) { if (scen === 'topp' && s !== 'topp') topp.stang(); scen = s; f = 0; vald = 0; hit = []; document.body.dataset.scen = s; document.body.classList.add('nyss'); clearTimeout(nyssTid); nyssTid = setTimeout(() => document.body.classList.remove('nyss'), 380); }
let menyNu = '';
function ritaMeny() { // stora knappar under bilden när telefonen hålls på höjden
  if (!styr.pek || !document.body.classList.contains('hojd') || scen === 'spel' || scen === 'topp') return; const klar = !(scen === 'titel' && f < 100) && !(scen === 'slut' && f < 40), M = klar ? menyn() : null;
  const r = M || (['saga', 'hjalp', 'final', 'fynd', 'kort', 'slut'].includes(scen) ? [{ text: scen === 'saga' ? 'Hoppa över' : scen === 'hjalp' ? 'Tillbaka' : 'Vidare', val: null }] : []), id = scen + JSON.stringify(r); if (id === menyNu) return; menyNu = id; const n = $('meny'); n.textContent = '';
  const kn = (t, fn, k = '') => { const b = document.createElement('button'); b.textContent = t; b.className = k; b.onclick = fn; return b; };
  for (const q of r) { const d = document.createElement('div'); if (q.val === 'bana') d.append(kn('‹', () => { vald = M.indexOf(q); tryck('v'); }, 'pil'), kn('Bana ' + ORDNING[valdBana], () => valj('bana'), 'vald'), kn('›', () => { vald = M.indexOf(q); tryck('h'); }, 'pil')); else d.append(kn(q.text, () => q.val ? valj(q.val) : tryck('ok'))); n.append(d); }
  if (scen === 'titel' && M) { const p = document.createElement('p'); p.textContent = 'Vrid telefonen så blir bilden större.'; n.append(p); }
}
function lat(n, sedan) { if (latnu === n && !sedan) return; latnu = n; ljud.spela(n, sedan); }

function titelrader() {
  const r = [{ text: '1 spelare', val: 'en' }, { text: '2 spelare', val: 'tva' }]; if (spar.hogst > 0) r.unshift({ text: `Bana < ${ORDNING[valdBana]} >`, val: 'bana' });
  if (spar.klarat) r.push({ text: 'Soppa: ' + (stark ? 'extra stark' : 'mild'), val: 'stark' }); if (harTopp) r.push({ text: 'Topplista', val: 'topp' }); r.push({ text: 'Så spelar du', val: 'hjalp' }); if (!harTopp) r.push({ text: 'Ljud: ' + (spar.ljud ? 'på' : 'av'), val: 'ljud' }); return r;
}
// topplistan visas först när databasen har svarat att den finns
let harTopp = false; finns().then(v => { const rad = scen === 'titel' && titelrader()[vald]; harTopp = v; if (rad) vald = Math.max(0, titelrader().findIndex(r => r.val === rad.val)); });
const pausrader = () => [{ text: 'Fortsätt', val: 'fortsatt' }, { text: 'Ljud: ' + (spar.ljud ? 'på' : 'av'), val: 'ljud' }, { text: 'Börja om banan', val: 'omigen' }, { text: 'Avsluta', val: 'avsluta' }];
const andra = () => S.antal > 1 && !S.l[1 - S.tur].over ? S.l[1 - S.tur] : null; // den andra spelaren, om hen har liv kvar
const vidarerad = () => ({ text: andra() ? andra().namn + ' fortsätter' : 'Till menyn', val: 'meny' });
const slutrader = () => [{ text: 'Försök igen från ' + S.slutbana, val: 'igen' }, vidarerad()];
const farSpara = p => harTopp && p.poang > 0 && !p.visad;
const menyn = () => scen === 'titel' ? titelrader() : scen === 'paus' ? pausrader() : scen === 'slut' && !farSpara(spelare()) ? slutrader() : null;

// klarade och rutor (spelade bildrutor) följer med till topplistan, visad = spelaren har redan fått spara
const nySpelare = (i, bana) => ({ namn: i ? 'Doris' : 'Morris', doris: !!i, liv: 5, poang: 0, bar: 0, stor: 0, bana, kontroll: null, over: false, klarat: false, klarade: 0, rutor: 0, visad: false, sparad: false });
function nySpelomgang(antal, bana) {
  S = { antal, tur: 0, stark, l: [] }; for (let i = 0; i < antal; i++) S.l.push(nySpelare(i, bana));
  if (bana === '1-1' && !stark) { byt('saga'); lat('titel'); } else kort();
}
function kort() { const p = spelare(), b = BANOR[p.bana]; lat(null); byt('kort'); S.kort = { id: p.bana, namn: b.namn, liv: p.liv, doris: p.doris, stor: p.stor, spelare: S.antal > 1 ? p.namn + ' tur' : '', nyVarld: b.nr === 1 && !p.kontroll }; sag(`${p.namn}, värld ${p.bana}, ${b.namn}. ${p.liv} liv.`); }
function borja() {
  const p = spelare(), b = BANOR[p.bana]; W = skapaVarld(b, { stor: p.stor, bar: p.bar, kontroll: p.kontroll, svar: S.stark, fro: prov.fro || (Math.random() * 1e9) | 0 }); W.skylttext = skyltar; part.l.length = 0; ljud.fart = 1; forbered(W.R.d); byt('spel'); iris = { r: 0, mal: 270 }; musik(true);
}
const TEMALAT = { kallare: 'titel', stuga: 'titel', moln: 'titel', vatten: 'vatten', isgrotta: 'under' };
function musik(tvinga) { if (!W || W.p.lage === 'dod') return; const n = W.p.stjarna > 100 ? 'stjarna' : W.boss === 1 ? 'boss' : W.boss === 2 ? null : W.ri > 0 ? TEMALAT[W.R.d.tema] || W.bana.musik : W.bana.musik; if (['klocka', 'gar', 'inne', 'seger'].includes(W.p.lage)) return; if (tvinga || n !== latnu) lat(n); }
const skyltar = s => (styr.pek ? { GA: ['Vänster tumme går.', 'Håll kvar för att springa!'], HOPP: ['Tryck Hopp.', 'Håll kvar för att hoppa högt.', 'Spring först så hoppar du längre.'], STUDS: ['Hoppa på klumparna!', 'Slå på burkarna underifrån.'], TAGGAR: ['Igelkottar har taggar.', 'Dem hoppar man inte på.'] } : { GA: ['Pilarna går.', 'Håll X eller skift för att springa.'], HOPP: ['Hoppa med Z eller mellanslag.', 'Håll kvar för att hoppa högt.', 'Spring först så hoppar du längre.'], STUDS: ['Hoppa på klumparna!', 'Slå på burkarna underifrån.'], TAGGAR: ['Igelkottar har taggar.', 'Dem hoppar man inte på.'] })[s] || [s];

const topp = new Topplista({ ORDNING, sag });
function oppnaTopp(v) { byt('topp'); toppRubrik = v.rubrik; topp.oppna(v); }
const radknapp = r => ({ text: r.text, gor: () => valj(r.val) });
function sparaTopp(p, rubrik, knappar) { // namnrutan efter en omgång
  p.visad = true; const rad = p.sparad || p.poang < 1 ? null : { poang: p.poang, bana: ORDNING.indexOf(p.bana) + 1, klarade: Math.min(16, p.klarade), klarat: !!p.klarat, stark: S.stark, sekunder: Math.max(1, Math.round(p.rutor / 60)) };
  oppnaTopp({ rubrik, text: `${S.antal > 1 ? p.namn : 'Du'} fick ${tal(p.poang)} poäng.`, rad, knappar, plats: p.doris ? 1 : 0, sparad: () => { p.sparad = true; } });
}
let toppRubrik = '';
const slutTopp = () => sparaTopp(spelare(), 'Soppan är slut', slutrader().map(radknapp));
function avslutaTopp() { // båda spelarna får spara när man avslutar i pausen
  const p = S.l.find(farSpara); if (!p) return hem();
  sparaTopp(p, 'Bra kämpat!', []); topp.knappar([{ text: S.l.some(farSpara) ? 'Vidare' : 'Till menyn', gor: avslutaTopp }]);
}
function nyttRekord(n) { if (n > spar.rekord) { spar.rekord = n; spara(); return true; } return false; }
// n = hur många av poängen på banan som får räknas
function hamta(p, n = W.poang) { p.poang += n; W.poang = 0; p.rutor += W.f; W.f = 0; p.bar = W.bar; p.liv = Math.min(99, p.liv + W.livPlus); W.livPlus = 0; }
function banaKlar(typ, till) {
  const p = spelare(), i = ORDNING.indexOf(p.bana), boss = typ === 'klar' && W.slut.boss; hamta(p); if (typ === 'klar') p.klarade++; p.stor = W.p.stor; p.kontroll = null; const v = +p.bana[0];
  const n = typ === 'genvag' ? ORDNING.indexOf(till) : i + 1; if (n < ORDNING.length) { spar.hogst = Math.max(spar.hogst, n); valdBana = spar.hogst; p.bana = ORDNING[n]; spara(); }
  if (boss && v === 4) { spar.klarat = true; spara(); nytt = nyttRekord(p.poang); p.klarat = p.over = true; byt('final'); lat('final'); return; }
  if (boss) { byt('fynd'); S.fynd = v; lat('titel'); } else kort();
}
function dog() {
  // Dör man räknas poängen fram till lägerelden, så att det inte lönar sig att dö och samla om. Sista livet räknas allt.
  const p = spelare(); hamta(p, p.liv + W.livPlus <= 1 ? W.poang : W.kontroll && W.kontroll !== p.kontroll ? W.kontroll.poang : 0); p.stor = 0; p.kontroll = W.kontroll; p.liv--; const n = S.antal > 1 ? S.l[1 - S.tur] : null;
  if (p.liv <= 0) { p.over = true; S.slutbana = p.bana; nytt = nyttRekord(p.poang); byt('slut'); lat('slut'); sag('Soppan är slut. Poäng ' + p.poang); return; }
  if (n && !n.over) S.tur = 1 - S.tur; kort();
}

/* ---------- knapptryck i menyer ---------- */
function valj(v, dx) {
  ljud.fx_('valj'); if (['en', 'tva', 'bana', 'igen'].includes(v)) skarmen.vidStart(); if (v === 'en') nySpelomgang(1, '1-1'); else if (v === 'tva') nySpelomgang(2, '1-1'); else if (v === 'bana') nySpelomgang(1, ORDNING[valdBana]); else if (v === 'hjalp') byt('hjalp'); else if (v === 'topp') oppnaTopp({ rubrik: 'Topplista', rad: null, alla: true, knappar: [{ text: 'Tillbaka', gor: tillTitel }] }); else if (v === 'ljud') vaxlaLjud(); else if (v === 'stark') stark = !stark;
  else if (v === 'fortsatt') { fortsatt(); } else if (v === 'omigen') { hamta(spelare(), 0); spelare().kontroll = null; W.kontroll = null; ljud.mus && (ljud.mus.gain.value = .5); if (spelare().liv > 1) { dog(); } else kort(); } else if (v === 'avsluta') { const p = spelare(); hamta(p); nyttRekord(p.poang); ljud.mus && (ljud.mus.gain.value = .5); lat('titel'); avslutaTopp(); }
  else if (v === 'igen') { S.l[S.tur] = nySpelare(S.tur, S.slutbana); kort(); } else if (v === 'meny') { if (andra()) { S.tur = 1 - S.tur; kort(); } else hem(); }
}
function tillTitel() { byt('titel'); f = 100; lat('titel'); }
function hem() { W = null; byt('titel'); f = 100; lat('titel'); }
function vaxlaLjud() { spar.ljud = !spar.ljud; ljud.tyst(spar.ljud); spara(); knapptext(); }
function knapptext() { $('ljud').textContent = spar.ljud ? 'Ljud på' : 'Ljud av'; $('ljud').setAttribute('aria-pressed', spar.ljud); }
function pausa() { if (scen !== 'spel' || W.p.lage === 'dod') return; byt('paus'); ljud.fx_('paus'); if (ljud.mus) ljud.mus.gain.value = .14; sag('Kaffepaus'); }
function fortsatt() { byt('spel'); if (ljud.mus) ljud.mus.gain.value = .5; sist = 0; }
function tryck(k) {
  if (skarmen.synligt) { if (['ok', 'hopp', 'paus'].includes(k)) $('svepnej').click(); return; }
  if (k === 'ljud') return vaxlaLjud(); if (k === 'helskarm') return helskarm();
  const M = menyn(), ok = k === 'ok' || k === 'hopp';
  if (scen === 'spel') { if (k === 'paus' || k === 'ok') pausa(); return; }
  if (scen === 'paus' && k === 'paus') return fortsatt();
  if (scen === 'topp') { if (!topp.redo()) return; if (k === 'paus') topp.bort(); else if (ok) topp.tryck(); else if (k === 'h' || k === 'ner') topp.flytta(1, k === 'ner'); else if (k === 'v' || k === 'upp') topp.flytta(-1, k === 'upp'); return; }
  if (M) {
    if (scen === 'titel' && f < 100) { f = 100; return; } if (scen === 'slut' && f < 40) return;
    if (k === 'ner' || k === 'upp') { vald = (vald + (k === 'ner' ? 1 : M.length - 1)) % M.length; ljud.fx_('meny'); sag(menyn()[vald].text); }
    else if ((k === 'h' || k === 'v') && M[vald].val === 'bana') { valdBana = Math.max(0, Math.min(spar.hogst, valdBana + (k === 'h' ? 1 : -1))); ljud.fx_('meny'); sag('Bana ' + ORDNING[valdBana]); }
    else if ((k === 'h' || k === 'v') && ['ljud', 'stark'].includes(M[vald].val) || ok) valj(M[vald].val); return;
  }
  if (!(ok || k === 'paus' || k === 'spring')) return;
  if (scen === 'slut') { if (f >= 40) slutTopp(); return; }
  if (scen === 'saga' && f > 12) { kort(); } else if (scen === 'kort' && f > 24) borja(); else if (scen === 'hjalp') { byt('titel'); f = 100; } else if (scen === 'fynd' && f > 70) kort(); else if (scen === 'final' && f > 470) { if (farSpara(spelare())) sparaTopp(spelare(), 'Tack för maten!', [radknapp(vidarerad())]); else valj('meny'); } else if (scen === 'final' && f < 420) f = 420;
}
// Mus: direkt. Finger: först när det lyfts, så att ett svep över menyn inte råkar välja något.
let finger = null;
skarm.addEventListener('pointerdown', e => { ljud.start(); if (e.pointerType === 'mouse') klick(e); else finger = { id: e.pointerId, x: e.clientX, y: e.clientY }; });
skarm.addEventListener('pointerup', e => { const q = finger; finger = null; if (q && q.id === e.pointerId && Math.hypot(e.clientX - q.x, e.clientY - q.y) < 14) klick(e); }); skarm.addEventListener('pointercancel', () => { finger = null; });
function klick(e) {
  const r = skarm.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * VB, y = (e.clientY - r.top) / r.height * VH, M = menyn();
  if (scen === 'spel' || scen === 'topp') return; if (M && !(scen === 'titel' && f < 100)) { const q = hit.find(q => x >= q.x && x < q.x + q.w && y >= q.y && y < q.y + q.h); if (!q) return; vald = q.i; const v = M[q.i].val; if (v === 'bana') { const u = (x - q.x) / q.w; if (u < .42) return tryck('v'); if (u > .8) return tryck('h'); } valj(v); } else tryck('ok');
}
skarm.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || !menyn()) return; const r = skarm.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * VB, y = (e.clientY - r.top) / r.height * VH, q = hit.find(q => x >= q.x && x < q.x + q.w && y >= q.y && y < q.y + q.h); if (q) vald = q.i; skarm.style.cursor = q ? 'pointer' : ''; });

/* ---------- händelser från spelet blir ljud och gnistor ---------- */
const BARF = { 1: ['#4866c9', '#8ea6ee'], 2: ['#ef8b2c', '#ffd9a0'], 3: ['#f3b03a', '#ffe596'], 4: ['#d8372f', '#f79a90'] }, VIT = ['#ffffff', '#fff0a0'];
function handelse(e) {
  const { t, x, y, d } = e, v = W.bana.varld; if (!['poang', 'burkbar', 'landa', 'rum', 'klocka', 'klar', 'dod', 'stjarna', 'stjarnslut', 'bossklar', 'damm', 'skatt', 'brattom'].includes(t)) ljud.fx_(t, d);
  switch (t) {
    case 'poang': part.siffra(x + 8, y - 8, d); break;
    case 'liv': part.siffra(x + 8, y - 18, '+1 liv', '#b2f0a0'); break;
    case 'bar': part.skur(x + 8, y + 8, 5, BARF[v], 1.2, .08, 16, 2); break;
    case 'burkbar': part.ny({ x: x + 5, y: y + 4, vy: -2.4, g: .16, liv: 26, f: BARF[v][0], s: 6 }); break;
    case 'kross': part.skur(x + 8, y + 8, 12, ['#e8c27a', '#c08f4a', '#fff0a0', '#8a5230'], 2.4, .16, 34, 4); break;
    case 'hopp': if (W.p.mark || 1) part.puff(x + 6, y, 2, '#fffaf0', 3); break;
    case 'landa': part.puff(x, y, 3, '#fffaf0', 3); break;
    case 'stampa': part.skur(x, y, 7, VIT, 1.8, .1, 16, 2); break;
    case 'traff': case 'spark': part.skur(x, y, 8, VIT, 2, .1, 18, 2); break;
    case 'fynd': part.skur(x + 8, y, 8, VIT, 1.5, .05, 22, 2); break;
    case 'vaxer': part.skur(x + 6, y + 12, 16, ['#fff0a0', '#f9cb3c', '#ffffff'], 2.2, .03, 30, 3); break;
    case 'stjarna': part.skur(x + 6, y + 8, 20, ['#fff0a0', '#f9cb3c', '#ffffff'], 2.6, .02, 36, 3); ljud.fx_('fynd'); break;
    case 'grotplask': case 'splatt': part.skur(x, y, 12, ['#fff6dc', '#efe0bc', '#cbb48c'], 2.2, .14, 30, 4); break;
    case 'plask': part.skur(x, y, 10, ['#ffffff', '#bfeef5'], 2, .13, 24, 2); break;
    case 'simtag': for (let i = 0; i < 3; i++) part.ny({ x: x + 4 + i * 3, y: y + 4, vy: -.6 - Math.random() * .4, liv: 34, f: '#d8fbff', s: 2, sving: i + 1 }); break;
    case 'iskross': part.skur(x + 4, y, 9, ['#ffffff', '#c6ecf6', '#86c9e4'], 1.8, .13, 26, 3); break;
    case 'snokross': part.skur(x, y, 14, ['#ffffff', '#ced6dc'], 2.2, .12, 28, 4); break;
    case 'smul': part.skur(x + 4, y + 4, 6, ['#6e4a2c', '#c08f4a'], 1.3, .1, 18, 2); break;
    case 'puff': part.puff(x, y, 4, '#fff6dc', 4); break;
    case 'gele': part.skur(x, y, 7, ['#f393a6', '#d8372f'], 1.8, .12, 20, 2); W.geleT = tid; W.geleI = d; break;
    case 'anga': break;
    case 'kork': part.puff(x, y + 6, 4, '#ffffff', 5); break;
    case 'bossland': part.puff(x, y, 9, '#fffaf0', 7); break; case 'damm': part.puff(x, y, 2, '#fffaf0', 4); break;
    case 'krock': part.skur(x, y, 14, ['#ffffff', '#f9cb3c', '#94805f'], 2.6, .12, 30, 3); break;
    case 'klong': part.skur(x, y, 8, ['#ffffff', '#ced6dc'], 2.4, .08, 16, 2); break;
    case 'bossont': case 'bossdod': part.skur(x, y, t === 'bossdod' ? 40 : 18, ['#fff6dc', '#efe0bc', '#cbb48c', '#ffffff'], 3, .12, 44, 5); if (t === 'bossdod') lat(null); break;
    case 'bossklar': lat(null); break;
    case 'kontroll': part.skur(x + 8, y, 16, ['#f9cb3c', '#ef8b2c', '#fff0a0'], 2, .02, 34, 3); part.siffra(x + 8, y - 34, 'Räddad!', '#ffd9a0'); break;
    case 'klocka': part.siffra(x + 30, y + 26, d > .97 ? 'Dååång!' : d > .8 ? 'Dong!' : d > .55 ? 'Ding!' : 'Pling', '#fff0a0'); lat(null); break;
    case 'klang': W.klangT = tid; for (let i = 0; i < 2; i++) part.ny({ typ: 'ring', x: x + 8, y: y - 4, liv: 26 + i * 12, s: 30 + i * 18 + d * 20, f: '#fff0a0' }); break;
    case 'klar': lat('klar'); break;
    case 'skatt': lat('varldklar'); part.skur(x + 11, y + 9, 30, ['#fff0a0', '#f9cb3c', '#ffffff'], 3, .04, 50, 3); break;
    case 'dod': ljud.fx_('dodljud'); lat('dod'); iris = null; break;
    case 'brattom': ljud.fx_(t); ljud.fart = 1.22; part.siffra(x + 6, y - 14, 'Skynda!', '#ff8a70'); break;
    case 'rum': iris = { r: 0, mal: 270 }; part.l.length = 0; break;
  }
}

/* ---------- varje tick ---------- */
let tid = 0, bulltext = 'Spring';
function tick() {
  tid++; f++; styr.polla();
  if (scen === 'spel') {
    if (iris) { iris.r += (iris.mal > iris.r ? 9 : -9); if (iris.mal > 0 && iris.r >= iris.mal) iris = null; else if (iris && iris.mal === 0 && iris.r <= 0) { iris.r = 0; } }
    W.ev.length = 0; steg(W, prov.inmat ? prov.inmat(W) : styr.lage()); for (const e of W.ev) handelse(e); part.steg(); musik(); omgivning();
    if (W.p.lage === 'dod' && W.p.t > 118 && !iris) iris = { r: 260, mal: 0 }; if (W.p.lage === 'inne' && W.tid <= 0 && W.p.t > W.p.tagtid + 52 && !iris) iris = { r: 260, mal: 0 };
    if (W.p.lage === 'ror' && W.p.t === 18) iris = { r: 250, mal: 0 };
    if (W.slut) { const s = W.slut; iris = null; if (s.typ === 'dod') dog(); else banaKlar(s.typ, s.till); }
  } else if (scen === 'slut') { if (f === 150 && farSpara(spelare())) slutTopp(); }
  else if (scen === 'kort') { if (f === 5) { const p = spelare(); forbered(BANOR[p.bana].rum[p.kontroll ? p.kontroll.rum : 0]); } if (f > 150) borja(); }
   else if (scen === 'saga') { if (f === 390) lat(null); if (f > SAGA) kort(); }
}
function omgivning() { // ånga, gnistor och pustar som hör till miljön
  const d = W.R.d, kx = W.kx, R = () => Math.random();
  if (tid % 9 === 0) for (const r of d.ror) if (r.puff && r.r === 'upp' && Math.abs(r.x * 16 - kx - 200) < 260 && tid % 27 === 0) part.puff(r.x * 16 + 16, r.y * 16 - 2, 1, '#ffffff', 5);
  for (const a of d.anga) if (Math.abs(a.x - kx - 200) < 260) { const pa = !a.av || (W.f + a.fas) % (a.pa + a.av) < a.pa; if (pa ? tid % 2 === 0 : tid % 16 === 0) part.ny({ typ: 'puff', x: a.x + R() * a.w, y: a.y1 - 3, vy: pa ? -2.3 - R() * 1.2 : -.5, vx: (R() - .5) * .3, liv: pa ? (a.y1 - Math.max(a.y0, -20)) / 3.1 : 16, f: '#ffffff', s: pa ? 7 : 3, bakom: R() < .5 }); }
  const bt = W.p.stor === 2 ? 'Bulle' : 'Spring'; if (bt !== bulltext) $('bulle').textContent = bulltext = bt;
  if (W.p.stjarna > 0 && tid % 3 === 0) part.ny({ x: W.p.x + R() * 12, y: W.p.y + R() * W.p.h, vy: -.4, liv: 20, f: VIT[tid & 1], s: 2 });
  if (W.p.vander && tid % 4 === 0) part.puff(W.p.x + 6, W.p.y + W.p.h, 1, '#fffaf0', 3); if (W.p.dolj && tid % 12 === 0) { const k = d.klocka; part.puff(k.dorr * 16 + 8 + 20, k.y * 16 - 70, 1, '#ffffff', 6); }
}

/* ---------- rita ---------- */
function rita() {
  ritaMeny();
  if (scen === 'titel') hit = ritaTitel(g, f, { rader: titelrader(), vald, rekord: spar.rekord, pek: styr.pek, dold: styr.pek && document.body.classList.contains('hojd') });
  else if (scen === 'saga') { for (const l of ritaSaga(g, f)) if (sagaf !== f) ljud.fx_(l); sagaf = f; }
  else if (scen === 'kort') ritaKort(g, f, S.kort); else if (scen === 'hjalp') ritaHjalp(g, f, styr.pek); else if (scen === 'topp') ritaToppkort(g, f, toppRubrik); else if (scen === 'fynd') ritaFynd(g, f, S.fynd, spelare().doris);
  else if (scen === 'final') ritaFinal(g, f, { poang: spelare().poang, nytt, doris: spelare().doris, tva: S.antal > 1 });
  else if (scen === 'slut') { const p = spelare(); hit = ritaSlutkort(g, f, { poang: p.poang, nytt, doris: p.doris, spelare: S.antal > 1 ? p.namn : '', meny: f > 40 ? menyn() : null, vald }); }
  else if (W) {
    const p = spelare(); if (lugn) W.skak = 0; ritaVarld(g, W, part, tid, p.doris); if (iris) ritaIris(); ritaHud(g, { namn: p.namn, poang: p.poang + W.poang, bar: W.bar, liv: p.liv + W.livPlus, bana: p.bana, varldnr: +p.bana[0], tid: W.tid, doris: p.doris, f: tid });
    if (scen === 'paus') hit = ritaPaus(g, f, { rader: pausrader(), vald });
  }
  ut.imageSmoothingEnabled = false; ut.drawImage(buf, 0, 0, skarm.width, skarm.height);
}
let sagaf = -1; const lugn = matchMedia('(prefers-reduced-motion: reduce)').matches;
function ritaIris() { const x = Math.round(W.p.x + 6 - W.kx), y = Math.round(W.p.lage === 'dod' ? Math.min(180, W.p.y - W.ky) : W.p.y + W.p.h / 2 - W.ky), r = Math.max(0, iris.r); g.fillStyle = '#1a1220'; for (let j = 0; j < VH; j += 2) { const d = r * r - (j - y) ** 2, b = d > 0 ? Math.sqrt(d) : 0; if (!b) g.fillRect(0, j, VB, 2); else { g.fillRect(0, j, Math.max(0, x - b), 2); g.fillRect(x + b, j, VB, 2); } } }

/* ---------- storlek, start och paus ---------- */
function storlek() {
  const a = document.activeElement; if (a && a.tagName === 'INPUT' && styr.pek) return; // tangentbordet är uppe
  const { b: w, h } = skarmen.matt(), pek = document.body.classList.contains('pek'), pr = h > w, id = [w, h, pek, devicePixelRatio].join(); if (id === storleken) return; storleken = id; document.body.classList.toggle('hojd', pr);
  const bh = pek && pr ? h - 250 : h, s = Math.min(w / VB, bh / VH), dpr = Math.min(3, devicePixelRatio || 1), k = Math.max(1, Math.min(6, Math.ceil(s * dpr - .02)));
  skarm.width = VB * k; skarm.height = VH * k; skarm.style.width = Math.floor(VB * s) + 'px'; skarm.style.height = Math.floor(VH * s) + 'px'; svepbild.width = skarm.width; svepbild.height = skarm.height; svepbild.style.width = skarm.style.width; svepbild.style.height = skarm.style.height; if (skarmen.synligt) ritaKortet(); rita();
}
let storleken = ''; const svepbild = $('svepbild');
function ritaKortet() { ritaSvep(g, kortf); const c = svepbild.getContext('2d', { alpha: false }); c.imageSmoothingEnabled = false; c.drawImage(buf, 0, 0, svepbild.width, svepbild.height); }
const helskarm = () => skarmen.vaxla();
let sist = 0, ack = 0; const STEG = 1000 / 60;
function ruta(t) {
  requestAnimationFrame(ruta); let d = sist ? t - sist : STEG; sist = t; if (document.hidden || stopp) return; for (const m of [STEG, STEG / 2, STEG * 2]) if (Math.abs(d - m) < 1.6) d = m; ack += Math.min(d, 100);
  if (skarmen.synligt) { kortf += ack / STEG; ack = 0; styr.polla(); ritaKortet(); return; } // spelet står still medan kortet visas
  let n = 0; while (ack >= STEG - .01 && n < 6) { tick(); ack -= STEG; n++; } if (n === 6) ack = 0; if (n) rita();
}
let stopp = false;
addEventListener('resize', storlek); addEventListener('orientationchange', () => { for (const ms of [200, 600, 1200]) setTimeout(storlek, ms); }); document.addEventListener('visibilitychange', () => { if (document.hidden) { pausa(); ljud.vila(true); } else { ljud.vila(false); sist = 0; } });
$('ljud').onclick = () => { ljud.start(); vaxlaLjud(); $('ljud').blur(); }; $('paus').addEventListener('pointerup', e => { e.preventDefault(); ljud.start(); pausa(); }); $('paus').addEventListener('click', e => { if (e.detail === 0) pausa(); });
ljud.pa = spar.ljud; knapptext(); byt('titel'); lat('titel'); storlek(); $('laddar').remove(); requestAnimationFrame(ruta); vem?.valj();

// för provspelaren i test/
window.__m = { prov, get W() { return W; }, get scen() { return scen; }, get S() { return S; }, get f() { return f; }, satt: o => { if (o.f !== undefined) f = o.f; if (o.spar) Object.assign(spar, o.spar); if (o.valdBana !== undefined) valdBana = o.valdBana; }, stopp: v => { stopp = v; }, tick, rita, tryck, skarmen, kortruta: n => { kortf = n; ritaKortet(); }, starta: (bana, o = {}) => { stark = !!o.stark; S = { antal: o.antal || 1, tur: 0, stark, l: [] }; for (let i = 0; i < S.antal; i++) S.l.push({ ...nySpelare(i, bana), stor: o.stor || 0, kontroll: o.kontroll || null }); kort(); }, borja, byt, part, styr, ljud, BANOR, ORDNING };
