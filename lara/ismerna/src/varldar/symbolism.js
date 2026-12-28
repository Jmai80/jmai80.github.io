// Symbolism: en drömsjö där varje sak betyder något mer än sig själv.
import * as THREE from '../../three.module.min.js';
import {slump, brus, moln, mjuk, klamp, blanda, slaIhop, flytta, rgb, stada, GLSL_BRUS} from '../verktyg.js';
import {Pass, Spegel, yta2d} from '../skarm.js';
import {krona, lada, lem, klot, svarv, yta, skrov, dubbel, prisma} from '../former.js';

const OGA = 1.65;
const strand = x => 2.6 - Math.pow(Math.abs(x), 1.55) * .16;   // viken: land bakom den här linjen
const terrass = (x, z) => Math.abs(x) < 4.6 && z > -4.2 && z < 5.4;
const hojd = (x, z) => {
  if (terrass(x, z)) return .55;
  if (Math.abs(x) < 1.9 && z <= -4.2 && z > -6.6) return .55 - Math.ceil((-4.2 - z) / .48) * .15;
  const l = z - strand(x); return l < 0 ? -.8 : mjuk(0, 3.5, l) * .62 - .06 + (moln(x * .3, z * .3) - .4) * .5 * mjuk(1, 5, l);
};
const MAN = (() => { const a = -.47, e = .445; return new THREE.Vector3(Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e)); })();

const PROFIL = new THREE.CatmullRomCurve3([[.08, 0], [.5, .025], [.9, .14], [1, .3], [.86, .52], [.58, .74], [.27, .91], [.015, 1]].map(p => new THREE.Vector3(p[0], p[1], 0))).getPoints(26);
const cypress = (x, y, z, h, r, fro) => {
  const g = new THREE.LatheGeometry(PROFIL.map(p => new THREE.Vector2(Math.max(.004, p.x * r), p.y * h)), 28), p = g.attributes.position;
  for (let i = 0; i < p.count; i++){ const X = p.getX(i), Y = p.getY(i), Z = p.getZ(i), a = Math.atan2(X, Z), c = Math.cos(a), s = Math.sin(a), k = 1 + (brus(c * 2 + fro, Y * .9, s * 2) - .5) * .34 + (brus(c * 6 + fro, Y * .8 + 9, s * 6) - .5) * .3; p.setXYZ(i, X * k + Math.sin(Y * .5 + fro) * .05 * r, Y, Z * k); }
  g.computeVertexNormals(); return g.translate(x, y, z);
};
const slinga = (punkter, r, steg = 40, seg = 6) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(punkter.map(p => new THREE.Vector3(...p))), steg, r, seg);
const klippa = (x, y, z, rx, ry, rz, fro) => {
  const g = new THREE.SphereGeometry(1, 72, 44), p = g.attributes.position, as = v => 1 - Math.abs(2 * v - 1);
  for (let i = 0; i < p.count; i++){
    const X = p.getX(i), Y = p.getY(i), Z = p.getZ(i), a = Math.atan2(X, Z), c = Math.cos(a), d = Math.sin(a), q = Math.pow(Math.max(0, 1 - Math.abs(Y) ** 7), .26);
    const s = q / Math.max(.2, Math.hypot(X, Z)), veck = .70 + .30 * as(brus(c * 2.3 + fro, d * 2.3, Y * .5)) + .16 * as(brus(c * 6 + fro, d * 6, Y * 1.1 + fro)) + .07 * brus(c * 15, d * 15, Y * 5);
    p.setXYZ(i, X * s * veck, Y * (.70 + .48 * brus(X * 3.1 + fro, Z * 3.1)), Z * s * veck);
  }
  g.computeVertexNormals(); return flytta(g, x, y, z, 0, 0, 0, rx, ry, rz);
};

