/* VR-version av /snobollskriget. Samma spel som där, plus avsnittet VR längst ner. Byggs med `npm run snoboll` i /vr. */
import * as THREE from 'three';
import { OGA, LON, LAT, plats, EXP, GEM, SS, helskarm, bakgrund, vallen, Dekaler, lasDjup, djupI, punktI, normalI, markY } from '../../../snobollskriget/src/varld.js';
import { lasFigur, Figur, POSE, KLADER } from '../../../snobollskriget/src/figur.js';
import { ljud, speldosa } from '../../../snobollskriget/src/ljud.js';
import { VRBas, skylt, rundruta } from '../../src/bas.js';
import { Bokstaver } from '../../src/bokstaver.js';
import { Kamera, Gester, ritaKropp } from '../../../snobollskriget/src/rorelse.js';
const $ = id => document.getElementById(id), V3 = THREE.Vector3, klm = (x, a, b) => Math.max(a, Math.min(b, x)), sl = (a, b) => a + Math.random() * (b - a), val = a => a[Math.floor(Math.random() * a.length)];
const las = (k, d) => { try { return JSON.parse(localStorage.getItem('snobollskriget_' + k)) ?? d; } catch (e) { return d; } }, skriv = (k, v) => { try { localStorage.setItem('snobollskriget_' + k, JSON.stringify(v)); } catch (e) {} };
const pek = matchMedia('(pointer:coarse)').matches || location.hash === '#pek'; document.body.classList.toggle('pek', pek);
const D = window.SNODATA || {}, url = n => D[n] || '../../snobollskriget/data/' + n, hamta = async n => { if (!D[n]) { const r = await fetch(url(n)); if (!r.ok) throw Error(n + ' ' + r.status); return r.arrayBuffer(); } const b = atob(D[n].split(',')[1]), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u.buffer; };
let R, scen, scenB, scenF, kam, W = 1, H = 1, px = 1, T = 0, lage = 'laddar', rekord = las('rekord', 0);
const oga = new V3(0, OGA, 0);

/* ---------- start ---------- */
const bild = n => new Promise((ok, fel) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => fel(Error(n)); i.src = url(n); });
const steg = (() => { let n = 0; return p => p.then(x => { n++; $('stapel').style.width = n / 7 * 100 + '%'; return x; }); })();
async function start() {
  const cv = $('duk'); R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' }); R.autoClear = false; R.toneMapping = THREE.CustomToneMapping; R.toneMappingExposure = EXP; R.sortObjects = true;
  const stor = Math.max(screen.width, screen.height) * devicePixelRatio > 1700 && R.capabilities.maxTextureSize >= 4096 && !(pek && (navigator.deviceMemory || 8) < 4);
  const [pano, djup, vall, lj, fg, fl, ar] = await Promise.all([bild(stor && !pek ? 'pano.webp' : 'pano_liten.webp'), bild('djup.webp'), bild('vall.webp'), hamta('ljus.bin'), hamta('figur.bin').then(lasFigur), hamta('figur_lod.bin').then(lasFigur), hamta('arm.bin').then(lasFigur)].map(steg));
  const tex = (i, srgb, nar) => { const t = new THREE.Texture(i); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.generateMipmaps = false; t.minFilter = t.magFilter = nar ? THREE.NearestFilter : THREE.LinearFilter; t.premultiplyAlpha = false; t.needsUpdate = true; return t; };
  GEM.pano.value = tex(pano, true); GEM.djup.value = tex(djup, false, true); GEM.vall.value = tex(vall, true); lasDjup(djup);
  // ljuset från gatan lyser på figurerna
  const f = new Float32Array(lj), w = 128, h = 64, d = new Float32Array(f.length); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const sx = (x + w / 4) % w; for (let k = 0; k < 4; k++) d[((h - 1 - y) * w + x) * 4 + k] = f[(y * w + sx) * 4 + k]; }
  const dt = new THREE.DataTexture(d, w, h, THREE.RGBAFormat, THREE.FloatType); dt.mapping = THREE.EquirectangularReflectionMapping; dt.minFilter = dt.magFilter = R.extensions.get('OES_texture_float_linear') ? THREE.LinearFilter : THREE.NearestFilter; dt.needsUpdate = true; const pm = new THREE.PMREMGenerator(R); const env = pm.fromEquirectangular(dt).texture;
  scen = new THREE.Scene(); scenB = new THREE.Scene(); scenF = new THREE.Scene(); scen.environment = scenF.environment = env; kam = new THREE.PerspectiveCamera(46, 1, .05, 600); kam.rotation.order = 'YXZ';
  scenB.add(bakgrund); splatt = new Dekaler(70); skugg = new Dekaler(14, true); skugg.m.renderOrder = 1; splatt.m.renderOrder = 2; scenB.add(skugg.m, splatt.m); vallen.renderOrder = 1;
  const lykt = (u, v, y, s, r) => { const l = new THREE.PointLight('#ff9d55', s, r, 1.6); plats(u, v, y, l.position); scen.add(l); }; lykt(3.6, -4.4, 4, 9, 16); lykt(24.8, 4.3, 4, 12, 20); lykt(36, -4.6, 4, 12, 20); lykt(12, 6.2, 2.4, 5, 12); lykt(26, -7.6, 2.2, 6, 14);
  FG = fg; FL = fl; byggArm(ar); byggBollar(); byggPartiklar(); byggPulka(); matt(); addEventListener('resize', matt); window.__spel = { poang: n => { S.poang += n; ritaPoang(); }, S, POSE, get fi() { return fiender; }, kam, GEM, nyFiende, kasta, R, ta: p => { fro = p; }, tick, ducka, bollar: () => bollar, lage: () => lage };
  $('laddar').hidden = true; meny(); vr.koppla(R, kam); vr.knapp($('vrB'), $('vrInfo')); R.setAnimationLoop(bildruta);
}
let splatt, skugg, FG, FL, kval = 1;
function matt() { if (R.xr.isPresenting) return; W = innerWidth; H = innerHeight; px = Math.min(devicePixelRatio || 1, pek ? 2 : 2) * kval; R.setPixelRatio(px); R.setSize(W, H, false); kam.aspect = W / H; const hf = W > H ? 0 : 47; kam.fov = W > H ? 47 : Math.min(76, 2 * Math.atan(Math.tan(hf * Math.PI / 360) / kam.aspect) * 180 / Math.PI); kam.updateProjectionMatrix(); }

/* ---------- spelarens läge ---------- */
const S = { yaw: 0, pitch: .02, my: 0, mp: .02, huk: 0, vill: false, ammo: 6, ladd: 0, varme: 5, poang: 0, komb: 0, kombT: 0, vag: 0, sek: 0, kast: 9, skak: 0, traff: 0, fro: 0, kvar: 0, spawnT: 0, paus: 0, antal: 0, traffar: 0, kastade: 0 };
let fro = null; const kant = () => { const v = kam.fov * Math.PI / 360, h = Math.atan(Math.tan(v) * kam.aspect); return [LON - h - .01, LAT - v - .01]; };

/* ---------- snöbollar ---------- */
let bollM, bollar = [];
function snogeo(r, d) { const g = new THREE.IcosahedronGeometry(r, d), p = g.attributes.position, v = new V3(), n = (a, b, c) => { const s = Math.sin(a * 12.9 + b * 78.2 + c * 37.7) * 43758.5; return s - Math.floor(s); }, s3 = (x, y, z) => { const i = [x, y, z].map(Math.floor), f = [x, y, z].map((q, k) => { q -= i[k]; return q * q * (3 - 2 * q); }); let s = 0; for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) for (let c = 0; c < 2; c++) s += n(i[0] + a, i[1] + b, i[2] + c) * (a ? f[0] : 1 - f[0]) * (b ? f[1] : 1 - f[1]) * (c ? f[2] : 1 - f[2]); return s; }; for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const u = v.clone().normalize(); v.multiplyScalar(.88 + .16 * s3(u.x * 2.3 + 5, u.y * 2.3 + 5, u.z * 2.3 + 5) + .09 * s3(u.x * 7 + 9, u.y * 7 + 9, u.z * 7 + 9)); p.setXYZ(i, v.x, v.y, v.z); } g.deleteAttribute('uv'); const q = g.toNonIndexed ? g : g; q.computeVertexNormals(); const m = new Map(), nn = q.attributes.normal; for (let i = 0; i < p.count; i++) { const k = [p.getX(i), p.getY(i), p.getZ(i)].map(x => x.toFixed(5)).join(); const e = m.get(k) || new V3(); e.add(v.fromBufferAttribute(nn, i)); m.set(k, e); } for (let i = 0; i < p.count; i++) { const e = m.get([p.getX(i), p.getY(i), p.getZ(i)].map(x => x.toFixed(5)).join()).clone().normalize(); nn.setXYZ(i, e.x, e.y, e.z); } return g; }
const snomat = () => new THREE.MeshStandardMaterial({ color: '#dfe4ee', roughness: .85 });
function byggBollar() { bollM = new THREE.InstancedMesh(snogeo(1, 4), snomat(), 40); bollM.frustumCulled = false; bollM.count = 0; scen.add(bollM); }
const G = 9.8, _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _a = new V3(), _b = new V3(), _c = new V3();
function skjut(fran, mal, fart, r, agare, extra) { const d = _a.copy(mal).sub(fran), t = d.length() / fart, v = d.multiplyScalar(1 / t).clone(); v.y += .5 * G * t; const b = { p: fran.clone(), v, r, agare, t: 0, tt: t, rot: sl(0, 6), hp: 1, ...extra }; bollar.push(b); return b; }
function strale(x, y) { return new V3(x / W * 2 - 1, 1 - y / H * 2, .5).unproject(kam).sub(kam.position).normalize(); }
/** Kast mot en punkt på skärmen. Siktet hjälper till lite om någon är nära, även om de springer. */
function kasta(x, y) {
  if (lage !== 'spel') return; ljud.vack(); if (S.huk > .35 || S.kast < .16) return; if (S.ammo <= 0) { ljud.tom(); puls('ammo'); if (!S.tomT || T - S.tomT > 4) { S.tomT = T; sag(kropp.pa ? 'Slut på snö! Huka dig.' : pek ? 'Slut på snö! Håll Ducka.' : 'Slut på snö! Håll mellanslag.'); } return; }
  const r = strale(x, y); let mal = punktI(r); if (mal.length() > 60) mal = r.clone().multiplyScalar(55).add(oga); let bast = pek ? .085 : .055, m = null; const FA = 33;
  for (const b of bollar) if (b.agare) { const a = _a.copy(b.p).sub(oga), l = a.length(), v = a.angleTo(r) - .02; if (v < bast * .9) { bast = v; const t = l / (FA + 14); m = b.p.clone().addScaledVector(b.v, t); } }
  if (!m) for (const f of fiender) if (f.lever) for (const [q, rr] of [[f.fig.huvud, .13], [f.fig.brost, .26], [f.fig.hoft, .24]]) { const a = _a.copy(q).sub(oga), l = a.length(), v = a.angleTo(r) - rr / l; if (v < bast) { bast = v; const nara = r.clone().multiplyScalar(l).add(oga); m = q.clone().lerp(nara, .25).addScaledVector(f.v, l / FA * .85); } }
  S.ammo--; S.kast = 0; S.kastade++; ljud.kast(); ritaAmmo(); const fran = new V3(.24, -.12, -.55).applyQuaternion(kam.quaternion).add(kam.position); skjut(fran, m || mal, FA, .062, null); if (navigator.vibrate) navigator.vibrate(8);
}
const kula = (b, p, r) => b.p.distanceTo(p) < r + b.r;
function stegBollar(dt) {
  const n = 3, h = dt / n;
  for (const b of bollar) {
    for (let k = 0; k < n && !b.slut; k++) {
      b.v.y -= G * h; b.p.addScaledVector(b.v, h); b.t += h;
      if (b.agare && vr.on) { vrBoll(b); continue; }
      if (b.agare) {
        if (b.p.z > -.75 || b.t > b.tt) { b.slut = true; if (S.huk < .45) fatt(b); else { puff(_a.set(b.p.x * .6, 1.42, -1.1), 26, 1.7, .05); ljud.duns(.9, b.p.x * .3); } } continue; }
      for (const c of bollar) if (c.agare && !c.slut && b.p.distanceTo(c.p) < .38 + c.r) { b.slut = true; c.hp--; puff(b.p, 22, 2.4); ljud.duns(.8); if (c.hp <= 0) { c.slut = true; puff(c.p, 34, 3); poang(150 * (c.stor ? 2 : 1), c.p, 'I luften!'); } break; }
      if (b.slut) break;
      for (const f of fiender) if (f.lever && !b.slut) { const s = f.fig.skala, g = f.fig; let d = 0; if (kula(b, g.huvud, .15 * s)) d = 2; else if (kula(b, g.brost, .25 * s) || kula(b, g.hoft, .23 * s)) d = 1; else if (kula(b, g.kna, .22 * s)) d = 1; if (d) { b.slut = true; traffad(f, b, d); } }
      if (b.slut) break;
      const r = _b.copy(b.p).sub(oga), l = r.length(), dj = djupI(r); if (l > dj - .06 && l < dj + 1.0 || b.p.y < .02) { b.slut = true; const n = normalI(r), p = punktI(r); if (b.p.y < .02 && p.y > .4) p.copy(b.p); splatt.satt(p, sl(.17, .27), n, Math.random() * 50); puff(p.addScaledVector(n, .06), 16, 1.6, .035, n); ljud.duns(klm(9 / l, .15, .8), r.x / l); missa(); } else if (l > 75) { b.slut = true; missa(); }
    }
    if (!b.slut && Math.random() < dt * 40) damma(b.p, .25, b.agare ? .035 : .03);
  }
  bollar = bollar.filter(b => !b.slut); let i = 0; for (const b of bollar) if (i < 40) { _q.setFromEuler(_e.set(b.rot + b.t * 7, b.rot * 2 + b.t * 5, 0)); bollM.setMatrixAt(i++, _m.compose(b.p, _q, _c.setScalar(b.r))); } bollM.count = i; bollM.instanceMatrix.needsUpdate = true;
}
function missa() { S.komb = 0; ritaPoang(); }

