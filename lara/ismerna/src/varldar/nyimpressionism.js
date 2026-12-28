// Nyimpressionism: en söndag i parken där allt är prickar av ren färg.
import * as THREE from '../../three.module.min.js';
import {slump, brus, moln, mjuk, klamp, blanda, slaIhop, flytta, rgb, stada, knuffa} from '../verktyg.js';
import {palett, Raster, spridUt, riktningar, Prickar, iSkugga} from '../maleri.js';
import {skyltbild} from '../illustration.js';
import {dam, herre, sittande, hund, lovtrad, segelbat, hus, krona, lada, lem, klot, stall, yta, skrov, dubbel} from '../former.js';

// Varje yta har två listor med rena färger: en för solljus och en för skugga.
// Skuggan är aldrig svart, utan blå och violett med stänk av motfärgen.
const F = {
  gras:   {ljus: [['#b4cb45', 34], ['#f6dc55', 26], ['#79b548', 17], ['#f3a848', 9], ['#f3f2ac', 9], ['#58a08c', 5]], skugga: [['#2c7254', 30], ['#2a5796', 24], ['#574a9c', 15], ['#4a9a58', 14], ['#153f66', 11], ['#dd8a42', 6]]},
  stig:   {ljus: [['#f7dfae', 36], ['#f3bd84', 24], ['#fbf3dc', 16], ['#e79a72', 10], ['#c7b2dc', 9], ['#9cc3da', 5]], skugga: [['#8d80b8', 34], ['#6b8dc0', 24], ['#c79a8e', 18], ['#4f5a9c', 14], ['#e0a878', 10]]},
  vatten: {ljus: [['#6fb0e2', 32], ['#a9d6ef', 25], ['#f2f6f2', 13], ['#4a86cc', 14], ['#a99bd8', 7], ['#f7e3a4', 9]], skugga: [['#3568ae', 34], ['#4e8ccb', 22], ['#2f8c86', 16], ['#5a4d9e', 16], ['#8fc4d8', 12]]},
  lov:    {ljus: [['#93c23f', 32], ['#f4d64a', 23], ['#5aa547', 20], ['#cfe072', 12], ['#f2a441', 7], ['#3f8f86', 6]], skugga: [['#1f6350', 32], ['#264d8c', 24], ['#3f8450', 17], ['#53408f', 14], ['#12395c', 9], ['#d6793d', 4]]},
  stam:   {ljus: [['#d98b52', 34], ['#eab274', 22], ['#8d6fa8', 18], ['#b56046', 16], ['#5f8fb0', 10]], skugga: [['#4b3a78', 32], ['#6e4458', 26], ['#2f5277', 22], ['#a8603f', 12], ['#2e6a5c', 8]]},
  strand: {ljus: [['#f1d79a', 34], ['#e6b679', 26], ['#b9c566', 20], ['#c5a7cf', 12], ['#fff1cf', 8]], skugga: [['#7d78b2', 34], ['#4c7e8e', 26], ['#a88a94', 22], ['#3f5f95', 18]]},
  fjarran:{ljus: [['#a6c88a', 30], ['#d9dd8e', 22], ['#8fbcc0', 20], ['#b8aedd', 16], ['#f4d19a', 12]], skugga: [['#6f9fb4', 32], ['#8a84c4', 28], ['#6fae93', 22], ['#5a78b4', 18]]},
  vagg:   {ljus: [['#fff3d6', 42], ['#fbd9ae', 22], ['#fffdf2', 18], ['#c9bfe6', 10], ['#a8d3e8', 8]], skugga: [['#a9a4d6', 40], ['#8fb4da', 26], ['#d9b9c0', 20], ['#7f86c2', 14]]},
  tak:    {ljus: [['#ec7a4c', 40], ['#f4a262', 26], ['#d4543f', 20], ['#a883c0', 14]], skugga: [['#8a4a80', 40], ['#b5504c', 30], ['#4f569e', 30]]},
  fonster:{ljus: [['#5a78b4', 60], ['#8a84c4', 40]], skugga: [['#4f569e', 60], ['#3a5a8c', 40]]},
  hud:    {ljus: [['#f8cfa4', 46], ['#f5a886', 26], ['#fff0d2', 14], ['#d6a2bf', 14]], skugga: [['#c58a94', 40], ['#8a78b4', 32], ['#e09a78', 28]]},
  har:    {ljus: [['#9a5a3a', 46], ['#5a3a6e', 28], ['#d08a4c', 26]], skugga: [['#3e2a5a', 48], ['#5c3a44', 30], ['#27446a', 22]]},
  kapp:   {ljus: [['#a8683f', 60], ['#6a4a86', 40]], skugga: [['#4a386e', 60], ['#6e4050', 40]]},
  segel:  {ljus: [['#fffaf0', 52], ['#fde6b8', 24], ['#f7c9b4', 12], ['#c4dcf0', 12]], skugga: [['#b5b9e4', 46], ['#dcd8ee', 26], ['#f0c4ae', 16], ['#94bfe0', 12]]},
  svart:  {ljus: [['#3d4a86', 36], ['#6a4a8c', 26], ['#2c5a7c', 20], ['#c0704a', 18]], skugga: [['#1d2452', 40], ['#35275c', 28], ['#173f5a', 20], ['#6a3a52', 12]]},
  hund:   {ljus: [['#8a5a46', 40], ['#4a4a86', 34], ['#d0905c', 26]], skugga: [['#2c2850', 52], ['#4a3050', 28], ['#1f4a62', 20]]},
};
// Klädfärger: solljus och skugga för varje kulör
const TYG = {
  rod:   {ljus: [['#f0563c', 42], ['#f78f4c', 24], ['#d83262', 20], ['#fbd07c', 14]], skugga: [['#a02a58', 40], ['#6a2f84', 28], ['#cf4a3a', 20], ['#2f4a90', 12]]},
  bla:   {ljus: [['#4c86d6', 40], ['#8fc0ee', 28], ['#6a5ec0', 18], ['#f6dca0', 14]], skugga: [['#2a4696', 42], ['#4a3a94', 30], ['#1f6a8a', 18], ['#d08048', 10]]},
  lila:  {ljus: [['#a678cc', 40], ['#d3a6dc', 26], ['#7a5ab8', 20], ['#f7d58c', 14]], skugga: [['#5a3a94', 42], ['#3a3a86', 28], ['#8a4486', 20], ['#c99a3c', 10]]},
  gul:   {ljus: [['#fbd84a', 44], ['#fdf0a4', 24], ['#f5a83c', 22], ['#b8a4dc', 10]], skugga: [['#c98a4a', 34], ['#8a6aa8', 32], ['#5f8a78', 20], ['#e8b04a', 14]]},
  rosa:  {ljus: [['#f6a0a8', 40], ['#fdd2c4', 28], ['#ee7a86', 18], ['#fff2d8', 14]], skugga: [['#b0629c', 40], ['#8a64b8', 30], ['#d8808a', 18], ['#5a82b8', 12]]},
  vit:   {ljus: [['#fffdf4', 50], ['#fdebbe', 22], ['#c6dcf2', 16], ['#f8c8c0', 12]], skugga: [['#a8b0e0', 42], ['#c8c4ea', 28], ['#8ab6dc', 18], ['#eab49c', 12]]},
  gron:  {ljus: [['#6cb05a', 40], ['#b9d868', 26], ['#3f8f86', 20], ['#f6c858', 14]], skugga: [['#1f6a5a', 42], ['#2a4c8a', 30], ['#4a8a50', 18], ['#8a4a78', 10]]},
  svart: F.svart, brun: F.stam,
};
for (const g of [F, TYG]) for (const k in g) if (Array.isArray(g[k].ljus)) g[k] = {ljus: palett(g[k].ljus), skugga: palett(g[k].skugga)};
TYG.svart = F.svart; TYG.brun = F.stam;