export async function bygg({renderer, kvalitet, paus, bild}){
  const rnd = slump(1886), scen = new THREE.Scene();
  const fast = [], rorligt = [];
  const f = (geo, farg, glod = 0, vaj = 0) => fast.push({geo, farg: rgb(farg), glod: [glod], vaj: [vaj]});

  /* ---- Terrassen, trappan och stranden ---- */
  f(lada(0, .02, .6, 9.4, 1, 9.6), '#3b3648');
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) f(lada(-4.1 + i * 1.172, .5, -3.6 + j * 1.2, 1.135, .1, 1.165), ['#857d88', '#918792', '#797282', '#8b8189'][rnd() * 4 | 0]);
  for (let i = 0; i < 5; i++) f(lada(0, .02 - i * .15, -4.44 - i * .48, 3.6 + i * .3, .96, .5), i % 2 ? '#7f7788' : '#968b96');
  for (const s of [-1, 1]){ f(lada(s * 4.4, .85, -3.9, .7, .9, .7), '#b3a6b8'); f(klot(s * 4.4, 1.52, -3.9, .34), '#c9b6bd'); for (let i = 0; i < 9; i++) f(svarv([[.09, 0], [.13, .1], [.07, .25], [.11, .45], [.08, .6]], 8).translate(s * 4.4, .55, -3 + i * .95), '#b3a6b8'); f(lada(s * 4.4, 1.2, .9, .34, .12, 8.6), '#bdb0c0'); }
  const mark = yta(110, 80, (u, v) => { const x = (u - .5) * 120, z = blanda(-46, 70, v); return [x, hojd(x, z) - (terrass(x, z) ? .35 : 0), z]; });
  { const a = mark.toNonIndexed(), p = a.attributes.position.array, n = a.attributes.normal.array, P = [], N = [], F = []; const c1 = rgb('#24443f'), c2 = rgb('#3a4a5c'), c3 = rgb('#54406a');
    for (let i = 0; i < p.length; i += 9){ if (Math.max(p[i + 1], p[i + 4], p[i + 7]) < -.3) continue; for (let k = 0; k < 9; k++){ P.push(p[i + k]); N.push(n[i + k]); } for (let k = 0; k < 3; k++){ const t = moln(p[i + k * 3] * .4, p[i + k * 3 + 2] * .4), c = t < .5 ? c1 : c2, b = mjuk(.4, .65, t); for (let q = 0; q < 3; q++) F.push(blanda(c[q], c3[q], b * .6)); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); fast.push({geo: g, farg: new Float32Array(F), glod: [0], vaj: [0]}); }
  await paus();

  /* ---- Ön med porten ---- */
  const OZ = -41;
  f(klippa(-10.6, 2.2, OZ - 2, 7.6, 13.6, 6.6, 3), '#b8ab90'); f(klippa(10.8, 2, OZ - 1, 8.2, 13, 6.6, 11), '#ada088'); f(klippa(-18.5, 0, OZ + 1, 6, 6.6, 5, 23), '#978c80'); f(klippa(19, -.4, OZ + 1.5, 6.5, 6, 5, 31), '#9d9184'); f(klippa(0, -2.4, OZ - 9, 15, 14, 5, 41), '#7d776f'); f(klippa(0, -4.6, OZ + 3, 13, 5.6, 8, 51), '#8a8276');
  for (const [x, z, h, r] of [[-6.4, 2, 15, 1.5], [-4.6, -1.5, 18.5, 1.8], [-7.6, -3, 16, 1.6], [4.8, -1.2, 17.6, 1.7], [6.6, 1.8, 14.4, 1.5], [8, -3, 16.4, 1.6], [-2.6, -4.6, 20, 1.9], [2.7, -4.4, 19.2, 1.9], [0, -6, 21.5, 2], [-12, 3.6, 8, 1], [13.4, 3.8, 7.4, 1]]) f(cypress(x, .3, OZ + z, h, r, rnd() * 50), rnd() > .5 ? '#1c3b3f' : '#17313c');
  for (let i = 0; i < 8; i++) f(lada(0, .1 + i * .12, OZ + 8.4 - i * .55, 6.4 - i * .1, .24 + i * .1, .56), '#c5afb4');
  for (const s of [-1, 1]){ f(svarv([[.62, 0], [.62, .3], [.46, .45], [.42, 5.3], [.6, 5.6], [.66, 5.9]], 14).translate(s * 2.75, 1, OZ + 3.8), '#d3bdbb'); f(lada(s * 3.9, 3.6, OZ + 3.4, 1.4, 5.6, 1), '#b8a0ab'); }
  f(lada(0, 7.2, OZ + 3.7, 9.6, .7, 1.6), '#d0bab9'); f(flytta(prisma(9.8, 2, 1.7), 0, 7.55, OZ + 3.7), '#c5adb2'); f(klot(0, 8.35, OZ + 4.6, .42, .42, .1), '#f3cf7c', .8);
  await paus();

  /* ---- Liljor och vallmo ---- */
  const URNA = 1.18;                                         // blommorna i urnorna växer på den här höjden
  for (const s of [-1, 1]){ f(lada(s * 2.55, .72, -3.75, .86, .36, .86), '#a99cab'); f(svarv([[.2, 0], [.3, .05], [.13, .12], [.2, .2], [.44, .42], [.5, .62], [.55, .66], [.5, .7], [.02, .66]], 22).translate(s * 2.55, .88, -3.75), '#beb0b4'); }
  const lilja = (x, z, h, b, y = hojd(x, z)) => {
    const tx = x + Math.cos(b) * h * .16, tz = z + Math.sin(b) * h * .16;
    f(slinga([[x, y, z], [x + (tx - x) * .2, y + h * .5, z + (tz - z) * .2], [tx, y + h, tz]], .012, 10, 5), '#4d7a5e', 0, 1);
    for (let i = 0; i < 3; i++){ const a = b + i * 2.1, l = h * (.45 + rnd() * .2); f(dubbel(yta(2, 6, (u, v) => [x + Math.cos(a) * v * l * .6 + Math.sin(a) * (u - .5) * .07 * Math.sin(v * 3.1), y + l * v * (1.5 - .7 * v), z + Math.sin(a) * v * l * .6 - Math.cos(a) * (u - .5) * .07 * Math.sin(v * 3.1)])), '#3d6b5a', 0, .5); }
    const blomma = yta(24, 7, (u, v) => { const a = u * 6.2832, k = .72 + .28 * Math.abs(Math.cos(a * 3)), r = .016 + .1 * v ** 2.1 * k, l = v * .2 * (.8 + .2 * k) - .05 * v ** 4; return [Math.cos(a) * r, l, Math.sin(a) * r]; });
    f(flytta(dubbel(blomma), tx, y + h - .01, tz, Math.sin(b) * 1.0, 0, -Math.cos(b) * 1.0, 1.25), '#fff3e2', .42, 1);
    f(flytta(lem([0, 0, 0], [0, .2, 0], .006, .013, 5), tx, y + h, tz, Math.sin(b) * 1.0, 0, -Math.cos(b) * 1.0), '#f3b845', .5, 1);
  };
  for (const [x, z, h, b] of [[-3.55, -5.0, 1.35, .5], [-3.95, -4.75, 1.6, 1.1], [-4.4, -5.1, 1.25, 2.2], [-3.35, -5.6, 1.0, .1], [-4.8, -4.4, 1.45, 2.7], [-5.3, -4.9, 1.1, 3.0], [-3.8, -5.5, 1.2, 1.6], [-5.6, -3.6, 1.4, 2.4], [-5.2, -2.6, 1.2, 3.1], [-6.4, -4.2, 1.2, 2]]) lilja(x, z, h, b);
  for (const [x, z, h, b] of [[-2.35, -3.7, 1.25, .3], [-2.7, -3.85, 1.5, 2.4], [-2.55, -3.6, 1.0, 1.2], [-2.8, -3.6, 1.15, 3.0], [-2.4, -3.95, .85, -.6], [-2.6, -4, 1.7, 1.7], [-2.25, -3.8, .7, .5]]) lilja(x, z, h, b, URNA + .28);
  for (let i = 0; i < 12; i++) lilja(-7 - rnd() * 7, -3 + rnd() * 8, .9 + rnd() * .5, rnd() * 6.28);
  await paus();
  const vallmo = (x, z, h, r, y = hojd(x, z)) => {
    const lx = (rnd() - .5) * .2, lz = (rnd() - .5) * .2;
    f(slinga([[x, y, z], [x + lx * .3, y + h * .5, z + lz * .3], [x + lx, y + h, z + lz]], .008, 8, 4), '#5c7d58', 0, 1);
    const skal = yta(20, 6, (u, v) => { const a = u * 6.2832, s = r * (1 + .1 * Math.sin(a * 4 + x * 9) + .06 * Math.sin(a * 9)) * Math.sin(v * 1.5); return [Math.cos(a) * s, r * (1 - Math.cos(v * 1.5)) * .95, Math.sin(a) * s]; });
    f(flytta(dubbel(skal), x + lx, y + h - .01, z + lz, (rnd() - .5) * .9, 0, (rnd() - .5) * .9), rnd() > .3 ? '#d8344a' : '#ef5a48', .3, 1); f(klot(x + lx, y + h + r * .22, z + lz, r * .28, r * .26, r * .28, 8, 6), '#1b1030', 0, 1);
  };
  for (const [x, z, h, r] of [[3.5, -5.1, .95, .15], [3.9, -4.8, 1.2, .17], [4.3, -5.2, .85, .14], [3.7, -5.6, .75, .13], [4.8, -4.6, 1.05, .16], [5.2, -5.1, .9, .15], [4.2, -4.4, 1.35, .15], [5.6, -4.0, 1.1, .16]]) vallmo(x, z, h, r);
  for (const [x, z, h, r] of [[2.4, -3.7, 1.0, .17], [2.75, -3.9, 1.3, .19], [2.55, -3.55, .75, .16], [2.9, -3.6, .95, .17], [2.3, -3.95, 1.45, .18], [2.65, -4.05, 1.65, .16], [2.2, -3.7, .65, .14], [3.0, -3.85, .7, .15]]) vallmo(x, z, h, r, URNA + .28);
  for (let i = 0; i < 46; i++) vallmo(5.2 + rnd() * 9, -4 + rnd() * 10, .6 + rnd() * .6, .1 + rnd() * .06);

  /* ---- Det gyllene trädet till vänster ---- */
  { const X = -12.5, Z = -8, y = hojd(X, Z) - .1, G = '#e9b64a', st = (p, r, n = 40) => f(flytta(slinga(p, r, n, 7), X, y, Z, 0, .75), G, .42);
    st([[0, 0, 0], [.25, 1.6, 0], [-.1, 3.2, 0], [.1, 4.6, 0]], .3, 20); f(flytta(svarv([[.9, 0], [.5, .4], [.32, 1]], 12), X, y, Z), G, .3);
    const spiral = (x0, y0, a0, l, varv, r) => { const p = [[x0, y0, 0]]; let x = x0, yy = y0, a = a0; const n = 34; for (let i = 0; i < n; i++){ const k = i / n, s = l * (1 - k * .86) / n * 3.1; a += varv * 6.283 / n * (.25 + k * 1.5); x += Math.cos(a) * s; yy += Math.sin(a) * s; p.push([x, yy, (rnd() - .5) * .08]); } st(p, r, 70); return [x, yy]; };
    for (const [x, h, a, l, v, r] of [[0, 4.4, 2.0, 4.6, 1.5, .13], [0, 4.4, 1.1, 4.6, -1.5, .13], [0, 3.6, 2.7, 4.2, -1.35, .11], [0, 3.6, .4, 4.2, 1.35, .11], [0, 4.6, 1.6, 3.4, 1.7, .11], [0, 2.9, 3.0, 3.2, 1.5, .09], [0, 2.9, .1, 3.2, -1.5, .09], [-1.3, 5.6, 1.9, 2.4, -1.6, .07], [1.3, 5.6, 1.2, 2.4, 1.6, .07]]){ const [ex, ey] = spiral(x, h, a, l, v, r); f(flytta(klot(ex, ey, 0, .16, .16, .07), X, y, Z, 0, .75), rnd() > .5 ? '#2f8f8a' : '#d8485a', .5); }
    for (let i = 0; i < 70; i++){ const a = rnd() * 6.28, r = 1 + rnd() * 2.7; f(flytta(klot(Math.cos(a) * r, 5 + Math.sin(a) * r * .8, .1, .06 + rnd() * .05, .06 + rnd() * .05, .03, 8, 6), X, y, Z, 0, .75), rnd() > .25 ? '#ffdf8a' : '#e77a4a', .9); } }
  await paus();

  /* ---- Sfinxen till höger ---- */
  { const s = 1.5, X = 12.2, Z = -7.4, y = hojd(X, Z) - .2, C = '#c3aeb6', q = (geo, c = C) => f(flytta(geo, X, y + 1.9, Z, 0, 2.62, 0, s), c);
    f(flytta(lada(0, 0, 0, 5, 2, 2.4), X, y + .9, Z, 0, 2.62), '#8d7f9c'); f(flytta(lada(0, 1.05, 0, 5.4, .24, 2.8), X, y + .9, Z, 0, 2.62), '#a294ac');
    q(klot(-.35, .42, 0, 1.0, .36, .38)); q(klot(-1.0, .42, .3, .48, .42, .2)); q(klot(-1.0, .42, -.3, .48, .42, .2)); q(lem([-.9, .1, .42], [-.2, .1, .46], .12, .1)); q(lem([-.9, .1, -.42], [-.2, .1, -.46], .12, .1));
    q(lem([.55, .5, .26], [.6, .13, .28], .17, .13)); q(lem([.55, .5, -.26], [.6, .13, -.28], .17, .13)); q(lem([.55, .12, .28], [1.45, .1, .27], .13, .11)); q(lem([.55, .12, -.28], [1.45, .1, -.27], .13, .11)); q(klot(1.48, .1, .27, .16, .11, .13)); q(klot(1.48, .1, -.27, .16, .11, .13));
    q(klot(.45, .72, 0, .34, .46, .33)); q(klot(.62, .86, .13, .13)); q(klot(.62, .86, -.13, .13)); q(lem([.48, 1.05, 0], [.55, 1.32, 0], .13, .1)); q(klot(.6, 1.49, 0, .17, .215, .15), '#d3bfc2'); q(klot(.765, 1.47, 0, .03, .06, .026), '#d3bfc2'); for (const d of [1, -1]) q(klot(.738, 1.525, d * .058, .02, .016, .034, 8, 6), '#3a2c48'); q(klot(.745, 1.375, 0, .02, .014, .042, 8, 6), '#8a4a5c');
    q(flytta(svarv([[.1, .42], [.25, .3], [.3, .05], [.33, -.3], [.24, -.42]], 16, .62, 1), .43, 1.42, 0), '#8f7d9c'); q(lem([-1.4, .3, 0], [-1.7, .7, .3], .05, .04)); q(lem([-1.7, .7, .3], [-1.45, 1.05, .35], .04, .06));
    for (const d of [1, -1]) for (let i = 0; i < 9; i++){ const a = .5 + i * .13; q(dubbel(yta(3, 8, (u, v) => [.2 - Math.cos(a) * v * (1.75 - i * .09), .75 + Math.sin(a) * v * (1.7 - i * .06) + .12 * Math.sin(v * 3), d * (.27 + .28 * Math.sin(v * 2) + i * .012 + (u - .5) * .02)].map((k, j) => j === 1 ? k + (u - .5) * .2 * Math.sin(v * 2.6 + .3) : k))), i % 2 ? '#b8a2b4' : '#cdb8bd'); } }
  // Pelare i en ruin
  for (const [x, z, h] of [[16, 1, 5], [17, 5, 5], [16.5, 9.5, 3], [14.6, 13.6, 5]]) f(svarv([[.62, 0], [.6, .3], [.42, .5], [.36, h - .4], [.55, h]], 14).translate(x, hojd(x, z), z), '#b6a4b2');
  f(flytta(lada(0, 0, 0, 1.2, .5, 5.2), 16.5, hojd(16.5, 3) + 5.2, 3, 0, .24), '#b0a0b0');

  /* ---- Bakom besökaren: cypresser och en bevingad vakt ---- */
  for (let i = 0; i < 9; i++) for (const s of [-1, 1]){ const z = 9 + i * 4.2; f(cypress(s * (4.6 + rnd() * .5), hojd(s * 5, z), z, 8 + rnd() * 3, 1.05, rnd() * 50), i % 2 ? '#1b363d' : '#1f3f42'); }
  for (let i = 0; i < 26; i++){ const a = i / 26 * 3.4 - .15, d = 34 + rnd() * 14, x = Math.cos(a) * d, z = Math.sin(a) * d + 4; f(cypress(x, hojd(x, z), z, 9 + rnd() * 7, 1.5, rnd() * 50), '#1a2f3c'); }
  { const Z = 25, y = hojd(0, Z), C = '#d9cdd2'; f(lada(0, y + .8, Z, 2.6, 1.6, 2.6), '#8f84a2'); f(svarv([[.75, 0], [.6, .5], [.42, 1.7], [.32, 2.4], [.4, 2.9], [.34, 3.3], [.12, 3.55], [.11, 3.7]], 18).translate(0, y + 1.6, Z), C, .12); f(klot(0, y + 5.55, Z, .23, .3, .24), C, .12); f(flytta(new THREE.TorusGeometry(.52, .035, 8, 40), 0, y + 5.62, Z + .1), '#ffd772', 1);
    for (const s of [-1, 1]) for (let i = 0; i < 11; i++){ const a = 1.5 - i * .15; f(dubbel(yta(2, 9, (u, v) => { const l = 3.3 - i * .19; return [s * (.2 + Math.cos(a) * v * l + (u - .5) * .3 * Math.sin(v * 2.7 + .2)), y + 4.3 + Math.sin(a) * v * l - v * v * .7, Z + .25 + v * .5 + i * .015]; })), i % 2 ? '#c8bccb' : '#e2d6d8', .1); } }
  await paus();

  /* ---- Material: pastellkrita i mörker ---- */
  const uniforms = {uTid: {value: 0}, uDrom: {value: .45}, uMan: {value: MAN}, uGeni: {value: 0}};
  const himmel = `
    ${GLSL_BRUS}
    uniform float uTid, uDrom; uniform vec3 uMan;
    vec3 himmel(vec3 d, float skarp){
      float y = max(d.y, 0.), a = atan(d.x, -d.z), fram = smoothstep(-.35, 1., -d.z);
      vec3 lag = mix(vec3(.30, .30, .40), vec3(.80, .60, .43), fram), mitt = mix(vec3(.17, .21, .30), vec3(.44, .37, .45), fram), hog = vec3(.065, .125, .185);
      vec3 c = mix(lag, mitt, smoothstep(0., .24, y)); c = mix(c, hog, smoothstep(.16, .74, y));
      // Molnen är färgfläckar som bär känslan
      vec2 p = d.xz / (y + .42) * 1.5; float v = brus(p * .8 + uTid * .006) * .6 + brus(p * 1.7 + 4.) * .4, m = moln(p + v * 2.2 + vec2(uTid * .01, 0.)), n = brus(p * 1.7 - v * 1.6 + 5.) * .54 + brus(p * 3.5 - v * 3. + 9.) * .28 + brus(p * 7.2 + 1.) * .18;
      vec3 korall = mix(vec3(.70, .40, .33), vec3(.93, .45, .35), uDrom), turkos = mix(vec3(.23, .42, .44), vec3(.18, .55, .58), uDrom), guld = vec3(.90, .71, .43);
      float s = smoothstep(.0, .1, y) * (.40 + .65 * uDrom);
      c = mix(c, turkos, smoothstep(.50, .74, n) * s * .62); c = mix(c, korall, smoothstep(.52, .76, m) * s * .7 * (1. - y * .6)); c = mix(c, guld, smoothstep(.60, .8, m * .6 + n * .5) * s * .7);
      c = mix(c, vec3(.035, .06, .10), smoothstep(.48, .28, m) * smoothstep(.04, .4, y) * .72);
      // Månen, som öppnar sig till ett öga när drömmen blir djupare
      vec3 h = normalize(cross(vec3(0., 1., 0.), uMan)), u = cross(uMan, h); float R = .098 + .034 * uDrom;
      vec2 q = vec2(dot(d, h), dot(d, u)) / R; float r = length(q), bak = step(0., dot(d, uMan));
      c += bak * (vec3(.95, .76, .52) * exp(-r * .95) * .42 + vec3(.40, .46, .58) * exp(-r * .34) * .13);
      if (bak > .5 && r < 1.08){
        float kr = moln(q * 2.6 + 3.); vec3 skiva = mix(vec3(.96, .89, .73), vec3(.72, .64, .57), smoothstep(.38, .72, kr) * .8) * (1. - .20 * r * r);
        float oppen = smoothstep(.38, .86, uDrom), blink = 1. - .96 * smoothstep(.985, 1., sin(uTid * .37) * .5 + .5) * oppen;
        vec2 bl = q - vec2(.10 * sin(uTid * .21), -.06 + .05 * sin(uTid * .33)); float ir = length(bl), vi = atan(bl.y, bl.x);
        vec3 iris = mix(vec3(.08, .28, .36), vec3(.44, .58, .50), smoothstep(.2, .55, ir + .10 * brus(vec2(vi * 9., ir * 5.)))); iris *= .72 + .5 * brus(vec2(vi * 16., ir * 3.)); iris = mix(iris, vec3(.95, .66, .28), smoothstep(.30, .22, ir) * .75);
        vec3 oga = mix(skiva, iris, smoothstep(.56, .53, ir)); oga = mix(oga, vec3(.03, .035, .08), smoothstep(.55, .585, ir) * smoothstep(.64, .59, ir) * .6); oga = mix(oga, vec3(.02, .02, .06), smoothstep(.235, .215, ir)); oga += vec3(1.) * smoothstep(.10, .05, length(bl - vec2(-.15, .17)));
        float lock = abs(q.y + .02) - (.80 * blink) * (1. - .78 * q.x * q.x); vec3 lockf = mix(vec3(.88, .72, .68), vec3(.55, .40, .52), smoothstep(0., .3, lock)); lockf *= 1. - .5 * smoothstep(.05, .0, abs(lock));
        oga = mix(oga, lockf, smoothstep(-.02, .02, lock));
        c = mix(c, mix(skiva, oga, oppen), smoothstep(1.02, .985, r));
      }
      vec2 sp = vec2(a * 42., d.y * 46.); vec2 id = floor(sp); float st = h21(id); vec2 o = fract(sp) - .5 - (vec2(h21(id + 3.), h21(id + 7.)) - .5) * .7;
      c += skarp * .8 * vec3(1., .93, .8) * step(.93 - .07 * uDrom, st) * smoothstep(.11, .0, length(o * vec2(1., 1.))) * smoothstep(.18, .5, y) * (.35 + uDrom * .8) * (.6 + .4 * sin(uTid * 1.5 + st * 90.)) * smoothstep(1.1, 1.5, r + 9. * (1. - bak));
      return c;
    }`;
  const dis = `${GLSL_BRUS} uniform float uTid, uDrom; uniform vec3 uMan;
    vec3 disfarg(vec3 d){ float y = max(d.y, 0.), fram = smoothstep(-.35, 1., -d.z); return mix(mix(vec3(.30, .30, .40), vec3(.80, .60, .43), fram), mix(vec3(.17, .21, .30), vec3(.44, .37, .45), fram), smoothstep(0., .24, y)); }`;
  const krita = new THREE.ShaderMaterial({uniforms, side: THREE.DoubleSide,
    vertexShader: `attribute vec3 farg; attribute float glod, vaj; varying vec3 vF, vN, vP; varying float vG; uniform float uTid;
      void main(){ vF = farg; vG = glod; vec4 w = modelMatrix * vec4(position, 1.); w.x += vaj * sin(uTid * .8 + w.x * 1.3 + w.z) * .035 * max(0., w.y); w.z += vaj * cos(uTid * .6 + w.x) * .02 * max(0., w.y); vP = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `varying vec3 vF, vN, vP; varying float vG; ${dis}
      void main(){
        vec3 n = normalize(vN), v = normalize(cameraPosition - vP); if (!gl_FrontFacing) n = -n;
        float upp = n.y * .5 + .5, m = max(dot(n, vec3(-.66, .56, .50)), 0.), kant = pow(1. - max(dot(n, v), 0.), 2.2), varm = max(dot(n, vec3(.1, .1, -1.)), 0.);
        vec3 ljus = mix(vec3(.13, .13, .19), vec3(.37, .41, .50), upp) + vec3(1.02, .90, .70) * m * .66 + vec3(.80, .52, .36) * varm * .24;
        vec3 c = vF * ljus;
        float k = brus3(vP * 1.3) * .62 + brus3(vP * 2.9 + 3.) * .38, k2 = brus3(vP * .7 + 7.);                    // kritfläckar i andra kulörer
        c = mix(c, c * vec3(1.16, .96, .94), smoothstep(.50, .74, k) * .5); c = mix(c, c * vec3(.80, 1.05, 1.10), smoothstep(.52, .30, k2) * .5);
        c *= .82 + .36 * (brus3(vP * vec3(4.2, 1.1, 4.2)) * .6 + brus3(vP * vec3(10., 2.4, 10.)) * .4);                          // lodräta kritstråk
        c += kant * mix(vec3(.34, .38, .52), vec3(.95, .70, .46), max(dot(n, vec3(0., .2, -1.)), 0.)) * .30 * (vF * .6 + .25);
        c += vF * vG * (.55 + uDrom * .75) * (.8 + .2 * sin(uTid * 1.1 + vP.x * 3. + vP.y * 2.));
        float d = length(cameraPosition - vP), t = 1. - exp(-pow(d * .0098, 1.7)); t = mix(t, 1., .42 * smoothstep(12., 34., d) * exp(-max(vP.y, 0.) * .55));
        c = mix(c, disfarg(normalize(vec3(-v.x, .06, -v.z))) * .82, clamp(t, 0., 1.));
        gl_FragColor = vec4(c, 1.);
      }`});
  const fastMesh = new THREE.Mesh(slaIhop(fast, {farg: 3, glod: 1, vaj: 1}), krita); fastMesh.frustumCulled = false; scen.add(fastMesh);
  await paus();
  const kupol = new THREE.Mesh(new THREE.SphereGeometry(260, 32, 20), new THREE.ShaderMaterial({uniforms, side: THREE.BackSide, depthWrite: false,
    vertexShader: 'varying vec3 v; void main(){ v = position; vec4 p = projectionMatrix * viewMatrix * vec4(position + cameraPosition, 1.); gl_Position = p; }',
    fragmentShader: `varying vec3 v; ${himmel} void main(){ gl_FragColor = vec4(himmel(normalize(v), 1.), 1.); }`}));
  kupol.frustumCulled = false; kupol.renderOrder = -5; scen.add(kupol);

  /* ---- Rörliga saker ---- */
  const grupp = delar => { const m = new THREE.Mesh(slaIhop(delar.map(([geo, farg, glod = 0]) => ({geo, farg: rgb(farg), glod: [glod], vaj: [0]})), {farg: 3, glod: 1, vaj: 1}), krita); scen.add(m); return m; };
  const svan = () => { const W = '#fbf1ee', d = [[klot(0, .24, 0, .66, .3, .34, 20, 14), W, .28], [flytta(new THREE.ConeGeometry(.2, .55, 10), -.72, .4, 0, 0, 0, 1.15), W, .28]];
    for (const s of [-1, 1]) for (let i = 0; i < 6; i++) d.push([dubbel(yta(2, 7, (u, v) => { const a = 2.45 - i * .12; return [.28 + Math.cos(a) * v * (1 - i * .05), .34 + Math.sin(a) * v * (.72 - i * .08) + .1 * Math.sin(v * 3) + (u - .5) * .2 * Math.sin(v * 2.6 + .25), s * (.24 + .16 * Math.sin(v * 2.6) - i * .006)]; })), i % 2 ? '#e9dcea' : W, .26]);
    d.push([slinga([[.5, .28, 0], [.78, .46, 0], [.74, .82, 0], [.62, 1.1, 0], [.7, 1.34, 0], [.88, 1.36, 0]], .075, 30, 8), W, .3], [klot(.92, 1.34, 0, .13, .085, .08), W, .3], [flytta(new THREE.ConeGeometry(.045, .24, 8), 1.12, 1.3, 0, 0, 0, -1.75), '#ee8a3a', .2], [klot(1.01, 1.36, 0, .045), '#1a1030']); return grupp(d); };
  const svanar = [[4.4, -10.4, 2.6, 1.15], [6.2, -12.6, 2.9, 1], [-7.4, -15.5, .2, 1.05]].map(([x, z, r, s], i) => { const g = svan(); g.scale.setScalar(s); rorligt.push(t => { const a = t * .05 + i * 2; g.position.set(x + Math.sin(a) * 1.5, -.06 + Math.sin(t * .9 + i) * .012, z + Math.cos(a * .8) * .8); g.rotation.y = r + Math.sin(a) * .25; }); return g; });
  const bat = grupp([[dubbel(flytta(skrov(4.6, 1.3, .55), 0, -.16, 0)), '#3b2a48'], [svarv([[.02, 1.86], [.12, 1.8], [.17, 1.62], [.13, 1.45], [.27, 1.22], [.3, .8], [.42, .1], [.44, 0]].reverse(), 16).translate(.4, .16, 0), '#fff4ea', .55], [klot(-1.2, .55, 0, .2, .36, .2), '#2a1f3c'], [klot(-1.2, 1.0, 0, .12, .15, .12), '#4a3550'], [lem([-1.4, .8, .1], [-2.3, -.2, 1.1], .025), '#3b2a48'], [lada(1.5, .5, 0, .9, .3, .5), '#e9dcd8', .15]]);
  bat.rotation.y = Math.PI / 2 - .22; rorligt.push(t => { bat.position.set(-4.4 + Math.sin(t * .03) * .8, Math.sin(t * .7) * .02, -21 - Math.sin(t * .025) * 3.5); bat.rotation.z = Math.sin(t * .6) * .012; });
  // Fjärilar
  const FJ = ['#ff8a5a', '#ffd36a', '#7ad0d0', '#f3a0c0', '#b79af0'];
  for (let i = 0; i < 9; i++){
    const c = FJ[i % 5], s = .1 + rnd() * .09, vinge = k => { const g = dubbel(yta(8, 5, (u, v) => { const a = -1.0 + u * 2.35, r = (.55 + .5 * Math.abs(Math.cos(a * 1.35 + .2))) * v; return [Math.sin(a) * r * .8, .003 * v, k * Math.cos(a) * r * .1 + k * r]; })); return grupp([[flytta(g, 0, 0, 0, 0, 0, 0, s), c, .7]]); };
    const a = vinge(1), b = vinge(-1), kropp = grupp([[klot(0, 0, 0, s * .5, s * .07, s * .07, 8, 6), '#2a1838']]), g = new THREE.Group(); g.add(a, b, kropp); scen.add(g);
    const x = (rnd() - .5) * 9, y = 1.5 + rnd() * 1.5, z = -4.2 - rnd() * 5, w = rnd() * 9; g.userData.i = i;
    rorligt.push((t, dj) => { const q = t * .35 + w; g.position.set(x + Math.sin(q) * 1.4 + Math.sin(q * 2.3) * .3, y + Math.sin(q * 1.7) * .4, z + Math.cos(q * .9) * 1.2); g.rotation.set(0, q * 1.1 + 1.6, .35); const f = Math.sin(t * 9 + w) * .75; a.rotation.x = -f; b.rotation.x = f; g.visible = i < 2 + dj * 8; });
  }
  // Stenar som lättar från vattnet när drömmen blir djupare
  for (const [x, z, r] of [[-1.6, -13, .5], [2.2, -17, .75], [-8.8, -20, 1], [9.4, -19, .9], [.4, -26, .6], [6.4, -29, 1.2]]){ const g = grupp([[krona(0, 0, 0, r, r * .62, r * .8, rnd() * 50, .4, 14, 10), '#938c84'], [krona(0, r * .5, 0, r * .7, r * .2, r * .6, rnd() * 50, .4, 12, 8), '#3a6a5c']]); const w = rnd() * 6; rorligt.push((t, dj) => { const l = mjuk(.4, 1, dj); g.position.set(x, -r * .28 + l * (1.2 + r * 2.2) + Math.sin(t * .4 + w) * .18 * l, z); g.rotation.set(l * .3 * Math.sin(t * .2 + w), t * .05 * l + w, l * .2); }); }
  // Ögon som öppnar sig bland cypresserna
  const ogon = [];
  for (let i = 0; i < 16; i++){ const s = i % 2 ? 1 : -1, m = new THREE.Mesh(new THREE.PlaneGeometry(.62, .34), new THREE.ShaderMaterial({transparent: true, uniforms: {uOppen: {value: 0}, uTid: uniforms.uTid}, vertexShader: 'varying vec2 u; void main(){ u = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: 'varying vec2 u; uniform float uOppen; void main(){ float l = abs(u.y) - uOppen * .8 * (1. - u.x * u.x); if (l > 0. || uOppen < .03) discard; float r = length(u * vec2(1.82, 1.)); vec3 c = mix(vec3(1., .92, .74), vec3(.9, .5, .2), smoothstep(.62, .56, r)); c = mix(c, vec3(.03, .02, .06), smoothstep(.27, .22, r)); gl_FragColor = vec4(c * (1. - .4 * smoothstep(-.18, 0., l)), 1.); }'}));
    m.position.set(s * (3.5 + rnd() * .2), 2 + rnd() * 4.5, 9 + (i >> 1) * 4.2 - .9); m.rotation.y = Math.PI + s * .5; scen.add(m); const w = rnd() * 20; ogon.push(m); rorligt.push((t, dj) => { m.material.uniforms.uOppen.value = mjuk(.55, .8, dj) * (Math.sin(t * .5 + w) > .985 ? .05 : 1) * mjuk(-.7, .1, Math.sin(t * .13 + w)); }); }

  /* ---- Porten till Sverige ---- */
  const portBild = await bild?.('svensk-symbolism');
  const port = new THREE.Mesh(new THREE.PlaneGeometry(4.9, 6.1), new THREE.ShaderMaterial({uniforms: {...uniforms, uBild: {value: portBild, behall: true}, uFinns: {value: portBild ? 1 : 0}, uHover: {value: 0}}, vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `varying vec2 u; uniform sampler2D uBild; uniform float uFinns, uTid, uHover; void main(){ vec2 q = (u - .5) * vec2(.531, 1.) + .5; q.x += sin(u.y * 9. + uTid * .8) * .004; vec3 c = mix(mix(vec3(.10, .22, .52), vec3(.98, .86, .55), smoothstep(.55, .2, u.y)), texture2D(uBild, q).rgb, uFinns); float k = min(min(u.x, 1. - u.x) * 4.7, min(u.y, 1. - u.y) * 5.9); c = c * 1.18 + vec3(.35, .5, .95) * exp(-k * 2.2) * (.55 + uHover * .5); gl_FragColor = vec4(c, 1.); }`}));
  port.position.set(0, 4.05, OZ + 3.62); scen.add(port);
  // Skenet från porten på vattnet och trappan
  const sken = new THREE.Mesh(new THREE.PlaneGeometry(15, 17), new THREE.ShaderMaterial({transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms, vertexShader: 'varying vec2 u; void main(){ u = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec2 u; uniform float uTid; void main(){ float r = length(u); gl_FragColor = vec4(vec3(.32, .48, 1.) * pow(max(0., 1. - r), 2.2) * (.46 + .06 * sin(uTid * .9)), 1.); }'}));
  sken.position.set(0, 4.4, OZ + 5); scen.add(sken);

  /* ---- Vattnet ---- */
  const spegel = new Spegel(0);
  const vatten = new THREE.Mesh(new THREE.PlaneGeometry(520, 520).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({uniforms: {...uniforms, uSpegel: {value: spegel.mal.texture, behall: true}, uMat: {value: spegel.matris}},
    vertexShader: 'varying vec3 vP; varying vec4 vS; uniform mat4 uMat; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vS = uMat * w; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `varying vec3 vP; varying vec4 vS; uniform sampler2D uSpegel; ${dis}
      void main(){ vec3 v = cameraPosition - vP; float d = length(v); v /= d; vec2 p = vP.xz;
        float a = brus(p * vec2(.9, 2.6) + uTid * vec2(.10, .22)) + .5 * brus(p * vec2(2.3, 7.) - uTid * vec2(.2, .3)) - .75;
        vec2 s = vS.xy / vS.w; s += vec2(a * .010, a * .030) * (1. - exp(-d * .12));
        vec3 r = texture2D(uSpegel, s).rgb; float fr = .34 + .60 * pow(1. - max(v.y, 0.), 3.);
        vec3 c = mix(vec3(.03, .065, .085), r * vec3(.84, .90, .92), fr);
        float gl = smoothstep(.972, .9995, dot(normalize(p - cameraPosition.xz), normalize(uMan.xz))) * smoothstep(.30, .72, a + .5);
        c += vec3(.95, .78, .52) * gl * .34;
        c = mix(c, disfarg(normalize(vec3(-v.x, .05, -v.z))) * .84, (1. - exp(-pow(d * .0135, 1.8))) * .9);
        gl_FragColor = vec4(c, 1.); }`}));
  vatten.frustumCulled = false; scen.add(vatten);

  /* ---- Bilden målas om: sken, papperskorn och kritstreck ---- */
  let mal, sma, sma2, B = 2, H = 2;
  const oska = new Pass('varying vec2 vUv; uniform sampler2D t; uniform vec2 px; void main(){ vec3 c = vec3(0.); for (int i = -2; i <= 2; i++) for (int j = -2; j <= 2; j++) c += texture2D(t, vUv + vec2(i, j) * px).rgb; c /= 25.; gl_FragColor = vec4(max(c - .42, 0.) * 1.4, 1.); }', {t: {value: null}, px: {value: new THREE.Vector2()}});
  const sudd = new Pass('varying vec2 vUv; uniform sampler2D t; uniform vec2 r; void main(){ vec3 c = vec3(0.); float s = 0.; for (int i = -6; i <= 6; i++){ float w = exp(-float(i * i) / 16.); c += texture2D(t, vUv + r * float(i)).rgb * w; s += w; } gl_FragColor = vec4(c / s, 1.); }', {t: {value: null}, r: {value: new THREE.Vector2()}});
  const slut = new Pass(`varying vec2 vUv; uniform sampler2D t, tSken; uniform vec2 uStl; uniform float uDrom, uDpr; ${GLSL_BRUS}
    void main(){ vec2 p = vUv * uStl / uDpr; vec2 g = vec2(h21(floor(p * .8)), h21(floor(p * .8) + 31.)) - .5;
      vec3 c = texture2D(t, vUv + g * 1.9 * uDpr / uStl).rgb, s = texture2D(tSken, vUv).rgb;
      c += s * (.20 + .42 * uDrom);
      float l = dot(c, vec3(.3, .59, .11));
      float v = brus(p * .0021) * 3.4 + .5; mat2 vr = mat2(cos(v), sin(v), -sin(v), cos(v));               // kritans riktning ändrar sig sakta
      float streck = brus(vr * p * vec2(.05, .42)) * .55 + brus(p * .75) * .25 + h21(floor(p)) * .20;
      c *= .925 + .15 * mix(.5, streck, smoothstep(.02, .30, l) * .85 + .15);
      c = mix(vec3(l), c, .96 + .22 * uDrom) * vec3(1.03, .99, .93); c = c * c * (3. - 2. * c) * .35 + c * .65; vec2 q = vUv - .5; c *= 1. - dot(q, q) * .62;
      gl_FragColor = vec4(c, 1.); }`, {t: {value: null}, tSken: {value: null}, uStl: {value: new THREE.Vector2()}, uDrom: uniforms.uDrom, uDpr: {value: 1}});

  return {
    scen, ogon: OGA, start: {x: 0, z: 1.1, gir: .06, lut: .075, fov: 56},
    hojd: (x, z) => Math.max(hojd(x, z), .1),
    hall(p){ if (p.z < strand(p.x) + 1 && !(Math.abs(p.x) < 3.7 && p.z > -3.2)){ if (Math.abs(p.x) < 4.4) p.z = Math.max(p.z, -2.7); else p.z = strand(p.x) + 1; } if (p.z < -2.7 && Math.abs(p.x) < 4.4) p.z = -2.7; if (Math.abs(p.x) > 3.7 && Math.abs(p.x) < 5 && p.z > -4.6 && p.z < 5.4) p.x = Math.sign(p.x) * 3.7; const r = Math.hypot(p.x, p.z); if (r > 11){ p.x *= 11 / r; p.z *= 11 / r; } },
    uppdatera(t){ uniforms.uTid.value = t; for (const g of rorligt) g(t, uniforms.uDrom.value); },
    andraStorlek(b, h, kamera, dpr = 1){ if (b === B && h === H) return; B = b; H = h; mal?.dispose(); sma?.dispose(); sma2?.dispose(); mal = yta2d(b, h, {depthBuffer: true, samples: 4}); sma = yta2d(b / 4, h / 4); sma2 = yta2d(b / 4, h / 4); spegel.storlek(b * .5, h * .5); slut.uniforms.uStl.value.set(b, h); slut.uniforms.uDpr.value = Math.max(1, h / 900); },
    rita(r, kamera){
      vatten.visible = false; spegel.rita(r, scen, kamera); vatten.visible = true;
      r.setRenderTarget(mal); r.clear(); r.render(scen, kamera); r.setRenderTarget(null);
      oska.uniforms.t.value = mal.texture; oska.uniforms.px.value.set(1 / B, 1 / H); oska.rita(r, sma);
      for (const k of [1, 2]){ sudd.uniforms.t.value = sma.texture; sudd.uniforms.r.value.set(4 * k / B, 0); sudd.rita(r, sma2); sudd.uniforms.t.value = sma2.texture; sudd.uniforms.r.value.set(0, 4 * k / H); sudd.rita(r, sma); }
      slut.uniforms.t.value = mal.texture; slut.uniforms.tSken.value = sma.texture; slut.rita(r);
    },
    reglage: [{typ: 'skala', id: 'drom', min: 0, max: 1, steg: .002, varde: .45, vid: v => uniforms.uDrom.value = v}],
    punkter: [
      {id: 'oga', pos: MAN.clone().multiplyScalar(200)}, {id: 'svan', pos: new THREE.Vector3(4.4, 1.9, -10.4), folj: svanar[0]}, {id: 'lilja', pos: new THREE.Vector3(-2.55, 3.35, -3.85)},
      {id: 'vallmo', pos: new THREE.Vector3(2.6, 3.35, -3.9)}, {id: 'on', pos: new THREE.Vector3(-4.6, 19.6, OZ - 1)}, {id: 'sfinx', pos: new THREE.Vector3(12.2, 5.4, -7.4)}],
    port: {mal: 'svensk-symbolism', mesh: port, pos: new THREE.Vector3(0, 4.05, OZ + 3.62), b: 4.7, h: 5.9, vag: new THREE.Vector3(0, 2.2, -20), hover: v => port.material.uniforms.uHover.value = v},
    rensa(){ stada(scen); spegel.rensa(); mal?.dispose(); sma?.dispose(); sma2?.dispose(); oska.rensa(); sudd.rensa(); slut.rensa(); },
  };
}
