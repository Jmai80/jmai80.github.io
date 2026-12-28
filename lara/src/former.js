// Byggklossar: träd, människor, båtar och hus. Varje funktion ger en lista med delar,
// där varje del har en form (geo) och en sort som världen själv väljer färg till.
import * as THREE from '../three.module.min.js';
import {brus, flytta, blanda} from './verktyg.js';

const V2 = (x, y) => new THREE.Vector2(x, y);
export const klot = (x, y, z, rx, ry = rx, rz = rx, b = 14, h = 10) => flytta(new THREE.SphereGeometry(1, b, h), x, y, z, 0, 0, 0, rx, ry, rz);
export const svarv = (p, seg = 16, sx = 1, sz = 1) => flytta(new THREE.LatheGeometry(p.map(q => V2(q[0], q[1])), seg), 0, 0, 0, 0, 0, 0, sx, 1, sz);
export const lada = (x, y, z, b, h, d, ry = 0) => flytta(new THREE.BoxGeometry(b, h, d), x, y, z, 0, ry, 0);

const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _q = new THREE.Quaternion(), _upp = new THREE.Vector3(0, 1, 0), _m = new THREE.Matrix4();
export function lem(a, b, r0, r1 = r0, seg = 8){          // en rund stång mellan två punkter
  _a.set(...a); _b.set(...b); const l = _a.distanceTo(_b), g = new THREE.CylinderGeometry(r1, r0, l, seg);
  _q.setFromUnitVectors(_upp, _b.clone().sub(_a).normalize());
  return g.applyMatrix4(_m.compose(_a.add(_b).multiplyScalar(.5), _q, new THREE.Vector3(1, 1, 1)));
}
export function dubbel(g){                                  // syns från båda hållen
  const a = g.index ? g.toNonIndexed() : g, p = a.attributes.position.array, n = a.attributes.normal.array, k = p.length;
  const P = new Float32Array(k * 2), N = new Float32Array(k * 2); P.set(p); N.set(n);
  for (let i = 0; i < k; i += 9) for (let j = 0; j < 3; j++) for (let q = 0; q < 3; q++){
    P[k + i + j * 3 + q] = p[i + (2 - j) * 3 + q] - n[i + (2 - j) * 3 + q] * .004; N[k + i + j * 3 + q] = -n[i + (2 - j) * 3 + q];
  }
  const u = new THREE.BufferGeometry(); u.setAttribute('position', new THREE.BufferAttribute(P, 3)); u.setAttribute('normal', new THREE.BufferAttribute(N, 3)); return u;
}
export function yta(nu, nv, f){                             // en yta av rutor där f(u,v) ger platsen
  const p = [], ix = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) p.push(...f(i / nu, j / nv));
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++){ const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1; ix.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); return g;
}

/* ---------- Natur ---------- */

export function krona(x, y, z, rx, ry, rz, fro, buckla = .28, b = 18, h = 13){
  const g = new THREE.SphereGeometry(1, b, h), p = g.attributes.position;
  for (let i = 0; i < p.count; i++){
    const X = p.getX(i), Y = p.getY(i), Z = p.getZ(i), k = 1 + (brus(X * 1.9 + fro, Y * 1.9 + fro, Z * 1.9) - .5) * 2 * buckla;
    p.setXYZ(i, X * k, Y * k, Z * k);
  }
  g.computeVertexNormals(); return flytta(g, x, y, z, 0, 0, 0, rx, ry, rz);
}
export function lovtrad(x, y, z, h, rnd, {r = h * .3, klumpar = 5} = {}){
  const ut = [{sort: 'stam', geo: lem([x, y - .2, z], [x + (rnd() - .5) * h * .06, y + h * .56, z + (rnd() - .5) * h * .06], h * .034, h * .02)}];
  const kron = [];
  for (let i = 0; i < klumpar; i++){
    const a = i / klumpar * 6.28 + rnd(), k = i ? r * .52 : 0, rr = r * (i ? .62 + rnd() * .2 : .92);
    const c = [x + Math.cos(a) * k, y + h * (i ? .58 + rnd() * .24 : .72), z + Math.sin(a) * k, rr, rr * (.82 + rnd() * .2), rr];
    kron.push(c); ut.push({sort: 'lov', geo: krona(...c, rnd() * 99)});
  }
  ut.kron = kron; return ut;
}

/* ---------- Människor i 1880-talets kläder. De är vända mot +x. ---------- */

