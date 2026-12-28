// Ismerna: salen, världarna och resan mellan dem.
//
// Så hänger det ihop
//   texter.js       all text, årtal och färger
//   salen.js        utställningssalen
//   varldar/*.js    en fil per värld, var och en ger tillbaka en scen, en startplats och sina reglage
//   maleri.js       prickar och penseldrag, former.js träd och människor, dagsljus.js färger som följer ljuset
//   bilder/*.webp   tavlorna i salen, en bild av varje världs startvy
//
// Ny riktning: skriv en fil i varldar/, lägg till den i texter.js (både VERK och RIKTNINGAR) och spara en bild
// i bilder/. Salen får en vägg till av sig själv. Bilden gör du genom att kliva in i världen och köra
// ismerna.tavla() i webbläsarens konsol. Gör likadant när du har ändrat i en värld.
import * as THREE from '../three.module.min.js';
import {klamp, blanda, mjuk, GLSL_BRUS} from './verktyg.js';
import {Pass} from './skarm.js';
import {Gang} from './kontroller.js';
import {byggSalen, TB, TH, R} from './salen.js';
import {skapaGranssnitt} from './granssnitt.js';
import {RIKTNINGAR, VERK} from './texter.js';

THREE.ColorManagement.enabled = false;                      // färgerna i koden är precis de som visas
const $ = id => document.getElementById(id), duk = $('duk'), lugnt = matchMedia('(prefers-reduced-motion:reduce)');
const FOV = 56, BILD = 1.5;                                 // tavlorna är målade med den här synvinkeln och formen

let renderer;
// alpha: false behövs. Penseldragens kanter är halvgenomskinliga, och annars lyser sidans bakgrund igenom som ljusa prickar.
try { renderer = new THREE.WebGLRenderer({canvas: duk, context: duk.getContext('webgl2', {alpha: false, antialias: true, stencil: false, powerPreference: 'high-performance'})}); }
catch { $('status').textContent = 'Webbläsaren kan inte visa 3D. Slå på maskinvaruacceleration i inställningarna, eller prova en annan webbläsare.'; throw new Error('WebGL saknas'); }
renderer.outputColorSpace = THREE.LinearSRGBColorSpace; renderer.autoClear = false;

/* ---------- Kvalitet: svagare datorer får färre penseldrag och lägre upplösning ---------- */
const pek = matchMedia('(pointer:coarse)').matches, liten = pek && Math.min(screen.width, screen.height) < 900, karnor = navigator.hardwareConcurrency || 4, minne = navigator.deviceMemory || 8;
const minns = (k, v) => { try { return v === undefined ? localStorage.getItem('ismerna-' + k) : localStorage.setItem('ismerna-' + k, v); } catch { return null; } };
let kv = +new URLSearchParams(location.search).get('kvalitet') || Math.min(+minns('kvalitet') || 1, liten ? .45 : karnor <= 4 || minne <= 4 ? .55 : .8), sankt = 0;
let skala = Math.min(devicePixelRatio || 1, liten ? 1.6 : 2), matt = {tid: 0, n: 0}, B = 1, H = 1;

const kam = new THREE.PerspectiveCamera(FOV, 1, .05, 900), gang = new Gang(duk), bildladdare = new THREE.TextureLoader(), bilder = {};
const bild = id => bilder[id] ??= new Promise(r => bildladdare.load(`bilder/${id}.webp`, t => { t.anisotropy = 8; r(t); }, undefined, () => r(null)));
const vanta = ms => new Promise(r => setTimeout(r, ms));

// Smala skärmar får större synvinkel på höjden, så att man ändå ser något åt sidorna
const anpassa = f => { const A = B / H, v = 2 * Math.atan(Math.tan(25 * Math.PI / 180) / A) * 180 / Math.PI; return klamp(v, f, 74); };
function storlek(tvinga){
  const b = innerWidth, h = innerHeight; if (!tvinga && b === B && h === H) return; B = b; H = h;
  const max = kv > .7 ? 3.4e6 : 1.7e6, s = Math.min(skala, Math.sqrt(max / (b * h))); renderer.setPixelRatio(s); renderer.setSize(b, h, false);
  kam.aspect = b / h; kam.updateProjectionMatrix(); const px = duk.width, py = duk.height; sal?.storlek(px, py, kv); varld?.andraStorlek?.(px, py, kam);
}
addEventListener('resize', () => storlek());

