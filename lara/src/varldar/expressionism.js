// Expressionism: samma gata, först som den ser ut och sedan som den känns.
import * as THREE from '../../three.module.min.js';
import {slump, brus, moln, mjuk, klamp, blanda, slaIhop, flytta, rgb, stada, knuffa, GLSL_BRUS} from '../verktyg.js';
import {Pass, yta2d} from '../skarm.js';
import {lada, lem, klot, svarv, yta, krona} from '../former.js';

const OGA = 1.65;
// Varje färg har två lägen: vardag och känsla
const FARG = {
  vagg:  [['#a79d90', '#d6322c'], ['#98938c', '#1d4da6'], ['#b2a48f', '#eaa41c'], ['#8f8b88', '#2c8a5c'], ['#a69a96', '#e2607c'], ['#9b958f', '#5b3a96'], ['#aca193', '#f0742a'], ['#939090', '#1b7f9e']],
  tak:   [['#5d5754', '#1a2858'], ['#665c57', '#7a1a3c'], ['#565456', '#0f4a50'], ['#6b5f58', '#3c1c62']],
  ljus:  [['#c9c3ae', '#ffdc3a'], ['#bdb8a8', '#ffef8a'], ['#c4bca6', '#ffb52a']],
  mork:  [['#4d5660', '#0f2f74'], ['#555a60', '#10504e'], ['#4a4e58', '#3a1258']],
  dorr:  [['#6a5a4c', '#0c1a3c'], ['#5c5650', '#a31a34']],
  rock:  [['#38383e', '#101430'], ['#45403f', '#1c4a8c'], ['#3c4442', '#0f5a4a'], ['#4a3c40', '#a01e4a'], ['#343842', '#3a1a6a']],
  hud:   [['#c9ab96', '#a8d06a'], ['#c4a892', '#ffd05a'], ['#cfb09a', '#ff9a8a'], ['#c0a590', '#7ad0b8']],
  pals:  [['#8a7a6c', '#ffe9c0'], ['#7c7068', '#f58a3c'], ['#928478', '#f2a0c0']],
  lapp:  [['#a8706a', '#d8102c']],
  hast:  [['#6f5442', '#1f58c8'], ['#7a5e4a', '#2a74e0'], ['#5e4a3e', '#163fa0']],
  man:   [['#3a302c', '#0c1c5c']],
  kulle: [['#7f8a62', '#e23c2a'], ['#8a9068', '#f6b820'], ['#78845e', '#3a9a58'], ['#868c6a', '#f07a30'], ['#7a8668', '#8a3a9a']],
  stam:  [['#6a5a4c', '#2a1a5a'], ['#62564a', '#8a1a3a']],
  lov:   [['#76825a', '#f4d02a'], ['#6c7a54', '#2f9a6a'], ['#808a60', '#e8442e'], ['#728058', '#1c7a9c']],
  sten:  [['#a8a49c', '#6a3a9a'], ['#9c9890', '#c23a6a']],
  lykta: [['#e8e2c8', '#fff27a']],
};

