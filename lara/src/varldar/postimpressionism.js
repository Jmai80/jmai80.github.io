// Postimpressionism: samma dal, målad som av van Gogh, Cézanne och Gauguin.
import * as THREE from '../../three.module.min.js';
import {slump, moln, mjuk, klamp, blanda, slaIhop, flytta, stada, knuffa, GLSL_BRUS} from '../verktyg.js';
import {spridUt, riktningar, Drag, iSkugga} from '../maleri.js';
import {gorDagspalett} from '../dagsljus.js';
import {dam, herre, hus, krona, lada, lem, klot, stall, svarv, yta} from '../former.js';
import {stafflidelar, gorPort} from '../port.js';

// Tre målare per rad: van Gogh, Cézanne, Gauguin. Första raden är solsidan, andra skuggsidan.
const P = gorDagspalett({
  topp:   ['3f82d2 9dbbd2 4fa9b4', '2350a8 7f9dc0 4fa9b4'],
  himmel: ['7cbcdc bcd0d6 86c5b8', '4a90ca a4b8cc 86c5b8'],
  lag:    ['f4dc7c dcd9c2 f8cf72', '9fd0c0 c2c9c4 f8cf72'],
  moln:   ['f6f0cc e6e3d6 fdeccb', 'a4cfdc b8c4d2 fdeccb'],
  sol:    ['fff07a e8e2cc ff8f3c', 'f9b52c dcd8c8 ff8f3c'],
  falt:   ['f7cf34 d8b86c f3a92c', 'cf8420 b08a4c e08a24'],
  gras:   ['8fb83a 96a765 2f9a62', '2f7a52 5c7c5a 24805a'],
  jord:   ['c9824a c08a5c d4402e', '7a4a5c 8c6a58 b8302c'],
  vin:    ['5fa04a 7c9660 1f7a70', '1f5a5c 48685c 1a6862'],
  stig:   ['e9c98a d9c29a f0a0a8', 'a08aa8 a898a0 dc8a9c'],
  cypress:['3f7a34 5a7650 1a5a50', '12343c 344c50 123c48'],
  lov:    ['a4be4c 9aa768 48a058', '3f7850 5e7a64 2c7c54'],
  stam:   ['9a6a42 8c7060 7a3a34', '3f3050 54505c 5a2a34'],
  berg:   ['8fb0dc b9bcc8 7468b4', '4a68b0 7e8fb0 5c54a0'],
  kulle:  ['7fb0a0 a9b48c 3f8f9a', '3a6e9c 7890a0 34808e'],
  vagg:   ['fbe6a0 ecd2a4 fbe8c4', 'c9b0a4 b7a8a4 ecd0b4'],
  tak:    ['ee7a34 cf8458 c8322c', 'a03c3c 94605a a4262c'],
  fonster:['3a62a8 6a7c94 2a3a78', '243c78 50607c 2a3a78'],
  bla:    ['3f74cc 6a86ae 2f55a4', '1f3a88 48608a 24448c'],
  vit:    ['fdf6dc eae4d8 fdf4e4', 'a9bcdc aeb4c4 e4d4d0'],
  rod:    ['e6502c c4644a dd3a34', '9a2a40 8c4a4c b42a34'],
  hud:    ['f2bf8a deb490 e8a070', 'b8805c a8827c c88060'],
  apple:  ['ea5a30 d4583c e0402c', 'a02c34 963c3c b02c2c'],
});
const N = P.nr, OGA = 1.66;
const SOL = (() => { const v = [.42, .52, -.80], l = Math.hypot(...v); return v.map(x => x / l); })();

// Fälten: samma uträkning här och på grafikkortet, så att penseldragen och grunden stämmer överens
const mitts = z => 2.6 * Math.sin(z * .10 + .4) - 1.0 - .02 * z;
const FALT = `
  float falt(vec2 p){ float c = 2.6 * sin(p.y * .10 + .4) - 1. - .02 * p.y, f = p.x - c, g = p.y + 3. * sin(p.x * .13) + 1.5 * sin(p.x * .31 + 2.);
    if (abs(f) < .95 && p.y > -58.) return ${N.stig}.;
    if (g > 9.) return p.x > 6. + 2. * sin(p.y * .2) ? ${N.vin}. : g > 24. ? ${N.jord}. : ${N.gras}.;
    if (g > -21.) return f > 0. ? ${N.falt}. : g > -11. ? ${N.gras}. : ${N.jord}.;
    if (g > -33.) return f > 0. ? ${N.jord}. : ${N.falt}.;
    if (g > -47.) return f > 9. ? ${N.gras}. : ${N.vin}.;
    return g > -62. ? ${N.falt}. : ${N.gras}.; }`;