/* ---------- Tillstånd ---------- */
let sal = null, varld = null, varldId = null, lage = 'start', flykt = null, tid = 0, varldTid = 0, tackFov = null, senast = 0, pekat = null, malGir = null;
const tona = new Pass(`varying vec2 vUv; uniform sampler2D t; uniform vec4 uRut; uniform float uA; ${GLSL_BRUS} void main(){ vec2 u = uRut.xy + vUv * uRut.zw; vec3 c = texture2D(t, u).rgb; float n = moln(vUv * vec2(7., 5.)) * .55 + brus(vUv * vec2(38., 9.)) * .15; gl_FragColor = vec4(c, smoothstep(0., .30, uA - n * (1. - uA) - (1. - uA) * .02)); }`,
  {t: {value: null}, uRut: {value: new THREE.Vector4(0, 0, 1, 1)}, uA: {value: 0}}, {transparent: true});
let vantar = null, toning = null;                                          // {fran, till, t, T, klar}
const tonaTill = (till, T, bildnamn, rut) => new Promise(async r => { const t = await bild(bildnamn); if (!t) return r(); tona.uniforms.t.value = t; if (rut) tona.uniforms.uRut.value.set(...rut); toning = {fran: tona.uniforms.uA.value, till, t: 0, T: lugnt.matches ? .25 : T, klar: r}; });

// Hur mycket av tavlan som syns när den täcker hela skärmen
const tack = (b, h, fov, andel = 1) => { const A = kam.aspect, t = Math.tan(fov * Math.PI / 360), d = Math.min(h / (2 * t), b / (2 * t * A)) * .985, vh = 2 * d * t / h, vb = 2 * d * t * A / b * andel; return {d, rut: [.5 - vb / 2, .5 - vh / 2, vb, vh], fov: v => 2 * Math.atan(Math.tan(v * Math.PI / 360) * vh) * 180 / Math.PI}; };
const helbild = () => { const A = kam.aspect; return A > BILD ? [0, .5 - BILD / A / 2, 1, BILD / A] : [.5 - A / BILD / 2, 0, A / BILD, 1]; };

/* ---------- Bygga en värld medan resan pågår ---------- */
async function byggVarld(id){
  const m = await import(`./varldar/${id}.js`); let sist = performance.now();
  const paus = () => performance.now() - sist > 9 ? new Promise(r => { const f = () => { sist = performance.now(); r(); }; document.hidden ? setTimeout(f, 0) : requestAnimationFrame(f); }) : undefined;
  await paus(); const v = await m.bygg({renderer, kvalitet: kv, paus, bild});
  v.andraStorlek?.(duk.width, duk.height, kam);
  try { await Promise.race([renderer.compileAsync(v.scen, kam), vanta(3000)]); } catch {}
  return v;
}
function lamna(){ if (!varld) return; granssnitt.stang(); const v = varld; varld = null; varldId = null; v.rensa(); renderer.renderLists.dispose(); }
function gaIn(id, v, fovStart){
  varld = v; varldId = id; varldTid = 0; lage = 'varld'; gang.stall(v.start, v); gang.pa = true; gang.rort = false; v.andraStorlek?.(duk.width, duk.height, kam);
  tackFov = {fran: fovStart ?? anpassa(v.start.fov), t: 0}; granssnitt.oppna(id, v); granssnitt.lage('varld'); document.title = `${RIKTNINGAR[id].namn} – Ismerna`; duk.setAttribute('aria-label', `Värld i stilen ${RIKTNINGAR[id].namn}. Dra för att se dig om, använd piltangenterna för att gå.`);
  if (!pek && !gaIn.visat){ gaIn.visat = true; setTimeout(() => { if (varld === v && lage === 'varld' && !gang.rort){ granssnitt.status('Dra för att se dig om. Gå med piltangenterna eller mushjulet.', 6500); } }, 2600); }
  // En skylt som öppnas av sig själv, om det finns plats mellan texten och reglagen
  vantar = B >= 1100 && H >= 600 ? v.punkter?.find(p => p.oppna)?.id : null;
  satt(id); matt = {tid: 0, n: 0}; if (document.activeElement === document.body || document.activeElement?.closest?.('#fot,#knappar,#punkter')) $('rubrik')?.focus({preventScroll: true});
}
const satt = id => { try { if ((location.hash.slice(1) || 'salen') !== id) location.hash = id; } catch {} };   // så att webbläsarens bakåt- och framåtknappar fungerar