/* ---------- snö i luften: puffar, andedräkt och snöfall ---------- */
let part, pI = 0; const PN = 900, pp = [];
const PVS = 'attribute vec4 d;varying float a;varying float v;uniform float ph;void main(){a=d.y;v=d.z;vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;gl_PointSize=max(1.,d.x*ph/-q.z);}', PFS = 'float ss(float a,float b,float x){x=clamp((x-a)/(b-a),0.,1.);return x*x*(3.-2.*x);}varying float a;varying float v;void main(){vec2 q=gl_PointCoord-.5;float r=length(q);float k=v>.5?ss(.5,.1,r)*.8:ss(.5,.0,r)*.42;if(a*k<.01)discard;gl_FragColor=vec4(.80,.84,.95,a*k);\n#include <colorspace_fragment>\n}', PH = { value: 1 };
let flingor;
function byggPartiklar() {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(PN * 3), 3)); g.setAttribute('d', new THREE.BufferAttribute(new Float32Array(PN * 4), 4)); part = new THREE.Points(g, new THREE.ShaderMaterial({ vertexShader: PVS, fragmentShader: PFS, uniforms: { ph: PH }, transparent: true, depthWrite: false, toneMapped: false })); part.frustumCulled = false; part.renderOrder = 5; scen.add(part); for (let i = 0; i < PN; i++) pp.push({ l: 0 });
  const n = pek ? 1500 : 2600, f = new THREE.BufferGeometry(), a = new Float32Array(n * 3), b = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const nar = Math.random() < .35; a.set([sl(-1, 1), Math.random(), nar ? Math.random() * .35 : Math.random()], i * 3); b.set([sl(.6, 1.5), sl(0, 6.28), sl(.6, 1.3)], i * 3); } f.setAttribute('position', new THREE.BufferAttribute(a, 3)); f.setAttribute('b', new THREE.BufferAttribute(b, 3));
  flingor = new THREE.Points(f, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, toneMapped: false, uniforms: { t: GEM.t, ph: PH }, vertexShader: 'float ss(float a,float b,float x){x=clamp((x-a)/(b-a),0.,1.);return x*x*(3.-2.*x);}attribute vec3 b;uniform float t,ph;varying float a;void main(){float d=1.2+position.z*30.;float v=.75*b.x;vec3 p;p.y=mod(position.y*11.-t*v,11.)-.6;float w=d*1.25+3.;p.x=mod(position.x*w+t*.35*b.z+sin(t*b.z+b.y)*.28+w,2.*w)-w;p.z=-d+sin(t*.7*b.x+b.y*2.)*.25;vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;float s=.021*b.x*ph/-q.z;gl_PointSize=clamp(s,1.,26.);a=min(1.,s*.8)*mix(.85,.28,ss(8.,26.,s));}', fragmentShader: 'float ss(float a,float b,float x){x=clamp((x-a)/(b-a),0.,1.);return x*x*(3.-2.*x);}varying float a;void main(){float r=length(gl_PointCoord-.5);float k=ss(.5,.18,r)*a;if(k<.02)discard;gl_FragColor=vec4(.74,.79,.94,k);\n#include <colorspace_fragment>\n}' })); flingor.frustumCulled = false; flingor.renderOrder = 6; scen.add(flingor);
}
function ny(p, v, l, s, typ = 1, g = 6, a = .9) { const q = pp[pI++ % PN]; Object.assign(q, { x: p.x, y: p.y, z: p.z, vx: v.x, vy: v.y, vz: v.z, l, l0: l, s, typ, g, a }); }
function puff(p, n, fart = 2, s = .04, dir) { for (let i = 0; i < n; i++) { _c.set(sl(-1, 1), sl(-.6, 1.3), sl(-1, 1)).multiplyScalar(fart * Math.random()); if (dir) _c.addScaledVector(dir, fart * .8); ny(p, _c, sl(.35, .9), s * sl(.4, 1.5)); } for (let i = 0; i < n / 5; i++) { _c.set(sl(-1, 1), sl(-.2, .8), sl(-1, 1)).multiplyScalar(fart * .3); ny(p, _c, sl(.4, 1), s * 9, 0, .5, .8); } }
const damma = (p, f, s) => { _c.set(sl(-f, f), sl(-f, f), sl(-f, f)); ny(p, _c, sl(.2, .5), s * sl(.4, 1), 1, 2, .8); };
function stegPart(dt) { const P = part.geometry.attributes.position, A = part.geometry.attributes.d; for (let i = 0; i < PN; i++) { const q = pp[i]; if (q.l > 0) { q.l -= dt; q.vy -= q.g * dt; const d = Math.exp(-dt * (q.typ ? .8 : 2.5)); q.vx *= d; q.vz *= d; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; if (q.y < .04 && q.typ) q.l = 0; const k = q.l / q.l0; P.setXYZ(i, q.x, q.y, q.z); A.setXYZW(i, q.typ ? q.s : q.s * (1.8 - k), Math.max(0, q.typ ? Math.min(1, k * 2.5) * q.a : k * q.a), q.typ, 0); } else A.setY(i, 0); } P.needsUpdate = A.needsUpdate = true; }

/* ---------- den egna handen ---------- */
let arm, armB, armN; function byggArm(g) { armN = new THREE.Group(); const f = new THREE.Vector3(.365, 1.18, 0), h = new V3(.532, .982, .01), z = h.clone().sub(f).normalize(); const fig = new Figur(g, g, KLADER[1]); arm = new THREE.Mesh(g, fig.mat); fig.mat.side = THREE.DoubleSide; const q = new THREE.Quaternion().setFromUnitVectors(z, new V3(0, 0, -1)); const m = new THREE.Matrix4().makeRotationFromQuaternion(q).multiply(new THREE.Matrix4().makeTranslation(-h.x, -h.y, -h.z)); arm.matrixAutoUpdate = false; arm.matrix.copy(new THREE.Matrix4().makeRotationZ(2.2).multiply(m)); arm.frustumCulled = false; armB = new THREE.Mesh(snogeo(.052, 4), snomat()); armB.position.set(-.005, .045, -.115); armN.add(arm, armB); scenF.add(armN); const l = new THREE.DirectionalLight('#ffb070', .16); l.position.set(-1, .6, -.4); scenF.add(l); }
function stegArm() { const t = S.kast; let x = .27, y = -.265, z = -.46, rx = .35, ry = .16, rz = 0; const lj = (a, b, c) => { c = klm(c, 0, 1); return a + (b - a) * c * c * (3 - 2 * c); }; if (t < .34) { const k = t < .11 ? t / .11 : 1, u = klm((t - .11) / .23, 0, 1); y = lj(y, -.13, k); z = lj(z, -.44, k); x = lj(x, .13, k); rx = lj(rx, .95, k); ry = lj(ry, .5, k); y = lj(y, -.62, u); x = lj(x, .05, u); rx = lj(rx, .5, u); } else if (t < .62) { const u = (t - .34) / .28; y = lj(-.6, y, u); } const bred = klm(kam.aspect / 1.6, .42, 1); x *= .45 + .55 * bred; y += Math.sin(T * 1.7) * .004 - S.huk * .4 - (lage === 'spel' ? 0 : .5); armN.position.set(x, y, z); armN.rotation.set(rx, ry, rz); armN.scale.setScalar(kam.aspect < 1 ? .92 : 1); armB.visible = t > .36 && S.ammo > 0; armN.visible = S.huk < .9 && lage === 'spel'; }

/* ---------- motståndarna ---------- */
let fiender = [], pool = []; const SKYDD = [ // [gömma u,v] [titta fram u,v] behöver huka
  { g: [8.35, 5.0], t: [8.35, 4.6], h: 1 }, { g: [18.0, -3.0], t: [17.9, -1.15] }, { g: [25.8, -3.1], t: [25.7, -1.2] }, { g: [33.0, 3.2], t: [32.9, 1.5] }, { g: [44, 3.2], t: [43.8, 1.4] }, { g: [11.2, -5.7], t: [11.2, -5.5], h: 1 }, { g: [15.4, 5.75], t: [15.4, 5.5], h: 1 }, { g: [44.9, -9.6], t: [44.9, -7.3] } ];
