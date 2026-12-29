const $ = id => document.getElementById(id), NYCKEL = 'kottlugnt';
let spar = { klar: {}, dag: {}, auto: true, ljud: true, regler: false };
try { spar = { ...spar, ...JSON.parse(localStorage.getItem(NYCKEL) || '{}') }; } catch (e) {}
// Framstegen följer den som spelar mellan enheter (vem.js). Utan namn sparas de bara här.
const lokalt = () => { try { const { klar, dag } = JSON.parse(localStorage.getItem(NYCKEL) || '{}'); return { klar: klar || {}, dag: dag || {} }; } catch (e) { return { klar: {}, dag: {} }; } };
const vem = window.VemSpelar?.enkel?.({ spel: 'kottlugnt', las: lokalt, har: d => Object.keys(d.klar || {}).length + Object.keys(d.dag || {}).length,
  beskriv: d => `${Object.values(d.klar || {}).reduce((s, v) => s + v, 0)} av ${BANOR.length * 3} ★`,
  sammanfoga: (a, b) => ({ klar: VemSpelar.storst(a.klar || {}, b.klar || {}), dag: VemSpelar.storst(a.dag || {}, b.dag || {}) }),
  satt: (d, bytt) => { spar.klar = { ...d.klar }; spar.dag = { ...d.dag }; if (bytt || $('spel').hidden) meny(); },
  knapp: b => $('vemrad').append(b),
  tema: { bg: '#f3b27c', ink: '#2a1b33', acc: '#c9602f', kort: '#fff3dc', kant: '#8a6a4a', font: 'Grandstander,"Trebuchet MS",sans-serif', rund: '16px' } });
const spara = () => { try { const namn = vem?.spara({ klar: spar.klar, dag: spar.dag }); localStorage.setItem(NYCKEL, JSON.stringify(namn ? { ...spar, ...lokalt() } : spar)); } catch (e) {} };

/* ---------- ljud ---------- */
let ac, ut, musikTid;
const HZ = t => 220 * 2 ** (t / 12);
function ton(hz, nar = 0, langd = .3, styrka = .12, typ = 'sine', till) {
  if (!spar.ljud || !ac) return;
  const t = ac.currentTime + nar, o = ac.createOscillator(), g = ac.createGain();
  o.type = typ; o.frequency.setValueAtTime(hz, t); if (till) o.frequency.exponentialRampToValueAtTime(till, t + langd);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(styrka, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + langd);
  o.connect(g).connect(ut); o.start(t); o.stop(t + langd + .05);
}
const speldosa = (hz, nar, s = .05) => { ton(hz, nar, 1.8, s); ton(hz * 3, nar, .5, s * .25); };
// En stillsam speldosa som hittar på sin egen melodi
const ACKORD = [[0, 4, 7], [-3, 0, 4], [-7, -3, 0], [-5, -1, 2]]; let takt = 0, not = 4;
function musik() {
  clearTimeout(musikTid);
  if (!spar.ljud || document.hidden || !ac) return;
  const a = ACKORD[takt++ % 4], skala = [0, 2, 4, 7, 9, 12, 14, 16];
  a.forEach((t, i) => speldosa(HZ(t), i * .42, .035));
  for (let i = 0; i < 6; i++) if (Math.random() < .5) { not = Math.max(0, Math.min(7, not + Math.round(Math.random() * 4 - 2))); speldosa(HZ(12 + skala[not]), i * .42 + .02, .03); }
  musikTid = setTimeout(musik, 2520);
}
function vack() {
  if (!spar.ljud) return;
  if (!ac) try { ac = new (window.AudioContext || webkitAudioContext)(); ut = ac.createGain(); ut.gain.value = .8; ut.connect(ac.destination); musik(); } catch (e) { return; }
  if (ac.state !== 'running') ac.resume();
}
addEventListener('pointerup', vack); addEventListener('keydown', vack);
document.addEventListener('visibilitychange', musik);
const late = {
  kotte: () => ton(320, 0, .07, .13, 'triangle', 190),
  igel: () => { ton(620, 0, .11, .1, 'sine', 980); ton(880, .1, .13, .08, 'sine', 1250); },
  bort: () => ton(420, 0, .12, .08, 'sine', 240),
  aj: () => { ton(260, 0, .16, .09, 'square', 130); ton(230, .17, .2, .08, 'square', 105); },
  tips: () => { speldosa(HZ(16), 0, .08); speldosa(HZ(19), .12, .08); },
  klar: () => [0, 4, 7, 12, 16, 19, 24].forEach((t, i) => speldosa(HZ(t), i * .15, .1))
};