const flyg = (T, steg) => new Promise(r => flykt = {t: 0, T, steg, klar: r});
const mellan = k => k * k * k * (k * (k * 6 - 15) + 10);
const rotFor = (gir, lut) => new THREE.Quaternion().setFromEuler(new THREE.Euler(lut, gir, 0, 'YXZ'));

// In i en tavla
async function kliv(id){
  if (!id || lage === 'flyg' || lage === 'start' || id === varldId) return;
  document.body.classList.add('igang');
  if (lage === 'varld') return byt(id);
  const v = sal.verk.find(x => x.id === id); if (!v) return byt(id);
  lage = 'flyg'; granssnitt.lage('flyg'); granssnitt.tips(''); gang.pa = false; malGir = null;
  let klar = null; const bygge = byggVarld(id).then(x => klar = x, e => { console.error(e); klar = 'fel'; });
  if (lugnt.matches){ tona.uniforms.uA.value = 0; await tonaTill(1, .3, id, helbild()); }
  const p0 = kam.position.clone(), q0 = kam.quaternion.clone(), f0 = kam.fov, f1 = anpassa(FOV), T = tack(TB, TH, f1), p2 = v.mitt.clone().addScaledVector(v.n, T.d), q1 = rotFor(-v.a, 0), pm = v.mitt.clone().addScaledVector(v.n, Math.max(T.d + 1.6, 3.6)).lerp(p0, .22);
  if (!lugnt.matches) await flyg(2.1, k => { const e = mellan(k), a = 1 - e; kam.position.set(0, 0, 0).addScaledVector(p0, a * a).addScaledVector(pm, 2 * a * e).addScaledVector(p2, e * e); kam.quaternion.slerpQuaternions(q0, q1, mjuk(0, .72, k)); kam.fov = blanda(f0, f1, e); });
  if (!klar){ const t = setTimeout(() => granssnitt.status('Målar världen …'), 700); await bygge; clearTimeout(t); granssnitt.status(''); }
  if (klar === 'fel') return fel(id);
  tona.uniforms.uA.value = 1; await tonaTill(1, .01, id, T.rut); gaIn(id, klar, T.fov(klar.start.fov)); tonaTill(0, 1.25, id);
}
// Direkt från en värld till en annan, utan att gå via salen
async function byt(id){
  lage = 'flyg'; granssnitt.lage('flyg'); gang.pa = false; tona.uniforms.uA.value = 0; await tonaTill(1, .7, id, helbild()); lamna(); granssnitt.status('Målar världen …');
  try { const v = await byggVarld(id); granssnitt.status(''); const A = kam.aspect; gaIn(id, v, 2 * Math.atan(Math.tan(v.start.fov * Math.PI / 360) * Math.min(1, BILD / A)) * 180 / Math.PI); tonaTill(0, 1.25, id); } catch (e){ console.error(e); fel(id); }
}
// Genom porten i en värld, som från symbolismen till den svenska
async function vidare(){
  const p = varld?.port; if (!p || lage !== 'varld') return; const id = p.mal; lage = 'flyg'; granssnitt.lage('flyg'); gang.pa = false;
  let klar = null; const bygge = byggVarld(id).then(x => klar = x, e => { console.error(e); klar = 'fel'; }), n = new THREE.Vector3(0, 0, 1).applyQuaternion(p.mesh.quaternion), f0 = kam.fov, f1 = anpassa(FOV), T = tack(p.b, p.h, f1, p.b / p.h / BILD), p0 = kam.position.clone(), q0 = kam.quaternion.clone(), p2 = p.pos.clone().addScaledVector(n, T.d), q1 = rotFor(Math.atan2(n.x, n.z), 0), qv = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(p0, p.pos, new THREE.Vector3(0, 1, 0)));
  if (lugnt.matches){ tona.uniforms.uA.value = 0; await tonaTill(1, .3, id, helbild()); }
  else await flyg(4.4, k => { const e = mellan(k), a = 1 - e; kam.position.set(0, 0, 0).addScaledVector(p0, a * a).addScaledVector(p.vag, 2 * a * e).addScaledVector(p2, e * e); kam.quaternion.slerpQuaternions(q0, qv, mjuk(0, .34, k)).slerp(q1, mjuk(.35, .9, k)); kam.fov = blanda(f0, f1, e); });
  if (!klar){ granssnitt.status('Målar världen …'); await bygge; granssnitt.status(''); } if (klar === 'fel') return fel(id);
  tona.uniforms.uA.value = 1; await tonaTill(1, .01, id, T.rut); lamna(); gaIn(id, klar, T.fov(klar.start.fov)); tonaTill(0, 1.4, id);
}
// Tillbaka ut i salen: tavlan sluter sig och man backar ut ur den
async function salen(){
  if (lage !== 'varld') return; lage = 'flyg'; granssnitt.lage('flyg'); gang.pa = false; let id = varldId; while (!VERK.includes(id)) id = RIKTNINGAR[id].fran; const v = sal.verk.find(x => x.id === id), f1 = anpassa(FOV), T = tack(TB, TH, f1);
  tona.uniforms.uA.value = 0; await tonaTill(1, .65, id, T.rut); lamna(); sal.storlek(duk.width, duk.height, kv);
  const u = utsikt(v), ut = new THREE.Vector3(Math.sin(v.a) * u, 0, -Math.cos(v.a) * u), p2 = v.mitt.clone().addScaledVector(v.n, T.d), q = rotFor(-v.a, 0); ut.y = 1.65; kam.fov = f1; kam.position.copy(p2); kam.quaternion.copy(q);
  lage = 'flyg'; renderer.shadowMap.enabled = false; tonaTill(0, .35, id); const q2 = rotFor(-v.a, .06);
  await flyg(lugnt.matches ? .01 : 1.7, k => { const e = mellan(k); kam.position.lerpVectors(p2, ut, e); kam.quaternion.slerpQuaternions(q, q2, e); });
  gang.stall({x: ut.x, z: ut.z, gir: -v.a, lut: .06}, sal); gang.pa = true; lage = 'sal'; granssnitt.lage('sal'); granssnitt.vald = null; document.title = 'Ismerna'; satt('salen'); duk.focus({preventScroll: true});
}
function fel(id){ lage = 'flyg'; tona.uniforms.uA.value = 0; granssnitt.status(`Världen för ${RIKTNINGAR[id].iBestamd} gick inte att bygga. Ladda om sidan och försök igen.`); setTimeout(() => { granssnitt.status(''); lamna(); gang.pa = true; lage = 'sal'; granssnitt.lage('sal'); }, 4500); }
// Till tavlan bredvid, med pilarna på mobilen
function steg(d){
  if (lage !== 'sal') return; let i = VERK.indexOf(malId || granssnitt.vald); if (i < 0) i = sal.verk.map((v, k) => [Math.abs(Math.atan2(Math.sin(-v.a - gang.gir), Math.cos(-v.a - gang.gir))), k]).sort((a, b) => a[0] - b[0])[0][1] - (d > 0 ? 1 : 0) + (d < 0 ? 1 : 0);
  const id = VERK[(i + d + VERK.length) % VERK.length]; vand(id); malId = id;
}
let malId = null;                                           // dit man är på väg, så att flera snabba tryck räknas
// Gå fram till en tavla i salen
// På en smal skärm ställer man sig på andra sidan bänken, så att hela tavlan får plats.
const utsikt = v => { const t = Math.tan(anpassa(FOV) * Math.PI / 360), behov = Math.max((TB + .7) / 2 / (t * B / H), 2.2 / t), r = R - behov; return Math.min(2.5, r < 1.5 ? -1.55 : r); };
function vand(id){
  if (lage !== 'sal') return; const v = sal.verk.find(x => x.id === id), r1 = utsikt(v), a1 = r1 < 0 ? v.a + Math.PI : v.a, a0 = Math.atan2(gang.x, -gang.z), r0 = Math.hypot(gang.x, gang.z), d = Math.atan2(Math.sin(a1 - a0), Math.cos(a1 - a0)), g0 = gang.gir, g1 = -v.a, dg = Math.atan2(Math.sin(g1 - g0), Math.cos(g1 - g0)), l0 = gang.lut;
  malId = null; gang.stanna(); gang.markera(); malGir = {t: 0, T: lugnt.matches ? .01 : .7 + Math.abs(d) * .45, f(k){ const e = mjuk(0, 1, k), a = a0 + d * e, r = Math.max(1.5, blanda(r0, Math.abs(r1), e)); gang.x = Math.sin(a) * r; gang.z = -Math.cos(a) * r; gang.gir = g0 + dg * e; gang.lut = blanda(l0, .06, e); }};
}