const INGANG = [[[22.6, 11.5], [22.9, 6.2], [23.6, 2.6]], [[45.2, -11], [45.6, -5.2], [45.5, -1.0]], [[70, -.4], [48, .3]], [[72, 1.4], [48, 1.2]]];
const TYP = { vanlig: { hp: 1, fart: 3.6, kast: 13, sikt: .9, vila: [1.0, 2.2], sk: [.93, 1.03] }, snabb: { hp: 1, fart: 5.4, kast: 14, sikt: .7, vila: [.6, 1.3], sk: [.82, .9] }, pulka: { hp: 1, fart: 2.9, kast: 13, sikt: 1.1, vila: [.8, 1.6], sk: [.97, 1.05], pulka: 1 }, stor: { hp: 6, fart: 2.2, kast: 10.5, sikt: 1.5, vila: [1.2, 2], sk: [1.28, 1.28], stor: 1 } };
let pulkaG, pulkaM; function byggPulka() { const w = .27, h = .42, n = 14, m = 20, v = [], ix = []; for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) { const a = i / n * 2 - 1, b = j / m * 2 - 1, k = Math.pow(Math.abs(a), 6) + Math.pow(Math.abs(b), 8), kl = 1 - .10 * Math.pow(Math.abs(b), 4); v.push(a * w * kl, b * h * (1 - .05 * a * a), -.11 * Math.min(1, k) + (b > .7 ? -(b - .7) * .25 : 0) + .012 * Math.cos(a * 9)); } for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i; ix.push(a, a + 1, a + n + 2, a, a + n + 2, a + n + 1); } pulkaG = new THREE.BufferGeometry(); pulkaG.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); pulkaG.setIndex(ix); pulkaG.computeVertexNormals(); pulkaM = new THREE.MeshPhysicalMaterial({ color: '#c81f1a', roughness: .32, clearcoat: .4, side: THREE.DoubleSide }); }
function nyFiende(typ = 'vanlig', ing = null) {
  const t = TYP[typ], f = pool.pop() || { fig: new Figur(FG, FL, KLADER[0]) }; if (!f.fig.rot.parent) scen.add(f.fig.rot); f.fig.rot.visible = true; const s = sl(...t.sk); f.fig.skala = s; f.fig.rot.scale.setScalar(s); f.fig.klader(KLADER[Math.floor(Math.random() * KLADER.length)]); f.fig.mat.userData.vit.value = 0; if (!f.pulka) { f.pulka = new THREE.Mesh(pulkaG, pulkaM); scen.add(f.pulka); } f.pulka.visible = !!t.pulka;
  const v = ing || val(INGANG); Object.assign(f, { typ, t, hp: t.hp, lever: true, u: v[0][0], w: v[0][1], v: new V3(), vag: v.slice(1).map(q => q.slice()), skydd: null, st: 'spring', tid: 0, fas: sl(0, 6), rikt: Math.PI, kastat: 0, komm: sl(0, 9), ut: false, bort: false, kastarI: undefined, slappt: false, dunsat: false, skakT: 0, stegN: 0 }); valjSkydd(f); fiender.push(f); return f;
}
function valjSkydd(f) { const upp = new Set(fiender.filter(x => x !== f && x.lever).map(x => x.skydd)), nu = f.skydd?.g[0] ?? sl(24, 36), fria = SKYDD.filter(s => !upp.has(s) && s !== f.skydd); fria.sort((a, b) => Math.abs(a.g[0] - (nu - 9)) + sl(0, 14) - Math.abs(b.g[0] - (nu - 9)) - sl(0, 14)); const s = f.t.stor || (S.vag > 1 && Math.random() < .22) ? null : fria[0]; f.skydd = s || { g: [sl(9, 20), sl(-.9, 1.3)], t: [0, 0], fri: 1 }; if (f.skydd.fri) f.skydd.t = f.skydd.g; f.vag.push(f.skydd.t.slice(), f.skydd.g.slice()); }
function traffad(f, b, d) {
  const l = _a.copy(f.fig.brost).sub(oga).length(), pan = f.fig.brost.x / l; const skold = f.t.pulka && !['sats', 'slapp'].includes(f.st) && d < 2; puff(b.p, skold ? 16 : 34, 2.6, .045); if (skold) { ljud.duns(.7, pan); ljud.ton(300, 180, .12, 'square', .05, 0, pan); missa(); f.skakT = .25; return; }
  ljud.traff(pan, d === 2); f.hp -= d; S.traffar++; f.fig.mat.userData.vit.value = Math.min(.35, f.fig.mat.userData.vit.value + (d === 2 ? .22 : .14)); if (f.hp > 0) { f.skakT = .3; poang(50, f.fig.huvud, ''); return; }
  S.komb++; S.kombT = 4; const bas = f.t.stor ? 1000 : d === 2 ? 200 : 100; poang(bas * Math.min(5, 1 + Math.floor(S.komb / 3)), f.fig.huvud, d === 2 ? 'Mitt i mössan!' : f.t.stor ? 'Bjässen är nere!' : ''); f.lever = false; f.st = 'fall'; f.tid = 0; f.v.copy(b.v).setY(0).multiplyScalar(.045); f.skydd = null;
}
const UTVAG = [[23, 6], [22.6, 12]], UT2 = [[45.5, -4], [45.2, -11]];
function stegFiende(f, dt) {
  const g = f.fig, t = f.t; f.tid += dt; let pose, k = 10, rikt; const ps = plats(f.u, f.w, 0, _b); const motSp = Math.atan2(-ps.x, -ps.z); rikt = motSp; f.v.set(0, 0, 0);
  const ga = (fart) => { const m = f.vag[0]; if (!m) return true; const du = m[0] - f.u, dw = m[1] - f.w, d = Math.hypot(du, dw), s = Math.min(d, fart * dt); f.u += du / (d || 1) * s; f.w += dw / (d || 1) * s; f.v.set(-dw / (d || 1) * fart, 0, -du / (d || 1) * fart); f.fas += fart * dt * 2.35 / g.skala; rikt = Math.atan2(f.v.x, f.v.z); if (Math.floor(f.fas / Math.PI) !== f.stegN) { f.stegN = Math.floor(f.fas / Math.PI); const l = ps.length(); if (l < 26) { ljud.knarr(klm(.9 / l, .01, .07)); _c.set(0, .8, 0); for (let i = 0; i < 3; i++) damma(_a.set(ps.x + sl(-.1, .1), .1, ps.z + sl(-.1, .1)), .9, .035); } } if (d < .12) f.vag.shift(); return !f.vag.length; };
  if (f.st === 'spring') { const fram = ga(t.fart); pose = POSE.spring(f.fas, klm(t.fart / 4.2, .75, 1.1)); k = 22; if (!f.ut && f.kastarI === undefined && Math.random() < dt * .16 && f.vag.length > 1 && S.vag > 1) f.kastarI = 0; if (fram) { if (f.ut) { bort(f); return; } f.st = 'gomd'; f.tid = 0; f.vantar = sl(...t.vila) * lugnt(); } }
  else if (f.st === 'gomd') { pose = f.skydd?.fri ? POSE.star(T + f.komm) : POSE.huk(T + f.komm); if (f.tid > f.vantar) { f.st = 'fram'; f.tid = 0; f.vag = [f.skydd.t.slice()]; f.salvor = t.stor ? 1 : Math.random() < .3 + S.vag * .04 ? 2 : 1; } }
  else if (f.st === 'fram') { const h = f.skydd.h; const fram = ga(2.6); pose = h || fram ? POSE.star(T) : POSE.spring(f.fas, .6); if (fram) { rikt = motSp; if (f.tid > .28) { f.st = 'sats'; f.tid = 0; ljud.vin(ps.x / ps.length()); } } }
  else if (f.st === 'sats') { pose = POSE.sats(); k = 9; if (f.tid > t.sikt * lugnt() * .75) { f.st = 'slapp'; f.tid = 0; } }
  else if (f.st === 'slapp') { pose = POSE.slapp(); k = 26; if (f.tid > .10 && !f.slappt) { f.slappt = true; fiendekast(f); } if (f.tid > .5) { f.slappt = false; f.tid = 0; if (--f.salvor > 0) f.st = 'sats'; else { f.kastat++; f.st = 'spring'; if (f.kastat >= 2 && Math.random() < .65) { f.kastat = 0; valjSkydd(f); } else f.vag = [f.skydd.g.slice()]; } } }
  else if (f.st === 'fall') { pose = POSE.fall(f.tid); k = 9; if (f.tid < .4) f.u += dt * 1.6; if (f.tid > .33 && !f.dunsat) { f.dunsat = true; puff(_a.set(ps.x, .15, ps.z), 40, 2.2, .06); ljud.duns(klm(6 / ps.length(), .1, .6), ps.x / ps.length()); } if (f.tid > 1.5) { f.st = 'sitt'; f.tid = 0; f.dunsat = false; } }
  else if (f.st === 'sitt') { pose = POSE.sitt(T); k = 7; if (f.tid > 1.5) { f.st = 'spring'; f.ut = true; f.vag = (f.u < 34 ? UTVAG : UT2).map(q => q.slice()); if (f.u < 34 && f.w < 2.2) f.vag.unshift([23.8, 1.6]); f.tid = 0; } }
  else pose = POSE.jubel(T + f.komm);
  if (f.kastarI !== undefined && f.st === 'spring') { f.kastarI += dt; const kp = f.kastarI < .5 ? POSE.sats() : POSE.slapp(); pose.ah = kp.ah; pose.fh = kp.fh; pose.b = kp.b; pose.n = [0, klm(vinkel(motSp - f.rikt), -1.2, 1.2), 0]; if (f.kastarI > .58 && !f.slappt) { f.slappt = true; fiendekast(f); } if (f.kastarI > .9) { f.kastarI = undefined; f.slappt = false; } }
  if (f.skakT > 0) { f.skakT -= dt; pose.b = [pose.b[0] - .5 * f.skakT / .3, pose.b[1], pose.b[2]]; pose.n = [-.3, 0, .2]; }
  if (t.pulka && f.st !== 'sats' && f.st !== 'slapp') { pose.av = [-1.35, .25, -.15]; pose.fv = .95; }
  g.mot(pose, 1 - Math.exp(-dt * k)); f.rikt += vinkel(rikt - f.rikt) * Math.min(1, dt * 11); g.rot.position.copy(plats(f.u, f.w, markY(f.w, f.u) - .03, _b)); g.rot.rotation.y = f.rikt; g.klar(_b.length());
  if (f.pulka.visible) { const p = g.brost; const v = f.st === 'sats' || f.st === 'slapp' ? 1 : 0; f.pv = (f.pv ?? 0) + (v - (f.pv ?? 0)) * Math.min(1, dt * 9); _a.set(Math.sin(f.rikt), 0, Math.cos(f.rikt)); _c.set(Math.cos(f.rikt), 0, -Math.sin(f.rikt)); f.pulka.position.copy(p).addScaledVector(_a, .42 - .1 * f.pv).addScaledVector(_c, .06 + .38 * f.pv); f.pulka.position.y -= .16 + .12 * f.pv; f.pulka.rotation.set(0, f.rikt + .5 * f.pv, .12 + .25 * f.pv); if (!f.lever) { f.pulka.position.y = .25; f.pulka.rotation.x = -1.2; } }
  if (Math.random() < dt * 1.6 && _b.length() < 24) { _a.set(Math.sin(f.rikt), 0, Math.cos(f.rikt)); _c.copy(_a).multiplyScalar(.5).setY(.12); ny(_a.multiplyScalar(.14).add(g.huvud).setY(g.huvud.y - .06), _c, 1.1, .20, 0, -.15, .30); }
}
const vinkel = a => Math.atan2(Math.sin(a), Math.cos(a)), lugnt = () => klm(1.35 - S.vag * .07, .62, 1.3) * (vr.on ? 1.45 : 1);
function bort(f) { f.fig.rot.visible = false; f.pulka.visible = false; f.bort = true; f.kastarI = undefined; f.slappt = f.dunsat = false; pool.push(f); }
function fiendekast(f) { const p = f.fig.hand.clone(), stor = !!f.t.stor, sp = vr.on ? klm(.62 - S.vag * .045, .14, .6) : klm(.42 - S.vag * .03, .1, .4), m = vr.on ? vr.varld().add(_a.set(sl(-sp, sp), sl(-sp * .4, sp * .5), 0)) : new V3(sl(-sp, sp), OGA - .1 + sl(-sp, sp * .5), 0), fart = (f.t.kast + Math.min(6, S.vag * .45)) * (vr.on ? .82 : 1); skjut(p, m, fart, stor ? .21 : .075, f, { stor, hp: stor ? 3 : 1, traffar: Math.hypot(m.x, m.y - OGA) < .75 }); ljud.vin(p.x / p.length()); }