/* ---------- framsteg ---------- */
const upplasta = () => Math.min(VANNER.length, 3 + Math.floor(Object.keys(spar.klar).length / 5));
const nastaBana = () => { const i = BANOR.findIndex((_, i) => !spar.klar[i]); return i < 0 ? 0 : i; };
const oppen = i => i <= Object.keys(spar.klar).length + 2 || !!spar.klar[i];   // man får hoppa över ett par svåra
const datum = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dagnr = () => { const d = new Date(); return Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(2026, 11, 29)) / 864e5); };
function irad() { const d = new Date(); let n = 0; if (!spar.dag[datum(d)]) d.setDate(d.getDate() - 1); while (spar.dag[datum(d)]) { n++; d.setDate(d.getDate() - 1); } return n; }

/* ---------- meny ---------- */
function meny() {
  $('spel').hidden = true; $('meny').hidden = false; stadaNatt(); document.body.style.overflow = '';
  const u = upplasta(), nu = nastaBana(), antal = Object.keys(spar.klar).length, r = irad();
  $('hjalte').innerHTML = [u - 2, u - 1, u - 3].map(i => igelkott(i, 'sover')).join('');
  $('spela').textContent = antal ? `Spela bana ${nu + 1}` : 'Spela';
  $('dagens').textContent = spar.dag[datum()] ? `Dagens bana klar, ${r} i rad` : r > 1 ? `Dagens bana, ${r} i rad` : 'Dagens bana';
  $('banor').innerHTML = BANOR.map((_, i) => `<button data-i="${i}" class="${spar.klar[i] ? 'klar' : i === nu ? 'nu' : ''}" ${oppen(i) ? '' : 'disabled'} aria-label="Bana ${i + 1}${spar.klar[i] ? `, ${spar.klar[i]} av 3 stjärnor` : ''}">${i + 1}${spar.klar[i] ? `<small>${[1, 2, 3].map(s => STJARNA(s <= spar.klar[i])).join('')}</small>` : ''}</button>`).join('');
  $('bokrad').textContent = u < 12 ? `${u} av 12 igelkottar har flyttat in. En ny kommer var femte bana.` : 'Alla tolv har flyttat in!';
  $('bok').innerHTML = VANNER.map(([n, t], i) => i < u ? `<li>${igelkott(i)}<b>${n}</b><p>${t}</p></li>` : `<li class="last">${igelkott(i)}<b>?</b></li>`).join('');
  visaLjud();
}
function visaLjud() { for (const k of ['ljud1', 'ljud2']) $(k).textContent = spar.ljud ? 'Ljud på' : 'Ljud av'; }
const vaxlaLjud = () => { spar.ljud = !spar.ljud; spara(); visaLjud(); vack(); musik(); };

/* ---------- spelet ---------- */
let B;   // banan som spelas: rutor 0 = tom, 1 = kotte, 2 = igelkott
function starta(i) {   // siffra eller 'dag'
  const dag = i === 'dag', s = dag ? DAGENS[(dagnr() % DAGENS.length + DAGENS.length) % DAGENS.length] : BANOR[i], hog = [...s].map(Number), n = Math.sqrt(hog.length);
  B = { i, dag, n, hog, facit: Logik.losningar(n, hog, 1)[0], rutor: Array(n * n).fill(0), historik: [], tips: 0, forslag: null, t0: Date.now(), slut: false };
  $('meny').hidden = true; $('spel').hidden = false; scrollTo(0, 0); document.body.style.overflow = 'hidden'; stadaNatt();
  $('titel').textContent = dag ? 'Dagens bana' : `Bana ${i + 1}`;
  $('scen').innerHTML = husscen(n);
  const p = $('plan'); p.style.setProperty('--n', n); $('spel').style.setProperty('--n', n);
  p.innerHTML = mark(n, hog) + hog.map((_, c) => `<button data-c="${c}" tabindex="${c ? -1 : 0}"></button>`).join('');
  B.knappar = [...p.querySelectorAll('button')]; B.ritat = [];
  sag(i === 0 ? 'Börja med den minsta högen. Där finns det minst att välja på.' : ''); rita();
  if (!spar.regler) visaRegler();
}
const kottI = c => (B.hog[c] + (B.dag ? dagnr() + 1200 : B.i)) % upplasta();
const lagda = () => B.rutor.flatMap((v, c) => v === 2 ? [c] : []);
const sag = t => $('sag').textContent = t;

