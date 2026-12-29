// Ordens resa. Orden och texterna finns i ord.js, kartan i karta-rita.js.
import {ORD, VISSTE, OM, KALLOR} from './ord.js';
import {skapaKarta, my, vag} from './karta-rita.js';
import {AMNEN} from './sprak.js';
import {SKRIFTER} from './karta.js';

const $ = i => document.getElementById(i), panel = $('panel'), lappar = $('lappar'), lugnt = matchMedia('(prefers-reduced-motion:reduce)').matches;
const nod = (t, o = {}, ...b) => { const e = document.createElement(t); for (const [k, v] of Object.entries(o)) k.startsWith('on') ? e.addEventListener(k.slice(2), v) : k === 'html' ? e.innerHTML = v : e.setAttribute(k, v); e.append(...b.filter(x => x != null && x !== false)); return e; };
const mjuk = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2, vanta = ms => new Promise(r => setTimeout(r, lugnt ? 0 : ms));
let hemma = new Set(); try { hemma = new Set(JSON.parse(localStorage.getItem('ordens-resa') || '[]')); } catch {}
const spara = () => { try { localStorage.setItem('ordens-resa', JSON.stringify([...hemma])); } catch {} };

const K = await skapaKarta(); K.storlek();
const sken = {x: 0, y: 0, k: 0, ring: 0, tand: {}};
let lage = 'hem', nu = null, i = 0, gissning = null, vagar = [], prickar = [], fasta = [], resa = null, flyg = null, tandMal = {}, ritaOm = true;

/* ---- Kameran ---- */
const stang = () => { const r = panel.getBoundingClientRect(); return innerWidth <= 760 && innerHeight > innerWidth ? [0, 0, K.B, r.top || K.H * .5] : [r.right, 0, K.B, K.H]; };
function inpassa(P, {min = 7, max = 13, luft = 90} = {}){
  const [x0, y0, x1, y1] = stang(), xs = P.map(p => p[0]), ys = P.map(p => p[1]), a = Math.min(...xs), b = Math.max(...xs), c = Math.min(...ys), d = Math.max(...ys), l = Math.min(luft, (x1 - x0) * .2, (y1 - y0) * .22);
  const z = Math.max(1.5, Math.min(max * Math.max(.8, Math.min(1.4, (x1 - x0) / 800)), (x1 - x0 - 2 * l) / Math.max(1, b - a), (y1 - y0 - 2 * l) / Math.max(1, d - c)));
  return {z, x: (a + b) / 2 - ((x0 + x1) / 2 - K.B / 2) / z, y: (c + d) / 2 + ((y0 + y1) / 2 - K.H / 2) / z};
}
function flygTill(m, ms = 1100){ if (lugnt) ms = 0; const f = {...K.kam}; if (!ms){ Object.assign(K.kam, m); flyg = null; ritaOm = true; return Promise.resolve(); } return new Promise(klar => flyg = {f, m, t: 0, ms, klar}); }
const hemvy = () => { const [x0, , x1] = stang(); return inpassa([[-104, my(-8)], [124, my(64)]], {luft: x0 ? 60 : 22}); };