/* ---------- när spelaren blir träffad ---------- */
const stank = []; function fatt(b) { if (lage !== 'spel') return; if (Math.hypot(b.p.x, b.p.y - OGA) > .62 && !b.stor) { ljud.vin(b.p.x); return; } S.varme -= b.stor ? 2 : 1; S.skak = .5; S.komb = 0; ljud.sjalv(); if (navigator.vibrate) navigator.vibrate(90); const i = stank.findIndex(s => s.w <= 0); (stank[i < 0 ? 0 : i] || stank[0]).set(sl(-.45, .45), sl(-.25, .45), sl(0, 60), 1); ritaPoang(); if (S.varme <= 0) slut(); }
for (let i = 0; i < 4; i++) stank.push(new THREE.Vector4(0, 0, 0, 0));
const over = helskarm(`float ss(float a,float b,float x){x=clamp((x-a)/(b-a),0.,1.);return x*x*(3.-2.*x);}varying vec2 p;uniform vec4 st[4];uniform float asp,frost,t,huk;float h(vec2 q){return fract(sin(dot(q,vec2(12.98,78.23)))*43758.5);}float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 q){return n(q)*.5+n(q*2.1)*.27+n(q*4.3)*.15+n(q*9.1)*.08;}
float is(vec2 q){float r=0.,a=1.;for(int i=0;i<4;i++){q=mat2(.8,.6,-.6,.8)*q*1.9+3.1;float v=1.-abs(2.*n(q)-1.);r+=v*v*v*a;a*=.62;}return r*.55;}
float klet(vec2 q,float k,float o){float a=atan(q.y,q.x),r=length(q);float ut=.24*o+.24*n(vec2(cos(a),sin(a))*1.6+k)+.11*n(vec2(cos(a),sin(a))*4.5+k*3.);float d=ss(ut,ut-.05,r+.07*n(q*12.+k));vec2 zc=q*9.+k*5.,zi=floor(zc),zo=vec2(h(zi),h(zi+7.3))*.5+.25;float st=ss(.26,.14,length(fract(zc)-zo)/(.3+.9*h(zi+3.1)))*step(.62,h(zi+1.7))*ss(.80,.45,r);return max(d,st);}
void main(){vec2 q=vec2(p.x*asp,p.y);vec3 c=vec3(0.);float a=0.;
if(frost>.01){float ek=pow(abs(p.x),3.)+pow(abs(p.y),3.);float f0=ss(2.75-frost*2.3,3.3-frost*1.9,ek+.55*is(q*2.2)+.25*fb(q*3.));float kr=is(q*5.);float fr=f0*(.45+.6*kr);c=vec3(.66,.72,.84)+kr*.20;a=clamp(fr,0.,.82);}
for(int i=0;i<4;i++){float w=st[i].w;if(w>0.){vec2 z=q-vec2(st[i].x*asp,st[i].y-(1.-w)*.55);z.y*=1.-.35*(1.-w);float k=klet(z,st[i].z,1.);float d=klet(z+vec2(.02,-.025),st[i].z,1.);float s=k*ss(0.,.35,w);vec3 sc=mix(vec3(.50,.57,.76),vec3(.94,.95,.99),clamp(.62+(k-d)*.55+.35*fb(z*11.+st[i].z)-.1,0.,1.));c=mix(c,sc,s);a=max(a,s*.97);}}
float vg=ss(.55,1.75,length(p*vec2(.85,.95)));float gr=(h(p*431.+fract(t)*7.)-.5)*.035;c=mix(vec3(.01,.015,.05),c,a/max(a+vg*.5*(1.-a),1e-4));a=a+vg*.5*(1.-a);a+=gr*(1.-a);if(a<.004)discard;gl_FragColor=vec4(c,a);}`, { st: { value: stank }, asp: { value: 1 }, frost: { value: 0 } }, { transparent: true });
over.renderOrder = 9;

/* ---------- vågor ---------- */
function nyVag() { S.vag++; S.antal = Math.min(4 + S.vag * 2, 22); S.kvar = S.antal; S.spawnT = 1.6; S.paus = 0; if (S.vag > 1) S.varme = Math.min(5, S.varme + 1); ljud.vag(); if (vr.on) { vrMsg = [`Våg ${S.vag}`, S.vag === 3 ? 'De har hämtat pulkor. Sikta när de kastar.' : S.vag % 5 === 0 ? 'Se upp för Bjässen!' : '']; vrMsgT = 3; } banderoll(`Våg ${S.vag}`, S.vag === 3 ? 'De har hämtat pulkor. Sikta när de kastar.' : S.vag % 5 === 0 ? 'Se upp för Bjässen!' : S.vag === 1 ? (kropp.pa ? 'Lyft handen, sikta och kasta. Huka dig när det kommer snö.' : pek ? 'Tryck där du vill kasta. Håll Ducka när det kommer snö.' : 'Klicka för att kasta. Håll mellanslag för att ducka.') : ''); ritaPoang(); }
function stegVag(dt) {
  if (lage !== 'spel') return; const aktiva = fiender.filter(f => f.lever).length, max = Math.min(2 + Math.floor(S.vag * .6), 7); S.spawnT -= dt;
  if (S.kvar > 0 && S.spawnT <= 0 && aktiva < max && fiender.length < 9) { let typ = 'vanlig'; const r = Math.random(); if (S.vag % 5 === 0 && S.kvar === Math.ceil(S.antal / 2)) typ = 'stor'; else if (S.vag >= 3 && r < .22) typ = 'pulka'; else if (S.vag >= 2 && r < .5) typ = 'snabb'; nyFiende(typ); S.kvar--; S.spawnT = sl(.5, 2.1) * lugnt(); }
  if (S.kvar <= 0 && !aktiva) { S.paus += dt; if (S.paus > 1.6) nyVag(); }
}
function poang(n, p, t) { S.poang += n; ritaPoang(); if (vr.on) { vrPoang(n, p, t); return; } const v = p.clone().project(kam); const e = document.createElement('b'); e.className = 'plus' + (t ? ' extra' : ''); e.textContent = (t ? t + ' ' : '') + '+' + n; e.style.left = klm((v.x * .5 + .5) * 100, 12, 88) + '%'; e.style.top = klm((.5 - v.y * .5) * 100 - 5, 12, 80) + '%'; $('hud').append(e); setTimeout(() => e.remove(), 950); }
function ritaPoang() { platsSteg(); $('poang').textContent = S.poang.toLocaleString('sv-SE'); $('komb').textContent = S.komb >= 3 ? `×${Math.min(5, 1 + Math.floor(S.komb / 3))}` : ''; $('vagnr').textContent = `Våg ${S.vag}`; $('varme').innerHTML = '<i></i>'.repeat(Math.max(0, S.varme)) + '<i class="tom"></i>'.repeat(5 - Math.max(0, S.varme)); $('varme').setAttribute('aria-label', `Värme ${Math.max(0, S.varme)} av 5`); }
function ritaAmmo() { $('ammo').innerHTML = '<i></i>'.repeat(S.ammo) + '<i class="tom"></i>'.repeat(6 - S.ammo); } const puls = id => { const e = $(id); e.classList.remove('puls'); void e.offsetWidth; e.classList.add('puls'); };
let sagT; function sag(t) { if (vr.on) { vrMsg = [t, '']; vrMsgT = 2.2; return; } const e = $('sag'); e.textContent = t; e.classList.add('pa'); clearTimeout(sagT); sagT = setTimeout(() => e.classList.remove('pa'), 2300); }
let bT; function banderoll(a, b) { $('ban1').textContent = a; $('ban2').textContent = b; $('ban').classList.add('pa'); clearTimeout(bT); bT = setTimeout(() => $('ban').classList.remove('pa'), b ? 3600 : 1900); }

/* ---------- skärmar ---------- */
function visa(l) { lage = l; for (const s of ['meny', 'slut', 'pausad', 'lista', 'kamera']) $(s).hidden = s !== l; $('hud').hidden = !(l === 'spel'); kamVisa(l); document.body.dataset.lage = l; }
function rensa() { for (const f of fiender) if (!f.bort) bort(f); fiender = []; bollar = []; splatt.tom(); stank.forEach(s => s.w = 0); }
function meny() { if (kropp.pa || kropp.steg) kroppAv(); rensa(); visa('meny'); S.varme = 5; S.vag = 1; $('rekord').textContent = rekord ? `Ditt rekord: ${rekord.toLocaleString('sv-SE')}` : ''; for (const [t, u, w] of [['vanlig', 6.2, -2.0], ['snabb', 7.4, -3.2], ['pulka', 8.6, -1.0]]) { const f = nyFiende(t); Object.assign(f, { u, w, vag: [], st: 'meny' }); } }
function spela() { ljud.vack(); rensa(); Object.assign(S, { huk: 0, vill: false, ammo: 6, ladd: 0, varme: 5, poang: 0, komb: 0, vag: 0, sek: 0, kast: 9, traffar: 0, kastade: 0, my: 0, mp: .02 }); visa('spel'); platsStart(); ritaAmmo(); nyVag(); }
function slut() { lage = 'dor'; ljud.slut(); for (const f of fiender) if (f.lever) f.st = 'meny'; const nytt = S.poang > rekord; if (nytt) { rekord = S.poang; skriv('rekord', rekord); } $('sPoang').textContent = S.poang.toLocaleString('sv-SE'); $('sInfo').textContent = `Du klarade dig till våg ${S.vag}. ${S.kastade ? Math.round(S.traffar / S.kastade * 100) : 0} % av bollarna träffade.${nytt ? ' Nytt rekord!' : rekord ? ` Rekordet är ${rekord.toLocaleString('sv-SE')}.` : ''}`; kollaTopp(); setTimeout(() => { if (lage === 'dor') visa('slut'); }, 1500); }

