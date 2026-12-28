// Svensk symbolism: skymning över fjärden, tallskogen, molnet och fästningen vid havet.
import * as THREE from '../../three.module.min.js';
import {slump, brus, moln, mjuk, klamp, blanda, slaIhop, flytta, stada, GLSL_BRUS} from '../verktyg.js';
import {spridUt, riktningar, Drag} from '../maleri.js';
import {gorDagspalett, grundmaterial} from '../dagsljus.js';
import {hus, krona, lada, lem, klot, stall, svarv, yta, prisma, dubbel} from '../former.js';

// Fyra ljus: sommarkväll, skymning, blå timme, natt
const M = {
  hog:     ['8ba4b6 5c7cb0 2b529c 142d68', '7690b2 4766a4 214288 0f2255'],
  mitt:    ['c8c5ac 9a93b8 4f73b4 264a92', 'dfd0a2 837eb4 3a5ea4 1b397c'],
  lag:     ['f7dc92 f2ac7c 9db8ba 4673a6', 'f4c274 dc8e88 6c98b8 305c98'],
  moln:    ['fbeecb e6b2a2 869dca 3a5d9c', 'c6b7b2 9884ac 5472ae 234684'],
  vatten:  ['a9b7b0 6d89b6 2a5aa4 143478', '7c96a6 4b69a4 1b438c 0c235c'],
  lampa:   ['f4e2b0 ffdc92 ffe27e ffe67e', 'e4c48a ffb85c ffbc4e ffac40'],
  hus:     ['b49e8c 7c7698 374f86 182c60', '88827f 575b87 253d76 10204c'],
  tak:     ['ad735e 70597e 2e427a 142656', '775b5c 4c4a76 20336a 0d1a44'],
  gras:    ['93a45e 62836f 2d5a74 153856', '617c58 41626c 1d4268 0e284a'],
  ang:     ['a9b262 78946e 38697a 1b4460', '748a5a 4c6e6e 254e70 123050'],
  tall:    ['5e7a52 3d5e5c 1d3f58 0f243d', '3b5b4b 284650 132c4a 091832'],
  stam:    ['e0965a c8745c 6e5c7a 2d3d66', '8c5d50 6e4c64 394068 172950'],
  glod:    ['fcd474 f9a452 e27a58 7c587e', 'f6b45c ec8450 b4607a 4c4c84'],
  berg:    ['aba093 7e7f9c 3e588c 1c3666', '7a767e 555d88 284276 11264e'],
  kontur:  ['5a4a5a 38386a 12265a 081434', '4c4050 2e3060 0e2050 07102c'],
  cumulus: ['fffaea f6d4bc acc0de 5c7eba', 'd2c6bf b29cb6 6a84ba 32549a'],
  mur:     ['bba38a 8c7a92 42578a 1e366a', '82767a 5b5b82 284074 122854'],
  hud:     ['f4cfa8 e2b0a0 a2accc 6c86ba', 'c09684 a87c94 6474aa 344e8c'],
  guld:    ['f2b850 f0a850 e0a458 c8944e', 'b87c3c a8683e 8a6450 5e5060'],
  rod:     ['b4553e 8e4450 44406a 1e2a54', '8a4440 6a3850 32345e 141e44'],
  skum:    ['f4f2e4 d6d6e6 a0bce0 6a90cc', 'b8c4c4 94a4cc 5c82be 345c9e'],
};
const P = gorDagspalett(M), N = P.nr, OGA = 1.65;

const strandZ = x => -15.5 - 66 * mjuk(-34, -86, x) - 60 * mjuk(46, 112, x);
const grundH = (x, z) => 9.2 + 9.5 * mjuk(12, 58, x) * mjuk(-12, 12, z) + (moln(x * .07 + 3, z * .07) - .5) * 2.6 * mjuk(5, 18, Math.hypot(x, z));
const hojd = (x, z) => {
  const s = strandZ(x) - 3.5, brant = mjuk(s - 1.5, -7, z) * .52 + mjuk(-7.2, -3.6, z) * .48;   // ett stup rakt fram, mjukare åt sidorna
  const fram = blanda(brant, mjuk(s - 1.5, s + 14, z), mjuk(26, 48, Math.abs(x))), bak = 1 - mjuk(24, 40, z);
  return blanda(-1.6, grundH(x, z), fram) * bak - 1.6 * (1 - bak);
};
const BORT = -122;                                          // kajen på andra sidan fjärden

