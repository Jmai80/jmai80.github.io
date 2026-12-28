// Impressionism: samma flod från gryning till skymning, målad med korta penseldrag.
import * as THREE from '../../three.module.min.js';
import {slump, brus, moln, mjuk, klamp, blanda, slaIhop, flytta, stada, knuffa, GLSL_BRUS} from '../verktyg.js';
import {spridUt, riktningar, Drag} from '../maleri.js';
import {gorDagspalett, skuggGLSL, grundmaterial, solvag} from '../dagsljus.js';
import {stafflidelar, gorPort} from '../port.js';
import {dam, herre, hus, krona, lada, lem, klot, stall, svarv, segelbat, skrov, dubbel, yta} from '../former.js';

// Fem ljus: gryning, morgon, middag, kväll, skymning. Första raden är solsidan, andra skuggsidan.
const M = {
  hog:     ['7f97bd 7db2e0 559be0 7f9ac9 414f8c', 'a39cc2 a2ccea 83bbec aaa3cc 63599a'],
  mitt:    ['b9aec4 b2d6ec 92c7ee e3bfa6 8470a6', 'd8b6b4 d6e6ea b6daf0 f4cd90 b27f9c'],
  lag:     ['eeb394 f4e4c4 d2e6ee fcc56a e88c70', 'f69f72 f9d8ae e9efe0 fc9f56 c66c7e'],
  moln:    ['f3c4aa fff4e2 ffffff ffe0a2 ea9c90', 'a596b6 c2c5de bccfe8 c08ca6 766498'],
  vatten:  ['8ba5bc 74acd4 4c92d0 929fbe 465a90', '64799e 4a84b6 2b6fb2 666ca2 2f3b74'],
  glitter: ['ff9048 fff2c4 ffffff ffc452 ff7446', 'ffb884 fff8e4 f2faff ffdf98 f7a07c'],
  sol:     ['ff5628 fff0b0 ffffff ffb440 ff4530', 'ff8a46 fff8d8 ffffff ffd488 ff7c54'],
  gras:    ['92a46c a8c65a 9cc246 d6b84a 667a6c', '57708a 588c62 3a864c 7c6e72 38486f'],
  falt:    ['c6ae80 e4d07c efdc66 f4ba4e 947e74', '807a98 a49c88 a0a552 a86e60 524d7c'],
  vallmo:  ['cf5a48 ee4a2c f53a1c f5522a 98384e', '8a3f5c b33336 c42822 b0383c 5c2b52'],
  poppel:  ['7f8e66 84ae4a 72b636 cfa53c 4c5b5e', '43567a 3a6e60 27694a 6c5866 283564'],
  fjarr:   ['a29fb6 94b8a2 7cb88e cea87c 646692', '7780ac 6795aa 509094 987890 454882'],
  ho:      ['d8a482 f0cc7a fadc7a ffb246 9c6a70', '776c9a 96809a a4886e a24e5e 4a417a'],
  sten:    ['cfb8ac ecdfc6 f8f0dc f9cf94 897898', '8581a8 9598b8 a0a4bc 9c769a 504f8a'],
  tak:     ['b8705e de785a ea6c46 f17c42 7a4866', '7a5478 965666 9a4c56 92425c 443468'],
  tyg:     ['e6d3d2 fffaec ffffff ffe4b0 afa0bc', '9599c4 b0bee4 a4bdea b594bc 64649e'],
  parasoll:['aeb488 cddc78 daec78 ecce5c 788082', '6a7898 7aa078 6ca45c a08060 444c78'],
  skrov:   ['5c5a78 4c5c78 3c5274 6e4a5c 2d2f5a', '3b4066 303f60 24385c 48324f 1e224a'],
  rok:     ['bcaebc e8e4e8 f8fafc f9d2b0 8a7aa0', '8783ac a5aeca adbedb b288a4 575488'],
  jord:    ['cba890 e6c89c f4daa4 f4b672 886c78', '857a98 a08a94 b09a88 a0686c 504878'],
  stam:    ['8a7478 a48468 b0906a b47a50 5c4c66', '544c78 5e5474 5c566c 664660 322e5c'],
  hud:     ['e0b49c f6cca4 fcd4ac fcbc80 a07c88', 'a07c94 bc8c8c c49484 b46c68 645078'],
};
const P = gorDagspalett(M), N = P.nr, V = -.55, OGA = 1.68;