/* ---------- topplistan (Supabase-projektet cityguess, tabellen snobollskriget_highscores) ---------- */
const TOPP = 25, TURL = 'https://jisleyrtpojsfjtlbplp.supabase.co/rest/v1/snobollskriget_highscores', TNYCKEL = 'sb_publishable_ts0hUrMnRc00kDfzeAZXsg_SZBQeETG'; // publik nyckel. Databasen har samma gräns på 25.
let omg = null, tRader = null; const talSv = n => n.toLocaleString('sv-SE'), stada = x => String(x || '').replace(/[\u0000-\u001f\u007f]/g, '').replace(/\s+/g, ' ').trim().slice(0, 20);
async function topp(fraga, val = {}) { const c = new AbortController(), t = setTimeout(() => c.abort(), 7000); try { const r = await fetch(TURL + fraga, { ...val, signal: c.signal, headers: { apikey: TNYCKEL, Authorization: 'Bearer ' + TNYCKEL, ...val.headers } }); if (!r.ok) { const s = await r.text().catch(() => ''); throw Error(s.includes('utanfor_topp_25') ? 'utanfor' : 'Supabase ' + r.status); } return await r.json(); } finally { clearTimeout(t); } }
const hamtaTopp = async () => tRader = await topp(`?select=id,name,score&order=score.desc,created_at.asc&limit=${TOPP}`);
const miss = g => `Den här gången räckte det inte till topp ${TOPP}.` + (g ? ` Du behöver mer än ${talSv(g)} poäng.` : '');
/** Efter rundan: bara den som når topp 25 får spara */
async function kollaTopp() {
  const o = omg = { poang: S.poang, vag: S.vag, sek: Math.max(1, Math.ceil(S.sek)), ok: false, sparad: false, plats: 0 }; $('spara').hidden = true; $('lMed').textContent = ''; if (!o.poang) return; $('lMed').textContent = 'Kollar topplistan …'; let r = null; try { r = await hamtaTopp(); } catch (e) {} if (o !== omg) return;
  o.ok = !r || r.length < TOPP || o.poang > r[TOPP - 1].score; if (r) o.plats = r.filter(x => x.score >= o.poang).length + 1; $('lMed').textContent = !o.ok ? miss(r[TOPP - 1].score) : r ? `Du kom på plats ${o.plats}! Skriv ditt namn.` : 'Skriv ditt namn så sparas resultatet.'; $('spara').hidden = !o.ok; $('namn').value = las('namn', ''); $('sparaKnapp').disabled = false;
}
async function spara(namn) {
  const o = omg; if (!o || !o.ok || o.sparad || o.sparar) return; namn = stada(namn); if (!namn) { $('lMed').textContent = 'Skriv ditt namn först.'; $('namn').focus(); return; } skriv('namn', namn); Bokstaver.minns(namn); o.sparar = true; $('sparaKnapp').disabled = true; $('lMed').textContent = 'Sparar …';
  try { const [rad] = await topp('?select=id', { method: 'POST', headers: { 'Content-Type': 'application/json', Prefer: 'return=representation' }, body: JSON.stringify({ name: namn, score: o.poang, wave: o.vag, seconds: o.sek }) }); o.sparad = true; o.id = rad?.id; $('spara').hidden = true; $('lMed').textContent = 'Sparat!'; if (o === omg && lage === 'slut') visaLista(); }
  catch (e) { if (e.message === 'utanfor') { o.ok = false; $('spara').hidden = true; $('lMed').textContent = miss(); } else $('lMed').textContent = 'Det gick inte att spara. Kolla nätet och försök igen.'; } o.sparar = false; $('sparaKnapp').disabled = false;
}
async function visaLista() {
  visa('lista'); $('rader').replaceChildren(); $('lPlats').textContent = 'Hämtar listan …'; let r; try { r = await hamtaTopp(); } catch (e) { $('lPlats').textContent = 'Topplistan gick inte att hämta. Kolla nätet.'; return; }
  const min = r.findIndex(x => omg?.id && x.id === omg.id); if (min >= 0) omg.plats = min + 1; $('lPlats').textContent = min >= 0 ? `Du är på plats ${min + 1}!` : `Kom över ${talSv(r[r.length - 1]?.score || 0)} poäng så är du med.`;
  $('rader').replaceChildren(...r.map((x, i) => { const l = document.createElement('li'), n = document.createElement('span'), p = document.createElement('b'); n.textContent = x.name; p.textContent = talSv(x.score); if (i === min) l.className = 'jag'; l.append(n, p); return l; })); $('rader').children[min]?.scrollIntoView({ block: 'center' });
}
/* Placeringen medan man spelar. Listan hämtas när rundan börjar och jämförs sedan med poängen här i spelet. */
const LP = { rader: null, i: 0, namn: '', tid: -9, runda: 0 };
async function platsStart() { const n = ++LP.runda; Object.assign(LP, { rader: null, namn: '', tid: -9 }); platsRita(); try { const r = await hamtaTopp(); if (n !== LP.runda || !r.length) return; LP.rader = r; LP.i = r.length; platsSteg(); platsRita(); } catch (e) {} }
function platsSteg() { const r = LP.rader; if (!r || lage !== 'spel') return; let ny = false; while (LP.i > 0 && r[LP.i - 1].score < S.poang) { LP.i--; LP.namn = stada(r[LP.i].name); ny = true; } if (ny) { LP.tid = T; platsRita(); const e = $('plats'); e.classList.remove('ny'); void e.offsetWidth; e.classList.add('ny'); } }
const platsText = () => !LP.i ? 'Du leder!' : LP.i >= TOPP ? 'Utanför topp ' + TOPP : 'Plats ' + (LP.i + 1);
function platsRita() { $('plats').hidden = !LP.rader; if (!LP.rader) return; $('platsNr').textContent = platsText(); $('platsN').textContent = LP.namn; $('platsT').hidden = !LP.namn; $('sur').style.display = LP.namn ? '' : 'none'; }
$('spara').onsubmit = e => { e.preventDefault(); $('namn').blur(); spara($('namn').value); }; $('topplista').onclick = $('visaLista').onclick = visaLista; $('lSpela').onclick = () => spela(); $('lMeny').onclick = () => meny();

/* ---------- spela med kroppen framför kameran (rorelse.js) ---------- */
const kam2 = new Kamera($('kamVideo'), 'rorelse/'), gest = new Gester(), kropp = { pa: false, l: null, steg: '', mal: null, vak: null, kast: 0 };
const kamText = (r, p, m) => { if ($('kamR').textContent !== r) $('kamR').textContent = r; if ($('kamP').textContent !== p) $('kamP').textContent = p; $('kamMat').style.visibility = m == null ? 'hidden' : ''; if (m != null) $('kamMat').firstChild.style.width = klm(m, 0, 1) * 100 + '%'; };
function kamVisa(l) { document.body.classList.toggle('kropp', kropp.pa); $('kamLiten').hidden = !(kropp.pa && l === 'spel'); $('sikte').hidden = true; for (const e of document.querySelectorAll('.badaTips')) e.hidden = !kropp.pa; $('kansla').hidden = !kropp.pa; if (l !== 'pausad') { $('pRub').textContent = 'Paus'; $('pInfo').textContent = kropp.pa ? 'Håll upp båda händerna för att fortsätta.' : ''; } if (l === 'spel') gest.badaT = 0; }
function kroppAv() { kam2.stang(); kropp.pa = false; kropp.l = null; kropp.steg = ''; S.vill = false; kropp.vak?.release?.().catch?.(() => {}); kropp.vak = null; document.body.classList.remove('kropp'); }
async function kroppStart() {
  ljud.vack(); kropp.pa = true; kropp.steg = 'laddar'; gest.nolla(); $('kamHoppa').hidden = true; visa('kamera'); kamText('Startar kameran', 'Säg ja när webbläsaren frågar. Första gången hämtas ungefär 10 megabyte. Bilden stannar i den här enheten.', null);
  try { if (await kam2.starta() === false) return; kropp.steg = 'hitta'; navigator.wakeLock?.request('screen').then(v => { kropp.vak = v; }).catch(() => {}); }
  catch (e) { const n = e.name; kroppAv(); kropp.steg = 'fel'; if (lage === 'kamera') kamText('Det gick inte', n === 'NotAllowedError' ? 'Webbläsaren fick inte använda kameran. Tillåt kameran för sidan och försök igen.' : n === 'NotFoundError' ? 'Hittar ingen kamera på den här enheten.' : n === 'NotReadableError' ? 'Kameran används av ett annat program. Stäng det och försök igen.' : 'Rörelsekollen kunde inte startas. ' + (e.message || ''), null); }
}
kam2.onFel = t => { if (!kropp.pa) return; kroppAv(); if (lage === 'spel' || lage === 'pausad') { visa('pausad'); $('pInfo').textContent = 'Kameran slutade svara. Du kan fortsätta utan den.'; } else if (lage === 'kamera') { kropp.steg = 'fel'; kamText('Det gick inte', t || 'Kameran slutade svara.', null); } };
/** Övningen före spelet: hitta kroppen, stå still, kasta, huka */
kam2.onKropp = (l, t, asp) => {
  kropp.l = l; gest.mata(l, t, asp); const stor = lage === 'kamera'; if (stor || lage === 'spel') { const c = $(stor ? 'kamStor' : 'kamLiten'); ritaKropp(c, kam2.v, l); }
  if (stor) {
    const s = kropp.steg; if (['hitta', 'still'].includes(s)) { kropp.steg = gest.sedd ? 'still' : 'hitta'; if (gest.klar) { kropp.steg = 'kasta'; gest.ova(true); ljud.vag(); $('kamHoppa').hidden = false; } }
    if (kropp.steg === 'hitta') kamText('Backa lite', 'Ställ enheten stadigt och gå bakåt, ungefär två meter. Huvud, axlar och händer ska synas.', null); else if (kropp.steg === 'still') kamText('Stå still', 'Stå rakt upp en sekund.', gest.still || 0); else if (kropp.steg === 'kasta') kamText('Kasta!', gest.sikte == null ? 'Lyft ena handen över axeln.' : 'Sväng ner armen, som när du kastar.', kropp.kast / 3); else if (kropp.steg === 'huka') kamText('Huka dig!', 'Sjunk ner bakom vallen. Där får du nya snöbollar.', gest.djup / .5); else if (kropp.steg === 'upp') { kamText('Bra! Upp igen', 'Luta dig åt sidan för att titta längs gatan.', null); if (!gest.huk) kroppSpela(); }
    if (kropp.steg === 'huka' && gest.huk) { kropp.steg = 'upp'; ljud.traff(0, true); }
  } else if (lage === 'slut') { const e = document.querySelector('#slut .badaTips'), tx = $('spara').hidden ? 'Håll upp båda händerna för att spela igen.' : 'Gå fram och skriv ditt namn, eller tryck på Spela igen.'; if (e.textContent !== tx) e.textContent = tx; } else if (lage === 'spel') { ducka(gest.huk); if (t - gest.sistSedd > (gest.huk ? 6 : 2.5)) { visa('pausad'); $('pRub').textContent = 'Var tog du vägen?'; $('pInfo').textContent = 'Gå tillbaka så att kameran ser dig. Håll sedan upp båda händerna.'; } }
};
const kroppSpela = () => { gest.ova(false); kropp.steg = 'klar'; spela(); };
gest.onKast = k => { if (lage === 'kamera' && kropp.steg === 'kasta') { ljud.kast(); if (++kropp.kast >= 3) { kropp.steg = 'huka'; ljud.traff(0, true); } } else if (lage === 'spel') { const m = siktaMot(k.x); kasta(m.x, m.y); } };
gest.onBada = () => { if (lage === 'pausad') { gest.nolla(); visa('spel'); } else if (lage === 'slut' && $('spara').hidden) spela(); };
/** Var på skärmen man siktar. Fastnar på den närmaste motståndaren, för handen är inte så exakt. */
function siktaMot(x) { const sx = W * (.5 + x * .44); let bast = Math.max(90, W * .17), m = { x: sx, y: H * .54, last: false }; for (const f of fiender) if (f.lever) { const p = _a.copy(f.fig.brost).project(kam); if (p.z > 1) continue; const fx = (p.x * .5 + .5) * W, d = Math.abs(fx - sx); if (d < bast) { bast = d; m = { x: fx, y: (.5 - p.y * .5) * H, last: true }; } } return m; }
function kroppSteg() { const [Y, P] = kant(), s = Math.sign(gest.sid) * Math.max(0, Math.abs(gest.sid) - .18); S.my = klm(-s * .75, -1, 1) * Math.min(Y, .85); S.mp = klm(.02, -P, P); const x = S.huk > .35 ? null : gest.sikte, e = $('sikte'); e.hidden = x == null; if (x != null) { const m = siktaMot(x); e.style.transform = `translate(${m.x}px,${m.y}px)`; e.classList.toggle('last', m.last); } }
$('spelaKam').hidden = !Kamera.finns(); $('spelaKam').onclick = () => { kropp.kast = 0; kroppStart(); }; const KANSLA = [['Hög', .75], ['Normal', 1], ['Låg', 1.35]], ritaKansla = () => { const k = KANSLA[las('kansla', 1)] || KANSLA[1]; gest.val = k[1]; $('kansla').textContent = 'Kastkänslighet: ' + k[0].toLowerCase(); }; $('kansla').onclick = () => { skriv('kansla', (las('kansla', 1) + 1) % 3); ritaKansla(); }; ritaKansla(); $('kamAvbryt').onclick = () => meny(); $('kamHoppa').onclick = kroppSpela;