/* ---------- Pekaren ---------- */
const stral = new THREE.Raycaster(), ndc = new THREE.Vector2(), traff = (x, y) => { ndc.set(x / B * 2 - 1, 1 - y / H * 2); stral.setFromCamera(ndc, kam); return stral; };
const mark = plats => { const o = stral.ray.origin, d = stral.ray.direction; let t = .5; for (let i = 0; i < 160; i++){ const x = o.x + d.x * t, z = o.z + d.z * t; if (o.y + d.y * t < (plats.hojd?.(x, z) ?? 0)) return {x, z, t}; t *= 1.045; } return null; };
gang.klick = (x, y) => {
  traff(x, y);
  if (lage === 'sal'){ const t = stral.intersectObjects(sal.verk.map(v => v.tavla))[0]; if (t) return kliv(t.object.userData.id); const m = mark(sal); if (m) gang.ga(m.x, m.z); }
  else if (lage === 'varld'){
    if (granssnitt.punktNoder.some(p => p.w.classList.contains('oppen'))) return granssnitt.stangPunkter();
    if (varld.port && stral.intersectObject(varld.port.mesh)[0]) return vidare();
    if (varld.skylt && stral.intersectObject(varld.skylt.mesh)[0]) return granssnitt.oppnaPunkt(varld.skylt.id);
    const m = mark(varld); if (m){ const dx = m.x - gang.x, dz = m.z - gang.z, d = Math.hypot(dx, dz), k = Math.min(1, 7 / d); gang.ga(gang.x + dx * k, gang.z + dz * k); }
  }
};
gang.hover = (x, y) => { pekat = [x, y]; };
gang.forstaRorelse = () => { granssnitt.tips(''); if (lage === 'varld') granssnitt.status(''); if (lage === 'sal') document.body.classList.add('igang'); };
document.querySelectorAll('#ga button').forEach(k => { k.onpointerdown = e => { e.preventDefault(); k.setPointerCapture(e.pointerId); gang.knapp = +k.dataset.ga; gang.markera(); }; k.onpointerup = k.onpointercancel = () => gang.knapp = 0; });
duk.addEventListener('keydown', e => { if (e.key === 'Enter' && lage === 'sal' && granssnitt.vald) kliv(granssnitt.vald); });
addEventListener('keydown', e => { if (e.key !== 'Escape' || $('omruta').open) return; if (granssnitt.punktNoder.some(p => p.w.classList.contains('oppen'))) granssnitt.stangPunkter(); else if (lage === 'varld' && !document.fullscreenElement) salen(); });
addEventListener('hashchange', () => { const h = location.hash.slice(1); if (lage === 'flyg' || lage === 'start') return; if (RIKTNINGAR[h]) kliv(h); else if (lage === 'varld') salen(); });

