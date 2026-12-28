// Surrealism: vardagliga saker som slumpen sätter ihop till något man bara ser i drömmen.
import * as THREE from '../../three.module.min.js';
import {slump, brus, moln, mjuk, klamp, blanda, slaIhop, flytta, rgb, stada, GLSL_BRUS} from '../verktyg.js';
import {lada, lem, klot, svarv, yta, prisma, dubbel, skrov} from '../former.js';

const OGA = 1.65, SOL = new THREE.Vector3(-.62, .36, .50).normalize();
const slinga = (p, r, n = 24, s = 8) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map(q => new THREE.Vector3(...q))), n, r, s);

/* ---------- Sakerna. Varje sak står på marken, är vänd mot besökaren och har sitt ord. ---------- */
const SAKER = {
  paraply: {ord: 'ett paraply', h: 2.0, bygg: () => { const k = yta(32, 8, (u, v) => { const a = u * 6.2832, f = Math.abs(Math.sin(a * 4)), r = v * .92 * (1 - .035 * f * v); return [Math.cos(a) * r, 1.93 - .44 * v ** 1.9 - .05 * f * v ** 3, Math.sin(a) * r]; }); return [[dubbel(k), '#b3202a'], [lem([0, .2, 0], [0, 2.02, 0], .016), '#2a211c'], [slinga([[0, .24, 0], [0, .1, 0], [.05, .02, 0], [.12, .02, 0], [.16, .1, 0]], .026), '#7a4a28'], [new THREE.ConeGeometry(.02, .12, 8).translate(0, 2.04, 0), '#2a211c'], ...Array.from({length: 8}, (_, i) => { const a = (i + .5) / 8 * 6.2832; return [lem([Math.cos(a) * .02, 1.6, Math.sin(a) * .02], [Math.cos(a) * .5, 1.78, Math.sin(a) * .5], .006, .006, 4), '#2a211c']; })]; }},
  stol: {ord: 'en stol', h: 1.75, bygg: () => { const T = '#9a5f34', d = [[lada(0, .82, 0, .9, .08, .84), '#c99a5a']]; for (const x of [-.38, .38]) d.push([lem([x, 0, .36], [x * .96, .8, .34], .034, .042), T], [lem([x, 0, -.42], [x, 1.78, -.4], .036, .032), T]); for (let i = 0; i < 4; i++) d.push([lada(0, 1.12 + i * .2, -.4, .74, .09, .035), T]); for (const y of [.3, .46]) d.push([lem([-.38, y, .36], [.38, y, .36], .018), T], [lem([-.38, y, -.41], [.38, y, -.41], .018), T], [lem([-.38, y + .05, .36], [-.38, y + .05, -.41], .018), T], [lem([.38, y + .05, .36], [.38, y + .05, -.41], .018), T]); return d; }},
  fisk: {ord: 'en fisk', h: 1.1, bygg: () => { const g = yta(40, 20, (u, v) => { const a = v * 6.2832, x = (u - .5) * 2.3, r = Math.sin(Math.min(1, u * 1.06 + .02) * Math.PI) ** .62 * (1 - .42 * u) * .46 + .05; return [-x, .56 + Math.sin(a) * r, Math.cos(a) * r * .5]; }), S = '#8fa6b0', F = '#d98a4a', fena = (p, c = F) => { const s = new THREE.BufferGeometry(), v = []; for (let i = 1; i < p.length - 1; i++) v.push(...p[0], ...p[i], ...p[i + 1]); s.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); s.computeVertexNormals(); return [dubbel(s), c]; };
    return [[g, S], fena([[-1.05, .56, 0], [-1.42, .72, 0], [-1.72, 1.02, 0], [-1.56, .58, 0], [-1.72, .12, 0], [-1.4, .4, 0]]), fena([[.35, .96, 0], [.05, 1.28, 0], [-.35, 1.2, 0], [-.55, .85, 0], [0, .9, 0]]), fena([[.1, .22, .05], [-.05, -.04, .12], [-.35, .0, .1], [-.2, .24, .04]]), fena([[.45, .5, .2], [.1, .34, .42], [.02, .48, .4], [.2, .6, .22]]), fena([[.45, .5, -.2], [.1, .34, -.42], [.02, .48, -.4], [.2, .6, -.22]]), ...[1, -1].map(s => [klot(.82, .66, s * .165, .075, .075, .04), '#f4eedc']), ...[1, -1].map(s => [klot(.83, .66, s * .2, .04, .04, .02), '#141018']), [slinga([[1.09, .5, .1], [1.14, .5, 0], [1.09, .5, -.1]], .014, 10, 5), '#5a3a3a']]; }},
  dorr: {ord: 'en dörr', h: 2.3, bygg: () => { const K = '#e6dcc6', D = '#3f7f74', d = [[lada(-.58, 1.12, 0, .12, 2.24, .16), K], [lada(.58, 1.12, 0, .12, 2.24, .16), K], [lada(0, 2.27, 0, 1.34, .14, .2), K], [lada(0, .03, 0, 1.2, .06, .24), K]], v = -.95, bl = g => flytta(g, -.52, 0, 0, 0, v); d.push([bl(lada(.52, 1.12, 0, 1.03, 2.16, .06), D)[0] || bl(lada(.52, 1.12, 0, 1.03, 2.16, .06)), D]); for (const y of [.62, 1.62]) for (const s of [1, -1]) d.push([bl(lada(.52, y, s * .034, .68, .72, .02)), '#2f655c']); for (const s of [1, -1]) d.push([bl(klot(.94, 1.1, s * .07, .045)), '#e2b44a']); return d; }},
  trappa: {ord: 'en trappa', h: 2.1, bygg: () => Array.from({length: 9}, (_, i) => [lada(-1.0 + i * .25, (i + 1) * .23 / 2, 0, .26, (i + 1) * .23, .92), i % 2 ? '#d9cdb8' : '#cbbda6'])},
  kopp: {ord: 'en kopp', h: 1.05, bygg: () => [[svarv([[.001, .1], [.26, .1], [.27, .16], [.42, .4], [.52, .74], [.55, 1.02], [.515, 1.02], [.47, .72], [.36, .38], [.001, .3]].reverse(), 36), '#f4efe4'], [svarv([[.001, .8], [.49, .8], [.49, .79], [.001, .79]], 30), '#4a2c1c'], [flytta(new THREE.TorusGeometry(.2, .045, 10, 26, 4.2), .6, .62, 0, 0, 0, -2.1), '#f4efe4'], [svarv([[.001, .0], [.4, .0], [.86, .12], [.88, .15], [.4, .06], [.001, .06]].reverse(), 40), '#f4efe4'], [flytta(new THREE.TorusGeometry(.535, .012, 6, 40), 0, .96, 0, Math.PI / 2), '#2f5fa8']]},
  nyckel: {ord: 'en nyckel', h: 1.9, bygg: () => { const G = '#d6a43a'; return [[flytta(new THREE.TorusGeometry(.26, .065, 12, 34), 0, 1.6, 0), G], [lem([0, .06, 0], [0, 1.36, 0], .058, .058, 14), G], [flytta(new THREE.TorusGeometry(.075, .035, 8, 20), 0, 1.3, 0, Math.PI / 2), G], [lada(.17, .17, 0, .3, .1, .07), G], [lada(.14, .38, 0, .24, .1, .07), G], [lada(.27, .24, 0, .07, .16, .07), G]]; }},
  moln: {ord: 'ett moln', h: 1.2, bygg: () => [[0, .55, 0, .52], [-.6, .42, .05, .38], [.6, .45, -.05, .42], [-.28, .82, -.05, .36], [.3, .86, .05, .38], [1.0, .34, 0, .26], [-1.0, .3, 0, .24], [.1, .4, .3, .38], [-.3, .36, .26, .32], [.42, .34, .28, .3]].map(([x, y, z, r]) => [klot(x, y, z, r, r * .92, r, 26, 18), '#fbf8f2'])},
  trad: {ord: 'ett träd', h: 2.6, bygg: () => { const r = slump(5), d = [], gren = (p, v, l, t, n) => { const q = [p[0] + v[0] * l, p[1] + v[1] * l, p[2] + v[2] * l]; d.push([lem(p, q, t, t * .66, 7), '#6a4a36']); if (n) for (let i = 0; i < 3; i++){ const w = [v[0] + (r() - .5) * 1.5, v[1] * .8 + r() * .35, v[2] + (r() - .5) * 1.3], m = Math.hypot(...w); gren(q, w.map(k => k / m), l * (.62 + r() * .16), t * .62, n - 1); } else d.push([klot(...q, .1 + r() * .09, .09 + r() * .07, .1 + r() * .08, 8, 6), r() > .4 ? '#5f8a44' : '#7fa352']); }; gren([0, 0, 0], [.06, 1, 0], .92, .11, 4); return d; }},
  agg: {ord: 'ett ägg', h: 1.5, bygg: () => [[svarv(Array.from({length: 26}, (_, i) => { const a = i / 25 * Math.PI, y = -Math.cos(a); return [Math.max(.001, Math.sin(a) * .52 * (1 - .16 * y)), .75 + y * .75]; }), 40), '#f3e6d2']]},
  bat: {ord: 'en pappersbåt', h: 1.1, bygg: () => { const t = (...p) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p.flat(), 3)); g.computeVertexNormals(); return dubbel(g); }, P = '#f7f4ea', Q = '#e4ded0'; return [[t([-.62, 0, .0], [.62, 0, 0], [1.15, .62, 0], [-.62, 0, 0], [1.15, .62, 0], [0, .52, .34], [-.62, 0, 0], [0, .52, .34], [-1.15, .62, 0]), P], [t([.62, 0, 0], [-.62, 0, 0], [-1.15, .62, 0], [.62, 0, 0], [-1.15, .62, 0], [0, .52, -.34], [.62, 0, 0], [0, .52, -.34], [1.15, .62, 0]), Q], [t([-.55, .3, .02], [.55, .3, .02], [0, 1.12, 0]), P], [t([-.55, .3, -.02], [.55, .3, -.02], [0, 1.12, 0]), Q]]; }},
  hus: {ord: 'ett hus', h: 2.0, bygg: () => [[lada(0, .62, 0, 1.3, 1.24, 1.1), '#e8dcc4'], [flytta(prisma(1.46, .68, 1.3), 0, 1.24, 0), '#a8442e'], [lada(.36, 1.72, -.12, .17, .5, .17), '#8a5a48'], [lada(-.02, .36, .56, .28, .7, .04), '#3a5a74'], ...[[-.42, .74], [.4, .74]].map(([x, y]) => [lada(x, y, .56, .26, .34, .03), '#ffd98a']), [lada(-.66, .7, 0, .03, .32, .3), '#ffd98a'], [lada(.66, .7, 0, .03, .32, .3), '#ffd98a']]},
  oga: {ord: 'ett öga', h: 1.4, bygg: () => [[klot(0, .7, 0, .7, .7, .7, 44, 30), '#f6efe6'], [flytta(new THREE.SphereGeometry(.708, 40, 16, 0, 6.2832, 0, .56), 0, .7, 0, Math.PI / 2), '#4a8a9c'], [flytta(new THREE.SphereGeometry(.716, 30, 10, 0, 6.2832, 0, .25), 0, .7, 0, Math.PI / 2), '#0e0c14'], [klot(-.13, .9, .672, .055), '#ffffff']]},
  klocka: {ord: 'en väckarklocka', h: 1.6, bygg: () => { const d = [[flytta(new THREE.CylinderGeometry(.6, .6, .34, 40), 0, .78, 0, Math.PI / 2), '#b8362e'], [flytta(new THREE.CylinderGeometry(.52, .52, .02, 40), 0, .78, .18, Math.PI / 2), '#faf6ea'], [flytta(new THREE.TorusGeometry(.57, .035, 8, 44), 0, .78, .17), '#e2c06a'], [lem([-.3, .3, 0], [-.44, .0, .06], .045, .035), '#e2c06a'], [lem([.3, .3, 0], [.44, 0, .06], .045, .035), '#e2c06a'], [klot(0, .78, .2, .035), '#1a1616']]; for (const s of [-1, 1]) d.push([flytta(new THREE.SphereGeometry(.2, 20, 10, 0, 6.2832, 0, 1.5), s * .34, 1.38, 0, 0, 0, -s * .5), '#e2c06a']); d.push([lem([0, 1.36, 0], [0, 1.56, 0], .018), '#e2c06a'], [flytta(lada(0, .13, .2, .03, .3, .012), 0, .78, 0, 0, 0, .9), '#1a1616'], [flytta(lada(0, .18, .2, .024, .4, .012), 0, .78, 0, 0, 0, -.6), '#1a1616']); for (let i = 0; i < 12; i++){ const a = i / 12 * 6.2832; d.push([flytta(lada(0, .44, .193, .022, i % 3 ? .05 : .1, .006), 0, .78, 0, 0, 0, a), '#1a1616']); } return d; }},
  lampa: {ord: 'en glödlampa', h: 1.7, bygg: () => [[svarv([[.16, .42], [.18, .56], [.34, .84], [.44, 1.08], [.42, 1.34], [.28, 1.56], [.001, 1.66]], 34), '#fff0b8'], [svarv([[.001, 0], [.07, .02], [.13, .08], [.165, .1], [.165, .42]], 22), '#8f9298'], ...Array.from({length: 4}, (_, i) => [flytta(new THREE.TorusGeometry(.168, .018, 6, 26), 0, .15 + i * .075, 0, Math.PI / 2 + .05), '#aab0b6'])]},
  stege: {ord: 'en stege', h: 2.7, bygg: () => { const T = '#b98246', d = [[lem([-.32, 0, 0], [-.27, 2.7, 0], .035), T], [lem([.32, 0, 0], [.27, 2.7, 0], .035), T]]; for (let i = 0; i < 9; i++) d.push([lem([-.31, .25 + i * .28, 0], [.31, .25 + i * .28, 0], .022), T]); return d; }},
  snacka: {ord: 'en snäcka', h: 1.5, bygg: () => [[flytta(yta(150, 18, (u, v) => { const a = u * 6.2832 * 4.2, s = Math.exp(-u * 2.9), r = s * .42, R = s * .47, b = v * 6.2832; return [Math.cos(a) * (R + Math.cos(b) * r), 1.25 * (1 - s) + Math.sin(b) * r * 1.05 * .95, Math.sin(a) * (R + Math.cos(b) * r)]; }), 0, .2, 0, 0, 0, .55, 1.05), '#e8c0a0']]},
};
// Drömmens material. nr väljer mönster i grafikkoden, ljus betyder att ytan lyser av sig själv.
const MATERIAL = {
  himmel: {ord: 'av himmel', nr: 1}, sten: {ord: 'av sten', nr: 2}, gras: {ord: 'av gräs', nr: 3}, vatten: {ord: 'av vatten', nr: 4, blank: .12}, pals: {ord: 'av päls', nr: 5}, natt: {ord: 'av natt', nr: 6}, guld: {ord: 'av guld', nr: 7, blank: .28, metall: .55}, tra: {ord: 'av trä', nr: 8},
};
const stor = s => s[0].toUpperCase() + s.slice(1);