const DUK = rgb('#f3ead6');                                 // den vita grunderingen under prickarna
const OGA = 1.65;
const SOL = (() => { const v = [-.70, .66, -.24], l = Math.hypot(...v); return v.map(x => x / l); })();

const strand = z => z > -26 ? -7.4 + Math.sin(z * .11) * .7 : -7.4 + Math.sin(z * .11) * .7 + ((-z - 26) / 26) ** 2 * 13;
const land = (x, z) => x - strand(z);                       // över noll: gräs, under noll: vatten
const hojd = (x, z) => { const l = land(x, z); return l > 0 ? mjuk(0, 2.4, l) * .32 - .32 + moln(x * .12, z * .12) * .25 * mjuk(1, 6, l) : -.45; };
const VATTEN = -.42;
const stig = (x, z) => Math.abs(x - 6.2 - Math.sin(z * .09) * 2.2 - Math.max(0, z) * .15) - 1.25;   // grusgången

export async function bygg({kvalitet, paus}){
  const rnd = slump(1886), scen = new THREE.Scene(), mitt = new THREE.Vector3(0, OGA, 0);
  const R = .0036 / Math.sqrt(kvalitet), TAT = 1.75 / (Math.PI * R * R), raster = new Raster(R * 1.42);
  scen.background = new THREE.Color().setRGB(...DUK);

  /* ---- Allt som står i parken ---- */
  const delar = [], skuggare = [], ivagen = [];
  const till = (lista, mapp = {}) => { for (const d of lista) delar.push({geo: d.geo, f: mapp[d.sort] || F[d.sort] || F.lov}); };
  const figur = (typ, x, z, ry, kladsel = {}, s = 1, val) => {
    const y = hojd(x, z); till(stall(typ(val), x, y, z, ry, s), kladsel); ivagen.push([x, z, .75]);
    skuggare.push(typ === hund ? [x, y + .3, z, .4, .3, .2] : typ === sittande ? [x, y + .4, z, .45, .5, .4] : [x, y + .85 * s, z, .36 * s, .95 * s, .36 * s]);
    if (typ === dam && (!val || val.parasoll !== false)) skuggare.push([x + Math.cos(ry) * .19, y + 1.98 * s, z - Math.sin(ry) * .19, .6 * s, .2 * s, .6 * s]);
  };
  const D = (kjol, liv, parasoll, hatt = 'gul') => ({kjol: TYG[kjol], liv: TYG[liv], parasoll: TYG[parasoll], hatt: TYG[hatt], blomma: TYG.rod});
  const H = (rock, byxor, hatt = 'svart') => ({rock: TYG[rock], byxor: TYG[byxor], hatt: TYG[hatt]});

  // Förgrunden: ett par på promenad, två som sitter i skuggan och en hund
  figur(dam, 2.55, -5.6, Math.PI, D('lila', 'bla', 'rod', 'rosa'));
  figur(herre, 3.5, -5.2, Math.PI, H('svart', 'brun'));
  figur(hund, 1.15, -5.0, Math.PI, {});
  figur(sittande, -2.6, -6.0, .25, {kjol: TYG.bla, liv: TYG.rod, hatt: TYG.gul});
  figur(sittande, -3.6, -7.4, -.5, {kjol: TYG.vit, liv: TYG.lila, hatt: TYG.vit});
  // Mellangrunden i solen
  figur(dam, .5, -12.5, -1.4, D('vit', 'rosa', 'vit', 'rod')); figur(dam, 1.15, -12.8, -1.5, D('vit', 'vit', 'vit', 'gul'), .62, {parasoll: false, turnyr: false});
  figur(dam, -3.6, -14, .1, D('rod', 'rod', 'gul')); figur(herre, 4.6, -15.5, 2.9, H('gul', 'vit', 'gul'), 1, {hatt: 'platt'});
  figur(sittande, 2.7, -11, 2.6, {kjol: TYG.gron, liv: TYG.vit, hatt: TYG.rod}); figur(sittande, 5.2, -13, .4, {kjol: TYG.rosa, liv: TYG.lila, hatt: TYG.gul});
  figur(dam, -5.9, -11, Math.PI, D('gul', 'svart', 'gron', 'svart'), 1, {parasoll: false});
  till([{sort: 'kapp', geo: lem([-6.15, hojd(-6, -11) + 1.15, -10.9], [-8.6, 2.2, -11.2], .014, .008, 5)}]);
  figur(herre, -1.6, -20, 0, H('bla', 'svart')); figur(dam, -.7, -20.3, 0, D('rosa', 'gron', 'lila', 'vit'));
  figur(dam, 3.1, -22, Math.PI, D('bla', 'bla', 'gul', 'rod')); figur(dam, 6.6, -25, .3, D('gron', 'svart', 'rod')); figur(herre, 7.5, -25.3, .3, H('svart', 'lila'));
  figur(dam, .6, -29, 0, D('lila', 'lila', 'vit')); figur(herre, -3.4, -27, 1.1, H('brun', 'bla', 'gul'), 1, {hatt: 'platt'}); figur(dam, 4.4, -34, 2.8, D('rod', 'svart', 'bla'));
  figur(sittande, -4.6, -21.5, .8, {kjol: TYG.lila, liv: TYG.gul, hatt: TYG.rod}); figur(sittande, 9.6, -20, 3, {kjol: TYG.svart, liv: TYG.rod, hatt: TYG.gul});
  for (let i = 0; i < 9; i++){ const z = -36 - rnd() * 16, x = strand(z) + 4 + rnd() * 14, t = rnd() > .45 ? dam : herre, k = ['rod', 'bla', 'gul', 'lila', 'vit', 'rosa', 'gron']; const v = () => k[rnd() * k.length | 0]; figur(t, x, z, rnd() * 6.28, t === dam ? D(v(), v(), v()) : H(rnd() > .5 ? 'svart' : 'brun', 'svart')); }
  await paus();
  // Till höger och bakom besökaren
  figur(dam, 8.4, -1.6, 1.4, D('rosa', 'rod', 'vit')); figur(herre, 9.2, -1.1, 1.4, H('svart', 'svart')); figur(dam, 6.6, 6.2, -1.7, D('bla', 'vit', 'gul'));
  figur(sittande, -3.2, 5.4, -.6, {kjol: TYG.gul, liv: TYG.gron, hatt: TYG.vit}); figur(sittande, -1.9, 6.6, 2.2, {kjol: TYG.rod, liv: TYG.svart, hatt: TYG.gul}); figur(hund, -.9, 5.2, 2.4, {});
  figur(herre, 5.6, 14, -1.5, H('brun', 'gul')); figur(dam, 4.7, 14.3, -1.6, D('lila', 'rosa', 'rod')); figur(dam, -5, 13, 2.8, D('vit', 'bla', 'rosa')); figur(dam, 12.5, 7, .2, D('gron', 'gul', 'lila'));

  const trad = (x, z, h, val) => { const t = lovtrad(x, hojd(x, z), z, h, rnd, val); skuggare.push(...t.kron); till(t); ivagen.push([x, z, .8]); };
  // Trädet som ger skugga där man står, och en allé bort till höger
  trad(-5.6, 1.6, 10.5, {r: 3.5, klumpar: 6}); trad(-6.2, -4.6, 8.6, {r: 2.5}); trad(2.6, 7.4, 10, {r: 3.2, klumpar: 6});
  for (const [x, z, h] of [[8.4, -7.6, 9.5], [10.8, -12.4, 9], [9.6, -17.4, 9.5], [13.4, -23, 10], [11.6, -30, 10], [17, -9, 11], [18, -17, 10], [20, -28, 11], [15, -38, 10], [12.6, 1.5, 10], [15.6, 9, 11], [10, 13.5, 10], [-3.6, 17, 10.5], [3.6, 20, 11], [-6, 25, 10], [10, 24, 11], [18, 18, 11], [22, 3, 11], [25, -8, 12], [24, -20, 12], [22, 28, 11], [0, 31, 11], [27, 13, 12]]){ trad(x, z, h); await paus(); }
  await paus();
  // En musikpaviljong bakom besökaren
  { const px = -1, pz = 23, y = hojd(px, pz); const p = [{sort: 'vagg', geo: flytta(new THREE.CylinderGeometry(3, 3.1, .8, 10), px, y + .4, pz)}, {sort: 'tak', geo: flytta(new THREE.ConeGeometry(3.7, 1.7, 10), px, y + 5, pz)}, {sort: 'hatt', geo: klot(px, y + 6, pz, .22)}];
    for (let i = 0; i < 10; i++){ const a = i / 10 * 6.283; p.push({sort: 'vagg', geo: lem([px + Math.cos(a) * 2.8, y + .8, pz + Math.sin(a) * 2.8], [px + Math.cos(a) * 2.8, y + 4.2, pz + Math.sin(a) * 2.8], .09)}); } till(p, {hatt: TYG.gul}); }

  // Andra stranden: träd, hus och en fabrik i diset
  for (let i = 0; i < 46; i++){ const a = .34 + i / 45 * 2.75 + rnd() * .04, d = 52 + rnd() * 26, h = 5 + rnd() * 4; delar.push({geo: krona(Math.sin(a) * d, h * .55, -Math.cos(a) * d, 4.5 + rnd() * 3, h, 4.5 + rnd() * 3, rnd() * 99, .24, 12, 9), f: rnd() > .4 ? F.fjarran : F.lov}); }
  const bort = (u) => { const a = blanda(-2.62, .42, u), r = 92 + Math.sin(u * 9) * 9; return [Math.sin(a) * r, -Math.cos(a) * r]; };
  for (let i = 0; i < 74; i++){ const [x, z] = bort(i / 73 * .98 + rnd() * .01), h = 5 + rnd() * 6; delar.push({geo: krona(x, h * .35 - .5, z, 4 + rnd() * 4, h, 4 + rnd() * 3, rnd() * 99, .22, 12, 9), f: F.fjarran}); }
  delar.push({geo: yta(60, 1, (u, v) => { const [x, z] = bort(u); return [x * (1 - .06 * v), -.5 + (1 - v) * 1.7, z * (1 - .06 * v)]; }), f: F.strand});
  for (const [u, b, h] of [[.30, 9, 5], [.36, 7, 7], [.40, 10, 5], [.47, 8, 6], [.55, 7, 5], [.60, 11, 6], [.66, 7, 5], [.22, 8, 6], [.15, 10, 5], [.73, 9, 6]]){ const [x, z] = bort(u); till(hus(x * .955, 0, z * .955, b, h, 6, -Math.atan2(x, -z), {fonster: 3})); }
  { const [x, z] = bort(.505); till([{sort: 'stam', geo: lem([x * .97, 0, z * .97], [x * .97, 17, z * .97], 1, .7)}, {sort: 'stam', geo: lem([x * .97 + 6, 0, z * .97], [x * .97 + 6, 14, z * .97], .9, .6)}]); }

  /* ---- Prickarna ---- */
  const prickar = new Prickar();
  const strooss = (geo, f, ut, egen = .12) => {
    const gg = geo.index ? geo.toNonIndexed() : geo, ludd = f === F.lov ? .55 : f === F.fjarran ? 1.3 : 0;
    spridUt(gg, {tathet: TAT, mitt, rnd, raster}, (p, n, d) => {
      if (ludd){ const k = ludd * rnd() ** 2.2; p = [p[0] + n[0] * k, p[1] + n[1] * k, p[2] + n[2] * k]; }   // löv sticker ut
      let l = n[0] * SOL[0] + n[1] * SOL[1] + n[2] * SOL[2] + (rnd() - .5) * .42 - egen;
      if (l > 0 && f !== F.fjarran && d < 70 && rnd() > .12 && iSkugga(p, SOL, ut.skuggare || [])) l = -1;
      const lista = l > 0 ? f.ljus : f.skugga;
      ut.lagg(p, lista.val(rnd()), R * d * (.88 + rnd() * .3));
    });
    // Grunden under prickarna: medelfärgen, ljusad av duken
    if (ludd){ const q = gg.attributes.position.array, o = gg.attributes.normal.array; for (let i = 0; i < q.length; i++) q[i] -= o[i] * ludd * .4; }
    const m = gg.attributes.position.count, F3 = new Float32Array(m * 3), a = gg.attributes.normal.array;
    for (let i = 0; i < m; i++){ const l = mjuk(-.15, .3, a[i * 3] * SOL[0] + a[i * 3 + 1] * SOL[1] + a[i * 3 + 2] * SOL[2]); for (let k = 0; k < 3; k++) F3[i * 3 + k] = blanda(DUK[k], blanda(f.skugga.medel[k], f.ljus.medel[k], l), .72); }
    return {geo: gg, farg: F3};
  };
  const grund = [];
  let i = 0;
  const nara = skuggare.filter(s => s[3] > 1);              // trädkronorna skuggar också figurerna
  for (const d of delar){ prickar.skuggare = nara; grund.push(strooss(d.geo, d.f, prickar)); if (++i % 3 === 0) await paus(); }

  // Marken och vattnet: prickar jämnt fördelade sett från ögat
  const antalMark = Math.round(2.25 / (Math.PI * R * R) * Math.PI);
  let n = 0;
  const mark = [];
  riktningar(antalMark * 2, .8, rnd, (x, y, z) => { if (y < -.0035) mark.push([x, y, z]); });
  await paus();
  for (const [x, y, z] of mark){
    if (++n % 5000 === 0) await paus();
    let t = OGA / -y, px = x * t, pz = z * t, d = t;
    if (d < 1.2 || d > 170) continue;
    let py, f;
    const l = land(px, pz) + (rnd() - .5) * .3;
    if (l > 0){
      py = hojd(px, pz); t = (OGA - py) / -y; px = x * t; pz = z * t; d = t;
      f = stig(px, pz) + (rnd() - .5) * .5 < 0 ? F.stig : l < .75 ? F.strand : F.gras;
    } else { t = (OGA - VATTEN) / -y; px = x * t; pz = z * t; d = t; py = VATTEN; f = F.vatten; if (px * px + pz * pz > 90 * 90) continue; }
    let ljus;
    if (f === F.vatten){
      // Solstänk och mörkare speglingar närmast stränderna
      const glans = Math.max(0, 1 - Math.abs(Math.atan2(px, -pz) + 1.24) * 1.7), v = moln(px * .35, pz * 1.5);
      ljus = v + glans * .3 + (rnd() - .5) * .5 - mjuk(-3, 0, land(px, pz)) * .3 - mjuk(62, 88, Math.hypot(px, pz)) * .25 > .42;
      if (glans > .4 && rnd() < glans * .38){ prickar.lagg([px, py, pz], rnd() > .4 ? rgb('#fff4c8') : rgb('#f8cf7a'), R * d * (.9 + rnd() * .4), 1); continue; }
    } else ljus = !(iSkugga([px, py + .02, pz], SOL, skuggare) && rnd() > .07);
    prickar.lagg([px, py, pz], (ljus ? f.ljus : f.skugga).val(rnd()), R * d * (.9 + rnd() * .32), f === F.vatten ? 1 : 0);
  }

  // Himlen: varm vid horisonten, blå uppåt, och lugna moln
  const H1 = palett([['#fdeebc', 38], ['#fbd6bc', 24], ['#e2eef2', 18], ['#cfc4e6', 12], ['#fbe08a', 8]]), H2 = palett([['#a9d4ef', 36], ['#dcedf2', 22], ['#fbf3d4', 18], ['#8abfe8', 14], ['#c5bce6', 10]]), H3 = palett([['#6aa9e2', 38], ['#97c9ee', 28], ['#4c8bd4', 16], ['#c9e2f0', 10], ['#9a8fd6', 8]]);
  const M1 = palett([['#fffdf4', 52], ['#fdecc4', 24], ['#fbd7c8', 14], ['#d7e6f4', 10]]), M2 = palett([['#c6c6ea', 40], ['#dcd2ea', 26], ['#f2cdbf', 20], ['#a8cbe8', 14]]);
  const RH = R * 1.34, HR = 240;
  const himmel = [];
  riktningar(Math.round(4 * 1.16 / (RH * RH)), .8, rnd, (x, y, z) => { if (y > -.03) himmel.push([x, y, z]); });
  n = 0;
  for (const [x, y, z] of himmel){
    if (++n % 5000 === 0) await paus();
    const e = klamp(y + (rnd() - .5) * .22, 0, 1), m = moln(x * 2.6 + 4, y * 7.5, z * 2.6) + (rnd() - .5) * .07;
    let p = e < .13 ? H1 : e < .42 ? H2 : H3;
    if (m > .57 && y > .05 && y < .72) p = m > .6 + (rnd() - .5) * .06 && moln(x * 2.6 + 4, y * 7.5 + .28, z * 2.6) < .575 ? M1 : m > .63 ? M2 : M1;
    prickar.lagg([x * HR, y * HR + OGA, z * HR], p.val(rnd()), RH * HR * (.92 + rnd() * .3));
  }
  await paus();

  /* ---- Allt samlas i scenen ---- */
  const uniforms = {uTid: {value: 0}, uStorlek: {value: 1}, uSkala: {value: 1000}};
  const grundton = {value: 1};                                // 1: grunden syns, 0: bara vit duk
  const enkel = new THREE.ShaderMaterial({
    uniforms: {uGrund: grundton},
    vertexShader: 'attribute vec3 farg; varying vec3 v; void main(){ v = farg; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `uniform float uGrund; varying vec3 v; void main(){ gl_FragColor = vec4(mix(vec3(${DUK}), v, uGrund), 1.); }`, side: THREE.DoubleSide,
  });
  const enkelMark = enkel.clone(); enkelMark.uniforms = {uGrund: grundton}; enkelMark.depthWrite = false;
  const bakgrund = new THREE.Mesh(slaIhop(grund, {farg: 3}), enkel); scen.add(bakgrund);

  // Marken och himlen under prickarna. De ritas först och skymmer ingenting.
  const markGeo = yta(96, 56, (u, v) => { const a = u * 6.2832, r = .4 * Math.pow(420, v); return [Math.sin(a) * r, 0, -Math.cos(a) * r]; }).toNonIndexed();
  { const p = markGeo.attributes.position, f = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++){ const x = p.getX(i), z = p.getZ(i), l = land(x, z), s = l > 0 && iSkugga([x, .02, z], SOL, nara), q = l > 0 ? (stig(x, z) < 0 ? F.stig : F.gras) : F.vatten, m = (s ? q.skugga : q.ljus).medel; p.setY(i, l > 0 ? hojd(x, z) : VATTEN); for (let k = 0; k < 3; k++) f[i * 3 + k] = blanda(DUK[k], m[k], .74); }
    markGeo.setAttribute('farg', new THREE.BufferAttribute(f, 3)); }
  const mark2 = new THREE.Mesh(markGeo, enkelMark); mark2.renderOrder = -2; scen.add(mark2);
  const kupol = new THREE.Mesh(new THREE.SphereGeometry(300, 32, 24), new THREE.ShaderMaterial({side: THREE.BackSide, depthWrite: false, uniforms: {uGrund: grundton},
    vertexShader: 'varying vec3 v; void main(){ v = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `uniform float uGrund; varying vec3 v; void main(){ vec3 c = mix(vec3(${H1.medel}), vec3(${H2.medel}), smoothstep(.02, .22, v.y)); c = mix(c, vec3(${H3.medel}), smoothstep(.3, .7, v.y)); gl_FragColor = vec4(mix(vec3(${DUK}), c, .8 * uGrund), 1.); }`}));
  kupol.renderOrder = -3; scen.add(kupol);
  const antal = prickar.pos.length / 3;
  scen.add(prickar.mesh(uniforms, `if (ror > .5){ p.x += sin(uTid * .35 + p.z * 1.7) * .012 * length(p.xz); }`));

  // Segelbåtarna glider, så de har egna prickar
  const batar = [];
  for (const [x, z, s, v, seg] of [[-19, -30, 1.15, .32, 'vit'], [-34, -44, 1.5, -.22, 'gul'], [-13, -58, 1.3, .18, 'vit'], [-30, -16, 1.2, -.26, 'rosa'], [4, -76, 1.4, .24, 'vit'], [-46, 8, 1.5, .2, 'vit'], [-26, 24, 1.2, -.3, 'gul']]){
    const g = new THREE.Group(), pr = new Prickar(), gr = [], lok = new THREE.Vector3(-x, OGA - VATTEN, -z);
    for (const d of stall(segelbat(s), 0, 0, 0, v > 0 ? 0 : Math.PI)){
      const f = d.sort === 'segel' || d.sort === 'segel2' ? (seg === 'vit' ? F.segel : TYG[seg]) : d.sort === 'mast' ? F.stam : TYG.brun, gg = d.geo.index ? d.geo.toNonIndexed() : d.geo;
      spridUt(gg, {tathet: TAT, mitt: lok, rnd, raster}, (p, n, dd) => { const l = n[0] * SOL[0] + n[1] * SOL[1] + n[2] * SOL[2] + (rnd() - .5) * .4; pr.lagg(p, (l > 0 ? f.ljus : f.skugga).val(rnd()), R * dd * (.86 + rnd() * .3)); });
      gr.push({geo: gg, farg: f.ljus.medel.map((q, k) => blanda(DUK[k], q, .7))});
    }
    // Spegelbilden: varje höjd på seglet hamnar en bit närmare betraktaren på vattnet
    const D0 = Math.hypot(x, z), ux = -x / D0, uz = -z / D0, oga = OGA - VATTEN;
    for (let i = 0; i < 900 * kvalitet; i++){
      const h = rnd() ** 1.3 * 5 * s, k = oga / (oga + h), w = (h < .5 * s ? 2.1 : 1.9 * (1 - h / (5.2 * s))) * s, t = (rnd() - .5) * 2 * w * k + (rnd() - .5) * .4;
      const f = h < .5 * s ? TYG.brun : seg === 'vit' ? F.segel : TYG[seg];
      pr.lagg([ux * D0 * (1 - k) + t * -uz, .01, uz * D0 * (1 - k) + t * ux], rnd() < .34 ? F.vatten.ljus.val(rnd()) : f.skugga.val(rnd()), R * D0 * k * (.9 + rnd() * .3), 1);
    }
    g.add(new THREE.Mesh(slaIhop(gr, {farg: 3}), enkel), pr.mesh(uniforms)); g.position.set(x, VATTEN, z); scen.add(g); batar.push({g, x, v});
  }

  // Skylten om pointillism. Den reser sig först när man har klivit in, så den syns inte på tavlan i salen.
  await paus();
  const SX = -.52, SZ = -3.1, sy = hojd(SX, SZ), skylt = new THREE.Group(), sU = {uTid: uniforms.uTid, uStorlek: {value: 0}, uSkala: uniforms.uSkala}, sP = new Prickar(), sG = [], lokal = new THREE.Vector3(0, OGA - sy, Math.hypot(SX, SZ));
  for (const g of [lem([-.46, 0, .1], [-.2, 1.93, -.06], .026, .02), lem([.46, 0, .1], [.2, 1.93, -.06], .026, .02), lem([0, 0, -.62], [0, 1.9, -.08], .024, .02), lada(0, .8, .1, 1.16, .05, .12), lada(0, 1.77, .045, 1.1, .05, .06)]){
    const gg = g.index ? g.toNonIndexed() : g; sG.push({geo: gg, farg: F.stam.skugga.medel});
    spridUt(gg, {tathet: TAT * 1.6, mitt: lokal, rnd, raster}, (p, n, d) => (Math.abs(p[0]) > .53 || p[1] < .84 || p[1] > 1.74) && sP.lagg(p, (n[0] * -.5 + n[1] * .7 + n[2] * .3 + (rnd() - .5) * .5 > .1 ? F.stam.ljus : F.stam.skugga).val(rnd()), R * .8 * d * (.9 + rnd() * .3)));
  }
  const bildyta = new THREE.CanvasTexture(skyltbild()); bildyta.anisotropy = 8;
  const tavla = new THREE.Mesh(new THREE.PlaneGeometry(1.1, .924), new THREE.MeshBasicMaterial({map: bildyta})); tavla.position.set(0, 1.285, .085);
  const baksida = new THREE.Mesh(lada(0, 1.285, .055, 1.12, .944, .05), new THREE.MeshBasicMaterial({color: 0x6e4a66}));
  skylt.add(new THREE.Mesh(slaIhop(sG, {farg: 3}), enkel), sP.mesh(sU), baksida, tavla); skylt.position.set(SX, sy, SZ); skylt.rotation.y = Math.atan2(-SX, -SZ); skylt.visible = false; scen.add(skylt); ivagen.push([SX, SZ, .8]);

  return {
    scen, antal,
    skylt: {mesh: tavla, id: 'pointillism'},
    punkter: [{id: 'pointillism', pos: new THREE.Vector3(SX, sy + 2.05, SZ), oppna: true}],
    start: {x: 0, z: 0, gir: .10, lut: .02, fov: 56},
    ogon: OGA,
    hojd: (x, z) => Math.max(hojd(x, z), -.4),
    hall(p){ const l = land(p.x, p.z); if (l < 1) p.x += 1 - l; const r = Math.hypot(p.x, p.z); if (r > 15){ p.x *= 15 / r; p.z *= 15 / r; } knuffa(p, ivagen); },
    uppdatera(t){ uniforms.uTid.value = t; const k = mjuk(1.3, 2.1, t); skylt.visible = k > .01; skylt.scale.setScalar(Math.max(.01, k)); sU.uStorlek.value = k * Math.min(1.4, uniforms.uStorlek.value); for (const b of batar) b.g.position.x = b.x + Math.sin(t * .02 * Math.sign(b.v)) * Math.abs(b.v) * 50; },
    andraStorlek(b, h, kamera){ uniforms.uSkala.value = h / (2 * Math.tan(kamera.fov * Math.PI / 360)); },
    reglage: [
      {typ: 'skala', id: 'prickar', min: .25, max: 3, steg: .01, varde: 1, vid: v => { uniforms.uStorlek.value = v; grundton.value = mjuk(.35, .9, v); }},
      {typ: 'kisa', id: 'kisa'},
      {typ: 'lupp', id: 'lupp'},
    ],
    rensa(){ stada(scen); },
  };
}