/* ---- Lappar ---- */
function lapp(text, lon, lat, {klass = '', klick, avst, sprak, namn} = {}){ const e = nod(klick ? 'button' : 'div', {class: 'lapp ' + klass, ...(klick ? {type: 'button', onclick: klick, 'aria-label': namn} : {})}, text, sprak && nod('small', {}, sprak)); lappar.append(e); const o = {e, lon, y: my(lat), avst, forst: klass === 'resande'}; fasta.push(o); return o; }
const tomLappar = () => { fasta = []; lappar.replaceChildren(); };
// Varje lapp provar några platser runt sin punkt och tar den första som är ledig
const VAL = [(X, Y, w, h, d) => [X - w / 2, Y + d], (X, Y, w, h, d) => [X + d, Y - h / 2], (X, Y, w, h, d) => [X - w - d, Y - h / 2], (X, Y, w, h, d) => [X + d, Y - d - h], (X, Y, w, h, d) => [X - w - d, Y - d - h], (X, Y, w, h, d) => [X + d, Y + d], (X, Y, w, h, d) => [X - w - d, Y + d], (X, Y, w, h, d) => [X - w / 2, Y - d - 2 * h - 4], (X, Y, w, h, d) => [X - w / 2, Y + d + h + 4], (X, Y, w, h, d) => [X + d + 6, Y - 2 * h], (X, Y, w, h, d) => [X - w - d - 6, Y + h]];
function placera(){
  const upptaget = [], [px0, py0] = innerWidth <= 760 && innerHeight > innerWidth ? [0, 0] : [panel.getBoundingClientRect().right + 4, 0], py1 = px0 ? K.H : stang()[3];
  for (const o of [...fasta].sort((a, b) => !!b.forst - !!a.forst)){ o.w ??= o.e.offsetWidth; o.h ??= o.e.offsetHeight; const {w, h} = o, X = K.B / 2 + (o.lon - K.kam.x) * K.kam.z, Y = K.H / 2 - (o.y - K.kam.y) * K.kam.z, d = o.avst ?? 12;
    const plats = [[X - w / 2, Y - d - h]]; if (!o.forst) plats.push(...(lage === 'hem' ? VAL.slice(0, 7) : VAL).map(f => f(X, Y, w, h, d))); 
    let b = null, bk = 1e9; plats.forEach(([x, y], n) => { let k = n * .5; for (const r of upptaget){ const ox = Math.min(x + w, r[0] + r[2]) - Math.max(x, r[0]) + 3, oy = Math.min(y + h, r[1] + r[3]) - Math.max(y, r[1]) + 3; if (ox > 0 && oy > 0) k += 50 + ox * oy; } if (X > px0 && X < K.B && (x < px0 || x + w > K.B)) k += 40; if (n === o.sist) k -= 3; if (k < bk){ bk = k; b = n; } });
    o.sist = b; const [x, y] = plats[b], dolj = !o.forst && bk > 35; o.e.style.visibility = dolj ? 'hidden' : ''; if (!dolj) upptaget.push([x, y, w, h]); o.e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; }
}