/* ---------- styrning ---------- */
const ducka = v => { if (lage !== 'spel') return; if (v && !S.vill) ljud.knarr(.09); S.vill = v; $('ducka').classList.toggle('ned', v); };
const fing = new Map(); const cv = $('duk'); let mus = null;
cv.addEventListener('contextmenu', e => e.preventDefault()); addEventListener('touchmove', e => { if (lage === 'spel') e.preventDefault(); }, { passive: false });
cv.addEventListener('pointerdown', e => { if (lage !== 'spel') return; e.preventDefault(); if (e.pointerType === 'mouse') { if (e.button === 2) ducka(true); else kasta(e.clientX, e.clientY); return; } fing.set(e.pointerId, { x: e.clientX, y: e.clientY, d: 0, t: performance.now() }); });
addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mus = [e.clientX, e.clientY]; return; } const f = fing.get(e.pointerId); if (!f || lage !== 'spel') return; const dx = e.clientX - f.x, dy = e.clientY - f.y, k = kam.fov * Math.PI / 180 / H * 1.35; f.x = e.clientX; f.y = e.clientY; f.d += Math.hypot(dx, dy); if (f.d > 9) { S.my += dx * k; S.mp += dy * k; } });
const upp = e => { if (e.pointerType === 'mouse') { if (e.button === 2) ducka(false); return; } const f = fing.get(e.pointerId); fing.delete(e.pointerId); if (f && f.d < 14 && performance.now() - f.t < 450 && e.type === 'pointerup') kasta(e.clientX, e.clientY); }; addEventListener('pointerup', upp); addEventListener('pointercancel', upp);
$('ducka').addEventListener('pointerdown', e => { e.preventDefault(); try { $('ducka').setPointerCapture(e.pointerId); } catch (x) {} ducka(true); }); for (const n of ['pointerup', 'pointercancel']) $('ducka').addEventListener(n, () => ducka(false));
addEventListener('keydown', e => { if (e.code === 'Escape' || e.code === 'KeyP') { if (lage === 'spel') visa('pausad'); else if (lage === 'pausad') visa('spel'); return; } if (lage !== 'spel') return; if (e.code === 'Space' || e.code === 'ArrowDown' || e.code === 'KeyS') { e.preventDefault(); ducka(true); } }); addEventListener('keyup', e => { if (['Space', 'ArrowDown', 'KeyS'].includes(e.code)) ducka(false); });
addEventListener('blur', () => { ducka(false); fing.clear(); }); document.addEventListener('visibilitychange', () => { if (document.hidden && !vr.on && lage === 'spel') visa('pausad'); });
$('spela').onclick = $('igen').onclick = spela; $('tillmeny').onclick = $('avsluta').onclick = meny; $('fortsatt').onclick = () => visa('spel'); $('pausknapp').onclick = () => visa('pausad'); const lj = () => { $('ljud').textContent = ljud.ar ? 'Ljud av' : 'Ljud på'; }; $('ljud').onclick = () => { ljud.tyst(!ljud.ar); skriv('tyst', ljud.ar); lj(); }; if (las('tyst', false)) ljud.tyst(true); lj();

/* ---------- slinga ---------- */
let forra = 0, segT = 0, segN = 0;
function bildruta(ms, ram) { const dt = Math.min((ms - forra) / 1000, .05); forra = ms; if (vr.on) { vrSteg(dt, ram, ms); if (lage !== 'pausad') tick(dt, false); R.clear(); R.render(scen, kam); return; } if (lage !== 'pausad' && lage !== 'kamera' && !fro) tick(dt); }
function tick(dt, rita = true) {
  T += dt; GEM.t.value = T;
  // skärpan anpassar sig efter telefonen
  if (!fro && !vr.on && lage === 'spel') { segT += dt; if (++segN === 50) { const m = segT / 50; if (m > .0235 && kval > .55) { kval = Math.max(.55, kval - .15); matt(); } segT = segN = 0; } }
  if (lage === 'spel') S.sek += dt;
  if (!vr.on) { if (lage === 'spel') {
    S.kast += dt; if (S.kombT > 0 && (S.kombT -= dt) <= 0 && S.komb) { S.komb = 0; ritaPoang(); } S.huk += ((S.vill ? 1 : 0) - S.huk) * (1 - Math.exp(-dt * 15)); if (S.huk > .6 && S.ammo < 6) { S.ladd += dt; if (S.ladd > .26) { S.ladd = 0; S.ammo++; ritaAmmo(); ljud.knarr(.12); } }
    if (kropp.pa) kroppSteg(dt); else if (!pek && mus) { const [Y, P] = kant(); S.my = klm(-(mus[0] / W * 2 - 1) * .62, -Y, Y); S.mp = klm(-(mus[1] / H * 2 - 1) * .20 + .02, -P, P); }
  } else { S.my = Math.sin(T * .12) * .05 + (lage === 'meny' && W > H ? .03 : 0); S.mp = lage === 'meny' ? (W > H ? .06 : .0) : S.mp; S.huk *= Math.exp(-dt * 6); }
  { const [Y, P] = kant(); S.my = klm(S.my, -Y, Y); S.mp = klm(S.mp, -P, P); } const k = 1 - Math.exp(-dt * (pek ? 22 : 7)); S.yaw += (S.my - S.yaw) * k; S.pitch += (S.mp - S.pitch) * k; S.skak = Math.max(0, S.skak - dt); const sk = S.skak * S.skak * .12;
  kam.position.copy(oga); kam.rotation.set(klm(S.pitch - S.huk * .05 + Math.sin(T * 47) * sk + Math.sin(T * 1.1) * .0016, -LAT + .02, LAT), S.yaw + Math.sin(T * 39) * sk + Math.sin(T * .7) * .0016, 0); kam.updateMatrixWorld(); }
  for (const f of fiender) if (!f.bort) stegFiende(f, dt); fiender = fiender.filter(f => !f.bort); stegBollar(dt); stegPart(dt); stegVag(dt); if (!vr.on) stegArm(); speldosa(dt, lage === 'meny' ? .022 : lage === 'spel' ? .006 : 0);
  let i = 0; for (const f of fiender) { const p = plats(f.u, f.w, markY(f.w, f.u), _a), l = f.st === 'fall' || f.st === 'sitt'; skugg.a.setXYZW(i, p.x, p.y, p.z, l ? .75 : .48 * f.fig.skala); skugg.b.setXYZW(i, 0, 1, 0, .62); i++; } skugg.g.instanceCount = i; skugg.a.needsUpdate = skugg.b.needsUpdate = true;
  for (const s of stank) if (s.w > 0) s.w = Math.max(0, s.w - dt * .42); over.material.uniforms.asp.value = kam.aspect; const fm = lage === 'spel' || lage === 'dor' ? klm((5 - S.varme) / 5, 0, 1) : 0; S.fro += (fm - S.fro) * Math.min(1, dt * 2); over.material.uniforms.frost.value = S.fro;
  if (vr.on) return;
  GEM.vy.value.copy(kam.matrixWorldInverse); GEM.vy.value.setPosition(0, 0, 0); GEM.pr.value.copy(kam.projectionMatrix); GEM.inv.value.copy(GEM.pr.value).multiply(GEM.vy.value).invert(); GEM.huk.value = (S.huk * 30 + (lage === 'spel' ? -1 : -9) * (1 - S.huk)) * Math.PI / 180 + Math.sin(T * 1.1) * .002; PH.value = R.domElement.height / (2 * Math.tan(kam.fov * Math.PI / 360));
  if (rita) { R.clear(); R.render(scenB, kam); R.render(scen, kam); R.clearDepth(); R.render(vScen, kam); R.clearDepth(); R.render(scenF, armK()); R.render(oScen, kam); }
}
const vScen = new THREE.Scene(), oScen = new THREE.Scene(); vScen.add(vallen); oScen.add(over); let aK; function armK() { aK ??= new THREE.PerspectiveCamera(50, 1, .02, 10); aK.aspect = kam.aspect; aK.fov = kam.aspect < 1 ? 62 : 47; aK.updateProjectionMatrix(); return aK; }

/* ========================= VR =========================
   Gatan är en bild med djup för varje punkt. Här reses den till riktig geometri runt spelaren,
   så att båda ögonen får rätt bild och man kan röra huvudet. */
