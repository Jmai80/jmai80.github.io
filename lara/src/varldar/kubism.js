// Kubism: samma stilleben sett från upp till fem håll på en gång, uppbrutet i kantiga fält.
import * as THREE from '../../three.module.min.js';
import {slump, brus, moln, mjuk, klamp, blanda, slaIhop, flytta, rgb, duk, textur, stada, GLSL_BRUS} from '../verktyg.js';
import {Pass, yta2d} from '../skarm.js';
import {lada, lem, klot, svarv, prisma} from '../former.js';

const OGA = 1.65, AVST = 4.6;                               // så långt bort ligger punkten som synvinklarna kretsar runt

function rummet(rnd){
  const delar = [], f = (geo, farg) => delar.push({geo, farg: rgb(farg)});
  const k = (g, x, y, z, rx = 0, ry = 0, rz = 0, s = 1) => flytta(g, x, y, z, rx, ry, rz, s);
  const boll = (r, x, y, z, sy = 1) => k(new THREE.IcosahedronGeometry(r, 1), x, y, z, rnd(), rnd() * 3, 0, 1, sy, 1);
  // Golv och stora väggplan i vinkel
  for (let i = 0; i < 22; i++) f(lada(-11 + i + .5, -.05, 0, .97, .1, 26), ['#a9794a', '#8c6238', '#b98a58', '#7a5533'][rnd() * 4 | 0]);
  const vagg = ['#c9b48c', '#8f9a86', '#a58a64', '#6f7f86', '#d8c7a0', '#7c6a50', '#b7a27c', '#5f6b66'];
  for (let i = 0; i < 26; i++){ const a = i / 26 * 6.283, d = 9 + rnd() * 2.4; if (Math.cos(a - Math.PI / 2) > .78) continue; f(k(new THREE.BoxGeometry(3.6 + rnd() * 1.6, 7 + rnd() * 3, .2), Math.sin(a) * d, 3 + rnd(), -Math.cos(a) * d, (rnd() - .5) * .3, -a + (rnd() - .5) * .9, (rnd() - .5) * .22), vagg[rnd() * 8 | 0]); }

  /* Framför: bordet med stilleben */
  const Z = -AVST, T = 1.02;
  f(k(new THREE.CylinderGeometry(1.75, 1.68, .12, 11), 0, T - .06, Z), '#8a4f2c'); f(k(new THREE.CylinderGeometry(.16, .24, T, 7), 0, T / 2, Z), '#5a3520'); f(k(new THREE.ConeGeometry(.9, .3, 7), 0, .15, Z), '#5a3520');
  for (const [a, b, c, d, h] of [[-1.7, .45, -.2, 1.55, .75], [-.3, 1.6, .9, 1.62, .9], [.7, 1.55, 1.72, .5, .62]]){ const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([a * .7, T + .015, Z + b * .55, c * .7, T + .015, Z + d * .55, (a + c) * .2, T + .015, Z - .3, a, T + .01, Z + b, c, T + .01, Z + d, a * .7, T + .015, Z + b * .55, c, T + .01, Z + d, c * .7, T + .015, Z + d * .55, a * .7, T + .015, Z + b * .55, a, T + .01, Z + b, (a + c) * .53, T - h, Z + (b + d) * .53, c, T + .01, Z + d], 3)); f(g, '#efe6d2'); }
  // Gitarren
  { const s = new THREE.Shape(); s.moveTo(0, 0); s.bezierCurveTo(.62, 0, .66, .56, .36, .74); s.bezierCurveTo(.25, .84, .27, .94, .35, 1.02); s.bezierCurveTo(.5, 1.24, .28, 1.42, 0, 1.42); s.bezierCurveTo(-.28, 1.42, -.5, 1.24, -.35, 1.02); s.bezierCurveTo(-.27, .94, -.25, .84, -.36, .74); s.bezierCurveTo(-.66, .56, -.62, 0, 0, 0);
    const G = g => k(g, -.28, T + .05, Z + .42, -.24, .32, .42, 1.12), kropp = new THREE.ExtrudeGeometry(s, {depth: .22, bevelEnabled: false, curveSegments: 4});
    f(G(kropp), '#c8742e'); f(G(k(new THREE.CylinderGeometry(.17, .17, .02, 10), 0, .88, .235, Math.PI / 2)), '#1c1410'); f(G(k(new THREE.TorusGeometry(.2, .018, 4, 12), 0, .88, .235)), '#f0dcae'); f(G(lada(0, 1.95, .24, .13, 1.2, .07)), '#4a2c1a'); f(G(lada(0, 2.68, .22, .2, .34, .07)), '#2a1a12'); f(G(lada(0, .42, .24, .4, .06, .05)), '#2a1a12');
    for (let i = 0; i < 6; i++) f(G(lada(-.045 + i * .018, 1.5, .285, .006, 2.2, .006)), '#f4ead0'); for (const d of [-1, 1]) for (let i = 0; i < 3; i++) f(G(lada(d * .13, 2.58 + i * .1, .22, .08, .035, .035)), '#d8c79a'); for (let i = 0; i < 6; i++) f(G(lada(0, 1.5 + i * .17, .278, .13, .012, .006)), '#d8c79a'); }
  // Flaska, glas, frukter, pipa, kort och tidning
  f(k(svarv([[.001, 0], [.2, .01], [.21, .72], [.17, .86], [.075, 1.0], [.07, 1.28], [.095, 1.3], [.09, 1.38], [.001, 1.38]].reverse(), 8), .72, T, Z - .28), '#2f5f4a'); f(k(new THREE.CylinderGeometry(.216, .216, .34, 8, 1, true), .72, T + .4, Z - .28), '#f2e8cc'); f(k(new THREE.CylinderGeometry(.065, .06, .1, 7), .72, T + 1.42, Z - .28), '#b98a58');
  f(k(svarv([[.16, .56], [.13, .3], [.03, .22], [.022, .05], [.13, .02], [.13, 0]].reverse(), 9), 1.12, T, Z + .38), '#bcd0d4'); f(k(svarv([[.001, .44], [.145, .44], [.13, .3], [.001, .24]].reverse(), 9), 1.12, T, Z + .38), '#8e2f3a');
  f(k(svarv([[.52, .34], [.42, .2], [.1, .13], [.08, .05], [.24, 0]].reverse(), 9), -1.02, T, Z - .42), '#dcd6c4'); for (const [x, y, z, r, c] of [[-1.2, .42, -.34, .16, '#d8902e'], [-.88, .43, -.32, .15, '#a63a2a'], [-1.02, .46, -.58, .16, '#8a9a3c'], [-1.0, .62, -.42, .14, '#e0b43c'], [.3, .13, .82, .13, '#a63a2a'], [.02, .12, .98, .12, '#8a9a3c']]) f(boll(r, x, T + y, Z + z, 1.05), c);
  f(k(lada(0, 0, 0, .3, .014, .42), .62, T + .02, Z + 1.0, 0, .5), '#f7f0de'); f(k(lada(0, 0, 0, .3, .014, .42), .84, T + .035, Z + .86, 0, -.2), '#f7f0de'); f(k(lada(0, 0, 0, .1, .016, .1), .84, T + .037, Z + .86, 0, .58), '#b02a2a'); f(k(lada(0, 0, 0, .1, .016, .1), .62, T + .022, Z + 1.0, 0, 1.28), '#1c1a1c');
  f(k(lada(0, 0, 0, .95, .05, .62), -.95, T + .03, Z + .78, 0, .42, .02), '#e6dcc2'); f(k(lada(0, 0, 0, .9, .05, .3), -.98, T + .1, Z + .66, .12, .46, .04), '#d2c6a6'); for (let i = 0; i < 6; i++) f(k(lada(-.3 + i * .12, .03, 0, .07, .012, .52), -.95, T + .035, Z + .78, 0, .42, .02), '#5c5648');
  f(k(new THREE.CylinderGeometry(.075, .05, .16, 7), .2, T + .1, Z + 1.3), '#3a2418'); f(lem([.2, T + .05, Z + 1.3], [.62, T + .12, Z + 1.42], .022, .018, 5), '#1c1410');
  // Stolen bakom bordet och en gardin
  for (const x of [-.46, .46]){ f(lada(1.9 + x, .55, Z - 1.4, .07, 1.1, .07), '#6b4128'); f(lada(1.9 + x, 1.35, Z - 1.85, .07, 2.7, .07), '#6b4128'); } f(lada(1.9, 1.1, Z - 1.6, 1.0, .08, .62), '#c9a45c'); for (let i = 0; i < 4; i++) f(lada(1.9, 1.6 + i * .32, Z - 1.85, .9, .1, .05), '#7d4f30');
  for (let i = 0; i < 9; i++) f(k(new THREE.BoxGeometry(.42, 5.2, .12), -3.4 + i * .3, 2.7, Z - 2.6 - (i % 2) * .22, 0, i % 2 ? .7 : -.7), i % 2 ? '#3f6f78' : '#5c8a8c');

  /* Till vänster: en kvinna med mandolin, byggd av plan */
  { const X = -4.8, Y = 0, ZZ = -.2, F = (g, c) => f(k(g, X, Y, ZZ, 0, 1.45, 0, 1.18), c);
    F(k(new THREE.IcosahedronGeometry(1, 0), 0, .62, .1, .3, .2, 0, .78, .7, .72), '#3d4f5c'); F(k(new THREE.ConeGeometry(.62, 1.3, 5), 0, 1.35, 0, Math.PI, .3), '#a8683c'); F(k(new THREE.ConeGeometry(.5, .5, 4), 0, 1.98, 0, 0, .5, 0, 1.25, 1, .7), '#c78a52'); F(lem([0, 2.0, 0], [0, 2.32, .02], .13, .12, 5), '#d9b48a');
    F(k(new THREE.IcosahedronGeometry(.34, 1), 0, 2.58, .02, 0, .3, 0, .82, 1.12, .9), '#dcbb92'); F(k(new THREE.ConeGeometry(.09, .42, 3), .02, 2.56, .32, -.32, .2), '#efd6b0'); F(k(new THREE.IcosahedronGeometry(.07, 0), -.13, 2.66, .27), '#1c1410'); F(k(new THREE.IcosahedronGeometry(.075, 0), .16, 2.68, .24), '#1c1410'); F(lada(.0, 2.36, .28, .16, .05, .06), '#8e2f3a'); F(k(new THREE.DodecahedronGeometry(.36, 0), 0, 2.78, -.12, .3, .5, 0, 1, .8, 1), '#2c1c18'); F(k(new THREE.TetrahedronGeometry(.36, 0), .2, 2.48, -.2, .4, .8), '#3a2620');
    F(lem([-.5, 1.92, 0], [-.72, 1.32, .3], .13, .1, 5), '#c78a52'); F(lem([-.72, 1.32, .3], [-.1, 1.22, .62], .1, .07, 5), '#dcbb92'); F(lem([.5, 1.92, 0], [.86, 1.5, .25], .13, .1, 5), '#8a5530'); F(lem([.86, 1.5, .25], [.72, 1.98, .56], .1, .07, 5), '#dcbb92'); for (const [x, y, z] of [[-.06, 1.2, .66], [.72, 2.02, .58]]) F(k(new THREE.IcosahedronGeometry(.1, 0), x, y, z), '#efd6b0');
    F(k(new THREE.IcosahedronGeometry(.42, 1), -.12, 1.18, .52, 0, 0, .7, .8, 1.15, .42), '#d8902e'); F(k(new THREE.CylinderGeometry(.11, .11, .02, 8), -.05, 1.25, .71, Math.PI / 2), '#1c1410'); F(lem([.1, 1.4, .62], [.86, 2.24, .56], .05, .035, 4), '#4a2c1a'); F(k(lada(0, 0, 0, .14, .28, .06), .93, 2.33, .55, 0, 0, -.75), '#2a1a12');
    F(lem([-.3, .4, .5], [-.35, .0, .75], .14, .1, 5), '#2c3a44'); F(lem([.3, .4, .5], [.4, .0, .8], .14, .1, 5), '#2c3a44'); F(lada(0, .38, -.35, 1.3, .1, .9), '#6b4128'); F(lada(-.55, 1.2, -.75, .1, 2.4, .1), '#6b4128'); F(lada(.55, 1.2, -.75, .1, 2.4, .1), '#6b4128'); F(lada(0, 2.1, -.75, 1.1, .34, .06), '#8a5a38'); }

  /* Till höger: husen på kullen, det som gav stilen dess namn */
  { const H = ['#e0b878', '#d49a5c', '#efd6a4', '#c98448', '#e6c48e', '#b9a07a'], G = ['#3f6b4a', '#5a7f4c', '#2f5548', '#7a8f54'];
    f(k(new THREE.ConeGeometry(9, 7.5, 7), 15, 1.4, 0, 0, .4, 0, 1, 1, 1.5), '#8a9a5c');
    for (let i = 0; i < 38; i++){ const v = i / 37, rad = Math.floor(v * 6), x = 5.8 + rad * 1.45 + rnd() * .5, z = (rnd() - .5) * (9 + rad), y = -.2 + rad * .82, b = 1.1 + rnd() * .7, h = 1.1 + rnd() * .9, ry = (rnd() - .5) * 1.3; f(k(new THREE.BoxGeometry(b, h, b * .9), x, y + h / 2, z, 0, ry), H[rnd() * 6 | 0]); f(k(prisma(b * 1.02, .55 + rnd() * .3, b * .94), x, y + h, z, 0, ry), rnd() > .4 ? '#b5522e' : '#8f6a4a'); if (rnd() > .35) f(k(new THREE.BoxGeometry(.05, .34, .24), x - Math.cos(ry) * b * .51, y + h * .55, z + Math.sin(ry) * b * .51, 0, ry), '#3a3f48'); }
    for (let i = 0; i < 20; i++){ const x = 5.2 + rnd() * 9, z = (rnd() - .5) * 13, y = (x - 5.8) * .56 - .2, h = 1 + rnd() * 1.2; f(k(new THREE.IcosahedronGeometry(1, 0), x, y + h * .8, z, rnd(), rnd(), 0, .45 + rnd() * .3, h * .7, .45 + rnd() * .3), G[rnd() * 4 | 0]); f(lem([x, y - .3, z], [x + .1, y + h * .6, z], .07, .05, 4), '#6b4a30'); } }

  /* Bakom: ett kafé med fiol på väggen, flaskor och en klocka */
  { const ZB = 5.4; f(lada(0, 1.05, ZB + .4, 5, .12, .8), '#5a3520'); f(lada(0, .5, ZB + .5, 4.8, 1.0, .5), '#7d4f30'); f(lada(0, 2.35, ZB + 1.1, 4.4, .08, .4), '#6b4128');
    const FL = ['#2f5f4a', '#8e2f3a', '#c99a3c', '#3f6f78', '#5a3a6a', '#d8c79a']; for (let i = 0; i < 9; i++){ const x = -1.9 + i * .47, h = .6 + rnd() * .4; f(k(svarv([[.001, 0], [.13, .01], [.13, .55], [.04, .75], [.04, 1], [.001, 1]].reverse(), 7), x, 2.39, ZB + 1.1, 0, 0, 0, 1, h, 1), FL[rnd() * 6 | 0]); }
    for (let i = 0; i < 4; i++) f(k(svarv([[.001, 0], [.17, .01], [.17, .7], [.06, .95], [.05, 1.25], [.001, 1.25]].reverse(), 8), -1.6 + i * .95 + rnd() * .3, 1.11, ZB + .35), FL[(i * 2) % 6]);
    f(k(new THREE.CylinderGeometry(.62, .62, .12, 12), 1.55, 3.7, ZB + 1.2, Math.PI / 2), '#efe6d2'); f(k(lada(0, .18, -.09, .05, .4, .03), 1.55, 3.7, ZB + 1.2, 0, 0, .5), '#1c1410'); f(k(lada(0, .14, -.09, .06, .3, .03), 1.55, 3.7, ZB + 1.2, 0, 0, -1.4), '#1c1410');
    const V = g => k(g, -1.3, 3.0, ZB + 1.0, 0, Math.PI, -.35, 1.05); for (const [x, y, sx, sy] of [[0, .28, .36, .3], [0, .74, .28, .26]]) f(V(k(new THREE.CylinderGeometry(1, 1, .16, 9), x, y, 0, Math.PI / 2, 0, 0, sx, 1, sy)), '#a8521e'); f(V(lada(0, .52, 0, .34, .34, .16)), '#a8521e'); f(V(lada(0, 1.24, .06, .07, .8, .05)), '#1c1410'); for (const d of [-1, 1]) f(V(k(lada(d * .13, .5, .1, .03, .26, .02), 0, 0, 0, 0, 0, d * .06)), '#1c1410'); f(V(lada(.42, .6, .05, .03, 1.7, .03)), '#d8c79a'); }
  return delar;
}