/* ---- Startsidan ---- */
const klar = o => hemma.has(o.id), namnet = o => klar(o) ? o.svar : o.steg[0].ord;
const enkel = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), blanda = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
let amne = null, fraga = '', urval = ORD;   // urval = de ord som startsidan visar och som Nästa ord väljer bland
function sok(q, L = ORD){ q = enkel(q.trim()); if (!q) return []; const p = o => { const s = enkel(o.svar), f = o.steg.map(x => enkel(x.ord)); return s === q ? 0 : s.startsWith(q) ? 1 : f.some(x => x.startsWith(q)) ? 2 : o.steg.some(x => x.skrift?.includes(q)) ? 2 : q.length > 2 && o.steg.slice(0, -1).some(x => enkel(x.sprak).startsWith(q)) ? 3 : q.length > 2 && (s.includes(q) || f.some(x => x.includes(q))) ? 4 : 9; }; return L.map(o => [p(o), o]).filter(x => x[0] < 9).sort((a, b) => a[0] - b[0]).map(x => x[1]); }
const slump = () => { const k = ORD.filter(o => !klar(o)), l = k.length ? k : ORD; amne = null; fraga = ''; urval = ORD; borja(l[Math.floor(Math.random() * l.length)]); };
const orden = l => nod('ul', {class: 'lista'}, ...l.map(o => nod('li', {}, nod('button', {type: 'button', class: klar(o) ? 'hemma' : '', onclick: () => { urval = l; borja(o); }}, namnet(o)))));
function hem(fokus){
  lage = 'hem'; nu = null; resa = null; vald = null; document.title = 'Ordens resa'; lappar.className = 'hem'; tandMal = Object.fromEntries(SKRIFTER.map(k => [k, .8])); sken.k = 0; try { history.replaceState(null, '', location.pathname + location.search); } catch {}
  const lista = nod('div', {id: 'traff'}), n = l => l.filter(klar).length, framme = n(ORD);
  const fyll = () => { if (fraga.trim()){ urval = sok(fraga); const v = sok(fraga, VISSTE); lista.replaceChildren(...(urval.length ? [orden(urval)] : []), ...(v.length ? [fakta(v)] : []), urval.length || v.length ? '' : nod('p', {class: 'tomt'}, `Inget ord passar på ”${fraga.trim()}”. Prova ett språk, till exempel arabiska.`)); }
    else { urval = ORD; lista.replaceChildren(nod('ul', {class: 'amnen'}, ...Object.entries(AMNEN).map(([k, t]) => { const l = ORD.filter(o => o.tema === k), m = n(l); return nod('li', {}, nod('button', {type: 'button', style: `--del:${m / l.length * 100}%`, onclick(){ amne = k; hem(true); }}, nod('span', {}, t), nod('small', {}, m ? `${m} av ${l.length}` : String(l.length)))); })), nod('button', {type: 'button', class: 'visste', onclick: () => snabblista()}, nod('span', {}, 'Det här visste du inte'), nod('small', {}, `${VISSTE.length} ord som nästan inte ändrats`))); } };
  if (amne){ urval = ORD.filter(o => o.tema === amne); const m = n(urval);
    panel.replaceChildren(nod('div', {class: 'inre'}, nod('button', {class: 'lank alla', type: 'button', onclick(){ amne = null; hem(true); }}, 'Alla ämnen'), nod('h1', {class: 'mindre', tabindex: -1}, AMNEN[amne]), nod('p', {}, m === urval.length ? `Alla ${m} ord har hittat fram.` : m ? `${m} av ${urval.length} ord har hittat fram.` : 'Välj ett främmande ord. Vilket svenskt ord blir det?'), orden(urval)));
  } else {
    const falt = nod('input', {type: 'search', id: 'sok', placeholder: 'Sök ord eller språk', 'aria-label': 'Sök ord eller språk', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', oninput(){ fraga = falt.value; fyll(); kartord(); }}); falt.value = fraga; fyll();
    panel.replaceChildren(nod('div', {class: 'inre'}, nod('h1', {tabindex: -1}, 'Ordens resa'),
      nod('p', {}, framme >= ORD.length ? `Alla ${ORD.length} ord har hittat fram. Så här har de rest.` : framme ? `${framme} av ${ORD.length} ord har hittat fram.` : `${ORD.length} svenska ord som har rest långt. Följ dem hit genom århundradena.`),
      nod('div', {class: 'sokrad'}, falt, nod('button', {type: 'button', class: 'slump', onclick: slump}, 'Slumpa')), lista,
      nod('div', {class: 'rad'}, nod('button', {class: 'lank', type: 'button', onclick: () => $('omruta').showModal()}, 'Om kartan och källorna'), hemma.size > 0 && nod('button', {class: 'lank', type: 'button', onclick(){ if (confirm('Vill du glömma alla ord du har följt?')){ hemma.clear(); spara(); hem(); } }}, 'Börja om'))));
  }
  kartord(); flygTill(hemvy(), 1300); if (fokus) panel.querySelector('h1').focus({preventScroll: true});
}
// Snabblistan: ord som är nästan likadana som sitt ursprung. Ett tryck visar resan på kartan.
let vald = null;
const fakta = l => nod('ul', {class: 'fakta'}, ...l.map(o => { const s = o.steg[0]; return nod('li', {}, nod('button', {type: 'button', 'aria-pressed': 'false', 'data-id': o.id, onclick: () => valj(o)}, nod('b', {}, o.svar), nod('small', {}, `${s.sprak}: ${s.ord}`), nod('span', {}, o.kort))); }));
function snabblista(forst){
  amne = null; fraga = ''; hem(); lage = 'snabb'; document.title = 'Det här visste du inte – Ordens resa';
  panel.replaceChildren(nod('div', {class: 'inre'}, nod('button', {class: 'lank alla', type: 'button', onclick: () => hem(true)}, 'Alla ämnen'), nod('h1', {class: 'mindre', tabindex: -1}, 'Det här visste du inte'), nod('p', {}, 'De här orden är nästan likadana där de kom ifrån. Tryck på ett ord för att se resan.'), fakta(VISSTE)));
  tomLappar(); vagar = []; prickar = VISSTE.map(o => ({lon: o.steg[0].lon, lat: o.steg[0].lat, r: 4, f: '#fff'})); ritaOm = true;
  if (forst){ valj(forst); panel.querySelector(`[data-id="${forst.id}"]`).scrollIntoView({block: 'center'}); } else panel.querySelector('h1').focus({preventScroll: true});
}
function valj(o, ms){
  vald = o; for (const b of panel.querySelectorAll('.fakta button')) b.setAttribute('aria-pressed', b.dataset.id === o.id); const S = o.steg, sl = S.at(-1); tomLappar(); vagar = []; prickar = []; lappar.className = '';
  S.forEach((s, n) => { if (n) vagar.push({p: vagFor(o, n)}); prickar.push({lon: s.lon, lat: s.lat}); if (n < S.length - 1 && !S.slice(n + 1).some(q => q.lon === s.lon && q.lat === s.lat)) lapp(s.ord, s.lon, s.lat, {klass: 'forr'}); });
  lapp(sl.ord, sl.lon, sl.lat, {klass: 'resande'}); Object.assign(prickar.at(-1), {r: 7, f: '#d3222f'});
  flygTill(inpassa([...S.map(s => [s.lon, my(s.lat)]), ...vagar.flatMap(v => v.p.map(q => [q[0], q[1]]))], {luft: 70}), ms ?? 1300); ritaOm = true;
}
// Kartan på startsidan: en prick för varje ord i urvalet, och lappar på så många som får plats
let smak = null;
function kartord(){
  tomLappar(); vagar = []; prickar = []; const alla = !amne && !fraga.trim(); smak ??= blanda(ORD); const visa = alla ? smak.filter(o => !klar(o)).slice(0, innerWidth <= 760 ? 14 : 26) : urval.slice(0, 60);
  for (const o of urval){ const s = o.steg[0]; prickar.push({lon: s.lon, lat: s.lat, r: alla ? 3.5 : 4.5, f: klar(o) ? '#d3222f' : '#fff'}); if (klar(o)) o.steg.slice(1).forEach((b, n) => vagar.push({p: vagFor(o, n + 1), b: urval.length > 60 ? 1.5 : 2.5, f: '#d3222f'})); }
  for (const o of visa){ const s = o.steg[0]; lapp(namnet(o), s.lon, s.lat, {klass: klar(o) ? 'hemma' : '', klick: () => borja(o), avst: 8, namn: 'Följ ordet ' + namnet(o)}); }
  ritaOm = true;
}
const vagFor = (o, n) => (o.vagar ??= [])[n] ??= vag([o.steg[n - 1].lon, o.steg[n - 1].lat], [o.steg[n].lon, o.steg[n].lat], o.steg[n].via);

/* ---- Vilka bokstäver följer med? ---- */
const grund = c => c.toLowerCase().replace('ß', 's').replace('ð', 'd').replace('þ', 't').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const KLASS = {c: 'k', q: 'k', k: 'k', g: 'k', h: 'h', v: 'v', w: 'v', f: 'v', b: 'v', p: 'v', z: 's', s: 's', x: 's', y: 'i', j: 'i', i: 'i', e: 'i', a: 'a', o: 'o', u: 'o', d: 't', t: 't', r: 'r', l: 'l', m: 'n', n: 'n'}, vok = c => 'aeiouy'.includes(c);
function para(a, b){
  const A = [...a].map(grund), Bb = [...b].map(grund), n = A.length, m = Bb.length, S = Array.from({length: n + 1}, () => Array(m + 1).fill(0)), p = (x, y) => x === y ? 4 : KLASS[x] && KLASS[x] === KLASS[y] ? 2.4 : vok(x) && vok(y) ? 1.5 : -1;
  for (let x = 1; x <= n; x++) for (let y = 1; y <= m; y++) S[x][y] = Math.max(S[x - 1][y], S[x][y - 1], S[x - 1][y - 1] + p(A[x - 1], Bb[y - 1]) - Math.abs(x / n - y / m) * .6);
  const ut = []; let x = n, y = m; while (x && y){ const v = p(A[x - 1], Bb[y - 1]); if (v > 0 && Math.abs(S[x][y] - (S[x - 1][y - 1] + v - Math.abs(x / n - y / m) * .6)) < 1e-9){ ut.unshift([x - 1, y - 1, A[x - 1] === Bb[y - 1]]); x--; y--; } else if (S[x][y] === S[x - 1][y]) x--; else y--; } return ut;
}
// Berättar vad som hände med bokstäverna, när ordlistan inte säger något särskilt om steget
function handelse(o, n){
  const s = o.steg[n], f = o.steg[n - 1], A = [...f.ord], B = [...s.ord], par = lika(o, n), stor = x => x.toUpperCase(), slag = l => [...new Set(l)].map(c => { const m = l.filter(x => x === c).length; return m > 1 ? ['två', 'tre', 'fyra'][m - 2] + ' ' + c : c; }), rad = l => l.length > 1 ? l.slice(0, -1).join(', ') + ' och ' + l.at(-1) : l[0];
  if (s.bryt) return 'Här översattes ordet, så inga bokstäver följde med.'; if (grund2(f.ord) === grund2(s.ord)) return 'Ordet ändrades inte alls på vägen.';
  const byte = par.filter(p => A[p[0]].toLowerCase() !== B[p[1]].toLowerCase() && /[a-zåäö]/i.test(grund(A[p[0]])) && grund(A[p[0]]) !== grund(B[p[1]])).map(p => `${A[p[0]].toLowerCase()} blev ${B[p[1]].toLowerCase()}`), bort = A.filter((c, k) => /\p{L}/u.test(c) && !/[ʿʾ]/.test(c) && !par.some(p => p[0] === k)).map(c => c.toLowerCase()), nya = B.filter((c, k) => /\p{L}/u.test(c) && !/[ʿʾ]/.test(c) && !par.some(p => p[1] === k)).map(c => c.toLowerCase());
  if (par.length < Math.max(A.length, B.length) * .45) return 'Ordet gjordes om rejält på vägen.';
  const d = []; if (byte.length){ const r = rad([...new Set(byte)].slice(0, 2)); d.push(stor(r[0]) + r.slice(1) + '.'); } if (bort.length) d.push(bort.length > 3 ? 'En bit av ordet föll bort.' : (new Set(bort).size < bort.length ? (r => stor(r[0]) + r.slice(1))(rad(slag(bort))) : `${bort.length > 1 ? 'Bokstäverna' : 'Bokstaven'} ${rad(bort)}`) + ' föll bort.'); if (nya.length && d.length < 2) d.push(nya.length > 3 ? 'Ordet blev längre.' : `${nya.length > 1 ? 'Nya bokstäver är' : 'En ny bokstav är'} ${rad(slag(nya))}.`);
  return d.join(' ') || 'Ordet är nästan sig likt.';
}
const grund2 = s => s.toLowerCase();
const lika = (o, n) => o.steg[n].bryt ? [] : para(o.steg[n - 1].ord, o.steg[n].ord);

function stege(ny){
  const box = nod('div', {id: 'stege'}), svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('aria-hidden', 'true'); box.append(svg);
  const langst = Math.max(...nu.steg.map(s => [...s.ord].length)); box.style.setProperty('--st', Math.min(innerWidth <= 760 || innerHeight <= 520 ? 31 : 42, (panel.clientWidth - 56) / langst / .60) + 'px');
  nu.steg.slice(0, i + 1).forEach((s, n) => { const par = n ? lika(nu, n) : null, ord = nod('span', {class: 'ord', 'aria-hidden': 'true'}, ...[...s.ord].map((c, k) => nod('span', {class: par && !par.some(q => q[1] === k) ? 'ny' : ''}, c)));
    box.append(nod(n === i ? 'div' : 'button', {class: 'steg' + (n === i ? ' nu' : ''), ...(n === i ? {} : {type: 'button', onclick: () => tillbaka(n), 'aria-label': `Tillbaka till ${s.ord}, ${s.sprak}`})}, nod('span', {class: 'dold'}, s.ord + ', '), ord, nod('span', {class: 'var'}, s.skrift && nod('b', {}, s.skrift), s.sprak[0].toUpperCase() + s.sprak.slice(1) + (s.tid ? ', ' + s.tid[0].toLowerCase() + s.tid.slice(1) : '')))); });
  requestAnimationFrame(() => trada(box, svg, ny)); return box;
}
function trada(box, svg, ny){
  const R = box.getBoundingClientRect(), rader = [...box.querySelectorAll('.ord')].map(o => [...o.children].map(c => { const r = c.getBoundingClientRect(); return [r.left + r.width / 2 - R.left, r.top - R.top, r.bottom - R.top, c]; }));
  for (let n = 1; n < rader.length; n++){ const par = lika(nu, n), sist = n === rader.length - 1 && ny;
    const linje = (d, k) => { const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', d); if (k) p.setAttribute('class', k); svg.append(p); if (sist && !lugnt){ const l = p.getTotalLength(); if (k !== 'slut') p.style.strokeDasharray = l; p.animate(k === 'slut' ? [{opacity: 0}, {opacity: 1}] : [{strokeDashoffset: l}, {strokeDashoffset: 0}], {duration: 600, easing: 'ease-out', fill: 'backwards'}); } };
    par.forEach(([a, b, samma]) => { const p = rader[n - 1][a], q = rader[n][b], y0 = p[2] - 5, y1 = q[1] + 9, m = (y0 + y1) / 2; linje(`M${p[0]} ${y0}C${p[0]} ${m} ${q[0]} ${m} ${q[0]} ${y1}`, samma ? '' : 'byte'); if (sist && !lugnt) q[3].animate([{transform: `translate(${p[0] - q[0]}px,${p[1] - q[1]}px)`}, {transform: 'none'}], {duration: 750, easing: 'cubic-bezier(.3,1.25,.5,1)'}); });
    rader[n - 1].forEach((p, a) => { if (!par.some(q => q[0] === a)) linje(`M${p[0]} ${p[2] - 5}v11`, 'slut'); }); if (sist && !lugnt) rader[n].forEach((q, b) => { if (!par.some(p => p[1] === b)) q[3].animate([{opacity: 0, transform: 'scale(.3)'}, {opacity: 1, transform: 'none'}], {duration: 450, delay: 450, fill: 'backwards'}); }); }
}

/* ---- Resan ---- */
function borja(o){ nu = o; i = 0; lage = 'resa'; gissning = null; lappar.className = ''; o.blandat ??= blanda([o.svar, ...o.gissa]); document.title = o.steg[0].ord + ' – Ordens resa'; try { history.replaceState(null, '', '#' + o.id); } catch {} visa(false, true); const s = o.steg[0]; flygTill(inpassa([[s.lon, my(s.lat)]]), 1500); setTimeout(() => sken.ring = .001, lugnt ? 0 : 1100); }
function visa(ny, fokus){
  const s = nu.steg[i], sist = i === nu.steg.length - 1, bet = s.bet && !(i === 0 && s.bet.toLowerCase().includes(nu.svar.slice(0, 5))) && s.bet, lika0 = nu.steg[0].ord.toLowerCase() === nu.svar;
  const knapp = sist ? nod('button', {class: 'stor', type: 'button', onclick: () => { const o = nasta(); o ? borja(o) : hem(true); }}, nasta() ? 'Nästa ord' : 'Se alla resor') : nod('button', {class: 'stor', type: 'button', onclick: vidare}, 'Res vidare');
  panel.replaceChildren(nod('div', {class: 'inre'}, nod('button', {class: 'lank alla', type: 'button', onclick: () => hem(true)}, 'Alla ord'), stege(ny),
    i === 1 && !s.bryt && nod('p', {class: 'nyckel'}, nod('b', {}, 'Röd tråd'), ': samma bokstav. ', nod('b', {class: 'gul'}, 'Gul tråd'), ': ett liknande ljud. Gula bokstäver är nya.'),
    nod('div', {class: 'nytt'}, nod('p', {}, bet && nod('span', {class: 'bet'}, `Betyder ${bet}. `), s.text || handelse(nu, i)),
      i === 0 && lika0 && nod('p', {class: 'fraga'}, 'Det svenska ordet ser likadant ut. Men hur kom det hit?'), i === 0 && !lika0 && nod('p', {class: 'fraga', id: 'fraga'}, 'Vad tror du att det blir på svenska?'), i === 0 && !lika0 && nod('div', {class: 'val', role: 'group', 'aria-labelledby': 'fraga'}, ...nu.blandat.map(x => nod('button', {type: 'button', 'aria-pressed': gissning === x, onclick(e){ gissning = x; for (const b of e.currentTarget.parentNode.children) b.setAttribute('aria-pressed', b === e.currentTarget); }}, x))),
      sist && nod('div', {class: 'svar'}, gissning && nod('p', {}, gissning === nu.svar ? nod('b', {}, 'Du gissade rätt. ') : nod('span', {}, `Du gissade ${gissning}. Rätt svar var `, nod('b', {}, nu.svar), '. ')), nu.slakt.length > 0 && nod('p', {}, nu.slakttext || 'På kartan ser du samma ord i andra språk.')))), knapp);
  $('hogt').textContent = [s.ord, s.sprak, s.tid].filter(Boolean).join(', ') + '. ' + (bet ? bet + '. ' : '');
  const nuSteg = panel.querySelector('.nu'); const inre = panel.firstChild, forra = nuSteg.previousElementSibling; inre.scrollTop = i ? inre.scrollTop + forra.getBoundingClientRect().top - inre.getBoundingClientRect().top - 8 : 0; if (fokus) knapp.focus({preventScroll: true});
  kartlage(sist);
}
function kartlage(slut){
  tomLappar(); const s = nu.steg[i]; vagar = []; prickar = []; tandMal = {};
  nu.steg.slice(0, i + 1).forEach((t, n) => { const k = K.skriftVid(t.lon, t.lat); if (k) tandMal[k] = 1; if (n) vagar.push({p: vagFor(nu, n)}); if (n < i && !(t.lon === s.lon && t.lat === s.lat)){ prickar.push({lon: t.lon, lat: t.lat}); } });
  const l = lapp(s.ord, s.lon, s.lat, {klass: 'resande'}); prickar.push({lon: s.lon, lat: s.lat, r: 7, f: '#d3222f'}); Object.assign(sken, {x: s.lon, y: my(s.lat), k: 1});
  if (slut){ hemma.add(nu.id); spara(); for (const [w, sp, lon, lat, g] of nu.slakt) lapp(w, lon, lat, {klass: 'slakt' + (g ? ' g1' : ''), sprak: sp, avst: -8}); const k = nu.slakt.map(q => [q[2], my(q[3])]); if (!resa) flygTill(inpassa([[s.lon, my(s.lat)], ...k], {luft: 110}), 1500); }
  else nu.steg.slice(0, i).forEach((t, n) => { if (n === nu.steg.slice(0, i).findLastIndex(q => q.lon === t.lon && q.lat === t.lat) && !(t.lon === s.lon && t.lat === s.lat)) lapp(t.ord, t.lon, t.lat, {klass: 'forr'}); });
  ritaOm = true; return l;
}
const nasta = () => { const l = urval.includes(nu) ? urval : ORD, kvar = l.filter(o => o !== nu && !klar(o)); if (kvar.length && l !== ORD) return l.slice(l.indexOf(nu) + 1).find(o => !klar(o)) || kvar[0]; const p = ORD.filter(o => o !== nu && !klar(o)); return p[nu.svar.charCodeAt(0) * 7 % p.length]; };
async function vidare(){
  if (resa) return; const o = nu, n = i + 1, a = o.steg[i], b = o.steg[n], p = vagFor(o, n), langt = p.langd > .1; panel.querySelector('.stor').disabled = true;
  if (langt){ await flygTill(inpassa(p, {max: 14}), Math.abs(p.langd) > 40 ? 1200 : 800); if (nu !== o) return;
    const l = fasta.find(f => f.e.classList.contains('resande')); const v = {p, del: 0}; vagar.push(v); prickar.at(-1).f = '#fff';
    if (!lugnt) await new Promise(klar => resa = {t: 0, ms: 1300 + Math.min(3600, p.langd * 26), p, v, l, klar}); resa = null; if (nu !== o) return; }
  i = n; sken.ring = .001; visa(true, true); const slut = i === o.steg.length - 1; if (!slut && langt) flygTill(inpassa([[b.lon, my(b.lat)]], {max: 11}), 1400);
}
function tillbaka(n){ if (resa){ resa.klar(); resa = null; } i = n; visa(false, true); const s = nu.steg[n]; flygTill(inpassa([[s.lon, my(s.lat)]], {max: 11}), 1100); }

/* ---- Bild för bild ---- */
let senast = 0;
function ram(t){
  requestAnimationFrame(ram); const dt = Math.min(60, t - senast); senast = t; let andrat = ritaOm; ritaOm = false;
  if (flyg){ const f = flyg; f.t += dt; const k = Math.min(1, f.t / f.ms), e = mjuk(k), z = Math.exp(Math.log(f.f.z) + (Math.log(f.m.z) - Math.log(f.f.z)) * e), w = Math.abs(f.m.z / f.f.z - 1) < .01 ? e : (1 / f.f.z - 1 / z) / (1 / f.f.z - 1 / f.m.z); K.kam.z = z; K.kam.x = f.f.x + (f.m.x - f.f.x) * w; K.kam.y = f.f.y + (f.m.y - f.f.y) * w; if (k >= 1){ flyg = null; Object.assign(K.kam, f.m); f.klar(); } andrat = true; }
  if (resa){ const r = resa; r.t += dt; const k = Math.min(1, r.t / r.ms), e = k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2; r.v.del = e; const n = e * 120, a = r.p[Math.floor(n)], b = r.p[Math.min(120, Math.floor(n) + 1)], f = n % 1; sken.x = a[0] + (b[0] - a[0]) * f; sken.y = a[1] + (b[1] - a[1]) * f; r.l.lon = sken.x; r.l.y = sken.y; andrat = true; if (k >= 1){ resa = null; r.klar(); } }
  if (sken.ring){ sken.ring += dt / 1500; if (sken.ring >= 1 || lugnt) sken.ring = 0; andrat = true; }
  for (const k of new Set([...Object.keys(sken.tand), ...Object.keys(tandMal)])){ const m = tandMal[k] || 0, v = sken.tand[k] || 0; if (Math.abs(m - v) > .004){ sken.tand[k] = v + (m - v) * Math.min(1, dt / 260); andrat = true; } }
  if (andrat){ K.rita(sken, vagar, prickar); placera(); }
}
/* Dra och zooma kartan */
{ const P = new Map(); let av = 0; const c = K.lin; const zooma = (x, y, f) => { const [a, b] = K.tillGrad(x, y); K.kam.z = Math.min(40, Math.max(1.5, K.kam.z * f)); const [d, e] = K.tillGrad(x, y); K.kam.x += a - d; K.kam.y += b - e; begransa(); };
  const begransa = () => { K.kam.x = Math.min(150, Math.max(-120, K.kam.x)); K.kam.y = Math.min(my(72), Math.max(my(-40), K.kam.y)); if (flyg){ flyg.klar(); flyg = null; } ritaOm = true; };
  c.addEventListener('pointerdown', e => { if (resa) return; c.setPointerCapture(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]); c.classList.add('drar'); });
  c.addEventListener('pointermove', e => { const q = P.get(e.pointerId); if (!q) return; const n = [e.clientX, e.clientY]; if (P.size === 1){ K.kam.x -= (n[0] - q[0]) / K.kam.z; K.kam.y += (n[1] - q[1]) / K.kam.z; begransa(); } P.set(e.pointerId, n); if (P.size === 2){ const [a, b] = [...P.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (av) zooma((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, d / av); av = d; } });
  const upp = e => { P.delete(e.pointerId); av = 0; if (!P.size) c.classList.remove('drar'); }; c.addEventListener('pointerup', upp); c.addEventListener('pointercancel', upp);
  c.addEventListener('wheel', e => { e.preventDefault(); if (!resa) zooma(e.clientX, e.clientY, Math.exp(-e.deltaY * (e.deltaMode ? .05 : .0016))); }, {passive: false}); }
addEventListener('resize', () => { K.storlek(); ritaOm = true; if (vald) valj(vald, 0); else if (lage !== 'resa') flygTill(hemvy(), 0); else if (!resa) visa(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && lage !== 'hem' && !$('omruta').open) hem(true); });
{ const d = $('omruta'); d.append(nod('h2', {id: 'omrubrik'}, 'Om kartan och källorna'), ...OM.map(t => nod('p', {}, t)), nod('h3', {}, 'Källor'), nod('ul', {}, ...KALLOR.map(([n, u]) => nod('li', {}, nod('a', {href: u, target: '_blank', rel: 'noopener'}, n)))), nod('button', {class: 'stor', type: 'button', onclick: () => d.close()}, 'Stäng')); d.addEventListener('click', e => { if (e.target === d) d.close(); }); }

window.ordensresa = {K, borja, vidare, hem, snabblista, valj, ORD, VISSTE, get i(){ return i; }, get upptagen(){ return !!(resa || flyg); }};
const adress = location.hash, forst = ORD.find(o => '#' + o.id === adress); hem(); Object.assign(K.kam, hemvy()); flyg = null; const snabb = VISSTE.find(o => '#' + o.id === adress); if (forst) borja(forst); else if (snabb) snabblista(snabb); requestAnimationFrame(ram);