// Floden slingrar sig: mittlinje och bredd för varje z
const mittX = z => -12.5 + 21 * mjuk(4, -74, z) - 26 * mjuk(-78, -190, z) - 10 * mjuk(20, 90, z);
const halv = z => 9 + 4 * mjuk(-10, -80, z);
const iland = (x, z) => Math.abs(x - mittX(z)) - halv(z);   // under noll är vatten
const hojd = (x, z) => {
  const l = iland(x, z), v = x < mittX(z);
  return l < 0 ? blanda(-.55, -1.6, mjuk(0, -2.5, l)) : -.55 + mjuk(0, 1.6, l) * .5 + mjuk(0, 26, l) * (v ? 1.1 : 1.5) + (moln(x * .06 + 5, z * .06) - .5) * 1.4 * mjuk(2, 14, l);
};
const paStig = (x, z, d) => Math.abs(x - 3.4 - Math.sin(z * .13) * 1.6 + z * .06) < .75 + d * .004 && z > -40;
const STACKAR = [[5.6, -20.5, 2, 3.2], [14.5, -24, 2.1, 3.4], [20.5, -14.5, 1.8, 3], [16, 6, 2, 3.3], [9, 17, 1.9, 3.1]];

const IVAGEN = [...STACKAR.map(([x, z, r]) => [x, z, r + .9]), [14, 15, 1], [19, 11, 1], [3.7, -9.2, .9], [4.6, -9.6, .7], [10.5, 9.5, .9], [-3.2, 15, .8]];