function rita() {
  const { n, hog, rutor } = B, L = lagda(), arga = new Set();
  for (const a of L) for (const b of L) if (a < b && Logik.krock(n, hog, a, b)) arga.add(a).add(b);
  B.arga = arga;
  const upptagen = spar.auto ? Logik.start(n, hog, L.filter(c => !arga.has(c))) : null, f = B.forslag;
  B.auto = rutor.map((v, c) => !v && !!upptagen && !upptagen[c]);
  const lys = new Set(f ? f.lys : []), bort = new Set(f ? f.bort : []);
  B.knappar.forEach((k, c) => {
    const v = rutor[c], lage = B.slut ? 'sover' : arga.has(c) ? 'arg' : 'vaken';
    const bild = v === 2 ? 'i' + lage : v === 1 ? 'k' : B.auto[c] ? 'a' : '';
    if (B.ritat[c] !== bild) {
      k.innerHTML = v === 2 ? igelkott(kottI(c), lage, 'igel') + (B.slut ? `<span class="z" style="animation-delay:${c % 7 * .3}s">z</span>` : '') : v === 1 ? KOTTE('kotte') : B.auto[c] ? KOTTE('auto') : '';
      B.ritat[c] = bild;
    }
    k.className = [v === 2 && lage !== 'vaken' && lage, lys.has(c) && 'lys', bort.has(c) && 'bort'].filter(Boolean).join(' ');
    k.setAttribute('aria-label', `Rad ${(c / n | 0) + 1}, kolumn ${c % n + 1}, ${HOGAR[hog[c]][0]} högen, ${v === 2 ? VANNER[kottI(c)][0] : v || B.auto[c] ? 'kotte' : 'tom'}`);
  });
  const ok = L.length - arga.size;
  $('rakna').textContent = `${ok} av ${n} nattade`;
  document.querySelectorAll('.fonster').forEach((e, i) => e.classList.toggle('slackt', i < ok));
  $('angra').disabled = !B.historik.length || B.slut; $('om').disabled = !rutor.some(Boolean) || B.slut; $('tips').disabled = B.slut;
  $('tips').textContent = f ? 'Gör så' : 'Ledtråd';
}
const minns = () => { B.historik.push(B.rutor.slice()); if (B.historik.length > 200) B.historik.shift(); };
function rensaTips() { if (B.forslag) { B.forslag = null; sag(''); } }

function tryck(c) {
  if (B.slut) return;
  rensaTips(); minns();
  const v = B.rutor[c];
  B.rutor[c] = v === 2 ? 0 : v === 1 || B.auto[c] ? 2 : 1;
  efter(c);
}
function efter(c) {
  rita();
  const v = B.rutor[c];
  if (v !== 2) { late[v ? 'kotte' : 'bort'](); sag(''); return; }
  if (B.arga.has(c)) {
    const { n, hog } = B, d = lagda().find(d => Logik.krock(n, hog, c, d));
    const varfor = hog[c] === hog[d] ? 'De delar lövhög.' : (c / n | 0) === (d / n | 0) ? 'De ligger på samma rad.' : c % n === d % n ? 'De ligger i samma kolumn.' : 'De ligger för nära varandra.';
    const [a, b] = [kottI(c), kottI(d)].map(i => VANNER[i][0]);
    late.aj(); sag(`Aj! ${a === b ? 'Två igelkottar' : `${a} och ${b}`} sticks. ${varfor}`); return;
  }
  late.igel(); sag('');
  if (lagda().length === B.n && !B.arga.size) klart();
}