const granssnitt = skapaGranssnitt({steg, kliv, salen, vidare, vand, rort(){ granssnitt.tips(''); }});
{ const a = $('alla'); a.hidden = !/\/lara\//.test(location.pathname); const f = $('helskarm'); f.hidden = !document.fullscreenEnabled; f.onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => f.hidden = true); document.addEventListener('fullscreenchange', () => f.lastElementChild.textContent = document.fullscreenElement ? 'Avsluta helskärm' : 'Helskärm'); }
duk.addEventListener('webglcontextlost', e => { e.preventDefault(); const s = $('status'); s.textContent = 'Datorns grafik startade om och bilden försvann.'; const k = document.createElement('button'); k.textContent = 'Ladda om'; k.onclick = () => location.reload(); s.append(k); s.classList.add('syns'); });

/* ---------- En bild i taget ---------- */
const v3 = new THREE.Vector3(), punkter = () => {
  const oppen = granssnitt.punktNoder.find(p => p.w.classList.contains('oppen'));
  for (const p of granssnitt.punktNoder){
    v3.copy(p.pos); if (p.folj) v3.set(p.folj.position.x, p.pos.y, p.folj.position.z); if (p.pos.length() > 150) v3.add(kam.position);
    v3.project(kam); const x = (v3.x * .5 + .5) * B, y = (.5 - v3.y * .5) * H, syns = v3.z < 1 && x > -10 && x < B + 10 && y > 40 && y < H - 10; p.w.style.visibility = syns && (!oppen || oppen === p) ? 'visible' : 'hidden';
    if (syns){ p.w.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; if (p === oppen){ const b = Math.min(p.w.classList.contains('bred') ? 160 : 136, (B - 32) / 2) + 16; p.w.style.setProperty('--dx', Math.round(klamp(x, b, B - b) - x) + 'px'); p.w.classList.toggle('upp', y > H * .58); } }
  }
};
function lupp(){
  const L = granssnitt.lupp; if (!L) return; const s = duk.width / B, r = 17 * s, x = (pekat ? pekat[0] : B * .5) * s, y = (pekat ? pekat[1] : H * .42) * s;
  try { L.x.drawImage(duk, x - r, y - r, r * 2, r * 2, 0, 0, 96, 96); const d = L.x.getImageData(0, 0, 96, 96).data; let a = 0, b = 0, c = 0, n = 0; for (let i = 0; i < d.length; i += 28){ a += d[i]; b += d[i + 1]; c += d[i + 2]; n++; } L.o.style.background = `rgb(${a / n | 0},${b / n | 0},${c / n | 0})`; } catch {}
}
let raknare = 0;
function rita(dt){
  tid += dt; if (toning){ toning.t += dt; const k = Math.min(1, toning.t / toning.T); tona.uniforms.uA.value = blanda(toning.fran, toning.till, k); if (k >= 1){ const r = toning.klar; toning = null; r(); } }
  if (flykt){ flykt.t += dt; const k = Math.min(1, flykt.t / flykt.T); flykt.steg(k); kam.updateProjectionMatrix(); if (k >= 1){ const r = flykt.klar; flykt = null; r(); } }
  const plats = varld || sal; if (!plats) return;
  if (malGir && lage === 'sal'){ malGir.t += dt; const k = Math.min(1, malGir.t / malGir.T); malGir.f(k); if (k >= 1 || gang.pekare.size) malGir = malId = null; }
  if (lage === 'sal' || lage === 'varld'){
    gang.uppdatera(dt, plats); let f = anpassa(varld ? varld.start.fov : FOV);
    if (varld && tackFov){ tackFov.t += dt; const k = Math.min(1, tackFov.t / 1.7); f = blanda(tackFov.fran, f, mjuk(0, 1, k)); if (k >= 1) tackFov = null; }
    if (kam.fov !== f){ kam.fov = f; kam.updateProjectionMatrix(); varld?.andraStorlek?.(duk.width, duk.height, kam); } gang.fov = f; gang.till(kam);
    if (!gang.rort && !lugnt.matches){ const s = Math.min(1, (varld ? varldTid - 1 : tid) * .25); if (s > 0) kam.rotation.y += Math.sin((varld ? varldTid - 1 : tid) * .32) * .035 * s; }   // lugn gungning tills någon rör sig
  }
  kam.updateMatrixWorld(); renderer.setRenderTarget(null); renderer.clear();
  if (varld){ varldTid += dt; varld.uppdatera(varldTid, dt, kam); if (varld.rita) varld.rita(renderer, kam); else renderer.render(varld.scen, kam); }
  else sal.rita(renderer, kam, kv);
  if (tona.uniforms.uA.value > .001 && tona.uniforms.t.value) tona.rita(renderer);
  raknare++; if (lage === 'varld'){ punkter(); if (vantar && varldTid > 3.2){ const p = granssnitt.punktNoder.find(p => p.id === vantar); vantar = null; if (p?.w.style.visibility === 'visible') granssnitt.oppnaPunkt(p.id); } if (raknare % 5 === 0) lupp(); if (varld.port && pekat){ const p = !!traff(...pekat).intersectObject(varld.port.mesh)[0]; varld.port.hover?.(p ? 1 : 0); duk.classList.toggle('val', p); } if (varld.skylt && pekat) duk.classList.toggle('val', !!traff(...pekat).intersectObject(varld.skylt.mesh)[0]); }
  if (lage === 'sal'){
    let bast = null, min = .42; for (const v of sal.verk){ const dx = v.mitt.x - gang.x, dz = v.mitt.z - gang.z, a = Math.atan2(-dx, -dz) - gang.gir, d = Math.abs(Math.atan2(Math.sin(a), Math.cos(a))); if (d < min){ min = d; bast = v; } } granssnitt.markera(bast?.id || null);
    const t = pekat && !gang.pekare.size ? traff(...pekat).intersectObjects(sal.verk.map(v => v.tavla))[0]?.object : null; duk.classList.toggle('val', !!t); for (const v of sal.verk){ const m = v.tavla === t ? 1 : 0, u = v.mat.uniforms.uHover; u.value += (m - u.value) * Math.min(1, dt * 9); v.vagg.material.uniforms.uH.value = u.value; }
  }
}
function ram(nu){
  requestAnimationFrame(ram); const dt = Math.min(.05, (nu - senast) / 1000 || .016); const ms = nu - senast; senast = nu; if (document.hidden) return;
  // Hackar det? Sänk upplösningen ett steg i taget. Görs före ritandet, för duken töms när den byter storlek.
  if (!flykt && !toning && (lage === 'sal' || lage === 'varld')){ matt.tid += Math.min(ms, 250); if (++matt.n >= 45 || matt.tid > 3500){ const m = matt.tid / matt.n; matt = {tid: 0, n: 0}; if (m > 36 && skala > .55){ skala *= .82; storlek(true); if (++sankt >= 2 && kv > .4){ kv = Math.max(.4, kv * .7); minns('kvalitet', kv.toFixed(2)); } } } }
  rita(dt);
}

/* ---------- Start ---------- */
(async () => {
  try { await Promise.all(['400 20px "Familjen Grotesk"', '600 20px "Familjen Grotesk"', '700 20px "Familjen Grotesk"', '700 20px "Stardos Stencil"'].map(f => document.fonts.load(f))); } catch {}
  sal = byggSalen(bild); storlek(true);
  const smal = B < H, v = sal.verk.find(x => x.id === 'symbolism'), u = utsikt(v);
  gang.stall(smal ? {x: Math.sin(v.a) * u, z: -Math.cos(v.a) * u, gir: -v.a, lut: .06} : {x: 0, z: 5.1, gir: 0, lut: .045}, sal);
  await Promise.race([sal.klar, vanta(2500)]); const h = location.hash.slice(1);
  requestAnimationFrame(ram); granssnitt.status(''); lage = 'sal'; granssnitt.lage('sal');
  if (RIKTNINGAR[h]) return byt(h);
  setTimeout(() => { if (!gang.rort && lage === 'sal') granssnitt.tips(pek ? 'Dra med fingret för att se dig om. Tryck på en tavla för att kliva in.' : 'Dra för att se dig om. Klicka på golvet för att gå.'); if (pek) setTimeout(() => granssnitt.tips(''), 6000); }, 1200);
  setTimeout(() => VERK.forEach(id => import(`./varldar/${id}.js`)), 2500);   // hämta världarnas kod i lugn och ro
})();

// För felsökning i konsolen
// ismerna.tavla() sparar startvyn i den värld man står i, så att tavlan i salen kan målas om efter en ändring
async function tavla(){
  const v = varld, id = varldId; if (!v) return 'Kliv in i en värld först.'; const mal = [renderer.getPixelRatio(), innerWidth, innerHeight]; renderer.setPixelRatio(1); renderer.setSize(1536, 1024, false);
  kam.aspect = BILD; kam.fov = v.start.fov; kam.updateProjectionMatrix(); gang.stall(v.start, v); gang.till(kam); kam.updateMatrixWorld(); v.andraStorlek?.(1536, 1024, kam); v.genast?.(); v.uppdatera(0, 0, kam); renderer.clear(); v.rita ? v.rita(renderer, kam) : renderer.render(v.scen, kam);
  const a = document.createElement('a'); a.href = duk.toDataURL('image/webp', .78); a.download = id + '.webp'; a.click(); renderer.setPixelRatio(mal[0]); storlek(true); varldTid = 0; return `Lägg ${id}.webp i mappen bilder.`;
}
window.ismerna = {THREE, renderer, tavla, kam, gang, get sal(){ return sal; }, get varld(){ return varld; }, get lage(){ return lage; }, kliv, salen, vidare, vand, rita, get kv(){ return kv; }};