export async function bygg({kvalitet, paus}){
  const rnd = slump(1905), scen = new THREE.Scene(), delar = [];
  const valj = k => FARG[k][rnd() * FARG[k].length | 0];
  // En del: form, färgpar och en funktion som säger hur långt varje hörn dras ur led
  const f = (geo, par, vrid = null, sort = 0, id = rnd()) => {
    const g = geo.index ? geo.toNonIndexed() : geo, p = g.attributes.position, v = new Float32Array(p.count * 3);
    if (vrid) for (let i = 0; i < p.count; i++){ const q = vrid(p.getX(i), p.getY(i), p.getZ(i)); v[i * 3] = q[0]; v[i * 3 + 1] = q[1]; v[i * 3 + 2] = q[2]; }
    if (!g.attributes.normal) g.computeVertexNormals();
    delar.push({geo: g, vardag: rgb(par[0]), kansla: rgb(par[1]), vrid: v, sort: [sort, id]});
  };
  const poly = (pkt, z = 0) => { const s = new THREE.Shape(pkt.map(p => new THREE.Vector2(p[0], p[1]))); const g = new THREE.ShapeGeometry(s); return z ? g.translate(0, 0, z) : g; };

  /* ---- Husen: raka lådor som får sina hörn dragna ur led ---- */
  const hus = (sida, z0, b, h, djup, opt = {}) => {
    // Lokalt: x längs gatan (0..b), y uppåt, z ut mot gatan. Hela huset vrids sedan på plats.
    const topp = h * (1.18 + rnd() * .34), H = topp, luta = 1.5 + rnd() * 2.6, C = [];
    for (let i = 0; i < 8; i++){ const upp = i & 2; C.push([(rnd() - .5) * (upp ? 2.6 : .5), upp ? (rnd() - .35) * 2.4 : 0, upp ? luta * (.7 + rnd() * .6) : (rnd() - .3) * .7]); }
    const vrid = (x, y, z) => { const u = x / b, v = y / H, w = z / djup + 1, s = [0, 0, 0]; for (let i = 0; i < 8; i++){ const k = (i & 1 ? u : 1 - u) * (i & 2 ? v : 1 - v) * (i & 4 ? w : 1 - w); for (let q = 0; q < 3; q++) s[q] += C[i][q] * k; } return s; };
    const vagg = valj('vagg'), sidv = valj('vagg'), tak = valj('tak'), bitar = [], eget = rnd();
    const lagg = (g, par, sort, id) => bitar.push([g, par, sort, id ?? rnd()]);
    lagg(yta(6, 9, (u, v) => [u * b, v * h, 0]), vagg, 0, eget); lagg(yta(6, 4, (u, v) => [blanda(v * b / 2, b - v * b / 2, u), blanda(h, H, v), 0]), vagg, 0, eget);
    for (const s of [0, 1]) lagg(yta(5, 8, (u, v) => s ? [b, v * h, -u * djup] : [0, v * h, -djup + u * djup]), sidv, 0);
    lagg(yta(6, 5, (u, v) => [blanda(-.25, b / 2, v), blanda(h - .2, H + .06, v), .25 - u * (djup + .25)]), tak, 1); lagg(yta(6, 5, (u, v) => [blanda(b / 2, b + .25, v), blanda(H + .06, h - .2, v), .25 - u * (djup + .25)]), tak, 1);
    const kol = Math.max(2, Math.round(b / 2)), rad = Math.max(2, Math.round((h - 2.6) / 2.4));
    for (let j = 0; j < rad; j++) for (let i = 0; i < kol; i++){
      const x = (i + .5) * b / kol, y = 3.1 + j * (h - 2.9) / rad, w = b / kol * .27, hh = .72, s = () => (rnd() - .5) * .16;
      lagg(poly([[x - w + s(), y + s()], [x + w + s(), y + s()], [x + w + s(), y + hh * 1.9 + s()], [x - w + s(), y + hh * 1.9 + s()]], .08), rnd() > .42 ? valj('ljus') : valj('mork'), 2);
      lagg(poly([[x - .04, y], [x + .04, y], [x + .04, y + hh * 1.9], [x - .04, y + hh * 1.9]], .12), valj('dorr'), 1); lagg(poly([[x - w, y + hh], [x + w, y + hh], [x + w, y + hh + .08], [x - w, y + hh + .08]], .12), valj('dorr'), 1);
      if (z0 > -26) for (const q of [0, 1]) if (rnd() > .3) lagg(yta(1, 1, (u, v) => [q ? b + .08 : -.08, y + v * hh * 1.8, -(i + .3 + (q ? u : 1 - u) * .42) * djup / kol]), rnd() > .5 ? valj('ljus') : valj('mork'), 2);
    }
    lagg(poly([[b * .5 - .4, H - (H - h) * .62], [b * .5 + .4, H - (H - h) * .62], [b * .5, H - (H - h) * .16]], .09), valj('ljus'), 2);
    const dx = b * (.2 + rnd() * .5); lagg(poly([[dx, 0], [dx + 1.1, 0], [dx + 1.0, 2.25], [dx + .1, 2.35]], .08), valj('dorr'), 1);
    if (rnd() > .45) lagg(poly([[dx + 1.5, .7], [Math.min(b - .2, dx + 3.6), .7], [Math.min(b - .2, dx + 3.6), 2.2], [dx + 1.5, 2.2]], .08), valj('ljus'), 2);
    if (rnd() > .4) lagg(lada(b * .3, H * .94, -djup * .4, .6, 1.8, .6), valj('vagg'), 0);
    // På plats: framsidan mot gatan
    const X = sida * (4.5 + rnd() * .5), c = sida < 0 ? 1 : -1;   // vänster sida: lokala z blir +x
    for (const [g, par, sort, id] of bitar){
      const q = g.index ? g.toNonIndexed() : g, p = q.attributes.position, m = p.count, v = new Float32Array(m * 3);
      for (let i = 0; i < m; i++){
        const x = p.getX(i), y = p.getY(i), z = p.getZ(i), o = vrid(x, y, z);
        p.setXYZ(i, X + c * z, y, z0 - (c > 0 ? x : b - x)); v[i * 3] = c * o[2]; v[i * 3 + 1] = o[1]; v[i * 3 + 2] = c > 0 ? -o[0] : o[0];
      }
      q.deleteAttribute('normal'); q.computeVertexNormals(); delar.push({geo: q, vardag: rgb(par[0]), kansla: rgb(par[1]), vrid: v, sort: [sort, id]});
    }
  };
  for (const s of [-1, 1]){ let z = 5.5 - (s > 0 ? 1.5 : 0); while (z > -50){ const b = 4.4 + rnd() * 2.6; hus(s, z, b, 6.6 + rnd() * 5.4, 6 + rnd() * 2); z -= b + (rnd() > .85 ? 1.6 : .12); } await paus(); }
  // Kyrkan i slutet av gatan
  { const v = (x, y, z) => { const k = y / 34; return [k * k * 7 + Math.sin(y * .3) * .8, k * 3, k * 2]; }, X = 1.5, Z = -60, S = FARG.sten[0], T = FARG.tak[0];
    f(yta(1, 1, () => [0, 0, 0]), S); f(new THREE.BoxGeometry(6.5, 17, 6.5, 2, 6, 2).translate(X, 8.5, Z), S, v); f(flytta(new THREE.CylinderGeometry(.05, 4.9, 18, 4, 6), X, 26, Z, 0, Math.PI / 4), T, v, 1); f(lada(X, 13, Z + 3.3, 1.5, 3, .1), FARG.ljus[0], v, 2); f(flytta(new THREE.CylinderGeometry(1.5, 1.5, .1, 12), X, 8, Z + 3.32, Math.PI / 2), FARG.ljus[2], v, 2); f(new THREE.BoxGeometry(17, 9, 7, 5, 3, 2).translate(X + 9, 4.5, Z - 1), FARG.sten[1], v); f(flytta(new THREE.CylinderGeometry(.05, 5.2, 6, 4, 2), X + 9, 12, Z - 1, 0, Math.PI / 4, 0, 1.5), T, v, 1);
    for (let i = 0; i < 9; i++) f(new THREE.BoxGeometry(6, 5 + rnd() * 6, 5, 1, 2, 1).translate(-34 + i * 8.5 + rnd() * 2, 3 + rnd() * 2, -72 - rnd() * 8), valj('vagg'), v); }

  /* ---- Gatan, trottoarerna och landskapet ---- */
  const markv = (x, y, z) => { const k = mjuk(3, 16, Math.hypot(x, z)); return [(brus(x * .4, z * .4) - .5) * .8 * k, (brus(x * .22 + 9, z * .22) - .45) * 1.9 * k, 0]; };
  f(yta(8, 44, (u, v) => [(u - .5) * 9.6, 0, blanda(9, -66, v)]), ['#85817f', '#d9738f'], markv, 3);
  for (const s of [-1, 1]) f(yta(2, 44, (u, v) => { const k = s > 0 ? u : 1 - u; return [s * blanda(3.2, 4.9, k), .13, blanda(6, -56, v)]; }), ['#9c9891', '#3f8f9c'], markv, 4);
  const kulle = (x, z) => 5.5 * mjuk(16, 40, z) + (moln(x * .07 + 2, z * .07) - .5) * 5 * mjuk(12, 26, z) + 7 * mjuk(26, 60, Math.abs(x)) * mjuk(-6, 20, z);
  f(yta(46, 34, (u, v) => { const x = (u - .5) * 170, z = blanda(8, 96, v ** 1.3); return [-x, kulle(x, z) - .02, z]; }), ['#838c66', '#f2b226'], (x, y, z) => [0, (brus(x * .16, z * .16) - .4) * 3.2 * mjuk(11, 24, z), 0], 5);
  for (const s of [-1, 1]) f(yta(14, 10, (u, v) => { const x = s * blanda(9, 90, s > 0 ? u : 1 - u), z = blanda(9, -80, v); return [x, -.05, z]; }), ['#838c66', '#3a8a6a'], markv, 5);
  for (const [x, z, a, h, k] of [[-26, 42, 17, 9, 0], [-4, 56, 20, 13, 3], [24, 44, 18, 10, 2], [46, 34, 16, 9, 4], [-48, 32, 18, 10, 1], [8, 34, 12, 5, 0]]) f(klot(x, kulle(x, z) - 1, z, a, h, a * .7, 28, 16), FARG.kulle[k], (X, Y) => [Math.sin(Y * .4) * 1.2, Math.max(0, Y - 3) * .35, 0], 5);

  /* ---- De blå hästarna ---- */
  const bana = (p, r0, r1, n = 12) => { const c = new THREE.CatmullRomCurve3(p.map(q => new THREE.Vector3(...q))), g = new THREE.TubeGeometry(c, n, 1, 10), a = g.attributes.position, m = new THREE.Vector3(); for (let i = 0; i <= n; i++){ const o = c.getPointAt(i / n), r = blanda(r0, r1, i / n); for (let j = 0; j <= 10; j++){ const q = i * 11 + j; m.fromBufferAttribute(a, q).sub(o).multiplyScalar(r).add(o); a.setXYZ(q, m.x, m.y, m.z); } } g.computeVertexNormals(); return g; };
  const hast = (x, z, ry, s, ned) => {
    const y = kulle(x, z) + .05, H = valj('hast'), M = FARG.man[0], id = rnd(), id2 = rnd(), q = (g, par = H) => f(flytta(g, x, y, z, 0, ry, 0, s), par, (X, Y) => [0, (Y - y) * .18, 0], 8, par === H ? id : id2);
    q(klot(0, 1.36, 0, .98, .48, .42, 20, 14)); q(klot(-.66, 1.46, 0, .52, .52, .44, 16, 12)); q(klot(.62, 1.42, 0, .46, .5, .38, 16, 12));
    const hals = ned ? [[.72, 1.55, 0], [1.25, 1.62, 0], [1.62, 1.2, .1], [1.74, .74, .14]] : [[.70, 1.55, 0], [1.05, 2.0, 0], [1.22, 2.42, 0], [1.42, 2.52, .04]];
    q(bana(hals, .40, .19)); const n = hals[3]; q(ned ? bana([n, [n[0] - .02, n[1] - .3, n[2]], [n[0] - .14, n[1] - .56, n[2]]], .2, .11, 6) : bana([n, [n[0] + .32, n[1] - .14, n[2]], [n[0] + .62, n[1] - .36, n[2]]], .21, .11, 6));
    for (const d of [.09, -.09]) q(flytta(new THREE.ConeGeometry(.07, .26, 6), hals[2][0] + .16, hals[3][1] + (ned ? .3 : .22), hals[3][2] + d));
    q(bana(hals.slice(0, 3).map(h => [h[0] - .19, h[1] + .22, h[2]]), .13, .1), M); q(bana([[-1.1, 1.66, 0], [-1.42, 1.5, .05], [-1.5, 1.0, .08], [-1.4, .5, .05]], .09, .15), M);
    for (const [a, b] of [[.66, .2], [.72, -.2], [-.72, .22], [-.66, -.22]]){ q(bana([[a, 1.25, b], [a + (a > 0 ? .06 : -.1), .72, b], [a + (a > 0 ? 0 : .04), .1, b]], .2, .085, 8)); q(klot(a + .03, .07, b, .12, .08, .1, 8, 6), M); }
  };
  hast(-4.6, 15.5, .5, 1.15, false); hast(1.2, 18, 2.7, 1.2, true); hast(6.8, 15.2, 2.3, 1.05, false); hast(-10, 23, .2, 1.1, true);
  for (const [x, z, h] of [[-7.5, 12.5, 5], [10.5, 13, 5.6], [-14, 18, 6], [15, 21, 6.4], [3.4, 27, 5.6], [-2.2, 31, 6], [-20, 30, 7], [22, 32, 7]]){
    const y = kulle(x, z), v = (X, Y) => { const k = (Y - y) / h; return [Math.sin(k * 3 + x) * 1.3 * k, k * 1.2, 0]; }; f(new THREE.CylinderGeometry(.13, .28, h * .6, 8, 6).translate(x, y + h * .3, z), valj('stam'), v);
    for (let i = 0; i < 3; i++) f(krona(x + (rnd() - .5) * h * .3, y + h * (.62 + i * .16), z + (rnd() - .5) * h * .2, h * (.26 - i * .04), h * .17, h * .24, rnd() * 99, .3, 14, 10), FARG.lov[(i + (x > 0 ? 1 : 0)) % 4], v, 6);
  }
  await paus();

  /* ---- Människorna: långa, kantiga, med ansikten som masker ---- */
  const manniska = (x, z, s, typ) => {
    const ry = Math.atan2(-x, -z) + (rnd() - .5) * .5, r = valj('rock'), h = valj('hud'), p = valj('pals'), j = () => (rnd() - .5) * .05, y0 = Math.abs(x) > 3.2 ? .13 : .02, luta = (rnd() - .5) * .5;
    const v = (X, Y) => { const k = (Y - y0) / (1.8 * s); return [luta * k * .5, k * .42 * s, 0]; }, q = (pkt, par, d, so = 7) => f(flytta(poly(pkt.map(c => [c[0] + j() * .6, c[1] + j() * .6]), d), x, y0, z, 0, ry, 0, s), par, v, so);
    q([[-.16, 0], [-.05, 0], [-.05, .3], [-.13, .3]], FARG.rock[0], 0); q([[.04, 0], [.17, 0], [.12, .3], [.04, .3]], FARG.rock[0], .01);
    if (typ){ // dam med plymhatt och pälskrage
      q([[-.34, .2], [.36, .16], [.24, .8], [.17, 1.08], [.25, 1.42], [.1, 1.52], [-.1, 1.52], [-.25, 1.4], [-.15, 1.06], [-.24, .78]], r, .02);
      q([[-.3, 1.36], [-.19, 1.22], [-.05, 1.0], [.04, .86], [.09, 1.02], [.2, 1.2], [.3, 1.38], [.2, 1.52], [.08, 1.56], [-.08, 1.56], [-.2, 1.52]], p, .03);
      q([[-.3, 1.3], [-.36, .92], [-.12, .78], [-.1, .86], [-.27, .98], [-.2, 1.28]], r, .045); q([[-.16, .74], [.02, .72], [.04, .92], [-.14, .94]], p, .05);
      q([[-.07, 1.5], [.07, 1.5], [.055, 1.6], [-.055, 1.6]], h, .04); q([[0, 1.5], [.085, 1.63], [.095, 1.8], [.05, 1.88], [-.06, 1.88], [-.1, 1.79], [-.08, 1.62]], h, .06);
      q([[-.28, 1.86], [.26, 1.82], [.2, 1.92], [.1, 2.02], [-.12, 2.03], [-.2, 1.94]], valj('tak'), .07, 7); q([[.02, 1.98], [.12, 2.12], [.32, 2.24], [.46, 2.2], [.34, 2.12], [.2, 1.98], [.12, 1.92]], valj('pals'), .08);
    } else {
      q([[-.27, .3], [.28, .28], [.26, .9], [.3, 1.36], [.14, 1.5], [-.14, 1.5], [-.3, 1.36], [-.25, .9]], r, .02); q([[-.06, 1.5], [.06, 1.5], [.02, 1.12], [-.02, 1.12]], p, .035); q([[-.14, 1.5], [-.02, 1.2], [-.1, 1.12], [-.22, 1.42]], valj('mork'), .04); q([[.14, 1.5], [.02, 1.2], [.1, 1.12], [.22, 1.42]], valj('mork'), .041);
      q([[.26, 1.3], [.36, .86], [.28, .74], [.2, .84], [.2, 1.2]], r, .045); q([[0, 1.46], [.095, 1.6], [.1, 1.78], [.06, 1.84], [-.07, 1.84], [-.105, 1.76], [-.085, 1.58]], h, .06);
      q([[-.2, 1.79], [.2, 1.77], [.2, 1.82], [.115, 1.83], [.13, 2.12], [-.11, 2.14], [-.11, 1.84], [-.2, 1.84]], FARG.rock[0], .07); q([[.3, .78], [.33, .78], [.44, 0], [.42, 0]], FARG.dorr[1], .05);
    }
    q([[-.065, 1.735], [-.015, 1.725], [-.03, 1.76], [-.055, 1.765]], FARG.man[0], .072, 1); q([[.018, 1.725], [.065, 1.735], [.052, 1.768], [.025, 1.762]], FARG.man[0], .072, 1); q([[-.03, 1.592], [.035, 1.595], [.012, 1.62], [-.012, 1.618]], FARG.lapp[0], .072, 1); q([[-.004, 1.73], [.022, 1.66], [-.008, 1.655]], FARG.rock[1], .07, 1);
  };
  const FOLK = [[-1.35, -4.6, 1.04, 1], [1.55, -5.2, 1.06, 0], [.35, -8.6, 1, 1], [-2.7, -9.2, 1.05, 0], [2.9, -10.4, 1, 1], [-.9, -13, 1.02, 0], [1.4, -15, 1, 1], [-3.6, -15.5, 1, 1], [3.8, -17, 1, 0], [-1.6, -20, 1, 1], [.8, -23, 1, 0], [2.6, -27, 1, 1], [-2.8, -28, 1, 0], [-.4, -33, 1, 1], [1.9, -37, 1, 0], [3.7, -3.2, 1.03, 1], [-3.9, -2.4, 1.02, 0], [2.2, 4.8, 1, 0], [-2.6, 6, 1, 1]], IVAGEN = [...FOLK.map(f => [f[0], f[1], .7]), [-4.6, 15.5, 1.9], [1.2, 18, 1.9], [6.8, 15.2, 1.9]];
  for (const f of FOLK) manniska(...f);
  // Gatlyktor
  const lyktor = [];
  for (const [x, z] of [[-3.4, -6.8], [3.4, -13.5], [-3.4, -21], [3.4, -29], [-3.4, -38]]){ const v = (X, Y) => { const k = Y / 5; return [-Math.sign(x) * k * k * 2.1, k * .4, Math.sin(x + z) * k * .8]; }; f(new THREE.CylinderGeometry(.05, .09, 4.4, 6, 6).translate(x, 2.2, z), FARG.dorr[0], v, 1); f(flytta(new THREE.CylinderGeometry(.24, .13, .55, 4, 1), x, 4.65, z), FARG.lykta[0], v, 2); f(flytta(new THREE.ConeGeometry(.32, .26, 4), x, 5.06, z), FARG.dorr[0], v, 1); const o = v(x, 4.65); lyktor.push([x, 4.65, z + o[2] * .95, o[0], o[1]]); }
  await paus();

  /* ---- Material ---- */
  const uniforms = {uTid: {value: 0}, uKansla: {value: .85}};
  const himmel = `${GLSL_BRUS} uniform float uTid, uKansla;
    vec3 himmel(vec3 d){
      float a = atan(d.x, -d.z), y = d.y;
      vec3 v = mix(vec3(.80, .81, .80), vec3(.58, .64, .69), smoothstep(0., .8, y)); v = mix(v, vec3(.86, .86, .84), smoothstep(.45, .7, moln(d.xz / (y + .3) * 1.4)) * .7);
      float t = uTid * .05, b = y * 7.2 + 1.5 * sin(a * 2. + .4 + t * 1.3 + y * 2.) + 1.1 * sin(a * 3. - t + y * 5.) * y * 1.6 + 1.2 * moln(vec2(cos(a), sin(a)) * 1.5 + vec2(4., y * 3. - t * .3)), s = fract(b * .5), n = floor(b * .5), q = mod(n, 6.);
      float kant = smoothstep(.0, .10, s) * smoothstep(1., .90, s);
      vec3 k = q < 1. ? vec3(.96, .74, .16) : q < 2. ? vec3(.93, .36, .12) : q < 3. ? vec3(.80, .10, .16) : q < 4. ? vec3(.97, .56, .14) : q < 5. ? vec3(.14, .42, .52) : vec3(.10, .17, .46);
      float drag = brus(vec2(abs(a) * 5. + b * .7, b * 7.)); k = mix(k, k.gbr * .7 + k * .5, smoothstep(.62, .8, drag) * .45); k *= .80 + .36 * drag; k = mix(k * .42, k, .35 + .65 * kant);
      return mix(v, k, smoothstep(.12, .75, uKansla)); }`;
  const mat = new THREE.ShaderMaterial({glslVersion: THREE.GLSL3, uniforms, side: THREE.DoubleSide,
    vertexShader: `in vec3 vardag, kansla, vrid; in vec2 sort; out vec3 vV, vK, vP, vQ; out vec2 vS; uniform float uTid, uKansla;
      void main(){ vV = vardag; vK = kansla; vS = sort; vQ = position; float A = uKansla * (1. + .05 * sin(uTid * .7 + position.z * .3) * uKansla);
        vec3 p = position + vrid * A * 1.12; float h = max(position.y, 0.);
        if (sort.x > 6.5 && sort.x < 7.5) p.x += sin(uTid * .5 + position.z * 3.) * .04 * h * uKansla;
        p.x += A * (sin(h * .5 + position.z * .3 + uTid * .22) * .14 * h * .4 + sin(position.z * .13 + 1.) * 1.5 * smoothstep(6., 40., -position.z));
        vP = p; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,
    fragmentShader: `precision highp float; in vec3 vV, vK, vP, vQ; in vec2 vS; layout(location = 0) out vec4 ut; layout(location = 1) out vec4 kant; ${himmel}
      void main(){
        vec3 n = normalize(cross(dFdx(vP), dFdy(vP))), v = normalize(cameraPosition - vP); if (dot(n, v) < 0.) n = -n;
        float K = smoothstep(.05, .85, uKansla), sort = floor(vS.x + .5);
        vec2 u = abs(n.y) > .75 ? vQ.xz : abs(n.x) > abs(n.z) ? vec2(vQ.z, vQ.y) : vec2(vQ.x, vQ.y);
        // Vardagen: grått dagsljus
        vec3 gra = vV * (.62 + .30 * max(n.y, 0.) + .26 * max(dot(n, normalize(vec3(.35, .5, .6))), 0.));
        // Känslan: rena färger, breda drag och skuggor i motfärg
        float vi = vS.y * 6.28 + .6, st = brus(mat2(cos(vi), sin(vi), -sin(vi), cos(vi)) * u * vec2(1.1, 6.) + vS.y * 50.), st2 = brus(mat2(cos(vi), sin(vi), -sin(vi), cos(vi)) * u * vec2(2.6, 17.) + 9.);
        vec3 k = vK; float l = dot(n, normalize(vec3(-.5, .45, .55)));
        k = mix(k, k * vec3(.66, .40, .62) + vec3(.05, .02, .20), smoothstep(.25, -.25, l + (st - .5) * .9) * .72);
        k = mix(k, k * 1.25 + vec3(.13, .10, .02), smoothstep(.62, .78, st) * smoothstep(-.1, .5, l) * .9); k *= .78 + .30 * st + .16 * st2;
        if (sort == 8.) k = vK * mix(vec3(.42, .46, .62), mix(vec3(1.), vec3(1.5, 1.45, 1.2), smoothstep(.55, .95, l)), smoothstep(-.35, .35, l + (st - .5) * .5)) * (.86 + .24 * st);
        if (sort == 3. || sort == 5.){                                                        // gata och mark i kantiga fält
          vec2 c = u * (sort == 3. ? .55 : .20) + brus(u * .5) * .8, i = floor(c + .5 * vec2(brus(c * 1.3), brus(c * 1.3 + 7.))); float r = h21(i + 3.), s = brus(vec2(u.x * 2.4 + u.y * .5, u.y * .45));
          vec3 a = sort == 3. ? (r < .3 ? vec3(.90, .46, .56) : r < .55 ? vec3(.46, .34, .68) : r < .8 ? vec3(.24, .46, .76) : vec3(.96, .72, .52)) : (r < .3 ? vK : r < .5 ? vec3(.92, .30, .18) : r < .75 ? vec3(.24, .58, .34) : vec3(.97, .60, .16));
          k = mix(a, a * .62, smoothstep(.45, .7, s)); k *= .84 + .3 * st2; gra *= .90 + .16 * h21(floor(u * 3.2)); }
        if (sort == 2.){ k = vK * (.94 + .16 * st); gra = vV * .92; }
        vec3 c = mix(gra, k, K); float d = length(cameraPosition - vP); c = mix(c, himmel(vec3(-v.x, max(-v.y, .02), -v.z)), (1. - exp(-d * mix(.013, .0028, K))) * .8);
        ut = vec4(c, 1.); kant = vec4(n.xy * .5 + .5, vS.y, clamp(d / 90., 0., 1.)); }`});
  const mesh = new THREE.Mesh(slaIhop(delar, {vardag: 3, kansla: 3, vrid: 3, sort: 2}), mat); mesh.frustumCulled = false; scen.add(mesh);
  const kupol = new THREE.Mesh(new THREE.SphereGeometry(200, 40, 24), new THREE.ShaderMaterial({glslVersion: THREE.GLSL3, uniforms, side: THREE.BackSide, depthWrite: false,
    vertexShader: 'out vec3 v; void main(){ v = position; gl_Position = projectionMatrix * viewMatrix * vec4(position + cameraPosition, 1.); }',
    fragmentShader: `precision highp float; in vec3 v; layout(location = 0) out vec4 ut; layout(location = 1) out vec4 kant; ${himmel} void main(){ ut = vec4(himmel(normalize(v)), 1.); kant = vec4(.5, .5, 0., 1.); }`}));
  kupol.frustumCulled = false; kupol.renderOrder = -5; scen.add(kupol);
  // Lyktornas vassa strålar
  { const p = [], c = []; for (const [x, y, z, ox, oy] of lyktor) for (let i = 0; i < 15; i++){ const a = i / 15 * 6.283 + rnd() * .3, l = 1.1 + rnd() * 1.9, w = .07 + rnd() * .06; p.push(x, y, z, x + Math.cos(a - w) * l, y + Math.sin(a - w) * l, z, x + Math.cos(a + w) * l, y + Math.sin(a + w) * l, z); for (let j = 0; j < 3; j++) c.push(ox, oy, j ? 0 : 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('d', new THREE.Float32BufferAttribute(c, 3));
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({glslVersion: THREE.GLSL3, uniforms, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, vertexShader: 'in vec3 d; out float v; uniform float uKansla, uTid; void main(){ v = d.z; vec3 p = position; p.xy += d.xy * uKansla * 1.12; p.x += uKansla * sin(position.z * .13 + 1.) * 1.5 * smoothstep(6., 40., -position.z); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }', fragmentShader: 'precision highp float; in float v; uniform float uKansla; layout(location = 0) out vec4 ut; layout(location = 1) out vec4 kant; void main(){ ut = vec4(1., .93, .42, (.25 + .75 * v) * smoothstep(.2, .9, uKansla) * .85); kant = vec4(0.); }'})); m.frustumCulled = false; m.renderOrder = 5; scen.add(m); }

  let mal, B = 0, H = 0;
  const slut = new Pass(`varying vec2 vUv; uniform sampler2D t, tK; uniform vec2 uStl; uniform float uKansla, uDpr; ${GLSL_BRUS}
    void main(){ vec2 px = uDpr / uStl, p = vUv * uStl / uDpr; float K = smoothstep(.02, .85, uKansla);
      vec2 g = (vec2(brus(p * .11), brus(p * .11 + 40.)) - .5) * (1.2 + 3.4 * K) + (vec2(brus(p * .5), brus(p * .5 + 40.)) - .5) * 1.6 * K; vec2 u = vUv + g * px;
      vec3 c = texture2D(t, u).rgb; vec4 o = texture2D(tK, u); float e = 0., w = (.7 + 1.35 * K) * (.55 + .9 * brus(p * .045 + 3.));
      for (int i = 0; i < 8; i++){ float a = float(i) * .7854; vec4 q = texture2D(tK, u + vec2(cos(a), sin(a)) * w * px); float dd = abs(q.a - o.a) / max(.004, min(q.a, o.a)); e = max(e, max(step(.01, abs(q.b - o.b)) * smoothstep(.75, .2, o.a), max(smoothstep(.35, .7, length(q.xy - o.xy)) * smoothstep(.5, .1, o.a), smoothstep(.10, .3, dd)))); }
      vec3 linje = mix(vec3(.24, .23, .24), vec3(.035, .03, .09), K); c = mix(c, linje, e * mix(.42, .94, K));
      c *= 1. + (.10 * (brus(p * vec2(.6, .14)) - .5) + .05 * (h21(floor(p)) - .5)) * K; vec2 q = vUv - .5; c *= 1. - dot(q, q) * .35;
      gl_FragColor = vec4(c, 1.); }`, {t: {value: null}, tK: {value: null}, uStl: {value: new THREE.Vector2()}, uKansla: uniforms.uKansla, uDpr: {value: 1}});
  return {
    scen, ogon: OGA, start: {x: 0, z: .6, gir: 0, lut: .085, fov: 62},
    hojd: (x, z) => z > 9 ? Math.max(0, kulle(x, z)) : 0,
    hall(p){ if (p.z < 8.5) p.x = klamp(p.x, -3, 3); p.z = klamp(p.z, -14, 12.5); p.x = klamp(p.x, -8, 8); knuffa(p, IVAGEN); },
    uppdatera(t){ uniforms.uTid.value = t; },
    andraStorlek(b, h){ if (b === B && h === H) return; B = b; H = h; mal?.dispose(); mal = yta2d(b, h, {depthBuffer: true, count: 2}); for (const x of mal.textures) x.minFilter = x.magFilter = THREE.LinearFilter; slut.uniforms.uStl.value.set(b, h); slut.uniforms.uDpr.value = Math.max(1, h / 900); },
    rita(r, kamera){ r.setRenderTarget(mal); r.clear(); r.render(scen, kamera); r.setRenderTarget(null); slut.uniforms.t.value = mal.textures[0]; slut.uniforms.tK.value = mal.textures[1]; slut.rita(r); },
    reglage: [{typ: 'skala', id: 'kansla', min: 0, max: 1.25, steg: .002, varde: .85, vid: v => uniforms.uKansla.value = v}],
    punkter: [{id: 'brucke', pos: new THREE.Vector3(1.3, 7.6, -34)}, {id: 'reiter', pos: new THREE.Vector3(1.5, 6.6, 18)}],
    rensa(){ stada(scen); mal?.dispose(); slut.rensa(); },
  };
}