// Delar in alla riktningar runt besökaren i kantiga fält
function falten(rnd){
  const g = new THREE.IcosahedronGeometry(1, 5), a = g.attributes.position.array, nyckel = new Map(), hornPos = [], tri = [];
  for (let i = 0; i < a.length; i += 3){ const k = a.slice(i, i + 3).map ? [a[i], a[i + 1], a[i + 2]].map(v => v.toFixed(3)).join() : ''; if (!nyckel.has(k)){ nyckel.set(k, hornPos.length); const j = () => (rnd() - .5) * .17, v = new THREE.Vector3(a[i] + j(), a[i + 1] + j(), a[i + 2] + j()).normalize(); hornPos.push(v); } if (i % 9 === 0) tri.push([]); tri[tri.length - 1].push(nyckel.get(k)); }
  const kant = new Map(); tri.forEach((t, i) => { for (let j = 0; j < 3; j++){ const p = t[j], q = t[(j + 1) % 3], k = p < q ? p + '_' + q : q + '_' + p; if (!kant.has(k)) kant.set(k, []); kant.get(k).push(i); } });
  const falt = tri.map((_, i) => i), rot = i => { while (falt[i] !== i) i = falt[i]; return i; }, stor = tri.map(() => 1);
  const par = [...kant.values()]; for (let i = par.length - 1; i > 0; i--){ const j = rnd() * (i + 1) | 0; [par[i], par[j]] = [par[j], par[i]]; }
  for (const [p, q] of par){ const r = rot(p), s = rot(q), max = rnd() < .2 ? 5 : rnd() < .6 ? 3 : 2; if (r !== s && stor[r] + stor[s] <= max){ falt[s] = r; stor[r] += stor[s]; } }
  return {hornPos, tri, kant, rot};
}