/* ---------- ledtrådar ---------- */
const namn = g => g.typ === 'hög' ? `den ${HOGAR[g.i][0]} högen` : g.typ === 'rad' ? 'den här raden' : 'den här kolumnen';
const stor = s => s[0].toUpperCase() + s.slice(1), TAL = ['', '', 'Två', 'Tre'], FLER = { 'hög': 'högar', rad: 'rader', kolumn: 'kolumner' };
function ledtrad() {
  if (B.slut) return;
  if (B.forslag) { const f = B.forslag; B.forslag = null; minns(); f.gor(); if (f.c != null) efter(f.c); else { sag(''); late.kotte(); rita(); } return; }
  const { n, hog, rutor, facit } = B; let f;
  const fel = lagda().find(c => !facit.includes(c)), felk = facit.find(c => rutor[c] === 1);
  if (fel != null) f = { text: `${VANNER[kottI(fel)][0]} har lagt sig på fel ställe.`, lys: [fel], bort: [], gor: () => rutor[fel] = 0 };
  else if (felk != null) f = { text: 'Den här kotten ligger i vägen. Någon ska sova där.', lys: [felk], bort: [], gor: () => rutor[felk] = 0 };
  else {
    const m = Logik.start(n, hog, lagda()); rutor.forEach((v, c) => { if (v === 1) m[c] = false; });
    const s = Logik.nasta(n, hog, m, lagda()); if (!s) return;
    const g = s.grupper[0], k = s.grupper.length, lys = s.grupper.flatMap(g => g.rutor);
    if (s.sort === 'enda') f = { text: `Det finns bara en ledig plats kvar i ${namn(g)}.`, lys, bort: [s.satt], c: s.satt, gor: () => rutor[s.satt] = 2 };
    else {
      const text = s.sort === 'blockar' ? `Var någon än lägger sig i ${namn(g)} sticks det i de ringade rutorna. Där kan ingen sova.`
        : k === 1 ? (g.typ === 'hög' ? `De lediga platserna i ${namn(g)} ligger i samma ${s.mal[0].typ}. Då kan ingen annan sova i de ringade rutorna.` : `De lediga platserna på ${namn(g)} ligger alla i ${namn(s.mal[0])}. Då är resten av högen upptagen.`.replace('på den här kolumnen', 'i den här kolumnen'))
        : `${TAL[k]} ${FLER[g.typ]} får bara plats i ${TAL[k].toLowerCase()} ${FLER[s.mal[0].typ]}. De ringade rutorna går bort.`;
      f = { text, lys, bort: s.bort, gor: () => s.bort.forEach(c => rutor[c] = 1) };
    }
  }
  B.tips++; B.forslag = f; late.tips(); sag(stor(f.text)); rita();
}

/* ---------- god natt ---------- */
function stadaNatt() { $('spel').classList.remove('natt'); document.querySelectorAll('.flinga').forEach(e => e.remove()); clearTimeout(stadaNatt.t); }
function klart() {
  B.slut = true; rita(); late.klar(); $('spel').classList.add('natt'); sag('Schh. Nu sover alla.');
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches) for (let i = 0; i < 40; i++) {
    const e = document.createElement('i'), s = 4 + Math.random() * 7; e.className = 'flinga';
    e.style.cssText = `left:${Math.random() * 100}vw;width:${s}px;height:${s}px;opacity:${.5 + Math.random() * .5};animation-duration:${4 + Math.random() * 5}s;animation-delay:${Math.random() * 4}s`; $('spel').append(e);
  }
  const st = B.tips ? B.tips < 3 ? 2 : 1 : 3, sek = Math.round((Date.now() - B.t0) / 1000), fore = upplasta();
  if (B.dag) spar.dag[datum()] = Math.max(st, spar.dag[datum()] || 0); else spar.klar[B.i] = Math.max(st, spar.klar[B.i] || 0);
  spara();
  const ny = upplasta() > fore ? fore : -1, tid = sek < 60 ? `${sek} sekunder` : `${sek / 60 | 0} min ${sek % 60} s`, r = irad();
  $('kt').textContent = ['Kottlugnt!', 'God natt, kottar!', 'Alla sover sött'][B.dag ? 0 : B.i % 3];
  $('stj').innerHTML = [1, 2, 3].map(i => STJARNA(i <= st)).join(''); $('stj').setAttribute('aria-label', `${st} av 3 stjärnor`);
  [...$('stj').children].forEach((e, i) => e.style.animationDelay = i * .15 + 's');
  $('ktext').textContent = `${B.n} igelkottar nattade på ${tid}. ` + (B.tips ? `Du tog ${B.tips} ${B.tips === 1 ? 'ledtråd' : 'ledtrådar'}.` : 'Helt utan ledtrådar!') + (B.dag && r > 1 ? ` Det är ${r} dagar i rad.` : '');
  $('nyvan').innerHTML = ny < 0 ? '' : `${igelkott(ny)}<p><b>${VANNER[ny][0]} flyttar in!</b>${VANNER[ny][1]}</p>`;
  $('nasta').textContent = !B.dag && B.i + 1 < BANOR.length ? 'Nästa bana' : `Spela bana ${nastaBana() + 1}`;
  stadaNatt.t = setTimeout(() => $('klart').showModal(), 2600);
}