const falt = (x, z) => {
  const f = x - mitts(z), g = z + 3 * Math.sin(x * .13) + 1.5 * Math.sin(x * .31 + 2);
  if (Math.abs(f) < .95 && z > -58) return N.stig;
  if (g > 9) return x > 6 + 2 * Math.sin(z * .2) ? N.vin : g > 24 ? N.jord : N.gras;
  if (g > -21) return f > 0 ? N.falt : g > -11 ? N.gras : N.jord;
  if (g > -33) return f > 0 ? N.jord : N.falt;
  if (g > -47) return f > 9 ? N.gras : N.vin;
  return g > -62 ? N.falt : N.gras;
};
const hojd = (x, z) => -2.6 * mjuk(-6, -40, z) + 5 * mjuk(-55, -130, z) + 1.6 * mjuk(14, 70, Math.abs(x)) + (moln(x * .05 + 9, z * .05) - .5) * 1.6 * mjuk(4, 20, Math.hypot(x, z));

// Virvlarna i van Goghs himmel: riktning runt några mittpunkter
const VIRV = [[...SOL, 1.5, .5], [-.55, .42, -.72, -1.2, .3], [-.05, .62, -.78, 1, .22], [.9, .4, .15, -1.1, .3], [-.8, .5, .35, 1.2, .3], [.2, .5, .84, -1.2, .3]];
const virvel = (x, y, z) => {
  let a = -z * .5, b = 0, c = x * .5;
  for (const [X, Y, Z, s, r] of VIRV){ const l = Math.hypot(X, Y, Z), u = X / l, v = Y / l, w = Z / l, d2 = (x - u) ** 2 + (y - v) ** 2 + (z - w) ** 2, k = s * 4 * Math.exp(-d2 / (r * r)); a += (v * z - w * y) * k / r; b += (w * x - u * z) * k / r; c += (u * y - v * x) * k / r; }
  const l = Math.hypot(a, b, c) || 1; return [a / l, b / l, c / l];
};