export async function bygg({renderer, kvalitet, paus}){
  const rnd = slump(1907), rum = new THREE.Scene(), scen = new THREE.Scene();
  const uGra = {value: 1};
  const mat = new THREE.ShaderMaterial({side: THREE.DoubleSide,
    vertexShader: 'attribute vec3 farg; varying vec3 vF, vP; void main(){ vF = farg; vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `varying vec3 vF, vP; ${GLSL_BRUS} void main(){ vec3 n = normalize(cross(dFdx(vP), dFdy(vP))), v = normalize(cameraPosition - vP); if (dot(n, v) < 0.) n = -n;
      float l = max(dot(n, normalize(vec3(-.55, .62, .42))), 0.), b = max(dot(n, normalize(vec3(.7, .1, .3))), 0.); vec3 c = vF * (.40 + .74 * l + .14 * b + .10 * n.y); c *= .92 + .16 * brus3(vP * vec3(9., 3., 9.)); gl_FragColor = vec4(c, 1.); }`});
  const m = new THREE.Mesh(slaIhop(rummet(rnd), {farg: 3}), mat); m.frustumCulled = false; rum.add(m);
  await paus();

  /* ---- Fälten: varje fält visar rummet från ett av fem håll ---- */
  const {hornPos, tri, kant, rot} = falten(rnd), P = [], MI = [], VA = [], VR = [], SK = [], LJ = [], info = new Map();
  tri.forEach((t, i) => { const r = rot(i); if (!info.has(r)) info.set(r, {m: new THREE.Vector3(), t: []}); const o = info.get(r); o.t.push(i); for (const h of t) o.m.add(hornPos[h]); });
  const egenskap = (stor = 1) => ({vy: 1 + (rnd() * 4 | 0), slump: rnd(), vrid: (rnd() - .5) * .8 * stor, zoom: .74 + rnd() * .62, dx: (rnd() - .5) * .15 * stor, dy: (rnd() - .5) * .15 * stor, va: rnd() * 6.283, vb: .16 + rnd() * .5});
  const hornIn = (v, mi, e, alfa, sort) => { P.push(v.x, v.y, v.z); MI.push(mi.x, mi.y, mi.z); VA.push(e.vy, e.slump, sort); VR.push(e.vrid, e.zoom, e.dx, e.dy); LJ.push(e.va, e.vb, alfa, 0); };
  for (const o of info.values()){ o.m.normalize(); const e = egenskap(); for (const i of o.t) for (const h of tri[i]) hornIn(hornPos[h], o.m, e, 1, 0); }
  // Större plan som ligger halvt genomskinliga ovanpå
  const kanter = [];
  for (let i = 0; i < 150; i++){
    const y = (rnd() * 2 - 1) * .62, a = rnd() * 6.283, s = Math.sqrt(1 - y * y), mi = new THREE.Vector3(Math.sin(a) * s, y + .04, -Math.cos(a) * s).normalize(), h = new THREE.Vector3(0, 1, 0).cross(mi).normalize(), u = mi.clone().cross(h), r = .10 + rnd() * .20, n = rnd() < .45 ? 3 : 4, v0 = rnd() * 6.283, e = egenskap(1.1), hn = [];
    for (let j = 0; j < n; j++){ const v = v0 + (j + (rnd() - .5) * .5) / n * 6.283, q = r * (.7 + rnd() * .6); hn.push(mi.clone().addScaledVector(h, Math.cos(v) * q).addScaledVector(u, Math.sin(v) * q).normalize()); }
    const tom = rnd() * n | 0, sort = rnd() < .34 ? 2 + (rnd() * 4 | 0) : 1; for (let j = 1; j < n - 1; j++) for (const w of [0, j, j + 1]) hornIn(hn[w], mi, e, w === tom ? .08 : .95, sort);
    for (let j = 0; j < n; j++) if (rnd() > .35 && j !== tom && (j + 1) % n !== tom) kanter.push([hn[j], hn[(j + 1) % n], .75]);
  }
  for (const [k, t] of kant) if (t.length === 2 && rot(t[0]) !== rot(t[1]) && rnd() > .30){ const [p, q] = k.split('_').map(Number); kanter.push([hornPos[p], hornPos[q], .55 + rnd() * .45]); }
  const geo = new THREE.BufferGeometry(); for (const [n, d, s] of [['position', P, 3], ['mitt', MI, 3], ['vy', VA, 3], ['vrid', VR, 4], ['ljus', LJ, 4]]) geo.setAttribute(n, new THREE.Float32BufferAttribute(d, s));
  await paus();

  // Inklistrade papper: tidning, trä, tapet, marmor
  const klister = textur(duk(1024, 1024, (x) => {
    const r = slump(12), ord = 'konst kafé Paris vinter gitarr bordet flaska teatern världen nyheter väder tåget kriget musik målare utställning kritiker staden nattens notis'.split(' ');
    x.fillStyle = '#e8dfc6'; x.fillRect(0, 0, 512, 512); x.fillStyle = '#2a2620'; x.font = '700 104px "Stardos Stencil", Georgia, serif'; x.fillText('TIDNING', 14, 96); x.fillRect(12, 112, 488, 4); x.font = '15px Georgia, serif'; for (let k = 0; k < 4; k++) for (let j = 0; j < 22; j++){ let s = ''; while (s.length < 15) s += ord[r() * ord.length | 0] + ' '; x.fillText(s.slice(0, 16), 14 + k * 124, 138 + j * 17); }
    x.fillStyle = '#b07a42'; x.fillRect(512, 0, 512, 512); for (let j = 0; j < 90; j++){ x.strokeStyle = `rgba(${r() > .5 ? '70,38,16' : '214,160,98'},${.25 + r() * .4})`; x.lineWidth = 1 + r() * 3; x.beginPath(); for (let i = 0; i <= 32; i++){ const yy = j * 5.8 + Math.sin(i * .35 + j * .11) * 9 * Math.exp(-(((j - 45) / 22) ** 2)) + Math.sin(i * .8 + j) * 1.4; x[i ? 'lineTo' : 'moveTo'](512 + i * 16, yy); } x.stroke(); }
    x.fillStyle = '#5f7f78'; x.fillRect(0, 512, 512, 512); x.fillStyle = '#c9c39a'; for (let j = 0; j < 9; j++) for (let i = 0; i < 9; i++){ const X = i * 64 + (j % 2) * 32, Y = 512 + j * 62; x.beginPath(); x.moveTo(X, Y); x.lineTo(X + 14, Y + 22); x.lineTo(X, Y + 44); x.lineTo(X - 14, Y + 22); x.fill(); x.fillRect(X + 28, Y + 16, 8, 8); }
    x.fillStyle = '#d9d3c4'; x.fillRect(512, 512, 512, 512); for (let j = 0; j < 46; j++){ x.strokeStyle = `rgba(60,64,70,${.1 + r() * .3})`; x.lineWidth = .8 + r() * 3; let X = 512 + r() * 512, Y = 512 + r() * 512; x.beginPath(); x.moveTo(X, Y); for (let i = 0; i < 14; i++){ X += 16 + r() * 22; Y += (r() - .4) * 40; x.lineTo(X, Y); } x.stroke(); }
    x.clearRect(0, 0, 0, 0);
  }));
  const vyer = []; for (let i = 0; i < 5; i++) vyer.push(yta2d(4, 4, {depthBuffer: true, samples: i ? 0 : 4}));
  const uniforms = {uAntal: {value: 4}, uSyn: {value: 0}, uTid: {value: 0}, uAsp: {value: 1.5}, uStl: {value: new THREE.Vector2(1, 1)}, uDpr: {value: 1}, uKlister: {value: klister}, t0: {value: vyer[0].texture, behall: true}, t1: {value: vyer[1].texture, behall: true}, t2: {value: vyer[2].texture, behall: true}, t3: {value: vyer[3].texture, behall: true}, t4: {value: vyer[4].texture, behall: true}};
  const GRAD = `
    uniform float uSyn, uTid, uDpr; uniform vec2 uStl;
    // Analytisk: nästan bara ockra, brunt och grått. Syntetisk: klara färger i platta fält.
    vec3 gradera(vec3 c, float s){ float l = dot(c, vec3(.3, .59, .11)); l = pow(l, .86) * 1.08;
      vec3 varm = l < .5 ? mix(vec3(.085, .07, .06), vec3(.55, .43, .29), l * 2.) : mix(vec3(.55, .43, .29), vec3(.94, .90, .80), l * 2. - 1.), kall = l < .5 ? mix(vec3(.07, .08, .085), vec3(.44, .47, .44), l * 2.) : mix(vec3(.44, .47, .44), vec3(.88, .89, .85), l * 2. - 1.);
      vec3 a = mix(varm, kall, smoothstep(.35, .75, s)); a = mix(a, c * 1.05, .13); vec3 b = mix(vec3(l), c, 1.32) * 1.08; return mix(a, b, uSyn); }`;
  const fm = new THREE.ShaderMaterial({uniforms, transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: `attribute vec3 mitt, vy; attribute vec4 vrid, ljus; varying vec2 vMitt; varying vec3 vVy; varying vec4 vVrid, vLjus; varying vec2 vD;
      void main(){ vec4 m = projectionMatrix * viewMatrix * vec4(mitt * 10. + cameraPosition, 1.); vMitt = m.xy / max(m.w, .01) * .5 + .5; vVy = vy; vVrid = vrid; vLjus = ljus;
        vec3 h = normalize(cross(vec3(0., 1., 0.), mitt)); vD = vec2(dot(position, h), dot(position, cross(mitt, h))); gl_Position = projectionMatrix * viewMatrix * vec4(position * 10. + cameraPosition, 1.); }`,
    fragmentShader: `varying vec2 vMitt; varying vec3 vVy; varying vec4 vVrid, vLjus; varying vec2 vD; uniform sampler2D t0, t1, t2, t3, t4, uKlister; uniform float uAntal, uAsp; ${GLSL_BRUS} ${GRAD}
      vec3 vy(float i, vec2 u){ u = 1. - abs(1. - mod(u, 2.)); return i < .5 ? texture2D(t0, u).rgb : i < 1.5 ? texture2D(t1, u).rgb : i < 2.5 ? texture2D(t2, u).rgb : i < 3.5 ? texture2D(t3, u).rgb : texture2D(t4, u).rgb; }
      void main(){
        float st = clamp((uAntal - 1.) / 3., 0., 1.), sort = floor(vVy.z + .5); if (sort > .5 && st < .01) discard;
        vec2 uv = gl_FragCoord.xy / uStl, q = (uv - vMitt) * vec2(uAsp, 1.); float a = vVrid.x * st, z = mix(1., vVrid.y, st);
        q = mat2(cos(a), sin(a), -sin(a), cos(a)) * q * z; vec2 u = vMitt + q / vec2(uAsp, 1.) + vVrid.zw * st;
        float pa = smoothstep(vVy.x - .75, vVy.x, uAntal - 1.) * step(.16, vVy.y); vec3 c = mix(vy(0., u), vy(vVy.x, u), pa);
        // Papper som klistrats in, mest i den syntetiska kubismen
        float papper = step(1.5, sort) * mix(step(.86, vVy.y), 1., uSyn);
        if (papper > .5){ float k = sort - 2.; vec2 w = mat2(cos(a * 1.4), sin(a * 1.4), -sin(a * 1.4), cos(a * 1.4)) * vec2(-vD.x, vD.y) * 2.1 + vVy.y * 5.; w = fract(w) * .49 + .005 + vec2(mod(k, 2.), k < 1.5 ? 1. : 0.) * .5; c = mix(c, texture2D(uKlister, w).rgb, .90); }
        float r = .13, g = dot(vD / r, vec2(cos(vLjus.x), sin(vLjus.x)));                 // ena sidan ljus, andra mörk: fälten glider in i varandra
        vec3 o = mix(c * 1.06, gradera(c, vVy.y), smoothstep(0., .5, st)); float am = vLjus.y * mix(1., .34, uSyn) * st; o = mix(o, g > 0. ? mix(vec3(.93, .89, .79), o * 1.3, .35) : o * .42, clamp(abs(g) * am, 0., .72));
        o = mix(o, mix(o, vec3(dot(o, vec3(.33))) * vec3(1.0, .88, .66), .6), step(1.5, sort) * (1. - uSyn) * .5);
        vec2 p = gl_FragCoord.xy / uDpr; float vi = floor(vVy.y * 5.) * .35 - .5; vec2 pp = mat2(cos(vi), sin(vi), -sin(vi), cos(vi)) * p;   // korta tvära penseldrag
        float d = brus(pp * vec2(.085, .30)) * .6 + brus(pp * vec2(.2, .7)) * .4; o *= 1. + (d - .5) * mix(.46, .20, uSyn) * (.35 + .65 * st);
        float al = sort < .5 ? 1. : vLjus.z * smoothstep(0., .5, st); if (sort > .5) al *= mix(.80, .97, max(uSyn, papper)) * mix(1., step(.25, fract(vVy.y * 7.)), .0);
        gl_FragColor = vec4(o, al); }`});
  const fMesh = new THREE.Mesh(geo, fm); fMesh.frustumCulled = false; scen.add(fMesh);

  // Mörka linjer längs en del av kanterna
  { const p = [], n = [], u = []; for (const [a, b, s] of kanter){ const t = b.clone().sub(a), l = t.length(), m = a.clone().add(b).normalize(), sid = t.clone().cross(m).normalize(), w = .0011 + rnd() * .0022; const h = [[a, -1, 0], [b, -1, 1], [b, 1, 1], [a, -1, 0], [b, 1, 1], [a, 1, 0]]; for (const [v, o, k] of h){ const q = v.clone().addScaledVector(sid, o * w * (k ? .5 : 1)); p.push(q.x, q.y, q.z); u.push(k, s); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('k', new THREE.Float32BufferAttribute(u, 2));
    const l = new THREE.Mesh(g, new THREE.ShaderMaterial({uniforms, transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide, vertexShader: 'attribute vec2 k; varying vec2 v; void main(){ v = k; gl_Position = projectionMatrix * viewMatrix * vec4(position * 10. + cameraPosition, 1.); }', fragmentShader: `varying vec2 v; uniform float uAntal, uSyn; void main(){ float st = clamp((uAntal - 1.) / 3., 0., 1.); gl_FragColor = vec4(.07, .055, .05, v.y * smoothstep(0., .4, st) * (1. - .55 * v.x) * mix(.92, .55, uSyn)); }`})); l.frustumCulled = false; l.renderOrder = 2; scen.add(l); }
  // Schablonbokstäver som svävar i bildytan
  try { await document.fonts?.load('700 40px "Stardos Stencil"'); } catch {}
  const bokstav = (txt, az, el, s, v) => { const c = duk(512, 256, (x, b, h) => { x.fillStyle = '#fff'; x.font = '700 200px "Stardos Stencil", Georgia, serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; const w = x.measureText(txt).width; x.translate(b / 2, h / 2 + 10); x.scale(Math.min(1, 490 / w), 1); x.fillText(txt, 0, 0); });
    const o = new THREE.Mesh(new THREE.PlaneGeometry(s * 2, s), new THREE.ShaderMaterial({uniforms: {...uniforms, t: {value: textur(c)}}, transparent: true, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * viewMatrix * vec4((modelMatrix * vec4(position, 1.)).xyz + cameraPosition, 1.); }', fragmentShader: `varying vec2 u; uniform sampler2D t; uniform float uAntal, uSyn; void main(){ float a = texture2D(t, u).a * smoothstep(1.3, 2.4, uAntal) * .84; if (a < .02) discard; gl_FragColor = vec4(mix(vec3(.12, .09, .07), vec3(.08, .08, .10), uSyn), a); }`}));
    o.position.set(Math.sin(az) * Math.cos(el) * 10, Math.sin(el) * 10, -Math.cos(az) * Math.cos(el) * 10); o.lookAt(0, 0, 0); o.rotateZ(v); o.frustumCulled = false; o.renderOrder = 3; scen.add(o); };
  bokstav('KAFÉ', .43, .30, 1.5, -.10); bokstav('TIDN', -.47, -.30, 1.35, .22); bokstav('VALS', -1.55, .42, 1.5, .08); bokstav('Nº 5', 1.25, .36, 1.2, -.12); bokstav('BAL', 2.75, .30, 1.7, .1); bokstav('KUB', -2.7, -.08, 1.4, -.16);

  const kam = new THREE.PerspectiveCamera(), F = new THREE.Vector3(), R = new THREE.Vector3(), U = new THREE.Vector3(), O = new THREE.Vector3();
  let B = 0, H = 0, antalMal = 4, antal = 4, synMal = 0, syn = 0, forst = true;
  const yt = new Pass(`varying vec2 vUv; uniform sampler2D t; uniform vec2 uStl; uniform float uDpr; ${GLSL_BRUS} void main(){ vec2 p = vUv * uStl / uDpr; vec3 c = texture2D(t, vUv).rgb; float v = sin(p.x * 2.1) * sin(p.y * 2.1); c *= 1. + .035 * v + .05 * (h21(floor(p)) - .5); vec2 q = vUv - .5; c *= 1. - dot(q, q) * .75; gl_FragColor = vec4(c, 1.); }`, {t: {value: null}, uStl: uniforms.uStl, uDpr: uniforms.uDpr});
  let mal;
  return {
    scen: rum, ogon: OGA, start: {x: 0, z: 0, gir: 0, lut: -.045, fov: 54},
    hojd: () => 0,
    hall(p){ const r = Math.hypot(p.x, p.z); if (r > 2.3){ p.x *= 2.3 / r; p.z *= 2.3 / r; } },
    uppdatera(t, dt){ uniforms.uTid.value = t; const k = forst ? 1 : 1 - Math.exp(-dt * 3.2); forst = false; antal += (antalMal - antal) * k; syn += (synMal - syn) * k; uniforms.uAntal.value = antal; uniforms.uSyn.value = syn; },
    andraStorlek(b, h){ if (b === B && h === H) return; B = b; H = h; mal?.dispose(); mal = yta2d(b, h); vyer.forEach((v, i) => v.setSize(Math.round(b * (i ? .72 : 1)), Math.round(h * (i ? .72 : 1)))); uniforms.uStl.value.set(b, h); uniforms.uAsp.value = b / h; uniforms.uDpr.value = Math.max(1, h / 900); },
    rita(r, kamera){
      kamera.matrixWorld.extractBasis(R, U, F); F.negate(); O.copy(kamera.position).addScaledVector(F, AVST);
      const satt = (gir, lut, narmare, rull) => { const v = new THREE.Vector3(0, 0, AVST * narmare).applyEuler(new THREE.Euler(-lut, gir, 0, 'YXZ')), y = Math.atan2(-F.x, -F.z); v.applyAxisAngle(new THREE.Vector3(0, 1, 0), y); kam.position.copy(O).add(v); kam.position.y = Math.max(kam.position.y, .35); kam.up.set(0, 1, 0); kam.lookAt(O); kam.rotateZ(rull); };
      kam.fov = kamera.fov; kam.aspect = kamera.aspect; kam.near = .05; kam.far = 80; kam.updateProjectionMatrix();
      r.setRenderTarget(vyer[0]); r.setClearColor(0x9c8a68, 1); r.clear(); r.render(rum, kamera);
      const V = [[.82, .10, 1, .06], [-.86, .06, 1, -.08], [.12, .95, .96, .0], [-.25, .28, .56, .16]];
      V.forEach((v, i) => { if (antal < i + 1.05) return; satt(...v); r.setRenderTarget(vyer[i + 1]); r.clear(); r.render(rum, kam); });
      r.setRenderTarget(mal); r.clear(); r.render(scen, kamera); r.setRenderTarget(null); r.setClearColor(0x000000, 1);
      yt.uniforms.t.value = mal.texture; yt.rita(r);
    },
    reglage: [{typ: 'steg', id: 'synvinklar', min: 1, max: 5, steg: 1, varde: 4, vid: v => antalMal = v}, {typ: 'val', id: 'fas', val: ['analytisk', 'syntetisk'], varde: 'analytisk', vid: v => synMal = v === 'syntetisk' ? 1 : 0}],
    genast(){ antal = antalMal; syn = synMal; },
    rensa(){ stada(rum); stada(scen); vyer.forEach(v => v.dispose()); mal?.dispose(); yt.rensa(); },
  };
}