export function dam({parasoll = true, turnyr = true, hatt = true, famn = .62} = {}){
  const d = [
    {sort: 'kjol', geo: svarv([[.02, .01], [.37, .02], [.37, .07], [.325, .32], [.26, .62], [.185, .88], [.118, 1.03]], 18)},
    {sort: 'liv', geo: svarv([[.116, 1.0], [.135, 1.1], [.172, 1.25], [.158, 1.37], [.085, 1.45], [.05, 1.5], [.046, 1.56]], 14, 1, .84)},
    {sort: 'hud', geo: klot(.012, 1.625, 0, .088, .112, .085, 12, 9)},
    {sort: 'har', geo: klot(-.035, 1.655, 0, .088, .1, .09, 12, 8)},
    {sort: 'har', geo: klot(-.125, 1.665, 0, .055, .055, .055, 10, 7)},
    {sort: 'liv', geo: lem([.01, 1.37, .13], [.07, 1.13, .19], .05, .04)}, {sort: 'liv', geo: lem([.07, 1.13, .19], [.25, 1.2, .14], .04, .028)},
    {sort: 'liv', geo: lem([.01, 1.37, -.13], [.03, 1.12, -.19], .05, .04)}, {sort: 'liv', geo: lem([.03, 1.12, -.19], [.2, 1.02, -.1], .04, .028)},
  ];
  if (turnyr) d.push({sort: 'kjol', geo: klot(-.2, .9, 0, .23, .19, .2)}, {sort: 'kjol', geo: klot(-.25, .64, 0, .2, .33, .21)});
  if (hatt) d.push({sort: 'hatt', geo: svarv([[.001, 1.835], [.07, 1.83], [.082, 1.74], [.16, 1.722], [.165, 1.708], [.001, 1.705]], 14)}, {sort: 'blomma', geo: klot(-.06, 1.8, .05, .05)});
  if (parasoll) d.push(
    {sort: 'kapp', geo: lem([.27, 1.05, .14], [.19, 2.2, .08], .012, .012, 5)},
    {sort: 'parasoll', geo: dubbel(flytta(svarv([[.61 * famn / .62, 0], [.5 * famn / .62, .15], [.27 * famn / .62, .29], [.001, .345]].reverse(), 18), .19, 1.84, .08, 0, 0, .12))});
  return d;
}
export function herre({hatt = 'hog', kapp = true} = {}){
  const d = [
    {sort: 'byxor', geo: lem([.03, 0, .085], [.0, .8, .08], .06, .09)}, {sort: 'byxor', geo: lem([-.02, 0, -.085], [.0, .8, -.08], .06, .09)},
    {sort: 'rock', geo: svarv([[.001, .7], [.2, .68], [.212, .82], [.172, 1.06], [.205, 1.31], [.17, 1.44], [.06, 1.5], [.05, 1.55]], 14, 1, .8)},
    {sort: 'hud', geo: klot(.012, 1.635, 0, .09, .115, .086, 12, 9)}, {sort: 'har', geo: klot(-.025, 1.665, 0, .088, .095, .09, 12, 8)},
    {sort: 'rock', geo: lem([.0, 1.38, .17], [.03, 1.1, .23], .056, .046)}, {sort: 'rock', geo: lem([.03, 1.1, .23], [.22, .98, .2], .046, .034)},
    {sort: 'rock', geo: lem([.0, 1.38, -.17], [-.02, 1.1, -.22], .056, .046)}, {sort: 'rock', geo: lem([-.02, 1.1, -.22], [.06, .86, -.21], .046, .034)},
  ];
  if (hatt === 'hog') d.push({sort: 'hatt', geo: svarv([[.001, 1.955], [.1, 1.95], [.09, 1.74], [.155, 1.735], [.155, 1.718], [.001, 1.715]], 14)});
  else d.push({sort: 'hatt', geo: svarv([[.001, 1.82], [.08, 1.8], [.09, 1.735], [.18, 1.73], [.18, 1.715], [.001, 1.71]], 14)});
  if (kapp) d.push({sort: 'kapp', geo: lem([.34, 0, .19], [.23, .97, .2], .013, .013, 5)});
  return d;
}
export function sittande(){
  return [
    {sort: 'kjol', geo: klot(.28, .13, 0, .52, .17, .34)}, {sort: 'kjol', geo: klot(0, .2, 0, .27, .22, .27)},
    {sort: 'liv', geo: flytta(svarv([[.13, .22], [.135, .32], [.17, .5], [.155, .62], [.08, .7], [.045, .78]], 14, 1, .84), 0, 0, 0, 0, 0, .06)},
    {sort: 'hud', geo: klot(-.03, .87, 0, .088, .11, .085, 12, 9)}, {sort: 'har', geo: klot(-.08, .9, 0, .088, .1, .09, 12, 8)},
    {sort: 'hatt', geo: flytta(svarv([[.001, .13], [.07, .12], [.09, .03], [.19, .012], [.19, 0], [.001, 0]], 14), -.06, .955, 0, 0, 0, .12)},
    {sort: 'liv', geo: lem([-.03, .62, .13], [.08, .4, .19], .05, .04)}, {sort: 'hud', geo: lem([.08, .4, .19], [.26, .32, .1], .036, .026)},
    {sort: 'liv', geo: lem([-.03, .62, -.13], [-.16, .34, -.22], .05, .04)}, {sort: 'hud', geo: lem([-.16, .34, -.22], [-.24, .03, -.26], .036, .026)},
  ];
}
export const hund = () => [
  {sort: 'hund', geo: klot(0, .33, 0, .29, .115, .1)}, {sort: 'hund', geo: klot(.21, .37, 0, .13, .13, .1)},
  {sort: 'hund', geo: lem([.26, .4, 0], [.36, .54, 0], .075, .055)}, {sort: 'hund', geo: klot(.42, .565, 0, .1, .068, .06)}, {sort: 'hund', geo: klot(.36, .55, .055, .03, .075, .02)}, {sort: 'hund', geo: klot(.36, .55, -.055, .03, .075, .02)},
  ...[[.2, .06], [.2, -.06], [-.2, .06], [-.2, -.06]].map(([x, z]) => ({sort: 'hund', geo: lem([x, .0, z], [x * .95, .33, z], .024, .036, 6)})),
  {sort: 'hund', geo: lem([-.27, .37, 0], [-.44, .56, 0], .024, .01, 6)}];