/* ---------- regler ---------- */
function visaRegler() { $('auto').checked = spar.auto; $('regler').showModal(); }
{
  const ruta = (x, y, f) => `<rect x="${x * 32 + 2}" y="${y * 32 + 2}" width="29" height="29" rx="7" fill="${f}"/>`, liten = (x, y, id, l) => igelkott(id, l).replace('<svg ', `<svg x="${x * 32 + 1}" y="${y * 32 + 1}" width="31" height="31" `);
  const bild = (f, k) => `<svg viewBox="0 0 98 98" aria-hidden="true">${f.map((h, i) => ruta(i % 3, i / 3 | 0, HOGAR[h][1])).join('')}${k}</svg>`;
  $('r1').innerHTML = bild([0, 0, 1, 0, 5, 1, 5, 5, 1], liten(0, 1, 0) + liten(1, 2, 1) + liten(2, 0, 2));
  $('r2').innerHTML = bild([8, 4, 8, 4, 4, 4, 8, 4, 8], liten(1, 1, 0));
  $('r3').innerHTML = bild([1, 1, 0, 1, 1, 0, 5, 5, 5], liten(1, 1, 2) + liten(2, 0, 1, 'arg'));
}

/* ---------- styrning ---------- */
{
  const p = $('plan'); let drag = null;
  const vid = e => { const r = p.getBoundingClientRect(), x = Math.floor((e.clientX - r.left) / r.width * B.n), y = Math.floor((e.clientY - r.top) / r.height * B.n); return x < 0 || y < 0 || x >= B.n || y >= B.n ? -1 : y * B.n + x; };
  p.addEventListener('pointerdown', e => { if (e.button || B.slut || drag) return; const c = vid(e); if (c < 0) return; drag = { id: e.pointerId, c, sist: c, malar: false }; try { p.setPointerCapture(e.pointerId); } catch (x) {} });
  p.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return; const c = vid(e); if (c < 0 || c === drag.sist) return;
    if (!drag.malar) { drag.malar = true; drag.sudda = B.rutor[drag.c] === 1; rensaTips(); minns(); mala(drag.c); }
    drag.sist = c; mala(c);
  });
  const mala = c => { if (B.rutor[c] === (drag.sudda ? 1 : 0)) { B.rutor[c] = drag.sudda ? 0 : 1; late.kotte(); rita(); } };
  p.addEventListener('pointerup', e => { if (!drag || e.pointerId !== drag.id) return; const d = drag; drag = null; if (!d.malar) { tryck(d.c); fokus(d.c, false); } });
  p.addEventListener('pointercancel', () => drag = null);
  p.addEventListener('contextmenu', e => e.preventDefault());
  const fokus = (c, flytta = true) => { B.knappar.forEach((k, i) => k.tabIndex = i === c ? 0 : -1); if (flytta) B.knappar[c].focus(); };
  p.addEventListener('keydown', e => {
    const c = +e.target.dataset.c, n = B.n; if (Number.isNaN(c)) return;
    const till = { ArrowLeft: c % n ? c - 1 : c, ArrowRight: c % n < n - 1 ? c + 1 : c, ArrowUp: c >= n ? c - n : c, ArrowDown: c < n * n - n ? c + n : c }[e.key];
    if (till != null) { e.preventDefault(); fokus(till); } else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) tryck(c); }
  });
}
function angra() { if (B.slut || !B.historik.length) return; B.rutor = B.historik.pop(); B.forslag = null; sag(''); late.bort(); rita(); }
$('angra').onclick = angra;
addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !$('spel').hidden) { e.preventDefault(); angra(); } });
$('om').onclick = () => { minns(); B.rutor = B.rutor.map(() => 0); B.forslag = null; sag(''); late.bort(); rita(); };
$('tips').onclick = ledtrad;
$('hem').onclick = meny;
$('ljud1').onclick = $('ljud2').onclick = vaxlaLjud;
$('regler1').onclick = $('regler2').onclick = visaRegler;
$('regelok').onclick = () => $('regler').close();
$('regler').addEventListener('close', () => { spar.auto = $('auto').checked; spar.regler = true; spara(); if (!$('spel').hidden) rita(); });
$('spela').onclick = () => starta(nastaBana());
$('dagens').onclick = () => starta('dag');
$('banor').onclick = e => { const k = e.target.closest('button'); if (k && !k.disabled) starta(+k.dataset.i); };
$('nasta').onclick = () => { const i = !B.dag && B.i + 1 < BANOR.length ? B.i + 1 : nastaBana(); B.valt = true; $('klart').close(); starta(i); };
$('tillmeny').onclick = () => $('klart').close();
$('klart').addEventListener('close', () => { if (B.slut && !B.valt) meny(); });
meny();
vem?.valj();