const vr = new VRBas(), tavla = new Bokstaver(20, "'Barlow Condensed',system-ui,sans-serif", { bg: 'rgba(13,20,40,.95)', rubrik: '#fff', falt: '#eef2fb', faltText: '#14192c', rad: 'rgba(160,185,255,.18)', ink: '#eef2ff', acc: '#ffb35c', paAcc: '#1a1430', klar: '#3f6fd8', klarText: '#fff' }); let vrSkriver = false, vrPlatsS;
const VRG = { fr: 1.0, topp: 1.3 }; let vrKlar = false, vrGata, vrVall, vrLager, vrHand = [], vrHud, vrPlus = [], vrTraff, vrFrost, vrMsg = ['', ''], vrMsgT = 0, vrSank = 0, vrFler = 0;
const vallTopp = lon => VRG.topp + .030 * Math.sin(lon * 3.1 + 1) + .018 * Math.sin(lon * 7.3) + .010 * Math.sin(lon * 17);
function byggGata() {
  const NL = 380, NB = 226, G2 = Math.PI / 180, kol = [], d = new V3();
  for (let i = 0; i <= NL; i++) kol.push([(-1 + 2 * i / NL) * LON * .9985, 0]); for (let i = 0; i <= 60; i++) kol.push([LON * (1 - i / 30) * .9985, 1]); // andra halvan speglas bakom ryggen
  const K = kol.length, P = new Float32Array(K * (NB + 3) * 3), U = new Float32Array(K * (NB + 3) * 2), D = new Float32Array(K * (NB + 3) * 2), ix = [], q = [];
  const steg = LON * 2 / NL, dj = (lon, lat) => { q.length = 0; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const lo = klm(lon + a * steg * .6, -LON * .998, LON * .998), la = klm(lat + b * steg * .6, -LAT * .998, LAT * .998); d.set(Math.sin(lo) * Math.cos(la), Math.sin(la), -Math.cos(lo) * Math.cos(la)); q.push(djupI(d)); } q.sort((a, b) => a - b); return Math.min(q[4], 320); };
  for (let i = 0; i < K; i++) { const [lon, bak] = kol[i];
    for (let j = 0; j < NB + 3; j++) { const n = (i * (NB + 3) + j), jj = klm(j - 1, 0, NB), lat = (-1 + 2 * jj / NB) * LAT * .9985; let r = dj(lon, lat); d.set(Math.sin(lon) * Math.cos(lat), Math.sin(lat), -Math.cos(lon) * Math.cos(lat)).multiplyScalar(r); if (j === 0) d.set(0, -OGA, 0); if (j === NB + 2) d.set(0, 330, 0); P.set([d.x, d.y + OGA, bak ? -d.z : d.z], n * 3); U.set([lon / LON * .5 + .5, lat / LAT * .5 + .5], n * 2); const v = bak ? Math.PI - Math.abs(lon) : Math.abs(lon); D.set([bak ? klm(.30 + (v - 95 * G2) / (30 * G2) * .55, 0, .85) : klm((v - 78 * G2) / (17 * G2), 0, 1) * .25, j === 0 ? 1 : j === NB + 2 ? -1 : 0], n * 2); } }
  const rad = NB + 3; for (let i = 0; i < K; i++) { const a = i * rad, b = ((i + 1) % K) * rad; for (let j = 0; j < rad - 1; j++) ix.push(a + j, b + j, b + j + 1, a + j, b + j + 1, a + j + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.BufferAttribute(U, 2)); g.setAttribute('dis', new THREE.BufferAttribute(D, 2)); g.setIndex(ix);
  const tx = GEM.pano.value.clone(); tx.generateMipmaps = true; tx.minFilter = THREE.LinearMipmapLinearFilter; tx.anisotropy = 4; tx.needsUpdate = true;
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ side: THREE.DoubleSide, toneMapped: false, uniforms: { pano: { value: tx }, t: GEM.t }, vertexShader: 'attribute vec2 dis;varying vec2 u;varying vec2 k;void main(){u=uv;k=dis;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec2 u;varying vec2 k;uniform sampler2D pano;uniform float t;${SS}
void main(){vec3 c=texture2D(pano,u).rgb;float l=ss(.55,1.,c.r)*ss(.06,.3,c.r-c.b);vec2 g=floor(u*vec2(520.,310.));float n=fract(sin(dot(g,vec2(12.98,78.2)))*43758.5);c*=1.+l*.18*sin(t*(1.5+n*4.)+n*40.);
c=mix(c,k.y>0.?vec3(.27,.29,.45):vec3(.045,.115,.30),ss(0.,.7,abs(k.y)));c=mix(c,mix(vec3(.24,.27,.43),vec3(.10,.17,.36),ss(.40,.62,u.y)),k.x);gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}` })); m.frustumCulled = false; m.renderOrder = -10; const gl = [], jr = [0]; for (let j = 1; j < rad - 1; j += 2) jr.push(j); jr.push(rad - 2, rad - 1); const ir = []; for (let i = 0; i < K; i += 2) ir.push(i); const jj = [...new Set(jr)]; for (let i = 0; i < ir.length; i++) { const a = ir[i] * rad, b = ir[(i + 1) % ir.length] * rad; for (let j = 0; j < jj.length - 1; j++) gl.push(a + jj[j], b + jj[j], b + jj[j + 1], a + jj[j], b + jj[j + 1], a + jj[j + 1]); } m.gles = new THREE.BufferAttribute(new Uint32Array(gl), 1); return m;
}
function byggVall() {
  const N = 150, P = [], U = [], F = [], ix = [], prof = [[0, 0], [0, .35], [0, .7], [0, .95], [.005, 1.12], [.02, -.045], [.06, -.010], [.13, .008], [.21, -.004], [.29, -.05], [.36, -.16], [.44, -1.25]], M = prof.length;
  for (let i = 0; i <= N; i++) { const lon = (-1 + 2 * i / N) * 100 * Math.PI / 180, h = vallTopp(lon), slut2 = 1 - .55 * klm((Math.abs(lon) - 1.45) / .3, 0, 1) ** 2; for (let j = 0; j < M; j++) { let [o, y] = prof[j]; const bul = .012 * Math.sin(lon * 23 + y * 9) + .010 * Math.sin(lon * 41 + j * 2.1), r = VRG.fr + o + bul; y = (j < 5 ? y : h + y) * slut2; P.push(Math.sin(lon) * r, y, -Math.cos(lon) * r); const lat = Math.atan2(Math.min(y, h - .02) - OGA, VRG.fr) - .10; U.push(klm(lon / LON * .5 + .5, .01, .99), klm(lat / 1.0472 + 1, .03, .64) - (j > 5 ? (j - 5) * .035 : 0)); const l = j < 5 ? .80 + .2 * j / 5 : j < 9 ? 1.18 : 1.0; F.push(l, l, l * 1.02); } }
  for (let i = 0; i < N; i++) for (let j = 0; j < M - 1; j++) { const a = i * M + j, b = a + M; ix.push(a, b, b + 1, a, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(F, 3)); g.setIndex(ix);
  const tx = GEM.vall.value.clone(); tx.generateMipmaps = true; tx.minFilter = THREE.LinearMipmapLinearFilter; tx.needsUpdate = true; const v = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: tx, vertexColors: true, toneMapped: false, side: THREE.DoubleSide })); v.frustumCulled = false; v.renderOrder = -5; return v;
}
function duk2(rita, b, farg) { const c = document.createElement('canvas'); c.width = c.height = 512; rita(c.getContext('2d')); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.PlaneGeometry(b, b), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthTest: false, depthWrite: false, toneMapped: false })); m.position.z = -.5; m.visible = false; m.renderOrder = 40; m.frustumCulled = false; return m; }
function byggVR() {
  vrGata = byggGata(); vrVall = byggVall();
  vrLager = new THREE.InstancedMesh(snogeo(1, 3), snomat(), 17); vrLager.frustumCulled = false;
  for (const s of [1, -1]) { const g = new THREE.Group(), a = new THREE.Mesh(arm.geometry, arm.material), b = new THREE.Mesh(armB.geometry, armB.material); a.matrixAutoUpdate = false; a.matrix.copy(arm.matrix); if (s < 0) a.matrix.premultiply(new THREE.Matrix4().makeScale(-1, 1, 1)); a.frustumCulled = false; b.position.set(-.005 * s, .045, -.115); b.visible = false; g.add(a, b); g.boll = b; g.visible = false; vrHand.push(g); }
  vrHud = skylt(1024, 300, 1.75); vrHud.m.position.set(0, .66, -2.4); vrHud.m.rotation.x = .2; vr.nav.add(vrHud.m);
  vrPlatsS = skylt(720, 270, .82); vrPlatsS.m.position.set(1.36, .63, -2.12); vrPlatsS.m.rotation.set(.14, -.52, 0, 'YXZ'); vr.nav.add(vrPlatsS.m);
  for (let i = 0; i < 6; i++) { const p = skylt(512, 128, 1); p.sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: p.t, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, fog: false })); p.sp.visible = false; p.sp.renderOrder = 45; p.tid = 9; vrPlus.push(p); }
  vrTraff = duk2(g => { for (let i = 0; i < 26; i++) { const a = Math.random() * 6.28, r = 128 + Math.random() * 62, x = 256 + Math.cos(a) * r, y = 256 + Math.sin(a) * r, s = 16 + Math.random() * 46, q = g.createRadialGradient(x, y, s * .3, x, y, s); q.addColorStop(0, 'rgba(240,244,255,.95)'); q.addColorStop(.7, 'rgba(214,224,246,.85)'); q.addColorStop(1, 'rgba(200,212,240,0)'); g.fillStyle = q; g.beginPath(); g.arc(x, y, s, 0, 7); g.fill(); } }, 1.3);
  vrFrost = duk2(g => { const q = g.createRadialGradient(256, 256, 130, 256, 256, 256); q.addColorStop(0, 'rgba(190,212,245,0)'); q.addColorStop(1, 'rgba(200,220,250,.85)'); g.fillStyle = q; g.fillRect(0, 0, 512, 512); }, 2.1);
  vr.huvudG = new THREE.Group(); vr.huvudG.add(vrTraff, vrFrost); vr.rigg.add(vr.huvudG);
  vr.stil = { bg: 'rgba(13,20,40,.93)', ink: '#eef2ff', acc: '#ffb35c', rubrik: '#ffffff', paAcc: '#1a1430', rad: 'rgba(160,185,255,.16)', font: "'Barlow Condensed',system-ui,sans-serif" }; vrKlar = true;
}
const vrDek = m => { m.transparent = false; m.blending = THREE.CustomBlending; m.blendSrc = THREE.SrcAlphaFactor; m.blendDst = THREE.OneMinusSrcAlphaFactor; m.needsUpdate = true; }, vrDekAter = m => { m.transparent = true; m.blending = THREE.NormalBlending; m.needsUpdate = true; };
const vrLjus = () => scen.children.filter(o => o.isPointLight);
vr.fas({
  start() {
    if (!vrKlar) byggVR(); scen.add(vr.rigg, vrGata, vrVall, vrLager, ...vrHand, ...vrPlus.map(p => p.sp)); skugg.m.renderOrder = -9; splatt.m.renderOrder = -8; vrDek(skugg.m.material); vrDek(splatt.m.material); scen.add(skugg.m, splatt.m); vrLjus().forEach((l, i) => { l.visible = i < 2; }); flingor.geometry.setDrawRange(0, 1500); vrGata.geometry.setIndex(vrGata.gles); vrSkriver = false; ljud.vack(); if (lage !== 'meny') meny();
  },
  slut() { scen.remove(vr.rigg, vrGata, vrVall, vrLager, ...vrHand, ...vrPlus.map(p => p.sp)); vrDekAter(skugg.m.material); vrDekAter(splatt.m.material); skugg.m.renderOrder = 1; splatt.m.renderOrder = 2; scenB.add(skugg.m, splatt.m); vrLjus().forEach(l => { l.visible = true; }); flingor.geometry.setDrawRange(0, Infinity); S.vill = false; S.huk = 0; kam.scale.setScalar(1); if (lage === 'spel') visa('pausad'); matt(); },
  /** Hackskydd: ett steg i taget, så att bilden inte blir sämre än den måste */
  spara(n) { flingor.geometry.setDrawRange(0, n >= 2 ? 350 : 800); vrLjus().forEach(l => { l.visible = false; }); },
  dold() { if (lage === 'spel') visa('pausad'); }
});

/* ---------- kasta med armen ---------- */
function vrGrip(u) { if (u.boll) return; if (S.ammo <= 0) { ljud.tom(); vr.puls(u, .2, 40); if (!S.tomT || T - S.tomT > 3) { S.tomT = T; sag('Slut på snö! Huka dig bakom vallen.'); } return; } S.ammo--; u.boll = true; ljud.knarr(.1); vr.puls(u, .35, 40); ritaAmmo(); }
function vrSlapp(u) {
  if (!u.boll) return; u.boll = false; const v = vr.fart(u), f = v.length(), fran = u.p.clone().addScaledVector(v, .01); if (f < .9) { S.ammo = Math.min(6, S.ammo + 1); ritaAmmo(); return; }
  S.kastade++; ljud.kast(); vr.puls(u, .6, 45); const oh = vr.varld(), bl = vr.blick(), kd = v.clone().normalize(), ky = Math.atan2(kd.x, -kd.z), by = Math.atan2(bl.x, -bl.z), FA = klm(15 + f * 2.6, 17, 30); let bast = 1, mal = null;
  // Siktet hjälper till: den som är närmast både kastets och blickens riktning. Kastet får spreta, blicken styr mest.
  const prov = (q, vel, brett) => { const a = _a.copy(q).sub(oh), l = a.length(), y = Math.atan2(a.x, -a.z), dk = Math.abs(vinkel(y - ky)), db = a.angleTo(bl); if (dk > .55 || db > .42 || l < 1) return; const p = dk / .55 * .45 + db / .42 * .9 - brett / l; if (p < bast) { bast = p; mal = q.clone().addScaledVector(vel, l / FA * .9); } };
  for (const b of bollar) if (b.agare) prov(b.p, b.v, .1); for (const x of fiender) if (x.lever) prov(Math.random() < .3 ? x.fig.huvud : x.fig.brost, x.v, .3);
  if (mal) { mal.x += sl(-.08, .08); mal.y += sl(-.06, .10); skjut(fran, mal, FA, .062, null); } else { kd.y = klm(kd.y, -.25, .75); kd.normalize(); const b = skjut(fran, _b.copy(fran).add(kd), 1, .062, null); b.v.copy(kd).multiplyScalar(FA * .7); }
}
function vrTraffad(b) { if (vr.tid - (vr.sist ?? -9) < 1.2) { ljud.duns(1); return; } vr.sist = vr.tid; S.varme -= b.stor ? 2 : 1; S.komb = 0; ljud.sjalv(); vr.puls(null, 1, 180); vrTraff.w = 1; vrTraff.rotation.z = Math.random() * 6; ritaPoang(); if (S.varme <= 0) slut(); }
/** Ett kast mot spelaren: kan ta i vallen, i en hand eller i ansiktet */
function vrBoll(b) {
  const r = Math.hypot(b.p.x, b.p.z); if (!b.over && r < VRG.fr + .3) { b.over = true; if (b.p.y - b.r * .6 < vallTopp(Math.atan2(b.p.x, -b.p.z)) + (S.huk > .5 ? .22 : 0)) { b.slut = true; puff(b.p, 26, 1.7, .05); ljud.duns(.9, b.p.x * .3); return; } }
  if (lage !== 'spel') { if (b.t > b.tt + .5) b.slut = true; return; }
  for (const u of vr.hander) if (u.kalla && b.p.distanceTo(u.p) < .13 + b.r) { b.slut = true; puff(b.p, 24, 1.8, .04); ljud.duns(1, b.p.x); vr.puls(u, 1, 90); poang(50, _b.copy(b.p).setZ(b.p.z - .6), 'Räddning!'); return; }
  if (S.huk <= .5 && b.p.distanceTo(vr.varld(_b)) < .16 + b.r) { b.slut = true; vrTraffad(b); return; }
  if (b.over && r > VRG.fr + .35 || b.t > b.tt + .5 || b.p.y < 0) { b.slut = true; ljud.vin(klm(b.p.x, -1, 1)); }
}
function vrPoang(n, p, t) { const q = vrPlus[vrFler++ % vrPlus.length], { g, b, h } = q; g.clearRect(0, 0, b, h); g.font = "700 72px 'Barlow Condensed',sans-serif"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 14; g.strokeStyle = 'rgba(13,20,40,.85)'; const s = (t ? t + ' ' : '') + '+' + n; g.strokeText(s, b / 2, h / 2, b - 20); g.fillStyle = t ? '#ffd08a' : '#fff'; g.fillText(s, b / 2, h / 2, b - 20); q.t.needsUpdate = true; q.tid = 0; q.sp.position.copy(p).y += .35; const l = Math.max(1.6, _c.copy(p).sub(oga).length()); q.sp.scale.set(l * .26, l * .065, 1); q.sp.visible = true; }
function vrRitaHud() {
  const k = [S.poang, S.vag, S.varme, S.ammo, S.komb, vrMsgT > 0 && vrMsg.join('|')].join(); if (k === vrHud.nyckel) return; vrHud.nyckel = k; const { g, b, h, t } = vrHud; g.clearRect(0, 0, b, h); const F = "'Barlow Condensed',sans-serif"; g.fillStyle = 'rgba(13,20,40,.72)'; rundruta(g, 0, 0, b, 116, 40); g.fill(); g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.textAlign = 'left'; g.font = `700 78px ${F}`; g.fillText(S.poang.toLocaleString('sv-SE'), 40, 62); const ko = Math.min(5, 1 + Math.floor(S.komb / 3)); if (S.komb >= 3) { const x = 60 + g.measureText(S.poang.toLocaleString('sv-SE')).width; g.fillStyle = '#ffb35c'; g.font = `700 54px ${F}`; g.fillText('×' + ko, x, 64); }
  g.fillStyle = '#c9d6ff'; g.font = `700 46px ${F}`; g.textAlign = 'center'; g.fillText('Våg ' + S.vag, 512, 62); for (let i = 0; i < 5; i++) { g.fillStyle = i < S.varme ? '#ff8f4a' : 'rgba(255,255,255,.2)'; g.beginPath(); g.arc(700 + i * 62, 58, 22, 0, 7); g.fill(); }
  if (vrMsgT > 0) { g.lineJoin = 'round'; g.strokeStyle = 'rgba(13,20,40,.9)'; g.lineWidth = 14; g.font = `700 72px ${F}`; g.strokeText(vrMsg[0], 512, 180, b - 30); g.fillStyle = '#fff'; g.fillText(vrMsg[0], 512, 180, b - 30); g.font = `500 44px ${F}`; g.lineWidth = 11; g.strokeText(vrMsg[1], 512, 252, b - 30); g.fillStyle = '#ffd9ae'; g.fillText(vrMsg[1], 512, 252, b - 30); } t.needsUpdate = true;
}
function vrRitaPlats() {
  const ny = T - LP.tid < .9, k = [platsText(), LP.namn, ny].join('|'); if (k === vrPlatsS.nyckel) return; vrPlatsS.nyckel = k; const { g, b, h, t } = vrPlatsS, F = "'Barlow Condensed',sans-serif", n = LP.namn; g.clearRect(0, 0, b, h); g.fillStyle = ny ? 'rgba(200,69,47,.94)' : 'rgba(13,20,40,.78)'; rundruta(g, 0, 0, b, n ? h : 112, 36); g.fill(); g.textBaseline = 'middle'; g.textAlign = 'center'; const x = n ? b / 2 + 88 : b / 2, bb = n ? b - 220 : b - 50; g.fillStyle = '#fff'; g.font = `700 70px ${F}`; g.fillText(platsText(), x, 58, bb);
  if (n) { g.fillStyle = '#d5e0f8'; g.font = `500 42px ${F}`; g.fillText('Du passerade', x, 128, bb); g.fillStyle = '#ffc071'; g.font = `700 68px ${F}`; g.fillText(n, x, 200, bb); g.save(); g.translate(96, h / 2); g.scale(ny ? 2.7 : 2.35, ny ? 2.7 : 2.35); g.strokeStyle = '#14192c'; g.fillStyle = '#ff7a3d'; g.lineCap = 'round'; g.lineWidth = 4; g.beginPath(); g.arc(0, 0, 29, 0, 7); g.fill(); g.stroke(); g.lineWidth = 5; g.beginPath(); g.moveTo(-18, -12); g.lineTo(-3, -4); g.moveTo(18, -12); g.lineTo(3, -4); g.moveTo(-12, 17); g.quadraticCurveTo(0, 5, 12, 17); g.stroke(); g.fillStyle = '#14192c'; for (const s of [-1, 1]) { g.beginPath(); g.arc(s * 10, 0, 4.5, 0, 7); g.fill(); } g.restore(); } t.needsUpdate = true;
}
const vrLagerM = () => { let i = 0; const s = (lon, r, dy) => { _q.setFromEuler(_e.set(lon * 9, lon * 5, 0)); const h = vallTopp(lon) + r * .72 + dy; vrLager.setMatrixAt(i++, _m.compose(_a.set(Math.sin(lon) * 1.13, h, -Math.cos(lon) * 1.13), _q, _c.setScalar(r))); }; for (let k = 0; k < S.ammo; k++) s(-.40 + k * .16, .052, 0); for (const x of [-1.05, -.94, -.72, .78, .90, 1.15]) s(x, .062, 0); s(-.995, .058, .088); s(.84, .058, .088); vrLager.count = i; vrLager.instanceMatrix.needsUpdate = true; };
const HJALP = 'Håll in avtryckaren så får du en snöboll. Sving armen och släpp när du kastar.\nHuka dig bakom vallen när det kommer snö. Där nere fyller du på med nya bollar.\nTitta på den du vill träffa.';
const vrTopptext = () => !omg?.poang ? '' : omg.sparad ? `Sparat! Plats ${omg.plats}.` : omg.ok ? omg.sparar ? 'Sparar …' : /gick inte/.test($('lMed').textContent) ? $('lMed').textContent : omg.plats ? `Du kom på plats ${omg.plats} på topplistan!` : 'Du kan spara ditt resultat.' : $('lMed').textContent;
const vrLista = () => { if (!tRader?.length) return $('lPlats').textContent; const i = tRader.findIndex(x => omg?.id && x.id === omg.id), a = i > 8 ? Math.min(i - 4, tRader.length - 9) : 0; return tRader.slice(a, a + 9).map((x, k) => `${a + k + 1}.  ${x.name}  ${talSv(x.score)}${a + k === i ? '  ← du' : ''}`).join('\n'); };
function vrSteg(dt, ram, ms) {
  if (ms) vr.matFart(ms); if (vr.spar === 3) vr.bildskala(ram, .7);
  vr.las(ram, dt); const ned = vr.hander.some(u => u.y > .6); vrSank += ((ned && lage === 'spel' ? .42 : 0) - vrSank) * (1 - Math.exp(-dt * 12)); vr.placera(_c.set(0, OGA - vrSank, 0), 0); const oh = vr.varld(), huk = klm((OGA - oh.y) / .40, 0, 1);
  if (lage === 'spel') { S.kast += dt; if (S.kombT > 0 && (S.kombT -= dt) <= 0 && S.komb) { S.komb = 0; ritaPoang(); } if (huk > .6 && S.huk <= .6) ljud.knarr(.09); S.huk = huk; if (S.huk > .6 && S.ammo + vr.hander.filter(u => u.boll).length < 6) { S.ladd += dt; if (S.ladd > .26) { S.ladd = 0; S.ammo++; ritaAmmo(); ljud.knarr(.12); vr.puls(null, .15, 25); } } if (vr.nyss('b')) visa('pausad'); } else S.huk = 0;
  vr.hander.forEach((u, i) => { const g = vrHand[u.sida === 'left' ? 1 : 0]; if (u.kalla) { g.visible = true; g.position.copy(u.p); u.stråle.getWorldQuaternion(g.quaternion); g.boll.visible = !!u.boll; } if (lage === 'spel') { if (u.nyss.avtr || u.nyss.grepp) vrGrip(u); if (u.slappt) vrSlapp(u); } else if (u.boll) { u.boll = false; } }); for (const s of ['right', 'left']) if (!vr.hand(s)) vrHand[s === 'left' ? 1 : 0].visible = false;
  if (lage !== 'slut' || !omg?.ok || omg.sparad) vrSkriver = false; if (vrSkriver) vr.visaTavla(tavla, omg.plats ? `Plats ${omg.plats}! Skriv ditt namn` : 'Skriv ditt namn', n => { vrSkriver = false; if (n) spara(n); }); else vr.visaMeny(lage === 'meny' ? { rubrik: 'Snöbollskriget', text: HJALP + (rekord ? `\nDitt rekord: ${rekord.toLocaleString('sv-SE')}` : ''), x: -.55, val: [{ t: 'Spela', gor: vrSpela }, { t: 'Topplista', gor: visaLista }] } : lage === 'pausad' ? { rubrik: 'Paus', text: '', val: [{ t: 'Fortsätt', gor: () => visa('spel') }, { t: 'Avsluta', gor: meny }] } : lage === 'lista' ? { rubrik: 'Topplista', text: vrLista(), val: [{ t: 'Spela', gor: vrSpela }, { t: 'Till början', gor: meny }] } : lage === 'slut' ? { rubrik: 'Genomfrusen', text: `${S.poang.toLocaleString('sv-SE')} poäng\n${$('sInfo').textContent}\n${vrTopptext()}`, val: [...(omg?.ok && !omg.sparad && !omg.sparar ? [{ t: 'Spara resultatet', gor: () => { tavla.oppna(las('namn', '')); vrSkriver = true; } }] : []), { t: 'Spela igen', gor: vrSpela }, { t: 'Topplista', gor: visaLista }, { t: 'Till början', gor: meny }] } : null);
  vrMsgT -= dt; vrHud.m.visible = lage === 'spel' || lage === 'dor'; if (vrHud.m.visible) vrRitaHud(); vrPlatsS.m.visible = vrHud.m.visible && !!LP.rader; if (vrPlatsS.m.visible) vrRitaPlats(); for (const p of vrPlus) if (p.sp.visible) { p.tid += dt; p.sp.position.y += dt * .25; p.sp.material.opacity = klm(2.4 - p.tid * 2, 0, 1); if (p.tid > 1.2) p.sp.visible = false; }
  vr.huvudG.position.copy(vr.huvud); vr.huvudG.quaternion.copy(vr.huvudQ); vrTraff.w = Math.max(0, (vrTraff.w || 0) - dt * .7); vrTraff.visible = vrTraff.w > 0; vrTraff.material.opacity = Math.min(1, vrTraff.w * 1.6); const fm = lage === 'spel' || lage === 'dor' ? klm((5 - S.varme) / 5, 0, 1) : 0; S.fro += (fm - S.fro) * Math.min(1, dt * 2); vrFrost.visible = S.fro > .05; vrFrost.material.opacity = S.fro * .8; vrLagerM();
  const la = R.xr.getBaseLayer(); PH.value = (la?.framebufferHeight || la?.textureHeight || 2000) * .5 * (R.xr.getCamera().cameras[0]?.projectionMatrix.elements[5] || 1);
}
function vrSpela() { vr.stallIn = true; spela(); }
if (location.hash === '#test') window.__vr = { vr, S, get scen() { return scen; }, get R() { return R; }, get lage() { return lage; }, get fi() { return fiender; }, get bollar() { return bollar; }, get omg() { return omg; }, tavla, get skriver() { return vrSkriver; }, slut, visaLista, sim(n, f) { for (let i = 0; i < n; i++) { vrSteg(1 / 72, null); tick(1 / 72, false); f?.(i); } }, vrSlapp, nyFiende, vrTraffad, skjut: (a, b, f) => skjut(new V3(...a), new V3(...b), f, .075, { v: new V3(), t: {} }, {}) };

start().catch(e => { console.error(e); $('laddtext').textContent = 'Spelet kunde inte laddas. ' + (e.message || ''); $('laddaom').hidden = false; });