export async function bygg({kvalitet, paus, bild}){
  const rnd = slump(1888), scen = new THREE.Scene(), OY = hojd(0, 0) + OGA, mitt = new THREE.Vector3(0, OY, 0);
  const uniforms = {uTid: {value: 0}, uDag: {value: 0}, uSol: {value: new THREE.Vector3(...SOL)}, uPalett: {value: P.textur}};
  const drag = new Drag(4), grund = [], skuggare = [], ivagen = [];
  const K = 1 / Math.sqrt(kvalitet), LL = .026 * K, BB = .0072 * K, TAT = 1.75 / (LL * BB);
  const SK = SOL.map(v => -v);

  const dra = (m, p, r, n, l = 1, b = 1) => { const d = Math.max(1.6, Math.hypot(p[0], p[1] - OY, p[2])); drag.lagg(p, r, LL * d * l * (.75 + rnd() * .5), BB * d * b * (.75 + rnd() * .5), (rnd() - .5) * .9, rnd(), [m, n[0], n[1], n[2]]); };
  const tangent = n => { const x = -n[2] || .01, z = n[0], l = Math.hypot(x, z) || 1; return [x / l, rnd() * 1.2 - .6 + n[1] * .2, z / l]; };
  const del = (geo, m, rikt, {l = 1, b = 1, tat = 1, ludd = 0} = {}) => {
    const g = geo.index ? geo.toNonIndexed() : geo;
    spridUt(g, {tathet: TAT * tat / (l * b), mitt, rnd, baksida: .3}, (p, n) => { if (ludd){ const k = ludd * rnd() ** 2; p = [p[0] + n[0] * k, p[1] + n[1] * k, p[2] + n[2] * k]; } dra(m, p, typeof rikt === 'function' ? rikt(p, n) : rikt || tangent(n), n, l, b); });
    grund.push({geo: g, mtrl: m});
  };
  const alla = (lista, mapp, val) => { for (const d of lista) if (mapp[d.sort] != null) del(d.geo, mapp[d.sort], null, val); };

  /* ---- Himlen ---- */
  const HR = 260, solv = new THREE.Vector3(...SOL);
  riktningar(Math.round(21000 * kvalitet), 1, rnd, (x, y, z) => {
    if (y < -.02) return;
    const e = y + (rnd() - .5) * .14, w = moln(x * 2.2 / (y + .4) + 8, z * 2.2 / (y + .4) + 2) + (rnd() - .5) * .06, a = Math.acos(klamp(x * SOL[0] + y * SOL[1] + z * SOL[2], -1, 1));
    let m = e < .13 ? N.lag : e < .40 ? N.himmel : N.topp, l = rnd();
    if (w > .56 && y > .05) { m = N.moln; l = .35 + rnd() * .65; }
    if (a < .42){ const ring = Math.sin(a * 62); if (a < .075) return; if (ring > .1 && rnd() < 1.25 - a * 2.4){ m = a < .2 ? N.sol : N.lag; l = rnd() > a * 2 ? 1 : .2; } }
    drag.lagg([x * HR, y * HR + OY, z * HR], virvel(x, y, z), .062 * K * HR * (.7 + rnd() * .6), .0135 * K * HR * (.7 + rnd() * .6), (rnd() - .5) * .8, rnd(), [m, l, 0, 9]);
  });
  // Solskivan
  { const h = new THREE.Vector3(0, 1, 0).cross(solv).normalize(), u = solv.clone().cross(h); for (let i = 0; i < 90; i++){ const r = Math.sqrt(i / 90) * .072, a = i * 2.4, v = solv.clone().addScaledVector(h, Math.cos(a) * r).addScaledVector(u, Math.sin(a) * r).multiplyScalar(HR * .97), t = h.clone().multiplyScalar(-Math.sin(a)).addScaledVector(u, Math.cos(a)); drag.lagg([v.x, v.y + OY, v.z], [t.x, t.y, t.z], .042 * HR, .014 * HR, .7, rnd(), [N.sol, r < .055 ? 1 : 0, 0, 9]); } }
  await paus();

  /* ---- Träd, hus, berg och människor ---- */
  const cypress = (x, z, r, h) => { const y = hojd(x, z); skuggare.push([x, y + h * .5, z, r * .9, h * .5, r * .9]); ivagen.push([x, z, r * .7 + .3]);
    del(lem([x, y - .2, z], [x, y + 1, z], .16, .12), N.stam, [0, 1, 0]); const s = rnd() * 9;
    del(flytta(svarv([[.02, .03], [.62, .10], [.95, .28], [.9, .48], [.62, .72], [.28, .9], [.01, 1]].map(([a, b]) => [a * r, b * h]), 14), x, y + .3, z), N.cypress, (p, n) => { const v = (p[1] - y) / h; return [n[0] * -.35 + Math.sin(v * 9 + s) * .55, 1.25, n[2] * -.35 + Math.cos(v * 8 + s) * .4]; }, {ludd: .28, l: 1.15, tat: 1.2}); };
  cypress(-4.6, -11.5, 1.05, 9.6); cypress(-6.3, -13, .85, 7.4); cypress(9.5, -36, 1.3, 10); cypress(-15, -34, 1.3, 9); cypress(-17.4, -35, 1.1, 8); cypress(15, 5, 1.1, 9); cypress(17, 7.5, .9, 7.5); cypress(-12, 14, 1.1, 9.5);
  await paus();
  const trad = (x, z, h, m = N.lov) => { const y = hojd(x, z); ivagen.push([x, z, .7]); del(lem([x, y - .2, z], [x + h * .08, y + h * .55, z], h * .045, h * .026), N.stam, [.1, 1, 0]);
    for (let i = 0; i < 4; i++){ const a = i * 1.7 + rnd(), k = i ? h * .2 : 0, c = [x + h * .06 + Math.cos(a) * k, y + h * (i ? .62 + rnd() * .16 : .74), z + Math.sin(a) * k, h * .25, h * .19, h * .25]; skuggare.push(c); del(krona(...c, rnd() * 99, .3, 13, 9), m, (p, n) => [n[2] + .3, .7 - rnd() * 1.4, -n[0]], {ludd: .22}); } };
  for (const [x, z, h] of [[-9.5, -5, 4.6], [-12.5, -9, 5], [-14, -1.5, 5], [7.5, -26, 5], [13, -30, 5.4], [-7, -28, 5], [20, -20, 6], [-22, -16, 6], [-5.5, 10, 4.6], [-1, 14, 5], [-9, 19, 5.2], [3.5, 19, 5], [9, 13, 4.8], [25, -46, 7], [-28, -48, 7], [2, 30, 6], [-18, 5, 5.5], [22, 14, 6]]){ trad(x, z, h); await paus(); }
  const HUS = {vagg: N.vagg, tak: N.tak, fonster: N.fonster};
  for (const [x, z, b, h, d, r] of [[4, -62, 7, 4, 5, .2], [-4, -66, 6, 3.6, 5, -.2], [-11, -63, 8, 4.4, 5, .1], [11, -67, 7, 4, 5, -.1], [1, -72, 9, 5, 6, 0], [18, -64, 6, 3.6, 5, .4], [-19, -68, 7, 4, 5, .3], [12, 20, 8, 4.4, 6, .5]]){ alla(hus(x, hojd(x, z) - .2, z, b, h, d, r, {fonster: 3}), HUS, {l: .7, b: .9}); ivagen.push([x, z, b * .7]); await paus(); }
  { const x = -2, z = -70, y = hojd(x, z); del(lada(x, y + 5.5, z, 3, 11, 3), N.vagg, [0, 1, 0], {l: .8}); del(flytta(new THREE.ConeGeometry(2.1, 6, 4), x, y + 14, z, 0, .785), N.bla, [0, 1, 0], {l: .8}); }
  // Berget: en lång rygg med en brant sida
  const rygg = (a0, a1, r, h, m, fro, topp) => del(yta(44, 9, (u, v) => { const a = blanda(a0, a1, u), k = Math.exp(-(((u - topp) * (u < topp ? 2.4 : 3.6)) ** 2)) * .82 + .18 * Math.sin(u * Math.PI), kn = 1 + (moln(u * 9 + fro, v * 2.4) - .5) * .5, R2 = r + v * 26; return [Math.sin(a) * R2, -4 + v ** .85 * h * k * kn, -Math.cos(a) * R2]; }), m, (p, n) => [n[2] + .6 * n[0], .5 - rnd(), -n[0]], {l: .95, b: 1.1});
  rygg(-1.02, .62, 150, 62, N.berg, 3, .56); rygg(.35, 1.75, 130, 24, N.kulle, 8, .5); rygg(-2.3, -.8, 128, 26, N.kulle, 21, .45); rygg(1.6, 3.2, 120, 24, N.kulle, 33, .5); rygg(3.0, 4.2, 125, 26, N.kulle, 41, .5);
  await paus();
  // Skylar av skördad säd, och folk i fälten
  for (const [x, z] of [[4.8, -13], [7.4, -16.5], [10.2, -12.5], [6.2, -10], [12.4, -18]]){ const y = hojd(x, z); ivagen.push([x, z, .9]); skuggare.push([x, y + .7, z, .6, .8, .6]); del(flytta(svarv([[.72, 0], [.42, .55], [.24, .95], [.5, 1.45], [.02, 1.35]], 12), x, y, z), N.falt, (p, n) => [n[0] * .5, 1, n[2] * .5], {l: .7, tat: 1.4}); }
  const folk = (typ, x, z, ry, s, m, val) => { ivagen.push([x, z, .7]); const y = hojd(x, z); skuggare.push([x, y + .8, z, .4, .9, .4]); alla(stall(typ(val), x, y, z, ry, s), {hud: N.hud, har: N.stam, hatt: N.falt, blomma: N.rod, kapp: N.stam, ...m}, {l: .5, b: .6, tat: .9}); };
  folk(dam, 3.7, -11.6, 2.5, 1, {kjol: N.bla, liv: N.vit}, {parasoll: false}); folk(herre, 8.6, -14, .6, 1, {rock: N.bla, byxor: N.vit}, {hatt: 'platt'}); folk(dam, -3.4, -19, 1.2, 1, {kjol: N.rod, liv: N.bla}, {parasoll: false}); folk(dam, -2.4, -20, 1.5, 1, {kjol: N.vit, liv: N.rod}, {parasoll: false});
  // Ett stilleben på ett bord till vänster om stigen
  { const x = -4.2, z = 3.6, y = hojd(x, z), v = {l: .5, b: .7}; ivagen.push([x, z, 1.4]); del(lada(x, y + .78, z, 1.7, .08, 1.1), N.stam, [1, 0, 0], v); for (const [a, b] of [[-.75, -.45], [.75, -.45], [-.75, .45], [.75, .45]]) del(lem([x + a, y, z + b], [x + a, y + .78, z + b], .05), N.stam, [0, 1, 0], v);
    del(yta(12, 8, (u, w) => [x - .5 + u * 1.2, y + .84 + .07 * moln(u * 4, w * 4) - mjuk(.8, 1, w) * .3, z - .4 + w * 1]), N.vit, null, v); for (const [a, b, m] of [[-.2, 0, 0], [.02, .1, 0], [.2, -.06, 1], [.1, .28, 0], [-.05, -.22, 1], [.42, .2, 0], [-.45, .15, 0]]) del(klot(x + a, y + .99, z + b, .1, .095), m ? N.falt : N.apple, null, {l: .3, b: .6, tat: 1.2}); del(flytta(svarv([[.02, 0], [.13, .02], [.17, .16], [.1, .34], [.09, .42], [.12, .46]], 14), x + .55, y + .84, z - .25), N.bla, null, {l: .4, b: .6}); }
  // Staffliet med nyimpressionismen
  const px = 1.15, pz = -6.4, py = hojd(px, pz), pry = Math.atan2(-px, -pz), PB = 2.1, PH = 1.4, P0 = .85;
  for (const g of stafflidelar(PB, PH, P0)) del(flytta(g, px, py, pz, 0, pry), N.stam, (p, n) => Math.abs(n[1]) > .7 ? [1, 0, 0] : [.05, 1, 0], {l: .35, b: .5, tat: 1.3});
  ivagen.push([px, pz, 1.2]); skuggare.push([px, py + 1.4, pz, 1, .8, .2]);
  const port = gorPort({scen, bild: await bild?.('nyimpressionism'), mal: 'nyimpressionism', x: px, y: py, z: pz, ry: pry, b: PB, h: PH, y0: P0});
  await paus();

  /* ---- Marken ---- */
  const mark = []; riktningar(Math.round(104000 * kvalitet), 1, rnd, (x, y, z) => { if (y < -.004) mark.push([x, y, z]); });
  let n = 0;
  for (const [x, y, z] of mark){
    if (++n % 3000 === 0) await paus();
    let t = OY / -y, px = 0, pz = 0, h = 0; for (let i = 0; i < 6; i++){ px = x * t; pz = z * t; h = hojd(px, pz); t = blanda(t, (OY - h) / -y, .8); }
    if (t < 1.3 || t > 170) continue;
    const m = falt(px + (rnd() - .5) * .2, pz + (rnd() - .5) * .2), nara = 1 - mjuk(6, 30, t), skugga = iSkugga([px, h + .05, pz], SOL, skuggare);
    const vag = Math.sin(px * .5 + pz * .35 + 2 * Math.sin(pz * .17)), no = skugga ? SK : [vag * .5, .75 + vag * .35, .3];
    const c = (mitts(pz - .5) - mitts(pz + .5)), r = m === N.stig ? [c, .02, -1] : m === N.falt ? [.45 + vag * .5, .5 + nara * 1.2, vag * .3] : m === N.vin || m === N.jord ? [.9, .12, .5 + vag * .3] : [Math.cos(vag * 2.2), .25 + nara * .8, Math.sin(vag * 2.2)];
    dra(m, [px, h + (m === N.falt ? nara * LL * t * .5 : 0), pz], r, no, 1 + (m === N.falt ? nara * .5 : 0), 1);
    if (m === N.gras && t < 26 && rnd() < .05) dra(rnd() > .5 ? N.rod : N.vit, [px, h + LL * t * .4, pz], [1, .4, 0], [0, 0, 7], .4, 1.3);
  }
  const mg = yta(170, 96, (u, v) => { const a = u * 6.28319, r = .3 * Math.pow(620, v), x = Math.sin(a) * r, z = -Math.cos(a) * r; return [x, hojd(x, z) - .02 - r * .0006, z]; });
  await paus();

  /* ---- Scenen ---- */
  const lage = 'float gg = smoothstep(.56, .98, uDag), cz = 1. - smoothstep(.0, .5, abs(uDag - .5)), vg = 1. - smoothstep(.02, .44, uDag);';
  scen.add(drag.mesh({uniforms, huvud: P.glsl, farg: `
    ${lage} float m = iX.x, r1 = h11(fro * 91.7), r2 = h11(fro * 317.3), r3 = h11(fro * 57.1), l; bool him = iX.w > 8.5;
    vec3 v = normalize(p - cameraPosition), sida = normalize(cross(v, vec3(0., 1., 0.)) + 1e-5), upp = cross(sida, v);
    if (him) l = iX.y; else l = dot(iX.yzw, uSol) * .6 + .45;
    if (!him && iX.w > 5.){ l = .8; L *= vg; W *= vg; }                                                                // småblommor finns bara hos van Gogh
    p += normalize(dir) * sin(uTid * (him ? .35 : .9) + p.x * .5 + p.z * .4 + fro * 4.) * L * .10 * vg;                 // dragen lever
    vec3 diag = sida * .72 + upp * .69; dir = normalize(mix(normalize(dir), diag, min(1., cz + gg)));                 // Cézannes sneda streck
    L *= mix(1., him ? .66 : .82, cz); W *= mix(1., him ? 1.9 : 2.15, cz); K *= vg;
    float ruta = brus3(p * (him ? .022 : 9. / length(p - cameraPosition)) + 5.);                                      // hela partier byter ton ihop
    float s = smoothstep(.34, .66, l + (r1 - .5) * mix(.62, .22, cz) + (ruta - .5) * cz * .8);
    A = mix(pal(m, 1.), pal(m, 0.), s); B = mix(A, pal(m, step(.5, 1. - s)), .55 * vg);
    float bl = step(.62, ruta) * step(r2, .55); vec3 granne = him ? pal(${N.berg}., 0.) : mix(pal(${N.stig}., 0.), pal(${N.kulle}., 0.), step(.5, r3)); A = mix(A, granne, bl * cz * .42);
    if (!him && r2 < .10 && vg > .5){ A = mix(A, pal(${N.bla}., 0.), .5); }                                          // stänk av motfärg
    vec3 j = vec3(r1, r2, r3) - .5; A += j * mix(.05, .12, vg); B = mix(B, A, cz) - j.zxy * .10 * vg;
    float bort = step(r3, gg * 1.02); L *= 1. - bort; W *= 1. - bort;`}));
  const antal = scen.children.at(-1).geometry.instanceCount;

  // Under dragen ligger rena ytor. Hos Gauguin är det de som är målningen.
  const yt = `float hatch = brus(gl_FragCoord.xy * vec2(.35, .035)) - .5;`;
  const kropp = slaIhop(grund, {mtrl: 1});
  scen.add(new THREE.Mesh(kropp, new THREE.ShaderMaterial({uniforms, side: THREE.DoubleSide,
    vertexShader: 'attribute float mtrl; varying float vM; varying vec3 vN, vP; void main(){ vM = mtrl; vN = normal; vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `varying float vM; varying vec3 vN, vP; ${GLSL_BRUS} ${P.glsl} void main(){ ${lage} ${yt} float m = floor(vM + .5), l = dot(normalize(vN), uSol) * .6 + .45; l = smoothstep(.2, .75, l + (brus3(vP * 1.4) - .5) * .4); l = mix(l, step(.42, dot(normalize(vN), uSol) * .6 + .45 + (brus3(vP * .6) - .5) * .3), gg); vec3 c = mix(pal(m, 1.), pal(m, 0.), l); gl_FragColor = vec4(c * mix(.95, 1. + hatch * .10, gg), 1.); }`})));
  const kontur = new THREE.Mesh(kropp, new THREE.ShaderMaterial({uniforms, side: THREE.BackSide,
    vertexShader: `uniform float uDag; void main(){ ${lage} vec4 w = modelMatrix * vec4(position, 1.); float d = length(w.xyz - cameraPosition); w.xyz += normal * d * .0042 * gg; gl_Position = projectionMatrix * viewMatrix * w; }`, fragmentShader: 'void main(){ gl_FragColor = vec4(.09, .10, .26, 1.); }'}));
  kontur.frustumCulled = false; kontur.visible = false; scen.add(kontur);
  scen.add(new THREE.Mesh(mg, new THREE.ShaderMaterial({uniforms, side: THREE.DoubleSide, vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `varying vec3 vP; ${GLSL_BRUS} ${P.glsl} ${FALT} void main(){ ${lage} ${yt} float m = falt(vP.xz), d = length(vP - cameraPosition), e = d * .0032; vec3 c = mix(pal(m, 1.), pal(m, 0.), mix(.6, 1., gg)); vec3 bl = normalize(vP - cameraPosition); float ez = min(e / max(abs(bl.y), .05), 3.);
      float k = 0.; for (int i = 0; i < 6; i++){ float a = float(i) * 1.0472; vec2 o = vec2(cos(a) * e, sin(a) * ez); k = max(k, step(.5, abs(falt(vP.xz + o) - m))); } c = mix(c, vec3(.09, .10, .26), k * gg * smoothstep(120., 60., d)); gl_FragColor = vec4(c * mix(.95, 1. + hatch * .10, gg), 1.); }`})));
  const kupol = new THREE.Mesh(new THREE.SphereGeometry(300, 40, 30), new THREE.ShaderMaterial({uniforms, side: THREE.BackSide, depthWrite: false, vertexShader: 'varying vec3 v; void main(){ v = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `varying vec3 v; ${GLSL_BRUS} ${P.glsl} void main(){ ${lage} ${yt} vec3 n = normalize(v); float w = (brus(n.xz * 3.) - .5) * .07 * gg, y = n.y + w, s = mix(.12, .006, gg); vec3 c = mix(pal(${N.lag}., 0.), pal(${N.himmel}., 0.), smoothstep(.15 - s, .15 + s, y)); c = mix(c, pal(${N.topp}., 0.), smoothstep(.42 - s, .42 + s, y));
      vec2 q = n.xz / (max(n.y, 0.) + .42) * vec2(1.5, 2.6) + vec2(8.3, 4.1); float mo = brus(q) * .75 + brus(q * 2.3) * .25 - .64 - step(n.y, .10), f = max(fwidth(mo), 1e-5); c = mix(c, pal(${N.moln}., 0.), smoothstep(-f, f, mo) * gg); c = mix(c, vec3(.09, .10, .26), smoothstep(2.6, 1.4, abs(mo) / f) * step(.105, n.y) * gg * .85);
      float a = acos(clamp(dot(n, uSol), -1., 1.)); c = mix(c, pal(${N.sol}., 0.), smoothstep(.078, .074, a) * max(vg, gg)); gl_FragColor = vec4(c * (1. + hatch * .08 * gg), 1.); }`}));
  kupol.renderOrder = -3; scen.add(kupol);

  let mal = 0; const VAL = ['gogh', 'cezanne', 'gauguin'], P3 = (x, y, z) => new THREE.Vector3(x, y, z);
  return {
    scen, antal, port, ogon: OGA, hojd,
    start: {x: 0, z: 0, gir: .04, lut: .055, fov: 56},
    hall(p){ const r = Math.hypot(p.x, p.z); if (r > 17){ p.x *= 17 / r; p.z *= 17 / r; } knuffa(p, ivagen); },
    uppdatera(t, dt){ uniforms.uTid.value = t; const u = uniforms.uDag, d = mal - u.value; u.value += Math.sign(d) * Math.min(Math.abs(d), dt * .45); kontur.visible = u.value > .56; },
    reglage: [{typ: 'val', id: 'malare', val: VAL, varde: 'gogh', vid: v => mal = VAL.indexOf(v) / 2}],
    punkter: [{id: 'gogh', pos: P3(-4.6, hojd(-4.6, -11.5) + 8.2, -11.5)}, {id: 'cezanne', pos: P3(Math.sin(-.10) * 160, 52, -Math.cos(-.10) * 160)}, {id: 'gauguin', pos: P3(-2.9, hojd(-3, -19.5) + 2.5, -19.5)}, {id: 'stilleben', pos: P3(-4.2, hojd(-4.2, 3.6) + 1.7, 3.6)}],
    rensa(){ stada(scen); },
  };
}