export async function bygg({kvalitet, paus, bild}){
  const rnd = slump(1874), scen = new THREE.Scene(), mitt = new THREE.Vector3(0, hojd(0, 0) + OGA, 0), OY = mitt.y;
  const hinder = [];
  for (const [x, z, r, h] of STACKAR) hinder.push([x, z, -r * 1.25, hojd(x, z) + h * 1.12]);
  const popplar = [];
  for (let i = 0; i < 15; i++){ const z = 14 - i * 7.4 - rnd() * 1.4, x = mittX(z) - halv(z) - 3.4 - rnd() * .8; popplar.push([x, z, 1.15 + rnd() * .35, 12.5 + rnd() * 4]); }
  for (const p of popplar.slice(2, 11)) hinder.push([p[0], p[1], p[2], p[3]]);
  while (hinder.length < 14) hinder.push([0, 999, .1, .1]);
  const uniforms = {uTid: {value: 0}, uDag: {value: 0}, uSol: {value: new THREE.Vector3()}, uPalett: {value: P.textur}, uHinder: {value: hinder.slice(0, 14).map(h => new THREE.Vector4(...h))}};
  const drag = new Drag(4), grund = [];
  const K = 1 / Math.sqrt(kvalitet), LL = .021 * K, BB = .0062 * K, TAT = 1.55 / (LL * BB);

  // Ett penseldrag: material, plats, riktning, normal. Mått räknas i vinkel så att allt ser målat ut på samma duk.
  const dra = (m, p, r, n, l = 1, b = 1, boj = 0) => { const d = Math.max(1.6, Math.hypot(p[0], p[1] - OY, p[2])); drag.lagg(p, r, LL * d * l * (.75 + rnd() * .5), BB * d * b * (.75 + rnd() * .5), boj + (rnd() - .5) * .5, rnd(), [m, n[0], n[1], n[2]]); };
  const spegla = (m, p, r, n, l, b) => { if (p[1] > V + .1) dra(m + 100, [p[0] + (rnd() - .5) * .3, 2 * V - p[1], p[2]], [r[0] + 1.2, -r[1] * .6, r[2]], n, l * .95, b); };
  const del = (geo, m, rikt, {l = 1, b = 1, tat = 1, spegel = false, ludd = 0} = {}) => {
    const g = geo.index ? geo.toNonIndexed() : geo;
    spridUt(g, {tathet: TAT * tat / (l * b), mitt, rnd, baksida: .3}, (p, n) => {
      if (ludd){ const k = ludd * rnd() ** 2; p = [p[0] + n[0] * k, p[1] + n[1] * k, p[2] + n[2] * k]; }
      const r = typeof rikt === 'function' ? rikt(p, n) : rikt || tangent(n);
      dra(m, p, r, n, l, b); if (spegel) spegla(m, p, r, n, l, b);
    });
    if (ludd){ const q = g.attributes.position.array, o = g.attributes.normal.array; for (let i = 0; i < q.length; i++) q[i] -= o[i] * ludd * .3; }
    grund.push({geo: g, mtrl: m});
    if (spegel){ const s = g.clone(), a = s.attributes.position.array, o = s.attributes.normal.array; for (let i = 1; i < a.length; i += 3) a[i] = 2 * V - a[i]; grund.push({geo: s, mtrl: m}); }
  };
  const tangent = n => { const a = rnd() * .9 - .45, x = -n[2] || .01, z = n[0], l = Math.hypot(x, z) || 1; return [x / l, a + n[1] * .2, z / l]; };
  const alla = (lista, mapp, val) => { for (const d of lista) if (mapp[d.sort] != null) del(d.geo, mapp[d.sort], null, val); };

  /* ---- Himlen ---- */
  const HR = 260;
  riktningar(Math.round(17000 * kvalitet), 1, rnd, (x, y, z) => {
    if (y < -.02) return;
    const a = (moln(x * 3, z * 3, y * 3) - .5) * 2.4, h = Math.hypot(x, z) || 1, t = [-z / h, 0, x / h], u = [-x / h * y, h, -z / h * y];
    const e = y + (rnd() - .5) * .16, w = moln(x * 2.1 / (y + .35) + 3.3, z * 2.1 / (y + .35)) + (rnd() - .5) * .08;
    let m = e < .16 ? N.lag : e < .42 ? N.mitt : N.hog, l = rnd();
    if (w > .535 && y > .04){ m = N.moln; l = klamp((.62 - w) * 6 + .5 + (moln(x * 2.1 / (y + .35) + 3.3, (z - .12) * 2.1 / (y + .35)) - w) * 9, 0, 1); }
    const p = [x * HR, y * HR + OY, z * HR], c = Math.cos(a), s = Math.sin(a), r = [t[0] * c + u[0] * s, t[1] * c + u[1] * s, t[2] * c + u[2] * s];
    drag.lagg(p, r, .058 * K * HR * (.7 + rnd() * .7), .0145 * K * HR * (.7 + rnd() * .6), (rnd() - .5) * 1.2, rnd(), [m, l, 0, 9]);
    if (y > .02) drag.lagg([p[0], 2 * V - p[1], p[2]], [r[0], -r[1], r[2]], .05 * K * HR, .0125 * K * HR, 0, rnd(), [m + 100, l, 0, 9]);
  });
  for (let i = 0; i < 64; i++){ const inne = i < 26, r = inne ? Math.sqrt(i / 26) * .0135 : .019 + rnd() * .036, a = i * 2.4; drag.lagg([Math.cos(a) * r, Math.sin(a) * r, 0], [-Math.sin(a), Math.cos(a), .001], inne ? 3.2 : 5 + r * 80, inne ? 2.1 : 1.6, .9, rnd(), [N.sol, inne ? 1 : 0, 0, 7]); }
  await paus();

  /* ---- Mark och vatten ---- */
  const mark = [];
  riktningar(Math.round(108000 * kvalitet), 1, rnd, (x, y, z) => { if (y < -.004) mark.push([x, y, z]); });
  let n = 0;
  for (const [x, y, z] of mark){
    if (++n % 3000 === 0) await paus();
    let t = OY / -y, px = 0, pz = 0, h = 0;
    for (let i = 0; i < 5; i++){ px = x * t; pz = z * t; h = Math.max(hojd(px, pz), V); t = blanda(t, (OY - h) / -y, .8); }   // hitta marken längs blicken
    if (t < 1.3 || t > 210) continue;
    const l = iland(px, pz), d = t;
    if (l < -.1){
      if (rnd() < .34) continue;                            // glipor där spegelbilden syns
      drag.lagg([px, V, pz], [1, 0, 0], LL * 1.5 * d * (.6 + rnd() * .9), BB * .95 * d * (.7 + rnd() * .5), (rnd() - .5) * .3, rnd(), [N.vatten, rnd(), d, 8]);
      continue;
    }
    const e = .6, nx = hojd(px - e, pz) - hojd(px + e, pz), nz = hojd(px, pz - e) - hojd(px, pz + e), nl = Math.hypot(nx, 2 * e, nz), no = [nx / nl, 2 * e / nl, nz / nl];
    const nara = 1 - mjuk(7, 34, d), stig = paStig(px, pz, d);
    const hog = px > mittX(pz), torr = moln(px * .07 + 40, pz * .07) + (hog && pz < -9 ? .13 : 0) + (rnd() - .5) * .12;
    const flack = moln(px * .45 + 7, pz * .45 + 31) + (rnd() - .5) * .22;
    const m = stig ? N.jord : l < 1.1 ? (rnd() > .5 ? N.jord : N.gras) : torr > .57 ? N.falt : flack > .6 ? N.falt : flack < .40 ? N.poppel : N.gras;
    const r = stig ? [1, .1, (rnd() - .5) * 1.6] : [(rnd() - .5) * 1.1 + (1 - nara) * 1.6, nara * 1.5 + .12, (rnd() - .5) * .9];
    dra(m, [px, h + (stig ? 0 : nara * LL * d * .3), pz], r, no, 1 + nara * .55, 1);
    // Vallmo och små blommor i ängen
    const v = moln(px * .16 + 11, pz * .16 + 3);
    if (hog && !stig && l > 1.6 && v > .45 && d < 60 && rnd() < (v - .4) * (d < 9 ? 1.3 : 2.4)) dra(rnd() > .16 ? N.vallmo : N.tyg, [px + (rnd() - .5) * .3, h + LL * d * (.6 + rnd() * .8) * (nara + .35), pz], [1, .3, 0], [0, .9, .2], .46, 1.35, .6);
  }
  const markGeo = yta(150, 84, (u, v) => { const a = u * 6.28319, r = .3 * Math.pow(800, v), x = Math.sin(a) * r, z = -Math.cos(a) * r; return [x, hojd(x, z) - .02 - r * .0008, z]; });
  { const g = markGeo.toNonIndexed(), a = g.attributes.position.array, b = g.attributes.normal.array, P2 = [], N2 = [];
    for (let i = 0; i < a.length; i += 9) if (Math.max(a[i + 1], a[i + 4], a[i + 7]) > V - .06) for (let k = 0; k < 9; k++){ P2.push(a[i + k]); N2.push(b[i + k]); }
    g.setAttribute('position', new THREE.Float32BufferAttribute(P2, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N2, 3));
    const q = g.attributes.position, mt = new Float32Array(q.count); for (let i = 0; i < q.count; i++){ const x = q.getX(i), z = q.getZ(i); mt[i] = paStig(x, z, 0) ? N.jord : moln(x * .07 + 40, z * .07) + (x > mittX(z) && z < -9 ? .13 : 0) > .57 ? N.falt : N.gras; } for (let i = 0; i < mt.length; i += 3) mt[i + 1] = mt[i + 2] = mt[i]; grund.push({geo: g, mtrl: mt}); }
  await paus();

  /* ---- Träd, höstackar, hus och bro ---- */
  for (const [x, z, r, h] of popplar){
    await paus();
    const y = hojd(x, z);
    del(lem([x, y - .2, z], [x, y + 3, z], .2, .14), N.stam, [0, 1, 0], {spegel: true});
    for (const [q, w, k] of [[.36, 1, .34], [.62, .86, .32], [.84, .52, .26]]) del(krona(x, y + h * q, z, r * w, h * k * .62, r * w, rnd() * 99, .2, 12, 12), N.poppel, (p, n) => [n[0] * .5, 1.1 + rnd() * .5, n[2] * .5], {spegel: true, l: .9, b: 1.05, tat: 1.15, ludd: .3});
  }
  await paus();
  for (const [x, z, r, h] of STACKAR){
    await paus(); const y = hojd(x, z);
    const s = flytta(svarv([[r * .86, 0], [r, h * .3], [r * .96, h * .44], [r * .52, h * .78], [.02, h]], 20), x, y - .1, z);
    del(s, N.ho, (p, n) => [n[0] * .5 - n[2] * .35, -.9, n[2] * .5 + n[0] * .35], {l: .9, tat: 1.4});
  }
  // Träd och häckar runt om
  for (let i = 0; i < 62; i++){
    const a = i / 62 * 6.283 + rnd() * .06, d = 74 + rnd() * 70, x = Math.sin(a) * d, z = -Math.cos(a) * d; if (iland(x, z) < 3) continue;
    const h = 5 + rnd() * 6; await paus(); del(krona(x, hojd(x, z) + h * .5, z, 5 + rnd() * 5, h * .8, 5 + rnd() * 4, rnd() * 99, .25, 12, 9), N.fjarr, (p, n) => [n[2] + .3, .6 - rnd(), -n[0]], {spegel: iland(x, z) < 30 && z < 0, ludd: .8});
  }
  for (const [x, z, h] of [[14, 15, 7], [19, 11, 8], [23, 20, 8.5], [7, 27, 7.5], [-2, 24, 7], [27, -3, 8], [30, 7, 9], [1, 34, 8], [31, -30, 8], [36, -22, 9]]){
    await paus();
    const y = hojd(x, z); del(lem([x, y - .2, z], [x, y + h * .5, z], .28, .16), N.stam, [0, 1, 0]);
    for (let i = 0; i < 4; i++) del(krona(x + (rnd() - .5) * h * .34, y + h * (.55 + rnd() * .22), z + (rnd() - .5) * h * .34, h * .24, h * .2, h * .24, rnd() * 99, .3, 12, 9), rnd() > .3 ? N.gras : N.poppel, (p, n) => [n[2] + .4, .8 - rnd() * 1.4, -n[0]], {ludd: .4});
  }
  await paus();
  const HUS = {vagg: N.sten, tak: N.tak, fonster: N.skrov};
  for (const [x, z, b, h, d, r] of [[-33, -24, 9, 4.4, 6, .5], [-39, -34, 7, 4, 5, .3], [-24, -84, 9, 5, 6, -.1], [-34, -88, 8, 5, 6, .1], [-14, -96, 10, 5, 6, 0], [26, 27, 9, 4.2, 6, 2.4], [42, -58, 9, 5, 6, .4]]) alla(hus(x, hojd(x, z) - .3, z, b, h, d, r, {fonster: 3}), HUS, {spegel: z < -80, l: .8});
  { const x = -20, z = -100, y = hojd(x, z); del(lada(x, y + 6, z, 4, 13, 4), N.sten, [0, 1, 0]); del(flytta(new THREE.ConeGeometry(2.7, 11, 4), x, y + 18, z, 0, .78), N.skrov, [0, 1, 0]); }
  // Järnvägsbron
  { const z = -66, b0 = -26, b1 = 40, y = 4.6, sp = 9.4;
    del(lada((b0 + b1) / 2, y + .5, z, b1 - b0, 1.3, 3.2), N.sten, [1, 0, 0], {spegel: true});
    for (let x = b0; x <= b1; x += sp) del(lada(x, 1.4, z, 1.7, 7, 3), N.sten, [.2, 1, 0], {spegel: true});
    for (let x = b0 + sp / 2; x < b1; x += sp) for (const s of [1, -1]) del(yta(12, 1, (u, v) => { const a = u * Math.PI, r = (sp - 1.7) / 2; return [x - Math.cos(a) * r, y - .15 - (1 - v) * (r - Math.sin(a) * r) * .86, z + s * 1.5]; }), N.sten, [1, .3, 0], {spegel: true});
  }
  // Damen med parasoll och ett barn i vallmoängen
  const KLAD = {kjol: N.tyg, liv: N.tyg, hud: N.hud, har: N.stam, hatt: N.falt, blomma: N.vallmo, kapp: N.stam, parasoll: N.parasoll, rock: N.skrov, byxor: N.tyg};
  const folk = (typ, x, z, ry, s, val, m = KLAD) => alla(stall(typ(val), x, hojd(x, z), z, ry, s), m, {l: .52, b: .62, tat: .8});
  folk(dam, 3.7, -9.2, 2.6, 1.02); folk(dam, 4.6, -9.6, 2.7, .62, {parasoll: false, turnyr: false}, {...KLAD, liv: N.skrov});
  folk(dam, 6.4, -31, .4, 1, undefined, {...KLAD, kjol: N.hog, liv: N.hog}); folk(herre, 7.4, -31.4, .4, 1, {hatt: 'platt'}, {...KLAD, hatt: N.falt});
  folk(dam, 10.5, 9.5, -1.2, 1); folk(herre, -3.2, 15, 1.9, 1, {hatt: 'platt'}, {...KLAD, rock: N.hog, hatt: N.falt});
  // Ett staffli på stranden: vad som kom efter impressionismen
  const px = -.15, pz = -5.6, py = hojd(px, pz), pry = Math.atan2(-px, -pz), PB = 1.65, PH = 1.1, P0 = .85;
  for (const g of stafflidelar(PB, PH, P0)) del(flytta(g, px, py, pz, 0, pry), N.stam, (p, n) => Math.abs(n[1]) > .7 ? [1, 0, 0] : [.05, 1, 0], {l: .4, b: .55, tat: 1.3});
  const port = gorPort({scen, bild: await bild?.('postimpressionism'), mal: 'postimpressionism', x: px, y: py, z: pz, ry: pry, b: PB, h: PH, y0: P0});
  await paus();

  /* ---- Allt i scenen ---- */
  const huvud = P.glsl + skuggGLSL(14), farg = `
    float m = iX.x, spegel = step(99., m); m -= spegel * 100.;
    float r1 = h11(fro * 91.7), r2 = h11(fro * 317.3), r3 = h11(fro * 57.1), l;
    vec3 sida = normalize(cross(vec3(0., 1., 0.), normalize(p - cameraPosition) + 1e-4));
    if (iX.w > 8.5) l = iX.y;                                            // himmel
    else if (iX.w > 7.5){                                                // vatten
      dir = sida; l = clamp(.5 + .5 * sin(p.z * .7 + p.x * .4 + uTid * .7 + fro * 9.), 0., 1.);
      p += sida * sin(uTid * .5 + fro * 40.) * iX.z * .006;
    } else if (iX.w > 6.5){                                              // solen
      l = iX.y; vec3 h = normalize(cross(vec3(0., 1., 0.), uSol)), u = cross(uSol, h);
      dir = h * dir.x + u * dir.y; p = cameraPosition + (uSol + h * iPos.x + u * iPos.y) * 235.;
    } else {
      l = dot(iX.yzw, uSol) * .6 + .45 - (spegel > .5 ? 0. : skuggad(p + iX.yzw * .15) * .75);
      p += dir * sin(uTid * .9 + p.x * .6 + p.z * .4 + fro * 3.) * L * .06;  // vind i gräs och löv
    }
    l = smoothstep(.34, .66, l + (r1 - .5) * .62);
    A = mix(pal(m, 1.), pal(m, 0.), l); B = mix(A, pal(m, step(.5, 1. - l)), .5);
    vec3 v = normalize(p - cameraPosition);
    if (iX.w > 7.5 && iX.w < 8.5){
      vec3 h = mix(pal(${N.lag}., r2), pal(${N.mitt}., r3), smoothstep(.03, .3, -v.y)); h = mix(h, pal(${N.hog}., r1), smoothstep(.3, .75, -v.y));
      A = mix(A, h, .46); B = mix(B, h, .2);
      float az = dot(normalize(v.xz), normalize(uSol.xz)), e = asin(clamp(uSol.y, 0., 1.)) - asin(clamp(-v.y, 0., 1.));
      float g = smoothstep(.962, .9985, az + (r2 - .5) * .035) * exp(-e * e * 9.);
      if (r3 < g * (.62 + .2 * sin(uTid * 1.3 + fro * 60.))){ A = pal(${N.glitter}., 0.); B = pal(${N.glitter}., 1.); W *= 1.25; }
    }
    if (iX.w > 6.5 && iX.w < 7.5){ A = mix(pal(m, 1.), pal(m, 0.), l); if (iX.y < .5){ A = mix(A, pal(${N.lag}., 0.), .62); B = A; } else B = A * 1.04; }
    if (spegel > .5){ A = mix(A, pal(${N.vatten}., 1.), .36); B = mix(B, pal(${N.vatten}., 0.), .4); p.x += sin(uTid * .8 + p.y * 1.4 + fro) * .16 * step(p.y, 0.) * step(iX.w, 6.); }
    vec3 j = vec3(r1, r2, r3) - .5; A += j * .10; B -= j.zxy * .09;`;
  scen.add(drag.mesh({uniforms, huvud, farg}));
  const antal = scen.children.at(-1).geometry.instanceCount;
  const mtrl = grundmaterial(uniforms, P, skuggGLSL(14));
  scen.add(new THREE.Mesh(slaIhop(grund, {mtrl: 1}), mtrl));
  const kupol = new THREE.Mesh(new THREE.SphereGeometry(300, 40, 30), new THREE.ShaderMaterial({uniforms, side: THREE.BackSide, depthWrite: false,
    vertexShader: 'varying vec3 v; void main(){ v = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `varying vec3 v; ${P.glsl} void main(){ float y = abs(v.y); vec3 c = mix(pal(${N.lag}., 0.), pal(${N.mitt}., 0.), smoothstep(.04, .26, y)); c = mix(c, pal(${N.hog}., 0.), smoothstep(.28, .6, y)); gl_FragColor = vec4(v.y < 0. ? mix(c, pal(${N.vatten}., 0.), .35) : c, 1.); }`}));
  kupol.renderOrder = -3; scen.add(kupol);

  // Båtarna och tåget rör sig och har egna penseldrag
  const rorliga = [];
  const grupp = (x, y, z, bygg) => {
    const dr = new Drag(4), gr = [], g = new THREE.Group(), lok = new THREE.Vector3(-x, OY - y, -z);
    const lagg = (geo, m, r, val = {}) => { const q = geo.index ? geo.toNonIndexed() : geo, l = val.l || .8;
      spridUt(q, {tathet: TAT * 1.2 / l, mitt: lok, rnd, baksida: .4}, (p, no) => { const d = lok.distanceTo(new THREE.Vector3(...p)); const ri = r || tangent(no);
        dr.lagg(p, ri, LL * d * l * (.75 + rnd() * .5), BB * d * (.75 + rnd() * .5), (rnd() - .5) * .4, rnd(), [m, ...no]);
        if (val.spegel !== false) dr.lagg([p[0], 2 * (V - y) - p[1], p[2]], [1, -.3, 0], LL * d * l, BB * d, 0, rnd(), [m + 100, ...no]); });
      gr.push({geo: q, mtrl: m}); };
    bygg(lagg); g.add(dr.mesh({uniforms, huvud: huvud, farg: farg.replaceAll('cameraPosition', '(cameraPosition - modelMatrix[3].xyz)').replaceAll('skuggad(p', 'skuggad(p + modelMatrix[3].xyz')}), new THREE.Mesh(slaIhop(gr, {mtrl: 1}), mtrl)); g.position.set(x, y, z); scen.add(g); return g;
  };
  const SB = {skrov: N.skrov, mast: N.stam, segel: N.tyg, segel2: N.tyg};
  for (const [x, z, s, v] of [[-7.5, -23, 1.1, .5], [1.5, -47, 1.3, -.4], [-15, -9.5, .95, -.35], [9, -92, 1.6, .4]]) rorliga.push({g: grupp(x, V, z, l => { for (const d of stall(segelbat(s), 0, 0, 0, v > 0 ? .3 : Math.PI + .3)) l(d.geo, SB[d.sort], d.sort.startsWith('segel') ? [.25, 1, 0] : null); }), x, v});
  const eka = grupp(-6.3, V, -10.5, l => { l(dubbel(flytta(skrov(3.6, 1.15, .42), 0, -.12, 0)), N.skrov, [1, .1, 0]); for (const [q, w] of [[-.7, N.hog], [.8, N.tyg]]){ l(klot(q, .62, 0, .2, .36, .2, 10, 8), w); l(klot(q, 1.08, 0, .11, .14, .11, 10, 8), N.hud); l(svarv([[.001, .14], [.09, .12], [.1, .02], [.2, 0]], 12).translate(q, 1.12, 0), N.falt); } l(lem([.6, .55, .2], [1.2, .05, 1.7], .025), N.stam); });
  rorliga.push({g: eka, x: -6.3, v: .12});
  const tag = grupp(0, 5.75, -66, l => { const a = {spegel: false, l: .8}; l(flytta(new THREE.CylinderGeometry(.85, .85, 4.6, 12), 11, 1.35, 0, 0, 0, Math.PI / 2), N.skrov, [1, 0, 0], a); l(lada(8.1, 1.6, 0, 2, 2.5, 2), N.skrov, null, a); l(lem([12.6, 1.9, 0], [12.6, 3.3, 0], .22, .32), N.skrov, [0, 1, 0], a); for (let i = 0; i < 4; i++){ l(lada(3.4 - i * 7.2, 1.35, 0, 6.6, 1.9, 2.1), i % 2 ? N.tak : N.skrov, [1, 0, 0], a); l(lada(3.4 - i * 7.2, 1.6, 1.06, 5.6, .6, .08), N.falt, [1, 0, 0], a); } });
  // Röken från loket
  const rok = new Drag(4);
  for (let i = 0; i < 260 * kvalitet; i++) rok.lagg([(rnd() - .5), rnd(), (rnd() - .5)], [1, (rnd() - .5) * 1.4, 0], 2.6 * K, .95 * K, (rnd() - .5) * 1.6, rnd(), [N.rok, rnd(), i / 260, 9]);
  const uTag = {value: 0}, rokMesh = rok.mesh({uniforms: {...uniforms, uTag}, huvud: P.glsl + 'uniform float uTag;', farg: `
    float k = fract(iX.z + uTid * .045), r1 = h11(fro * 91.7);
    p = vec3(uTag + 12.6 - k * 40., 9.2 + sqrt(k) * 7. + iPos.y * (1. + k * 5.), -66. + iPos.z * (1. + k * 7.)); p.x += iPos.x * (1. + k * 6.);
    L *= .5 + k * 1.9; W *= .5 + k * 1.9; if (k > .93 || abs(uTag) > 120.) L = 0.;
    A = mix(pal(${N.rok}., 0.), pal(${N.rok}., 1.), iX.y); B = pal(${N.rok}., 1. - iX.y); A = mix(A, pal(${N.mitt}., 0.), k * .6); B = mix(B, pal(${N.mitt}., 0.), k * .6);`});
  scen.add(rokMesh);

  const dag = v => { uniforms.uDag.value = v; solvag(v, -.86, 2.55, .92, uniforms.uSol.value); };
  dag(.07);
  return {
    scen, antal, port, ogon: OGA, hojd: (x, z) => hojd(x, z),
    start: {x: 0, z: 0, gir: .2, lut: .015, fov: 56},
    hall(p){ const l = p.x - mittX(p.z) - halv(p.z); if (l < 1) p.x += 1 - l; const r = Math.hypot(p.x, p.z); if (r > 17){ p.x *= 17 / r; p.z *= 17 / r; } knuffa(p, IVAGEN); knuffa(p, [[-.15, -5.6, 1.1]]); },
    uppdatera(t){
      uniforms.uTid.value = t;
      for (const b of rorliga){ b.g.position.x = b.x + Math.sin(t * .03 * Math.sign(b.v)) * Math.abs(b.v) * 9; b.g.rotation.z = Math.sin(t * .8 + b.x) * .015; }
      uTag.value = ((t * 5.5 + 150) % 330) - 130; tag.position.x = uTag.value; tag.visible = Math.abs(uTag.value) < 125;
    },
    reglage: [{typ: 'skala', id: 'dag', min: 0, max: 1, steg: .002, varde: .07, vid: dag}],
    rensa(){ stada(scen); },
  };
}