export async function bygg({renderer, kvalitet, paus}){
  const scen = new THREE.Scene(), uniforms = {uTid: {value: 0}, uStl: {value: new THREE.Vector2(1, 1)}};
  const HIMMEL = `${GLSL_BRUS}
    vec3 himmel(vec3 d, float t){ float y = d.y; vec3 c = mix(vec3(.98, .80, .60), vec3(.74, .80, .76), smoothstep(.0, .20, y)); c = mix(c, vec3(.30, .58, .72), smoothstep(.12, .46, y)); c = mix(c, vec3(.10, .27, .50), smoothstep(.4, .95, y));
      vec2 p = d.xz / (max(y, 0.) + .16) * .95; float m = moln(p * 1.15 + t * .006), n = moln(p * 1.15 + vec2(.10, -.07) + t * .006); float k = smoothstep(.56, .66, m) * smoothstep(.015, .10, y) * smoothstep(.95, .5, y);
      c = mix(c, mix(vec3(.70, .64, .68), vec3(1., .97, .92), clamp((m - n) * 9. + .62, 0., 1.)), k * .95);
      float s = max(dot(d, vec3(${SOL.toArray().map(v => v.toFixed(3))})), 0.); return c + vec3(1., .72, .42) * (pow(s, 7.) * .20 + pow(s, 90.) * .35); }
    vec3 tavelhimmel(vec2 p, float t){ vec3 c = mix(vec3(.68, .84, .94), vec3(.20, .47, .80), smoothstep(0., 1., p.y)); float m = moln(p * vec2(3.4, 5.) + t * .02), n = moln(p * vec2(3.4, 5.) + vec2(.09, -.13) + t * .02); return mix(c, mix(vec3(.74, .78, .86), vec3(1.), clamp((m - n) * 8. + .6, 0., 1.)), smoothstep(.50, .60, m)); }`;
  const kupol = new THREE.Mesh(new THREE.SphereGeometry(400, 40, 24), new THREE.ShaderMaterial({uniforms, side: THREE.BackSide, depthWrite: false, vertexShader: 'varying vec3 v; void main(){ v = position; gl_Position = projectionMatrix * viewMatrix * vec4(position + cameraPosition, 1.); }', fragmentShader: `varying vec3 v; uniform float uTid; ${HIMMEL} void main(){ gl_FragColor = vec4(himmel(normalize(v), uTid), 1.); }`}));
  kupol.frustumCulled = false; kupol.renderOrder = -5; scen.add(kupol);

  const sol = new THREE.DirectionalLight(0xfff0d6, 1.0 * Math.PI * 1.02); sol.position.copy(SOL).multiplyScalar(60); sol.castShadow = true; Object.assign(sol.shadow.camera, {left: -26, right: 26, top: 26, bottom: -26, near: 5, far: 130}); sol.shadow.mapSize.set(kvalitet > .6 ? 3072 : 1536, kvalitet > .6 ? 3072 : 1536); sol.shadow.bias = -.0006; sol.shadow.normalBias = .03; sol.shadow.radius = 2.2; scen.add(sol, sol.target);
  scen.add(new THREE.HemisphereLight(0x9cc0dc, 0xe0b080, .60 * Math.PI));

  // Marken: sand som övergår i ett schackrutigt golv, ända bort till horisonten
  const mark = new THREE.MeshStandardMaterial({color: 0xffffff, roughness: 1});
  mark.onBeforeCompile = s => { s.uniforms.uTid = uniforms.uTid; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = (modelMatrix * vec4(position, 1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vW; uniform float uTid; ${HIMMEL}`).replace('#include <color_fragment>', `
      float d = length(vW.xz); vec3 sand = mix(vec3(1.0, .82, .58), vec3(.93, .71, .49), moln(vW.xz * .16)); sand *= .92 + .12 * brus(vW.xz * vec2(1.2, 5.) + moln(vW.xz * .4) * 4.) + .05 * h21(floor(vW.xz * 60.));
      vec2 r = vW.xz / 1.6, f = fwidth(r) + .003, q = abs(fract(r) - .5); vec2 i = floor(r); float ruta = mod(i.x + i.y, 2.);
      vec3 golv = mix(vec3(1.06, 1.0, .90), vec3(.17, .20, .27), mix(ruta, .5, clamp(max(f.x, f.y) * 1.2, 0., 1.))); golv *= .94 + .10 * moln(vW.xz * 1.7);
      float kant = smoothstep(11., 5.5, d + (moln(vW.xz * .42) - .5) * 9.); diffuseColor.rgb = mix(sand, golv, smoothstep(.35, .65, kant + (brus(vW.xz * 3.) - .5) * .5));`)
      .replace('#include <opaque_fragment>', `float dd = 1. - exp(-pow(length(vW.xz - cameraPosition.xz) * .0085, 1.6)); outgoingLight = mix(outgoingLight, himmel(normalize(vec3(vW.x - cameraPosition.x, 3., vW.z - cameraPosition.z)), 0.), dd);\n#include <opaque_fragment>`); };
  const plan = new THREE.Mesh(new THREE.CircleGeometry(380, 72).rotateX(-Math.PI / 2), mark); plan.receiveShadow = true; scen.add(plan);

  /* ---- Drömmaterialet: vardagens färg som glider över i något omöjligt ---- */
  const nyttMaterial = () => {
    const u = {uNr: {value: 0}, uAndel: {value: 0}, uTid: uniforms.uTid, uStl: uniforms.uStl}, m = new THREE.MeshStandardMaterial({vertexColors: true, roughness: .62, side: THREE.DoubleSide});
    m.onBeforeCompile = s => { Object.assign(s.uniforms, u);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvO = position;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vO; uniform float uNr, uAndel, uTid; uniform vec2 uStl; ${HIMMEL}
        vec4 drom(vec3 p){ int n = int(uNr + .5); vec2 s = gl_FragCoord.xy / uStl.y;
          if (n == 1) return vec4(tavelhimmel(s, uTid), 1.);
          if (n == 2){ float a = moln3(p * 3.), b = abs(brus3(p * 4.5) - .5); return vec4(mix(vec3(.70, .67, .62), vec3(.46, .44, .43), a) * (.86 + .2 * brus3(p * 38.)) * (.62 + .38 * smoothstep(0., .045, b)), 0.); }
          if (n == 3){ float a = brus3(p * vec3(46., 9., 46.)), b = moln3(p * 4.); return vec4(mix(vec3(.13, .32, .10), vec3(.55, .74, .24), a * .75 + b * .25) * (.7 + .5 * a), 0.); }
          if (n == 4){ float a = 0.; vec3 q = p * 5.; for (int i = 0; i < 3; i++){ q += .7 * sin(q.yzx * 1.3 + uTid * .7); a += abs(sin(q.x + q.y + q.z)); } a = pow(1. - a / 3., 3.) * 2.4; return vec4(vec3(.05, .34, .50) + vec3(.55, .85, .85) * a, .35); }
          if (n == 5){ float a = brus3(p * vec3(60., 7., 60.) + moln3(p * 3.) * 6.), b = moln3(p * 5.); return vec4(mix(vec3(.36, .22, .12), vec3(.86, .66, .42), a * .8 + b * .2) * (.66 + .55 * a), 0.); }
          if (n == 6){ vec2 g = s * 46., i = floor(g); float h = h21(i); vec3 c = mix(vec3(.02, .04, .13), vec3(.12, .10, .30), moln(s * 3.)); c += vec3(1., .95, .84) * step(.86, h) * smoothstep(.22, .0, length(fract(g) - .5 - (vec2(h21(i + 3.), h21(i + 9.)) - .5) * .6)) * (.5 + .5 * sin(uTid * 1.4 + h * 80.)); vec2 mp = s - vec2(uStl.x / uStl.y * .5, .62); c += vec3(.95, .9, .74) * smoothstep(.052, .049, length(mp)) * smoothstep(.040, .044, length(mp - vec2(.022, .012))); return vec4(c, 1.); }
          if (n == 7) return vec4(vec3(.96, .70, .22) * (.9 + .2 * moln3(p * 6.)), 0.);
          float r = length(p.xz + vec2(.3, .1) + .12 * vec2(brus3(p * 2.), brus3(p * 2. + 5.))) * 26. + brus3(p * vec3(3., .5, 3.)) * 3.; return vec4(mix(vec3(.80, .55, .30), vec3(.48, .28, .13), pow(abs(sin(r)), 3.) * .75) * (.92 + .12 * brus3(p * vec3(70., 4., 70.))), 0.); }`)
        .replace('#include <color_fragment>', '#include <color_fragment>\n vec4 dr = uNr > .5 ? drom(vO) : vec4(0.); float an = uNr > .5 ? smoothstep(.0, 1., uAndel * 1.25 - .25 * brus3(vO * 3.)) : 0.; diffuseColor.rgb = mix(diffuseColor.rgb, dr.rgb * (1. - dr.a), an);')
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance += dr.rgb * dr.a * an * (.80 + .22 * abs(normal.z)) + dr.a * an * vec3(.30, .34, .42) * pow(1. - abs(normal.z), 3.);'); };
    m.userData.u = u; return m;
  };
  const former = {}, form = namn => former[namn] ??= slaIhop(SAKER[namn].bygg().map(([geo, f]) => ({geo, color: rgb(f)})), {color: 3});
  const sak = namn => { const m = new THREE.Mesh(form(namn), nyttMaterial()); m.castShadow = m.receiveShadow = true; m.userData.namn = namn; return m; };

  /* ---- Mötena ---- */
  const PLATSER = [[0, -6.6, 1], [-7.2, -8.4, 1.05], [7.4, -7.6, 1.05], [10.5, 2.2, 1.1], [-10, 3.4, 1.1], [2.4, 10, 1.1], [-15, -19, 1.7], [14, -22, 1.8]], moten = PLATSER.map(([x, z, s]) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = Math.atan2(-x, -z); g.scale.setScalar(s); scen.add(g); return {g, saker: [], text: '', fodd: -9}; });
  const namn = Object.keys(SAKER), mats = Object.keys(MATERIAL), Q = (x, y, z) => new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z)), V = (x, y, z) => new THREE.Vector3(x, y, z);
  let rnd = slump(1924), drom = 1, tid = 0, forra = '';
  const valj = l => l[rnd() * l.length | 0];
  const nyttMote = (m, fast) => {
    m.saker.forEach(s => { m.g.remove(s.o); s.o.material.dispose(); }); m.saker = [];
    let a = fast?.a || valj(namn), b = fast?.b || valj(namn), mat = fast?.mat || valj(mats), typ = fast?.typ ?? (rnd() * 5 | 0); while (b === a) b = valj(namn);
    if (!fast && (a === 'moln' && mat === 'himmel')) mat = 'sten';
    if (typ === 2 && ['paraply', 'moln', 'agg', 'oga', 'lampa'].includes(b)) b = valj(['kopp', 'hus', 'snacka', 'bat'].filter(k => k !== a));
    const A = SAKER[a], B = SAKER[b], la = (n, v, d, o = {}) => { const s = sak(n); if (o.mat){ s.material.userData.u.uNr.value = MATERIAL[o.mat].nr; } m.g.add(s); m.saker.push({o: s, v, d, mat: o.mat, ...o}); return s; }, ett = V(1, 1, 1), vA = {p: V(-1.15, 0, 0), q: Q(0, .3, 0), s: ett}, vB = {p: V(1.15, 0, 0), q: Q(0, -.3, 0), s: ett};
    if (typ === 0){ la(b, vB, {p: V(0, 0, 0), q: Q(0, 0, 0), s: ett}); la(a, vA, {p: V(0, B.h + .75, 0), q: Q(0, .5, .22), s: V(1.15, 1.15, 1.15)}, {mat, svav: 1}); m.text = `${stor(A.ord)} ${MATERIAL[mat].ord} svävar över ${B.ord}.`; }
    if (typ === 1){ la(b, vB, {p: V(0, 0, 0), q: Q(0, .2, 0), s: V(.95, .95, .95)}, {mat}); la(a, vA, {p: V(0, B.h * .95 - .05, 0), q: Q(0, .4, .16), s: V(1.05, 1.05, 1.05)}, {vingla: 1}); m.text = `${stor(A.ord)} balanserar på ${B.ord} ${MATERIAL[mat].ord}.`; }
    if (typ === 2){ la(b, vB, {p: V(0, 0, 0), q: Q(0, 0, 0), s: V(1.25, 1.25, 1.25)}, {mat}); la(a, vA, {p: V(0, B.h * .72, 0), q: Q(0, .2, 0), s: V(1.15, 1.15, 1.15)}, {vax: 1}); m.text = `${stor(A.ord)} växer ur ${B.ord} ${MATERIAL[mat].ord}.`; }
    if (typ === 3){ const s = 1.55; const x = la(a, {p: V(0, 0, 0), q: Q(0, .3, 0), s: ett}, {p: V(0, 0, 0), q: Q(0, .3, 0), s: V(s, s, s)}, {utan: 1}); const y = la(b, {p: V(0, 0, 0), q: Q(0, 0, 0), s: V(.01, .01, .01)}, {p: V(0, 0, 0), q: Q(0, .9, 0), s: V(1.7, 1.7, 1.7)}, {skugga: 1}); y.material.colorWrite = false; y.material.depthWrite = false; y.receiveShadow = false; m.text = `${stor(A.ord)} kastar skuggan av ${B.ord}.`; }
    if (typ === 4){ la(a, vA, {p: V(-.9, 0, -1.4), q: Q(0, .25, 0), s: V(2.7, 2.7, 2.7)}, {mat}); la(b, vB, {p: V(1.9, 0, .9), q: Q(0, -.5, 0), s: V(.8, .8, .8)}); m.text = `${stor(A.ord)} ${MATERIAL[mat].ord}, stor${/^ett/.test(A.ord) ? 't' : ''} som ett hus, möter ${B.ord}.`; }
    m.fodd = tid;
  };

  /* ---- Sådant som alltid finns här ---- */
  // En stor fisk som simmar över himlen
  const val = sak('fisk'); val.scale.setScalar(5.2); scen.add(val);
  // En stege till månen
  const steg = sak('stege'); steg.scale.set(1.5, 4.6, 1.5); steg.position.set(-22, 0, -30); steg.rotation.set(-.12, .5, .10); scen.add(steg);
  const mane = new THREE.Mesh(new THREE.ExtrudeGeometry((() => { const s = new THREE.Shape(); s.absarc(0, 0, 1.9, .9, 5.2, false); s.absarc(.85, -.12, 1.55, 4.75, 1.32, true); return s; })(), {depth: .3, bevelSize: .08, bevelThickness: .08, bevelSegments: 3, curveSegments: 40}), new THREE.MeshStandardMaterial({color: 0xfdf3d0, emissive: 0xb8a468, roughness: .8})); mane.position.set(-23.6, 14.4, -33.6); mane.rotation.set(0, .55, -.25); mane.castShadow = true; scen.add(mane);
  // Himlen är en ridå, och bakom den är det redan natt
  const rida = new THREE.Mesh(yta(90, 20, (u, v) => { const x = (u - .5) * 13, d = Math.sin(u * 46) * .34 + Math.sin(u * 19 + 1) * .3; return [x * (1 - .12 * (1 - v)) + 2.4 * (1 - v) ** 2, v * 11.5 - .02, d * (.6 + .4 * (1 - v))]; }), nyttMaterial()); rida.geometry.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(rida.geometry.attributes.position.count * 3).fill(.8), 3)); rida.material.side = THREE.DoubleSide; rida.material.userData.u.uNr.value = 1; rida.material.userData.u.uAndel.value = 1; rida.position.set(24, 0, -25); rida.rotation.y = -.75; rida.castShadow = true; scen.add(rida);
  const natt = new THREE.Mesh(new THREE.PlaneGeometry(9.5, 11.5), nyttMaterial()); natt.geometry.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(12), 3)); natt.material.userData.u.uNr.value = 6; natt.material.userData.u.uAndel.value = 1; natt.position.set(15.7, 5.72, -30.6); natt.rotation.y = -.55; scen.add(natt); const list = new THREE.Mesh(slaIhop([{geo: lem([-13.5, 11.6, 0], [7, 11.6, 0], .1), color: rgb('#8a5a34')}, {geo: klot(-13.5, 11.6, 0, .26), color: rgb('#d6a43a')}, {geo: klot(7, 11.6, 0, .26), color: rgb('#d6a43a')}], {color: 3}), nyttMaterial()); list.position.copy(rida.position); list.rotation.y = -.68; list.castShadow = true; scen.add(list);
  // Bergen vid horisonten
  { const r = slump(3), d = []; for (let i = 0; i < 26; i++){ const a = i / 26 * 6.283 + r() * .1, R = 190 + r() * 60, h = 5 + r() * 15; d.push({geo: flytta(new THREE.ConeGeometry(16 + r() * 22, h, 5 + (r() * 3 | 0)), Math.sin(a) * R, h / 2 - .5, -Math.cos(a) * R, 0, r() * 3), color: rgb('#b98f86')}); } const m = new THREE.Mesh(slaIhop(d, {color: 3}), new THREE.MeshStandardMaterial({vertexColors: true, roughness: 1, flatShading: true, emissive: 0xd8a890, emissiveIntensity: .42})); scen.add(m); }
  await paus();

  const ursprung = [{a: 'fisk', b: 'stol', mat: 'himmel', typ: 0}, {a: 'nyckel', b: 'kopp', mat: 'pals', typ: 2}, {a: 'trad', b: 'nyckel', typ: 3}, {a: 'snacka', b: 'dorr', mat: 'natt', typ: 4}, {a: 'bat', b: 'agg', mat: 'sten', typ: 1}, {a: 'oga', b: 'trappa', mat: 'gras', typ: 1}, {a: 'paraply', b: 'hus', mat: 'vatten', typ: 0}, {a: 'lampa', b: 'moln', mat: 'gras', typ: 4}];
  moten.forEach((m, i) => { nyttMote(m, ursprung[i]); m.fodd = -9; });
  const lyssnare = [];
  const p = new THREE.Vector3(), q = new THREE.Quaternion(), s = new THREE.Vector3(), q2 = new THREE.Quaternion(), e = new THREE.Euler();
  return {
    scen, ogon: OGA, start: {x: 0, z: 0, gir: .0, lut: .10, fov: 56},
    hojd: () => 0,
    hall(k){ const r = Math.hypot(k.x, k.z); if (r > 16){ k.x *= 16 / r; k.z *= 16 / r; } for (const m of moten){ const dx = k.x - m.g.position.x, dz = k.z - m.g.position.z, d = Math.hypot(dx, dz), min = 2.5 * m.g.scale.x; if (d < min && d > .01){ k.x = m.g.position.x + dx / d * min; k.z = m.g.position.z + dz / d * min; } } },
    uppdatera(t){
      tid = t; uniforms.uTid.value = t;
      moten.forEach((m, i) => { const alder = t - m.fodd, f = alder > 2.2 ? 1 : (k => k <= 0 ? .001 : 1 + Math.pow(2, -9 * k) * Math.sin((k * 9 - .75) * 2.0944) * -1)(klamp(alder / 1.5 - i * .05, 0, 1));
        for (const o of m.saker){ const k = mjuk(0, 1, drom); p.lerpVectors(o.v.p, o.d.p, k); q.slerpQuaternions(o.v.q, o.d.q, k); s.lerpVectors(o.v.s, o.d.s, k);
          if (o.svav){ p.y += Math.sin(t * .8 + i) * .12 * k; q2.setFromEuler(e.set(0, Math.sin(t * .25 + i) * .5 * k, Math.sin(t * .5 + i) * .08 * k)); q.multiply(q2); }
          if (o.vingla){ q2.setFromEuler(e.set(Math.sin(t * .7 + i) * .06 * k, 0, Math.sin(t * 1.1 + i) * .10 * k)); q.multiply(q2); }
          if (o.vax){ s.multiplyScalar(1 + .04 * Math.sin(t * .6 + i) * k); }
          if (o.utan) o.o.castShadow = k < .5; if (o.skugga) o.o.castShadow = k >= .5;
          o.o.position.copy(p); o.o.quaternion.copy(q); o.o.scale.copy(s).multiplyScalar(Math.max(.001, f));
          const M = MATERIAL[o.mat]; if (M){ o.o.material.userData.u.uAndel.value = k; o.o.material.roughness = blanda(.62, M.blank ?? .9, k); o.o.material.metalness = blanda(0, M.metall ?? 0, k); } } });
      const a = t * .045 + .4, h = mjuk(.15, .9, drom); val.visible = h > .01; val.position.set(Math.sin(a) * 30, 13.5 + Math.sin(t * .2) * 1.2, -Math.cos(a) * 34); val.rotation.set(0, -a, Math.sin(t * .5) * .05); val.scale.setScalar(5.2 * h + .001); val.material.userData.u.uAndel.value = 0;
      for (const o of [steg, mane]) o.visible = drom > .3; rida.visible = natt.visible = list.visible = drom > .3; mane.position.y = 14.4 + Math.sin(t * .4) * .15;
    },
    andraStorlek(b, h){ uniforms.uStl.value.set(b, h); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; },
    reglage: [{typ: 'skala', id: 'drom', min: 0, max: 1, steg: .002, varde: 1, vid: v => drom = v}, {typ: 'knapp', id: 'mote', vid(){ if (!lyssnare.start){ lyssnare.start = 1; rnd = slump(Date.now() & 0xffffff); } moten.forEach(m => nyttMote(m)); lyssnare.forEach(f => f(moten[0].text)); }}],
    titel: () => moten[0].text, vidTitel: f => lyssnare.push(f),
    rensa(){ renderer.shadowMap.enabled = false; stada(scen); Object.values(former).forEach(g => g.dispose()); sol.shadow.map?.dispose(); },
  };
}