/* ---------- Båtar och hus ---------- */

export function skrov(l, b, h){
  const w = t => Math.max(.02, (1 - Math.abs(2 * t - 1) ** 2.6)) ** .8 * b / 2, s = t => h * (1 + .35 * (2 * t - 1) ** 2);
  return yta(16, 8, (u, v) => { const a = (v - .5) * Math.PI, bb = w(u); return [(u - .5) * l, s(u) - Math.cos(a) * s(u) * .98, Math.sin(a) * bb]; });
}
export function segel(b, h, buk = .16){                    // ett trekantigt segel som buktar i vinden
  return dubbel(yta(8, 10, (u, v) => { const k = (1 - v) * b * u; return [k, v * h, Math.sin(u * Math.PI) * (1 - v) * buk * b * (.4 + v)]; }));
}
export function segelbat(s = 1){
  return [
    {sort: 'skrov', geo: dubbel(flytta(skrov(4.4, 1.3, .5), 0, -.18, 0, 0, 0, 0, s))},
    {sort: 'mast', geo: lem([.35 * s, .2 * s, 0], [.35 * s, 5.4 * s, 0], .05 * s, .03 * s, 5)},
    {sort: 'segel', geo: flytta(segel(2.35, 4.5), .3 * s, .62 * s, 0, 0, Math.PI, 0, s)},
    {sort: 'segel2', geo: flytta(segel(1.5, 3.7), .42 * s, .62 * s, 0, 0, 0, 0, s)}];
}
export function prisma(b, h, d){                            // sadeltak med nock längs x
  const x = b / 2, z = d / 2, t = [[-x, 0, z, x, 0, z, x, h, 0], [-x, 0, z, x, h, 0, -x, h, 0], [x, 0, -z, -x, 0, -z, -x, h, 0], [x, 0, -z, -x, h, 0, x, h, 0], [x, 0, z, x, 0, -z, x, h, 0], [-x, 0, -z, -x, 0, z, -x, h, 0]];
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(t.flat(), 3)); g.computeVertexNormals(); return g;
}
export function hus(x, y, z, b, h, d, ry, {tak = .5, fonster = 2, skorsten = true} = {}){
  const ut = [{sort: 'vagg', geo: lada(0, h / 2, 0, b, h, d)}, {sort: 'tak', geo: flytta(prisma(b * 1.08, d * tak, d * 1.12), 0, h, 0)}];
  if (skorsten) ut.push({sort: 'vagg', geo: lada(b * .26, h + d * tak * .8, 0, b * .09, d * .3, b * .09)});
  for (let i = 0; i < fonster; i++) for (const s of [1, -1]) ut.push({sort: 'fonster', geo: lada((i - (fonster - 1) / 2) * b / fonster * .8, h * .55, s * d / 2, b * .13, h * .3, .06)});
  ut.forEach(k => flytta(k.geo, x, y, z, 0, ry)); return ut;
}

// Flyttar en hel grupp av delar på en gång
export const stall = (delar, x, y, z, ry = 0, s = 1) => { delar.forEach(d => flytta(d.geo, x, y, z, 0, ry, 0, s)); return delar; };
export const medSort = (delar, namn) => { delar.forEach(d => d.sort = namn + '.' + d.sort); return delar; };