export async function bygg({kvalitet, paus}){
  const rnd = slump(1893), scen = new THREE.Scene(), OY = hojd(0, 0) + OGA, mitt = new THREE.Vector3(0, OY, 0);
  const uniforms = {uTid: {value: 0}, uDag: {value: 0}, uSol: {value: new THREE.Vector3(-.82, .22, -.52).normalize()}, uPalett: {value: P.textur}};
  const drag = new Drag(4), grund = [], K = 1 / Math.sqrt(kvalitet), LL = .036 * K, BB = .0058 * K, TAT = 1.35 / (LL * BB);

  const dra = (m, p, r, n, l = 1, b = 1, boj = 0) => { const d = Math.max(2.4, Math.hypot(p[0], p[1] - OY, p[2])); drag.lagg(p, r, LL * d * l * (.75 + rnd() * .5), BB * d * b * (.75 + rnd() * .5), boj, rnd(), [m, n[0], n[1], n[2]]); };
  const del = (geo, m, rikt, {l = 1, b = 1, tat = 1, spegel = false, ludd = 0, boj = .5, utan = false} = {}) => {
    const g = geo.index ? geo.toNonIndexed() : geo;
    if (!utan) spridUt(g, {tathet: TAT * tat / (l * b), mitt, rnd, baksida: .25}, (p, n) => {
      if (ludd){ const k = ludd * rnd() ** 2; p = [p[0] + n[0] * k, p[1] + n[1] * k, p[2] + n[2] * k]; }
      const x = -n[2] || .01, z = n[0], h = Math.hypot(x, z) || 1, r = typeof rikt === 'function' ? rikt(p, n) : rikt || [x / h, rnd() * .6 - .3, z / h], bo = (rnd() - .5) * 2 * boj;
      dra(m, p, r, n, l, b, bo); if (spegel) dra(m + 100, [p[0], -p[1], p[2]], [r[0] + .8, -r[1] * .5, r[2]], n, l, b, bo);
    });
    if (ludd){ const q = g.attributes.position.array, o = g.attributes.normal.array; for (let i = 0; i < q.length; i++) q[i] -= o[i] * ludd * .3; }
    grund.push({geo: g, mtrl: m});
    if (spegel){ const s = g.clone(), a = s.attributes.position.array; for (let i = 1; i < a.length; i += 3) a[i] = -a[i]; grund.push({geo: s, mtrl: m}); }
  };
  // En mörk kontur längs en linje, som i Varbergsskolans landskap
  const kontur = (pkt, b = 1, m = N.kontur) => { for (let i = 0; i < pkt.length - 1; i++){ const a = pkt[i], c = pkt[i + 1], l = Math.hypot(c[0] - a[0], c[1] - a[1], c[2] - a[2]), mid = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2, (a[2] + c[2]) / 2], d = Math.hypot(mid[0], mid[1] - OY, mid[2]); drag.lagg(mid, [(c[0] - a[0]) / l, (c[1] - a[1]) / l, (c[2] - a[2]) / l], l * 1.45, BB * d * b * (.75 + rnd() * .4), 0, rnd(), [m, .5, 0, 9]); } };

  /* ---- Himlen: långa drag som följer stora vågor ---- */
  const HR = 300, falt = (a, e) => moln(a * 1.35 + 9, e * 3.1 + 2, 0, 3) + .45 * brus(a * 3.1, e * 6.2 + 7);
  const MOLN = []; for (let i = 0; i < 26; i++){ const u = i / 25; MOLN.push([1.62 + (u - .5) * .78 + (rnd() - .5) * .06, .20 + Math.sin(u * Math.PI) * .20 * (.7 + rnd() * .5) + (rnd() - .5) * .04, .075 + Math.sin(u * Math.PI) * .10 * (.6 + rnd() * .6)]); }
  const HMAN = [.44, .385];                                   // månen med sina ringar
  riktningar(Math.round(21000 * kvalitet), 1, rnd, (x, y, z) => {
    if (y < -.015) return;
    const a = Math.atan2(x, -z), e = Math.asin(y), h = Math.hypot(x, z) || 1, t = [-z / h, 0, x / h], u = [-x / h * y, h, -z / h * y], d = .02;
    let fa = (falt(a, e + d) - falt(a, e - d)) * 1.0 + .50, fe = -(falt(a + d, e) - falt(a - d, e)) * 1.6, boj = (falt(a + .05, e) - falt(a - .05, e)) * -7;
    let m = e < .15 + (rnd() - .5) * .1 ? N.lag : e < .52 + (rnd() - .5) * .16 ? N.mitt : N.hog, l = klamp((falt(a, e) - .72) * 3.4 + .5 + (rnd() - .5) * .3, 0, 1);
    if (m !== N.lag && l > .74 && rnd() > .45) m = N.moln;
    const vid = Math.abs(a + 1.42); if (vid < .62 && e < .30 + (rnd() - .5) * .08){ m = N.glod; l = klamp(1.1 - e * 4 - vid * .7 + (rnd() - .5) * .3, 0, 1); fe *= .3; }   // kvällsglöden bakom skogen
    let langd = 1, imoln = false;
    for (const k of MOLN){ const da = (a - k[0]) * Math.cos(e), de = e - k[1], r = Math.hypot(da, de); if (r < k[2] && de > -k[2] * .45){ m = N.cumulus; l = klamp(.62 + de / k[2] * .5 - da / k[2] * .35 + (rnd() - .5) * .3, 0, 1); fa = -de + .001; fe = da; boj = 1.3; langd = .62; imoln = true; } }
    const ma = (a - HMAN[0]) * Math.cos(e), me = e - HMAN[1], mr = Math.hypot(ma, me);
    if (mr < .27){ const w = mjuk(.27, .13, mr); fa = blanda(fa, -me / mr, w); fe = blanda(fe, ma / mr, w); boj = blanda(boj, .058 / mr * 1.1, w); const ring = .5 + .5 * Math.cos(mr * 74); if (rnd() < w * ring * .75){ m = N.lag; l = ring; } if (mr < .035) return; langd = blanda(1, .62, w); }
    const n = Math.hypot(fa, fe) || 1; fa /= n; fe /= n;
    const p = [x * HR, y * HR + OY, z * HR], r = [t[0] * fa + u[0] * fe, t[1] * fa + u[1] * fe, t[2] * fa + u[2] * fe];
    drag.lagg(p, r, .092 * K * HR * langd * (.7 + rnd() * .6), .0092 * K * HR * (.7 + rnd() * .6), klamp(boj, -1.6, 1.6), rnd(), [m, l, 0, 9]);
    if (imoln) for (let q = 0; q < 2; q++) drag.lagg([p[0] * 1.012 + (rnd() - .5) * 9 * t[0], p[1] + (rnd() - .5) * 9, p[2] * 1.012 + (rnd() - .5) * 9 * t[2]], r, .07 * HR * K, .030 * HR * K, 1, rnd(), [N.cumulus, l * .8, 0, 9]);
    if (y > .012 && y < .6) drag.lagg([p[0], -p[1], p[2]], [r[0], -r[1], r[2]], .08 * K * HR * langd, .009 * K * HR, -boj, rnd(), [m + 100, l, 0, 9]);
  });
  { const [a, e] = HMAN; for (let i = 0; i < 30; i++){ const r = Math.sqrt(i / 30) * .026, v = i * 2.4, aa = a + Math.cos(v) * r / Math.cos(e), ee = e + Math.sin(v) * r; drag.lagg([Math.sin(aa) * Math.cos(ee) * HR * .98, Math.sin(ee) * HR * .98 + OY, -Math.cos(aa) * Math.cos(ee) * HR * .98], [Math.cos(aa) * -Math.sin(v), Math.cos(v), Math.sin(aa) * -Math.sin(v)], 5.4, 2.6, 1, rnd(), [N.lampa, 1, 0, 9]); } }
  await paus();

  /* ---- Mark och vatten ---- */
  const mark = []; riktningar(Math.round(74000 * kvalitet), 1, rnd, (x, y, z) => { if (y < -.004) mark.push([x, y, z]); });
  let n = 0;
  const stig = (x, z) => Math.abs(z - 4.5 - Math.sin(x * .12) * 3 - x * .10);      // vägen upp mot molnet
  for (const [x, y, z] of mark){
    if (++n % 2500 === 0) await paus();
    let t = 2, px = 0, pz = 0, h = 0, traff = false;
    for (let i = 0; i < 90; i++){ t *= 1.07; px = x * t; pz = z * t; h = Math.max(hojd(px, pz), 0); if (OY + y * t < h){ traff = true; break; } }
    if (!traff || t > 420) continue;
    let a = t / 1.07, b = t; for (let i = 0; i < 7; i++){ t = (a + b) / 2; px = x * t; pz = z * t; h = Math.max(hojd(px, pz), 0); if (OY + y * t < h) b = t; else a = t; }
    if (h < .06){
      if (pz < BORT + 2 && Math.abs(px) < 150) continue; if (rnd() < .30) continue;
      drag.lagg([px, 0, pz], [1, 0, 0], LL * 1.35 * t * (.6 + rnd() * .8), BB * 1.05 * t * (.7 + rnd() * .6), 0, rnd(), [N.vatten, rnd(), t, 8]); continue;
    }
    const e = .8, nx = hojd(px - e, pz) - hojd(px + e, pz), nz = hojd(px, pz - e) - hojd(px, pz + e), nl = Math.hypot(nx, 2 * e, nz), no = [nx / nl, 2 * e / nl, nz / nl];
    const s = stig(px, pz), vag = px > -4 && px < 90 && s < 1.15, skog = px < -9 + (rnd() - .5) * 5 && pz > strandZ(px) + 6;
    const m = vag ? N.berg : h < 1.6 ? N.berg : skog ? (rnd() > .7 ? N.glod : N.gras) : px > 9 ? (rnd() > .3 ? N.ang : N.gras) : moln(px * .3, pz * .3) > .6 ? N.berg : N.gras;
    // Dragen följer kullarnas form i långa mjuka bågar
    const gx = -no[2], gz = no[0], gl = Math.hypot(gx, gz) || 1, f = brus(px * .1, pz * .1) * 2 - 1, nara = 1 - mjuk(5, 18, t);
    dra(skog && m === N.glod ? N.gras : m, [px, h + .02, pz], vag ? [1, .1, .1] : [gx / gl + f * .5, nara * (.7 + rnd()), gz / gl + f * .6], no, vag ? .8 : 1 - nara * .35, 1.05, f * .9);
  }
  const markGeo = yta(170, 96, (u, v) => { const a = u * 6.28319, r = .3 * Math.pow(1300, v), x = Math.sin(a) * r, z = -Math.cos(a) * r; return [x, hojd(x, z) - .03 - r * .0015, z]; });
  { const g = markGeo.toNonIndexed(), a = g.attributes.position.array, b = g.attributes.normal.array, P2 = [], N2 = [], mt = [];
    for (let i = 0; i < a.length; i += 9) if (Math.max(a[i + 1], a[i + 4], a[i + 7]) > -.4){ for (let k = 0; k < 9; k++){ P2.push(a[i + k]); N2.push(b[i + k]); } const x = a[i], z = a[i + 2], m = x > -4 && x < 90 && stig(x, z) < 1 ? N.berg : a[i + 1] < 1.4 ? N.berg : x > 9 ? N.ang : N.gras; mt.push(m, m, m); }
    g.setAttribute('position', new THREE.Float32BufferAttribute(P2, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N2, 3)); grund.push({geo: g, mtrl: new Float32Array(mt)}); }
  await paus();

  /* ---- Staden på andra sidan ---- */
  const fonster = [], lampor = [];
  del(lada(0, .7, BORT - 9, 260, 1.7, 20), N.berg, [1, 0, 0], {spegel: true, tat: .7});
  for (let x = -122; x < 126;){
    const b = 4.6 + rnd() * 7, h = 6.5 + rnd() * 8 + 6 * Math.exp(-(((x - 8) / 40) ** 2)) * rnd(), z = BORT - 9 - rnd() * 6, d = 9;
    await paus(); const g = hus(x + b / 2, 1.4, z, b * .97, h, d, 0, {tak: .42 + rnd() * .5, fonster: 0});
    for (const k of g) del(k.geo, k.sort === 'tak' ? N.tak : N.hus, k.sort === 'tak' ? [1, .1, 0] : [.15, 1, 0], {spegel: true, l: .55, boj: .1});
    const v = Math.max(2, b / 2.1 | 0), w = Math.max(2, h / 3 | 0); for (let i = 0; i < v; i++) for (let j = 0; j < w; j++) if (rnd() > .52) fonster.push([x + (i + .7) * b / (v + .4), 3.2 + j * h / (w + .3) + rnd() * .3, z + d / 2 + .3, rnd()]);
    x += b + (rnd() > .82 ? 3 : 0);
  }
  const torn = (x, z, b, h, spira, m = N.hus) => { del(lada(x, h / 2 + 1, z, b, h, b), m, [0, 1, 0], {spegel: true, l: .6, boj: 0}); del(flytta(svarv([[b * .62, 0], [b * .3, spira * .22], [b * .13, spira * .5], [.05, spira]], 8), x, h + 1, z), N.tak, [0, 1, 0], {spegel: true, l: .7, boj: 0}); kontur([[x, h + 1 + spira * .55, z], [x, h + 1 + spira * 1.02, z]], .8); };
  torn(-24, BORT - 16, 7, 24, 38); torn(34, BORT - 20, 5.5, 27, 26); torn(4, BORT - 24, 7.5, 25, 9); torn(66, BORT - 14, 5, 20, 14); torn(-66, BORT - 14, 5.5, 18, 16);
  for (let x = -112; x < 118; x += 8.4) lampor.push([x + rnd(), 5.2, BORT + 1.2]);
  // Lyktor längs stränderna på båda sidor
  for (let i = 0; i < 15; i++){ const x = -40 - i * 4.4, z = strandZ(x) + 1.4; lampor.push([x, Math.max(.6, hojd(x, z)) + 4.4, z]); } for (let i = 0; i < 12; i++){ const x = 54 + i * 5, z = strandZ(x) + 1.4; lampor.push([x, Math.max(.6, hojd(x, z)) + 4.4, z]); }
  for (const [x, y, z] of lampor){ const h = Math.max(.6, z < BORT + 3 ? 1.5 : hojd(x, z)); kontur([[x, h, z], [x, y, z]], .55); }
  // Trähusen nedanför höjden, med ljus i fönstren
  for (const [x, z, b, h, d, r, m] of [[-9.2, -15.6, 6, 2.7, 4.2, 1.3, N.rod], [-3.6, -17.6, 5, 2.2, 3.8, .1, N.hus], [8.6, -16.4, 5.4, 2.6, 4, 1.72, N.rod], [15.2, -17.6, 6.4, 2.4, 4.2, -.12, N.hus], [-17.4, -15.6, 6, 3, 4.2, .1, N.hus], [23.6, -15.4, 6, 3.2, 4.4, .2, N.hus]]){
    const y = Math.max(.5, hojd(x, z) - .4), H = hus(0, 0, 0, b, h, d, 0, {tak: .66, fonster: 0}); for (const k of H) del(flytta(k.geo, x, y, z, 0, r), k.sort === 'tak' ? N.tak : m, k.sort === 'tak' ? [Math.cos(r), .1, -Math.sin(r)] : [.1, 1, .1], {l: .6, tat: 1.2, boj: .1});
    for (const s of [1, -1]) for (let i = 0; i < 9; i++){ const lx = s * (b * .54 + .06), lz = (rnd() - .5) * .7, ly = h * 1.12 + (rnd() - .5) * .9; fonster.push([x + Math.cos(r) * lx + Math.sin(r) * lz, y + ly, z - Math.sin(r) * lx + Math.cos(r) * lz, rnd() * .4, 1]); }   // gavelfönster
    { const rx = x + Math.cos(r) * b * .26, rz = z - Math.sin(r) * b * .26, ry = y + h + d * .92, gang = v => [rx + Math.sin(v * 4.4 + x) * .5 * v + v * v * 2.2, ry + v * 5.2, rz];   // rök ur skorstenen
      for (let i = 0; i < 26; i++){ const v = i / 26, a = gang(v), c = gang(v + .04), w = (rnd() - .5) * .5 * v; drag.lagg([a[0] + w, a[1], a[2]], [c[0] - a[0], c[1] - a[1], 0], .95, .07 + v * .13, .3, rnd(), [rnd() > .5 ? N.moln : N.mitt, rnd() * .55, 0, 9]); } }
    { const c = Math.cos(r), q = Math.sin(r), hor = (lx, ly, lz) => [x + c * lx + q * lz, y + ly, z - q * lx + c * lz], T = h + d * .66 + .03, B2 = b * .54;   // takens kanter fångar ljuset
      kontur([hor(-B2, T, 0), hor(0, T, 0), hor(B2, T, 0)], .9, N.moln); for (const s of [1, -1]) for (const w of [1, -1]) kontur([hor(s * B2, T, 0), hor(s * B2, h + d * .33, w * d * .28), hor(s * B2, h, w * d * .56)], .7, w > 0 ? N.moln : N.kontur); }
    for (const [q, s] of [[-.27, 1], [.27, 1], [-.27, -1], [.27, -1]]) for (let i = 0; i < 9; i++){ const lx = b * q + (rnd() - .5) * .55, ly = h * .56 + (rnd() - .5) * .75, lz = s * (d / 2 + .05); fonster.push([x + Math.cos(r) * lx + Math.sin(r) * lz, y + ly, z - Math.sin(r) * lx + Math.cos(r) * lz, rnd() * .5, 1]); }
  }
  for (const [x, y, z, r, nara] of fonster){ const d = Math.hypot(x, y - OY, z); drag.lagg([x, y, z], [.1, 1, 0], nara ? .34 : 1.15, nara ? .16 : .62, 0, rnd(), [N.lampa, r, 0, 6.5]); if (!nara) drag.lagg([x, -y, z], [1, .1, 0], 1.3, .5, 0, rnd(), [N.lampa, r, 1, 6.5]); }
  await paus();

  /* ---- Tallskogen till vänster ---- */
  const tallar = [];
  for (let i = 0; i < 400 && tallar.length < 74; i++){ const x = -10.5 - rnd() ** 1.25 * 52, z = -17 + rnd() * 40; if (z < strandZ(x) + 9 || tallar.some(t => Math.hypot(t[0] - x, t[1] - z) < 2.3) || Math.hypot(x, z) < 11) continue; tallar.push([x, z]); }
  for (const [x, z] of tallar){
    await paus();
    const y = hojd(x, z), h = 13 + rnd() * 5, d = Math.hypot(x, z), r = .24 + rnd() * .14, lx = (rnd() - .5) * .9, lz = (rnd() - .5) * .9, topp = [x + lx, y + h, z + lz];
    del(lem([x, y - .3, z], topp, r, r * .5, 9), N.stam, [lx / h, 1, lz / h], {l: 1.1, b: .9, boj: .12, tat: 1.1});
    const px = -z / d * r, pz = x / d * r, k = []; for (let q = 0; q <= 6; q++){ const v = q / 6, s = 1 - v * .5; k.push([x + lx * v, y + h * v, z + lz * v, s]); }
    for (const s of [1, -1]) kontur(k.map(q => [q[0] + px * q[3] * s * 1.05, q[1], q[2] + pz * q[3] * s * 1.05]), .62);
    for (let q = 0; q < 5; q++){ const v = .74 + q * .075, a = rnd() * 6.28, w = 1.3 + rnd() * 1.1; del(krona(x + lx * v + Math.cos(a) * w * .7, y + h * v + .4, z + lz * v + Math.sin(a) * w * .7, w * 1.15, .55 + rnd() * .3, w, rnd() * 99, .4, 10, 7), N.tall, (p, n) => [n[2] + .4, rnd() * .5, -n[0]], {l: .55, b: 1.2, ludd: .35, boj: .8}); }
  }
  await paus();

  /* ---- Strömkarlen vid forsen ---- */
  const FX = -8.6, FZ = 10.4, FY = hojd(FX, FZ);
  for (const [x, y, z, a, b, c] of [[-1.9, .9, 1.4, 1.5, 1.9, 1.3], [1.7, .7, 1.7, 1.4, 1.6, 1.2], [0, 1.4, 2.6, 2.2, 1.7, 1.1], [-2.6, .2, -.5, 1.1, .8, 1], [2.5, .1, -.2, 1, .7, .9], [.55, .1, -.35, .75, .62, .7]]) del(krona(FX + x, FY + y, FZ + z, a, b, c, rnd() * 50, .3, 14, 10), N.berg, null, {l: .5, b: 1, tat: 1.3});
  { const b = (d, m) => { for (const g of d) del(flytta(g, FX + .55, FY + .66, FZ - .42, 0, 2.05, 0, 1.12), m, null, {l: .2, b: .5, tat: 1, boj: .3}); };
    b([klot(0, .12, 0, .17, .14, .2), lem([0, .1, 0], [.05, .56, 0], .125, .17), klot(.05, .6, 0, .15, .1, .2), lem([.03, .1, .1], [.44, .22, .12], .085, .07), lem([.44, .22, .12], [.5, -.24, .14], .062, .045), lem([.03, .1, -.1], [.42, .1, -.16], .085, .07), lem([.42, .1, -.16], [.56, -.3, -.12], .062, .045), lem([.05, .64, .19], [.22, .44, .33], .05, .042), lem([.22, .44, .33], [.44, .66, .22], .04, .03), lem([.05, .64, -.19], [.24, .5, -.36], .05, .042), lem([.24, .5, -.36], [.4, .72, -.12], .04, .03), klot(.09, .86, .02, .1, .125, .095)], N.hud);
    b([klot(.05, .93, .02, .115, .09, .115), lem([.0, .9, .1], [-.1, .56, .16], .035, .015), lem([.0, .9, -.08], [-.12, .6, -.14], .035, .015)], N.tall);
    b([klot(.27, .72, .1, .13, .035, .085), lem([.36, .71, .13], [.56, .68, .26], .016, .014), lem([.12, .84, -.34], [.52, .72, .3], .008, .008, 4)], N.guld); }
  for (let i = 0; i < 620 * kvalitet; i++){ const v = rnd(), x = (rnd() - .5) * 1.5; drag.lagg([FX + x * (.6 + v * .6) - .1, FY + 2.9 - v * 2.7, FZ + 2.0 - v * 1.5], [(rnd() - .5) * .3, -1, -.35], .34, .06, (rnd() - .5) * .6, rnd(), [rnd() > .35 ? N.skum : N.vatten, v, 0, 5.5]); }
  for (let i = 0; i < 900 * kvalitet; i++){ const a = rnd() * 6.28, r = Math.sqrt(rnd()) * 2.5; drag.lagg([FX + Math.cos(a) * r * 1.1, FY + .16, FZ - .9 + Math.sin(a) * r * .8], [-Math.sin(a), 0, Math.cos(a)], .5, .055, 1, rnd(), [rnd() > .6 ? N.skum : N.vatten, rnd(), 0, 9]); }

  /* ---- Fästningen vid havet, bakom besökaren ---- */
  { const X = 9, Z = 92, S = [1, .1, .05], v = {spegel: true, l: .6, boj: .15};
    del(krona(X, 0, Z, 40, 7.5, 13, 5, .22, 26, 14), N.berg, null, {spegel: true, l: .7}); del(lada(X - 2, 9, Z, 46, 9, 15), N.mur, S, v); del(lada(X - 18, 10.4, Z - 5, 14, 12, 12, .5), N.mur, S, v); del(lada(X + 17, 9.6, Z - 5, 13, 10.5, 12, -.5), N.mur, S, v);
    del(lada(X + 1, 17.5, Z + 2, 27, 10, 8), N.hus, [0, 1, 0], v); del(flytta(prisma(28, 5, 9.4), X + 1, 22.5, Z + 2), N.tak, S, v); del(lada(X - 9, 21, Z + 2, 5.5, 18, 6), N.hus, [0, 1, 0], v); del(flytta(svarv([[4, 0], [2.6, 1.6], [.8, 3], [.5, 5.4], [.05, 9]], 8), X - 9, 30, Z + 2), N.tak, [0, 1, 0], v);
    kontur([[X - 25, 13.6, Z - 7], [X - 12, 13.6, Z - 8], [X + 9, 13.6, Z - 8], [X + 24, 13.6, Z - 7]], 1); kontur([[X - 13, 27.5, Z + 1], [X, 27.6, Z + 1], [X + 14.5, 27.5, Z + 1]], .9);
    for (let i = 0; i < 7; i++) drag.lagg([X - 6 + i * 3.4, 18.4, Z - 2.2], [0, 1, 0], 1.5, .8, 0, rnd(), [N.lampa, rnd() * .8, 0, 6.5]); }
  await paus();

  /* ---- Lyktan intill utsikten ---- */
  { const x = -3.75, z = -3.5, y = hojd(x, z); del(lem([x, y - .1, z], [x, y + 2.75, z], .04, .03), N.kontur, [0, 1, 0], {l: .35, b: .5, boj: 0}); del(lem([x - .2, y + 2.55, z], [x + .2, y + 2.55, z], .015), N.kontur, [1, 0, 0], {l: .3, b: .4, boj: 0}); lampor.push([x, y + 2.96, z]); }
  // Staketet framför stupet
  for (let i = 0; i < 7; i++){ const x = 3.4 + i * 2.15, z = -3.9 - Math.sin(i * .8) * .25, y = hojd(x, z); del(lem([x, y - .1, z], [x + .03, y + .98, z], .06, .05, 6), N.stam, [0, 1, 0], {l: .3, b: .6, boj: 0}); if (i < 6){ const x2 = x + 2.15, z2 = -3.9 - Math.sin((i + 1) * .8) * .25, y2 = hojd(x2, z2); for (const h of [.42, .84]) del(lem([x, y + h, z], [x2, y2 + h, z2], .035, .035, 5), N.stam, [1, 0, 0], {l: .5, b: .5, boj: 0}); } }

  /* ---- Lyktornas sken och speglingar ---- */
  lampor.forEach(([x, y, z], q) => {
    const nara = q === lampor.length - 1, s = nara ? .16 : 1;
    for (let i = 0; i < (nara ? 44 : 9); i++){ const r = (nara ? .06 + i * .0145 : i ? .9 + rnd() * .5 : 0) * (nara ? 1 : 1), a = i * 2.4; drag.lagg([x + Math.cos(a) * r * (z < BORT + 3 || nara ? 1 : .8), y + Math.sin(a) * r, z + .05], [-Math.sin(a), Math.cos(a), 0], nara ? .09 + r * .75 : i ? 1.5 : 1.9, nara ? .042 : i ? .42 : 1.4, i ? 1.3 : 0, rnd(), [N.lampa, i < (nara ? 14 : 1) ? 1 : 0, nara ? r : i ? .6 : 0, 7]); }
    if (!nara) for (let i = 0; i < 54 * Math.sqrt(kvalitet); i++){ const v = i / 54 / Math.sqrt(kvalitet), si = y / (y + OY); drag.lagg([x, blanda(si * .12, Math.min(.80, si * 2.6 + .16), v ** 1.25), z], [1, 0, 0], 1, 1, (rnd() - .5) * .8, rnd(), [N.lampa, 1 - v * .8, 0, 6]); }
  });

  const huvud = P.glsl, farg = `
    float m = iX.x, spegel = step(99., m); m -= spegel * 100.;
    float r1 = h11(fro * 91.7), r2 = h11(fro * 317.3), r3 = h11(fro * 57.1), l, tand = smoothstep(.12, .62, uDag);
    vec3 sida = normalize(cross(vec3(0., 1., 0.), normalize(p - cameraPosition) + 1e-4));
    if (iX.w > 8.5) l = iX.y;                                                       // himmel, konturer och virvlar
    else if (iX.w > 7.5){ dir = sida; float v = sin(p.z * .16 + p.x * .05 + uTid * .35) + sin(p.x * .11 - p.z * .07 - uTid * .22); l = clamp(.5 + .26 * v + (r1 - .5) * .3, 0., 1.); K = v * .55; p += sida * sin(uTid * .3 + fro * 40.) * iX.z * .008; }
    else if (iX.w > 6.75){ l = iX.y; float s = .8 + .2 * sin(uTid * (1.5 + r1) + fro * 50.); L *= s; W *= s; }   // lyktor
    else if (iX.w > 6.25){ l = 1.; float pa = step(iX.y * .9, tand); L *= pa; W *= pa; if (iX.z > .5) L *= .7; }     // fönster
    else if (iX.w > 5.75){                                                            // ljusgator på vattnet
      vec2 q = mix(iPos.xz, cameraPosition.xz, iPos.y); float d = distance(q, cameraPosition.xz), sv = iPos.y;
      p = vec3(q.x, .03, q.y); sida = normalize(cross(vec3(0., 1., 0.), normalize(p - cameraPosition))); dir = sida;
      p += sida * (sin(sv * 46. + uTid * .9 + iPos.x) * .5 + (r1 - .5) * .9) * d * (.0035 + .004 * sv);
      L = d * mix(.013, .024, r2) * (.55 + .45 * sin(uTid * 1.2 + fro * 60.)) ; W = d * .0052; l = iX.y; L *= tand; W *= smoothstep(0., .3, tand);
    } else if (iX.w > 5.25){ float k = fract(iX.y + uTid * .22); p += vec3(iPos.x - (${FX.toFixed(2)}), 0., 0.) * 0.; p.y += (iX.y - k) * 2.7; p.z += (iX.y - k) * 1.5; l = .35 + .6 * r1; }   // forsen
    else l = dot(iX.yzw, uSol) * .55 + .48;
    l = smoothstep(.26, .74, l + (r1 - .5) * .34);
    A = mix(pal(m, 1.), pal(m, 0.), l); B = mix(A, pal(m, step(.5, 1. - l)), .42);
    if (iX.w > 7.5 && iX.w < 8.5){ vec3 v = normalize(p - cameraPosition); vec3 h = mix(pal(${N.lag}., r2), pal(${N.mitt}., r3), smoothstep(.03, .26, -v.y)); h = mix(h, pal(${N.hog}., r1), smoothstep(.22, .6, -v.y)); A = mix(A, h, .40); B = mix(B, h, .14); }
    if (iX.w > 6.75 && iX.w < 7.5){ if (iX.z > 0.){ A = mix(A, pal(${N.hog}., .5), clamp(iX.z * 1.05, 0., .72)); B = mix(A, B, .3); } if (iX.z > 0.) W *= tand; A = mix(pal(${N.berg}., 0.), A, .25 + .75 * tand); B = mix(A, B, tand); }
    if (iX.w > 5.75 && iX.w < 6.25) B = mix(pal(${N.lampa}., 1.), A, .5);
    if (spegel > .5){ A = mix(A, pal(${N.vatten}., 1.), .34); B = mix(B, pal(${N.vatten}., 0.), .3); }
    vec3 j = vec3(r1, r2, r3) - .5; A += j * .055; B -= j.zxy * .06;`;
  const antal = drag.antal;
  scen.add(drag.mesh({uniforms, huvud, farg, leder: 5}));
  scen.add(new THREE.Mesh(slaIhop(grund, {mtrl: 1}), grundmaterial(uniforms, P)));
  const kupol = new THREE.Mesh(new THREE.SphereGeometry(340, 40, 30), new THREE.ShaderMaterial({uniforms, side: THREE.BackSide, depthWrite: false,
    vertexShader: 'varying vec3 v; void main(){ v = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `varying vec3 v; ${P.glsl} void main(){ float y = abs(v.y); vec3 c = mix(pal(${N.lag}., 1.), pal(${N.mitt}., 1.), smoothstep(.06, .24, y)); c = mix(c, pal(${N.hog}., 1.), smoothstep(.30, .62, y)); float a = atan(v.x, -v.z); c = mix(c, pal(${N.glod}., 0.), smoothstep(.62, .3, abs(a + 1.42)) * smoothstep(.34, .16, y)); gl_FragColor = vec4(v.y < 0. ? mix(c, pal(${N.vatten}., 1.), .45) : c, 1.); }`}));
  kupol.position.y = OY; kupol.renderOrder = -3; scen.add(kupol);

  const dag = v => { uniforms.uDag.value = v; };
  dag(.72);
  return {
    scen, antal, ogon: OGA, hojd,
    start: {x: 0, z: -.6, gir: .04, lut: -.06, fov: 56},
    hall(p){ const r = Math.hypot(p.x, p.z); if (r > 9){ p.x *= 9 / r; p.z *= 9 / r; } if (p.z < -2.6) p.z = -2.6; if (Math.hypot(p.x - FX, p.z - FZ) < 4.6){ const a = Math.atan2(p.z - FZ, p.x - FX); p.x = FX + Math.cos(a) * 4.6; p.z = FZ + Math.sin(a) * 4.6; } },
    uppdatera(t){ uniforms.uTid.value = t; },
    reglage: [{typ: 'skala', id: 'skymning', min: 0, max: 1, steg: .002, varde: .72, vid: dag}],
    punkter: [{id: 'jansson', pos: new THREE.Vector3(6, 9, BORT + 60)}, {id: 'skogen', pos: new THREE.Vector3(-22, hojd(-22, -2) + 5.5, -2)}, {id: 'molnet', pos: new THREE.Vector3(Math.sin(1.62) * 200, 78, -Math.cos(1.62) * 200)}, {id: 'varberg', pos: new THREE.Vector3(8, 36, 90)}, {id: 'stromkarlen', pos: new THREE.Vector3(FX + .55, FY + 2.35, FZ - .42)}],
    rensa(){ stada(scen); },
  };
}
