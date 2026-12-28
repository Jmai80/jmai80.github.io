// Futurism: en gata där farten slår sönder bilden i upprepningar och kraftlinjer.
import * as THREE from '../../three.module.min.js';
import {slump, klamp, blanda, slaIhop, flytta, rgb, stada, knuffa, duk, textur, GLSL_BRUS} from '../verktyg.js';
import {Pass, yta2d} from '../skarm.js';
import {lada, lem, klot, svarv, yta, prisma} from '../former.js';

const OGA = 1.65, EKO = 7;
const HUS = ['#2b3f9e', '#5a2f8c', '#1f6f8f', '#c8502a', '#e08a2c', '#8c2f5e', '#23356e', '#b8442f', '#3c7f78'], LJUS = ['#ffd84a', '#ffef9a', '#ffb03a'], MORK = ['#16204e', '#24184a', '#123c50'];

export async function bygg({kvalitet, paus}){
  const rnd = slump(1909), scen = new THREE.Scene(), delar = [], valj = l => l[rnd() * l.length | 0], ivagen = [];
  const F = (geo, farg, lyser = 0) => { const g = geo.index ? geo.toNonIndexed() : geo; g.computeVertexNormals(); delar.push({geo: g, farg: rgb(farg), lyser: [lyser]}); };
  const uniforms = {uTid: {value: 0}, uFart: {value: .8}};

  /* ---- Staden ---- */
  const kvarter = (sida, z0, b, h, djup, x0 = 8.6) => {
    const x = sida * (x0 + djup / 2), z = z0 - b / 2, f = valj(HUS); F(lada(x, h / 2, z, djup, h, b), f); F(lada(x - sida * .15, h + .15, z, djup + .5, .5, b + .2), valj(HUS)); F(lada(sida * (x0 - .06), 1.7, z, .14, 3.4, b * .94), valj(MORK));
    const rad = Math.max(2, h / 3 | 0), kol = Math.max(2, b / 2.2 | 0); for (let j = 1; j < rad; j++) for (let i = 0; i < kol; i++){ const t = rnd() > .45; F(lada(sida * (x0 - .04), 1.6 + j * (h - 2) / rad + .6, z0 - (i + .5) * b / kol, .12, 1.7, .95), valj(t ? LJUS : MORK), t ? 1 : 0); }
    for (let i = 0; i < kol; i++) if (rnd() > .35) F(lada(sida * (x0 - .1), 1.5, z0 - (i + .5) * b / kol, .14, 2, 1.4), valj(LJUS), 1);
    if (rnd() > .5) F(flytta(yta(1, 1, (u, v) => [sida * -(v * 1.3), -v * .5, (u - .5) * b * .7]), sida * x0, 3.5, z), valj(['#e8432e', '#f6c63a', '#2f9e78']));
  };
  for (const s of [-1, 1]){ let z = 62; while (z > -120){ const b = 7 + rnd() * 7; if (z > -5 && z - b < -6) { z = -18; continue; } if (!(s > 0 && z < -17 && z > -29)) kvarter(s, z, b, 9 + rnd() * 15, 8 + rnd() * 5); z -= b + (rnd() > .7 ? 3 : .2); } await paus(); }
  // Fabriker, skorstenar och ett hus som håller på att byggas
  for (const [x, z, h] of [[-30, -70, 40], [-24, -76, 34], [27, -84, 44], [34, -60, 36], [30, 40, 38], [-32, 50, 34]]) F(svarv([[2, 0], [1.3, h], [1.6, h + .6], [.01, h + .6]], 12).translate(x, 0, z), valj(['#c8502a', '#8c2f5e', '#5a2f8c']));
  for (let i = 0; i < 26; i++){ const x = (i % 2 ? 1 : -1) * (24 + rnd() * 50), z = 60 - rnd() * 190; F(lada(x, 9, z, 9 + rnd() * 9, 20 + rnd() * 30, 9 + rnd() * 9), valj(HUS)); }
  { const x = 14, z = -24; for (const a of [-4, 0, 4]) for (const b of [-4, 0, 4]) F(lem([x + a, 0, z + b], [x + a, 21, z + b], .16, .16, 5), '#e08a2c'); for (let y = 3; y < 22; y += 4.5) for (const a of [-4, 0, 4]){ F(lada(x, y, z + a, 8.4, .25, .25), '#f6c63a'); F(lada(x + a, y, z, .25, .25, 8.4), '#c8502a'); } F(lem([x, 0, z], [x, 34, z], .3, .2, 6), '#c8302c'); F(lem([x - 14, 33, z], [x + 8, 33, z], .24, .24, 5), '#c8302c'); F(lem([x, 37, z], [x - 13, 33.2, z], .05, .05, 4), '#16204e'); F(lem([x - 11, 33, z], [x - 11, 24, z], .05, .05, 4), '#16204e'); F(lada(x - 11, 23.4, z, 3.4, .5, .5), '#2b3f9e'); }
  // Gatan: gatsten, spår och trottoarer
  F(yta(20, 90, (u, v) => [(u - .5) * 14, 0, 62 - v * 190]), '#4a4f86'); for (const s of [-1, 1]){ F(lada(s * 7.9, .06, -30, 1.8, .16, 190), '#a86a5c'); for (const q of [2.35, 3.75]) F(lada(-q, .02, -30, .09, .04, 190), '#ffc860'); }
  F(lada(0, .015, -11.5, 130, .16, 9), '#565aa0'); for (let i = 0; i < 40; i++) F(lada((rnd() - .5) * 90, .1, -11.5 + (rnd() - .5) * 8, .6 + rnd() * 2.4, .02, .4 + rnd() * .5), valj(['#6f70b4', '#454a88', '#9a749c']));
  for (let z = 58; z > -118; z -= 3.2) if (rnd() > .25) F(lada((rnd() - .5) * 13, .012, z, .5 + rnd() * 2.6, .02, .5 + rnd()), valj(['#5f62a4', '#3a3f74', '#8a6a9c', '#c87a52']));
  // Gatlyktor
  const lyktor = []; for (let z = 40; z > -100; z -= 17) for (const s of [-1, 1]){ const x = s * 7.3, Z = z + s * 3; F(svarv([[.2, 0], [.09, .6], [.06, 5], [.05, 5.4]], 8).translate(x, 0, Z), '#16204e'); F(lem([x, 5.3, Z], [x - s * 1.1, 5.6, Z], .04, .04, 5), '#16204e'); F(klot(x - s * 1.1, 5.35, Z, .24), '#fff4b0', 1); lyktor.push([x - s * 1.1, 5.35, Z]); ivagen.push([x, Z, .5]); }
  await paus();
  // Affischpelaren med manifestet
  { const x = -2.0, z = -6.0; F(svarv([[.72, 0], [.72, .25], [.62, .3], [.62, 2.5], [.8, 2.55], [.7, 2.8], [.3, 3.1], [.01, 3.4]], 18).translate(x, 0, z), '#1f6f8f'); ivagen.push([x, z, 1.1]);
    const c = duk(1024, 512, (k, b, h) => { k.fillStyle = '#f4ecd6'; k.fillRect(0, 0, b, h); k.fillStyle = '#c8302c'; k.fillRect(0, 0, 340, h); k.fillStyle = '#16204e'; k.fillRect(684, 0, 340, h); k.font = '700 118px "Stardos Stencil", serif'; k.textAlign = 'center'; for (const [o, t1, f1] of [[170, ['FART', '1909', 'NU!'], '#f4ecd6'], [512, ['MANI', 'FEST', '1909'], '#16204e'], [854, ['MOTOR', 'LJUS', 'LARM'], '#ffd84a']]){ k.fillStyle = f1; t1.forEach((w, i) => { k.save(); k.translate(o, 150 + i * 135); k.rotate(-.10); k.font = `700 ${w.length > 4 ? 94 : 124}px "Stardos Stencil", serif`; k.fillText(w, 0, 0); k.restore(); }); } });
    const g = new THREE.CylinderGeometry(.64, .64, 1.9, 24, 1, true); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({map: textur(c)})); m.position.set(x, 1.4, z); m.rotation.y = Math.PI + .32; scen.add(m); }

  const stad = new THREE.ShaderMaterial({uniforms, side: THREE.DoubleSide,
    vertexShader: 'attribute vec3 farg; attribute float lyser; varying vec3 vF, vN, vP; varying float vL; void main(){ vF = farg; vL = lyser; vN = normal; vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `varying vec3 vF, vN, vP; varying float vL; ${GLSL_BRUS}
      void main(){ vec3 n = normalize(vN); if (dot(n, cameraPosition - vP) < 0.) n = -n; float l = .86 + .34 * dot(n, normalize(vec3(.5, .55, -.62)));
        vec2 q = abs(n.y) > .7 ? vP.xz : vec2(vP.x + vP.z, vP.y); float st = brus(vec2(q.x * 1.1 + q.y * 1.1, (q.x - q.y) * 6.)); vec3 c = mix(vF, vec3(.75, .60, .62), .10) * mix(l, 1.12, vL);
        c = mix(c, st > .56 ? c * vec3(1.32, 1.12, .82) : c * vec3(.80, .86, 1.22), .75 * (1. - vL));
        float d = length(cameraPosition - vP); c = mix(c, mix(vec3(.98, .62, .28), vec3(.62, .36, .56), st), (1. - exp(-d * .010)) * .8); gl_FragColor = vec4(c, 1.); }`});
  const stadsmesh = new THREE.Mesh(slaIhop(delar, {farg: 3, lyser: 1}), stad); stadsmesh.frustumCulled = false; scen.add(stadsmesh);
  const kupol = new THREE.Mesh(new THREE.SphereGeometry(400, 32, 24), new THREE.ShaderMaterial({side: THREE.BackSide, depthWrite: false, vertexShader: 'varying vec3 v; void main(){ v = position; gl_Position = projectionMatrix * viewMatrix * vec4(position + cameraPosition, 1.); }',
    fragmentShader: `varying vec3 v; ${GLSL_BRUS} void main(){ vec3 n = normalize(v); float a = atan(n.x, -n.z), k = floor(a * 7. + brus(vec2(n.y * 5., a)) * 1.6); float h = h11(k + 40.); vec3 c = mix(vec3(1., .80, .32), vec3(.93, .40, .26), smoothstep(.0, .30, n.y + (h - .5) * .22)); c = mix(c, vec3(.34, .26, .62), smoothstep(.22, .70, n.y + (h - .5) * .34)); c *= .92 + .18 * brus(vec2(a * 60., n.y * 16.)); gl_FragColor = vec4(c, 1.); }`}));
  kupol.frustumCulled = false; kupol.renderOrder = -5; scen.add(kupol);
  // Ljuset från lyktorna: vinklar som sprids utåt
  { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('plats', new THREE.InstancedBufferAttribute(new Float32Array(lyktor.flat()), 3)); g.instanceCount = lyktor.length;
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({uniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: 'attribute vec3 plats; varying vec2 u; void main(){ u = position.xy; vec4 mv = viewMatrix * vec4(plats, 1.); mv.xy += position.xy * 2.5; gl_Position = projectionMatrix * mv; }',
      fragmentShader: 'varying vec2 u; uniform float uTid, uFart; void main(){ float r = length(u), a = atan(u.y, u.x), v = abs(fract(a * 1.2732) - .5); float ring = r * 5. - v * 1.7 - uTid * (.4 + uFart); vec3 c = mix(vec3(1., .72, .22), vec3(.95, .34, .42), step(.5, fract(ring * .5))); float k = step(.42, fract(ring)) * pow(max(0., 1. - r), 1.5) * .75 + exp(-r * 9.) * .8; gl_FragColor = vec4(c * k, 1.); }'})); m.frustumCulled = false; scen.add(m); }
  await paus();

  /* ---- Allt som far fram. Varje sak ritas flera gånger, lite längre bak och i nästa rörelse. ---- */
  const sak = () => { const d = []; return {d, L(geo, farg, led = [0, 0, 0, 0]){ const g = geo.index ? geo.toNonIndexed() : geo; g.computeVertexNormals(); d.push({geo: g, farg: rgb(farg), led}); }}; };   // led: sort (1 svänger, 2 rullar), x, y, fas
  const hjul = (s, x, y, r, z, farg = '#f6c63a', ekrar = 8) => { s.L(flytta(new THREE.TorusGeometry(r, r * .09, 6, 20), x, y, z), '#16204e', [2, x, y, 0]); for (let i = 0; i < ekrar / 2; i++){ const a = i / ekrar * 6.283, c = Math.cos(a) * r, q = Math.sin(a) * r; s.L(lem([x - c, y - q, z], [x + c, y + q, z], r * .04, r * .04, 4), farg, [2, x, y, 0]); } };
  const manniska = (s, x, y, rock, byxor, sitter) => { s.L(svarv([[.01, 0], [.19, .02], [.17, .3], [.22, .55], [.08, .66], [.05, .72]], 10, 1, .8).translate(x, y + .8, 0), rock); s.L(klot(x + .03, y + 1.63, 0, .1, .12, .1, 10, 8), '#f2b07c'); s.L(svarv([[.01, .16], [.1, .15], [.11, .03], [.19, .02], [.19, 0], [.01, 0]], 10).translate(x, y + 1.7, 0), '#24184a');
    for (const q of [0, 1]){ const z = q ? .1 : -.1; s.L(lem([x, y + .85, z], [x + (sitter ? .22 : 0), y + .02, z], .1, .055), byxor, [1, x, y + .85, q * 3.1416]); s.L(lem([x, y + .04, z], [x + .2, y + .04, z], .055, .04), '#16204e', [1, x, y + .85, q * 3.1416]); s.L(lem([x, y + 1.36, z * 2], [x + .06, y + .78, z * 2.2], .06, .04), rock, [1, x, y + 1.36, (1 - q) * 3.1416]); } };
  const hast = () => { const s = sak(), f = '#c8432a'; s.L(klot(0, 1.42, 0, .92, .38, .32), f); s.L(klot(.62, 1.48, 0, .42, .42, .3), '#e0602c'); s.L(klot(-.62, 1.46, 0, .42, .42, .33), '#a8302e'); s.L(lem([.78, 1.6, 0], [1.38, 2.28, 0], .27, .15), f); s.L(lem([1.3, 2.3, 0], [1.76, 1.98, 0], .17, .1), '#e0602c'); for (const z of [-.07, .07]) s.L(lem([1.3, 2.38, z], [1.26, 2.58, z], .05, .01, 5), f); s.L(lem([.62, 1.98, 0], [1.24, 2.5, 0], .05, .09, 5), '#24184a'); s.L(lem([-.95, 1.6, 0], [-1.6, 1.3, 0], .1, .02), '#24184a');
    for (const [x, z, a] of [[.66, .16, 0], [.66, -.16, .7], [-.62, .16, 3.4], [-.62, -.16, 4.1]]){ s.L(lem([x, 1.3, z], [x + .06, .66, z], .14, .075), f, [1, x, 1.3, a]); s.L(lem([x + .06, .68, z], [x - .02, .03, z], .07, .06), '#8c2f5e', [1, x, 1.3, a]); }
    s.L(svarv([[.01, 0], [.18, .02], [.2, .5], [.07, .6]], 10).translate(.02, 1.75, 0), '#2b3f9e'); s.L(klot(.1, 2.5, 0, .11, .13, .11), '#f2b07c'); s.L(klot(.08, 2.61, 0, .15, .07, .14), '#f6c63a'); for (const z of [-.3, .3]){ s.L(lem([.02, 1.8, z * .8], [.2, 1.1, z * 1.25], .1, .07), '#f4ecd6'); s.L(lem([.05, 2.25, z * .7], [.6, 1.95, z * .3], .06, .04), '#2b3f9e'); } return s; };
  const cykel = (rock) => { const s = sak(); hjul(s, .58, .36, .36, 0, '#ffef9a', 12); hjul(s, -.55, .36, .36, 0, '#ffef9a', 12); for (const [a, b] of [[[-.55, .36], [-.1, .9]], [[-.1, .9], [.42, .88]], [[.42, .95], [.58, .36]], [[-.55, .36], [0, .34]], [[0, .34], [-.12, .95]], [[0, .34], [.44, .86]]]) s.L(lem([...a, 0], [...b, 0], .028, .028, 5), '#e8432e'); s.L(lem([.36, 1.0, -.22], [.36, 1.0, .22], .025, .025, 5), '#16204e'); s.L(svarv([[.01, 0], [.17, .02], [.2, .5], [.07, .58]], 10).rotateZ(-.75).translate(-.12, .98, 0), rock); s.L(klot(.4, 1.5, 0, .11, .13, .1), '#f2b07c'); s.L(klot(.37, 1.6, 0, .13, .06, .12), '#1f6f8f'); for (const z of [-.13, .13]){ s.L(lem([.24, 1.36, z * 1.4], [.38, 1.02, z * 1.4], .05, .035), rock); s.L(lem([-.1, .98, z], [.12, .3, z], .09, .05), '#24184a', [1, -.1, .98, z > 0 ? 0 : 3.1416]); } return s; };
  const bil = (f) => { const s = sak(); s.L(lada(-.35, .95, 0, 2.3, .55, 1.4), f); s.L(flytta(new THREE.CylinderGeometry(.42, .5, 1.5, 10), 1.35, .98, 0, 0, 0, -Math.PI / 2), '#f6c63a'); s.L(lada(-1.1, 1.35, 0, .7, .6, 1.3), '#24184a'); s.L(lem([.62, 1.2, 0], [.25, 1.6, 0], .03, .03, 5), '#16204e'); s.L(lada(.62, 1.5, 0, .05, .62, 1.3), '#a8d8e0'); for (const z of [-.42, .42]) s.L(klot(2.1, 1.05, z, .17), '#fff4b0'); for (const z of [-.8, .8]){ hjul(s, 1.45, .48, .48, z, '#ffd84a', 10); hjul(s, -1.1, .48, .48, z, '#ffd84a', 10); s.L(flytta(yta(8, 1, (u, v) => { const a = Math.PI * (1 - u); return [Math.cos(a) * .62, Math.sin(a) * .62, (v - .5) * .35]; }), 1.45, .48, z), '#16204e'); } s.L(svarv([[.01, 0], [.2, .02], [.21, .5], [.07, .6]], 10).translate(-.25, 1.15, .2), '#3c7f78'); s.L(klot(-.22, 1.92, .2, .12, .14, .12), '#f2b07c'); s.L(klot(-.25, 2.0, .2, .15, .09, .14), '#24184a'); s.L(lem([-.35, 1.98, .2], [-1.3, 2.12, .3], .07, .02, 5), '#e8432e'); return s; };
  const sparvagn = () => { const s = sak(); s.L(lada(0, 1.35, 0, 7.6, 1.3, 2.1), '#e8432e'); s.L(lada(0, 2.9, 0, 7.9, .3, 2.3), '#f6c63a'); s.L(lada(0, 3.15, 0, 5.4, .3, 1.4), '#16204e'); s.L(lada(0, 2.02, 0, 7.7, .14, 2.16), '#ffef9a'); for (let i = 0; i < 7; i++){ const x = -3.3 + i * 1.1; s.L(lada(x + .55, 2.4, 0, .16, .8, 2.12), '#8c2f5e'); if (i < 6) s.L(lada(x + 1.1, 2.4, 0, .84, .72, 1.9), i % 3 ? '#ffe27a' : '#2b3f9e'); } s.L(klot(3.85, 1.4, 0, .22), '#fff4b0'); for (const x of [-2.4, -1.4, 1.4, 2.4]) for (const z of [-.7, .7]) hjul(s, x, .42, .42, z, '#a8d8e0', 6); s.L(lem([-.6, 3.3, 0], [-2.2, 5.6, 0], .04, .03, 5), '#16204e'); return s; };
  const plan = () => { const s = sak(); s.L(lem([-3, 0, 0], [1.6, 0, 0], .16, .4), '#f4ecd6'); for (const y of [-.5, 1.0]) s.L(lada(.7, y, 0, 1.3, .08, 8.4), '#f6c63a'); for (const z of [-3.4, -1.4, 1.4, 3.4]) s.L(lem([.7, -.5, z], [.7, 1, z], .04, .04, 4), '#16204e'); s.L(lada(-2.9, .25, 0, .9, .06, 2.4), '#e8432e'); s.L(lada(-3, .6, 0, .7, .8, .06), '#e8432e'); s.L(klot(.1, .5, 0, .2), '#8c2f5e'); for (const a of [0, 1.57]) s.L(flytta(lada(0, 0, 0, .06, 2.4, .2), 1.75, 0, 0, a), '#c8502a', [3, 1.75, 0, 0]); for (const z of [-.6, .6]) hjul(s, .9, -1.1, .3, z); return s; };
  const gaende = (r, b) => { const s = sak(); manniska(s, 0, 0, r, b); return s; };

  const fmat = new THREE.ShaderMaterial({uniforms, side: THREE.DoubleSide,
    vertexShader: `attribute vec3 farg, info; attribute vec4 led; attribute float eko; uniform float uTid, uFart; varying vec3 vF, vN, vP; varying float vE;
      void main(){ vec3 p = position, n = normal; float glid = uFart * info.y, fas = uTid * info.x * (.25 + uFart) - eko * .62 * step(.01, uFart); vE = eko; vF = farg;
        if (led.x > .5){ float a = led.x < 1.5 ? sin(fas + led.w) * info.z * (.35 + .65 * min(uFart * 1.6, 1.)) : led.x < 2.5 ? -fas : 0.; vec2 q = p.xy - led.yz; float c = cos(a), s = sin(a); p.xy = led.yz + mat2(c, s, -s, c) * q; n.xy = mat2(c, s, -s, c) * n.xy; if (led.x > 2.5){ float b = uTid * 14. - eko * .3; vec2 r = p.yz - vec2(led.z, 0.); p.yz = vec2(led.z, 0.) + mat2(cos(b), sin(b), -sin(b), cos(b)) * r; } }
        p.x -= eko * glid; vN = normalize(mat3(modelMatrix) * n); vec4 w = modelMatrix * vec4(p, 1.); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `varying vec3 vF, vN, vP; varying float vE; uniform float uFart; ${GLSL_BRUS}
      void main(){ if (vE > .5){ if (uFart < .04) discard; float s = fract((vP.x - vP.y * .7 + vP.z * .7) * 1.15 + vE * .31); if (s > 1.02 - vE * .115) discard; }
        vec3 n = normalize(vN); if (dot(n, cameraPosition - vP) < 0.) n = -n; float l = .84 + .34 * dot(n, normalize(vec3(.5, .55, -.62))); vec3 c = vF * l; c = mix(c, vE > .5 ? (mod(vE, 2.) > .5 ? vec3(1., .74, .24) : vec3(.36, .42, .88)) : c, min(.7, vE * .13)); gl_FragColor = vec4(c, 1.); }`});
  const rorliga = [];
  const ut = (s, {x, y = 0, z, v, skala = 1, tag = 5, amp = .5, glid = .5, langd = 150, tvars = false}) => {
    const g0 = slaIhop(s.d, {farg: 3, led: 4}), g = new THREE.InstancedBufferGeometry(); for (const k of ['position', 'normal', 'farg', 'led']) g.setAttribute(k, g0.attributes[k]);
    const n = kvalitet > .5 ? EKO : 5; g.setAttribute('eko', new THREE.InstancedBufferAttribute(new Float32Array(Array.from({length: n}, (_, i) => i)), 1)); g.setAttribute('info', new THREE.InstancedBufferAttribute(new Float32Array(Array.from({length: n}, () => [tag, glid, amp]).flat()), 3)); g.instanceCount = n;
    const m = new THREE.Mesh(g, fmat); m.frustumCulled = false; m.scale.setScalar(skala); m.rotation.y = tvars ? (v < 0 ? Math.PI : 0) : v < 0 ? Math.PI / 2 : -Math.PI / 2; m.position.set(x, y, z); scen.add(m); const o = {m, x, z, v, langd, tvars}; rorliga.push(o); return m;
  };
  // v under noll: bort från besökaren
  const djur = ut(hast(), {x: 2.6, z: -9.6, v: 5, tag: 9, amp: .8, glid: .62, skala: 1.15, tvars: true, langd: 80});
  ut(sparvagn(), {x: -3.05, z: -19, v: 4.2, tag: 7, glid: .75}); ut(sparvagn(), {x: -3.05, z: 34, v: 4.2, tag: 7, glid: .75});
  ut(bil('#1f6f8f'), {x: 4.6, z: -14, v: -8, tag: 13, glid: .62}); ut(bil('#c8302c'), {x: 4.7, z: 26, v: -7, tag: 12, glid: .62}); ut(bil('#5a2f8c'), {x: .3, z: -34, v: 6, tag: 11, glid: .6});
  ut(cykel('#2f9e78'), {x: -3.2, z: -13.2, v: -4, tag: 8, amp: .5, glid: .5, tvars: true, langd: 70}); ut(cykel('#e08a2c'), {x: 24, z: -14, v: -4.4, tvars: true, langd: 70, tag: 8, amp: .5, glid: .36}); ut(cykel('#f4ecd6'), {x: 3.2, z: 9, v: -3.9, tag: 8.5, amp: .5, glid: .36});
  for (const [x, z, v, r, b] of [[7.7, -9, -1.3, '#8c2f5e', '#16204e'], [7.2, -13, 1.5, '#2b3f9e', '#24184a'], [-7.6, -8, 1.4, '#e08a2c', '#24184a'], [-7.2, -15, -1.5, '#2f9e78', '#16204e'], [7.6, 6, -1.6, '#c8302c', '#24184a'], [-7.5, 5, 1.3, '#5a2f8c', '#16204e'], [-7.3, 15, -1.4, '#1f6f8f', '#24184a'], [7.4, -24, 1.4, '#f6c63a', '#16204e']]) ut(gaende(r, b), {x, z, v, tag: 5.4, amp: .6, glid: .2, langd: 90});
  ut(gaende('#e8432e', '#16204e'), {x: 8.6, z: -8.2, v: 2.6, tag: 9, amp: .95, glid: .42, tvars: true, langd: 60}); ut(gaende('#f6c63a', '#5a2f8c'), {x: -14, z: -8.6, v: 2.4, tag: 8.6, amp: .95, glid: .42, tvars: true, langd: 60});
  ut(plan(), {x: 9, y: 21, z: -46, v: 9, tag: 2, glid: 1.1, langd: 260, skala: 1.5});

  /* ---- Bilden slås sönder längs rörelsen ---- */
  let mal, B = 0, H = 0; const lugnt = matchMedia('(prefers-reduced-motion:reduce)').matches, PV = new THREE.Matrix4(), IPV = new THREE.Matrix4(), stilla = new THREE.Matrix4();
  const slut = new Pass(`varying vec2 vUv; uniform sampler2D t; uniform mat4 uPV, uI; uniform vec2 uStl; uniform float uFart, uDrift, uDpr; ${GLSL_BRUS}
    vec2 till(float a, float s){ vec4 c = uPV * vec4(cos(a), sin(a), sinh(s), 0.); return c.xy / c.w * .5 + .5; }
    void main(){ vec4 w = uI * vec4(vUv * 2. - 1., 1., 1.); vec3 v = normalize(w.xyz / w.w); float a = atan(v.y, v.x), l = max(length(v.xy), .004), s = asinh(v.z / l), F = uFart * mix(.22, 1., smoothstep(.05, .42, l));
      // Rummet ses som en tunnel runt färdriktningen: a är varvet runt, s är djupet
      float sek = a * 3.1830989 + .5 + s * .22, h0 = floor(sek), id = mod(h0, 20.), h = h11(id + 7.), kil = fract(sek);
      float n = 2.6 + h * 1.4, ring = s * n + h * 5. + uDrift * (.6 + h * .5), f = fract(ring), rid = floor(ring);
      float s2 = s + (f - .5) * .15 * F * sign(-v.z) + (h - .5) * .06 * F, a2 = a + (h11(id * 3.1 + rid) - .5) * .075 * F * smoothstep(.02, .3, l);
      vec2 u = till(a2, s2), px = uDpr / uStl; vec2 dr = normalize(till(a, s + .02) - vUv + 1e-6);
      // Korta drag av ren färg, som hos divisionisterna
      vec2 p = vUv * uStl / uDpr, q = vec2(dot(p, dr), dot(p, vec2(-dr.y, dr.x))); vec2 c0 = vec2(floor(q.x / 13. + h11(floor(q.y / 4.2)) * 7.), floor(q.y / 4.2)); float r = h21(c0), pens = .55 + .45 * F;
      u += (vec2(h21(c0 + 3.), h21(c0 + 9.)) - .5) * 5.5 * px * pens; u = 1. - abs(1. - mod(u, 2.)); vec3 c = texture2D(t, u).rgb;
      // Ett eko till, förskjutet längs farten
      vec2 u2 = till(a2, s2 + .11 * F * sign(-v.z)); u2 = 1. - abs(1. - mod(u2, 2.)); vec3 e = texture2D(t, u2).rgb; c = mix(c, e, step(.62, f) * F * .72);
      float ljus = mix(1., .80 + .42 * h11(id * 1.7 + rid * .31), F); ljus *= 1. + F * .30 * smoothstep(.10, .0, kil) - F * .16 * smoothstep(.0, .10, f) * smoothstep(.22, .10, f);
      c *= ljus; c += (vec3(r, h21(c0 + 17.), h21(c0 + 31.)) - .5) * .13 * pens; c = mix(c, r > .5 ? c * vec3(1.18, 1.02, .82) : c * vec3(.86, .95, 1.20), .55 * pens); float g = dot(c, vec3(.3, .59, .11)); c = mix(vec3(g), c, 1.10 + .18 * F); c *= .95 + .10 * brus(q * vec2(.12, .9));
      vec2 k = vUv - .5; gl_FragColor = vec4(c * (1.04 - dot(k, k) * .4), 1.); }`,
    {t: {value: null}, uPV: {value: PV}, uI: {value: IPV}, uStl: {value: new THREE.Vector2()}, uFart: uniforms.uFart, uDrift: {value: 0}, uDpr: {value: 1}});
  // Sträckan läggs ihop bild för bild, så att inget hoppar när man drar i reglaget
  let vag = 0;
  return {
    scen, ogon: OGA, start: {x: 0, z: 0, gir: -.02, lut: .07, fov: 62}, hojd: () => 0,
    hall(p){ p.x = klamp(p.x, -6.6, 6.6); p.z = klamp(p.z, -14, 14); knuffa(p, ivagen); },
    uppdatera(t, dt){ const f = uniforms.uFart.value; uniforms.uTid.value = t; vag += t === 0 ? -vag : dt * f * 1.25; if (!lugnt) slut.uniforms.uDrift.value = vag * .35;
      for (const o of rorliga){ const L = o.langd, z = (o.tvars ? o.x : o.z) + o.v * vag, d = o.tvars ? .5 : .72; o.m.position[o.tvars ? 'x' : 'z'] = ((z + L * d) % L + L) % L - L * d; } },
    andraStorlek(b, h){ if (b === B && h === H) return; B = b; H = h; mal?.dispose(); mal = yta2d(b, h, {depthBuffer: true, samples: kvalitet > .5 ? 4 : 0}); slut.uniforms.uStl.value.set(b, h); slut.uniforms.uDpr.value = Math.max(1, h / 900); },
    rita(r, kamera){ stilla.copy(kamera.matrixWorldInverse).setPosition(0, 0, 0); PV.multiplyMatrices(kamera.projectionMatrix, stilla); IPV.copy(PV).invert(); r.setRenderTarget(mal); r.clear(); r.render(scen, kamera); r.setRenderTarget(null); slut.uniforms.t.value = mal.texture; slut.rita(r); },
    reglage: [{typ: 'skala', id: 'fart', min: 0, max: 1.3, steg: .002, varde: .8, vid: v => uniforms.uFart.value = v}],
    punkter: [{id: 'hast', pos: new THREE.Vector3(2.6, 3.5, -9.6), folj: djur}, {id: 'manifest', pos: new THREE.Vector3(-2, 3.6, -6)}, {id: 'krig', pos: new THREE.Vector3(9, 23, -46), folj: rorliga.at(-1).m}],
    rensa(){ stada(scen); mal?.dispose(); slut.rensa(); },
  };
}
