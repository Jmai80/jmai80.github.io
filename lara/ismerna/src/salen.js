// Utställningssalen: en vägg för varje tavla och en tidslinje i golvet.
import * as THREE from '../three.module.min.js';
import {slaIhop, flytta, rgb, duk, textur, GLSL_BRUS} from './verktyg.js';
import {Spegel} from './skarm.js';
import {lada, svarv, yta} from './former.js';
import {VERK, RIKTNINGAR} from './texter.js';

export const R = 7.8, HOJD = 5.4, TB = 4.35, TH = 2.9, TY = 2.32;   // rummets mått och tavlornas storlek
const N = VERK.length + 1, STEG = Math.PI * 2 / N, HALV = R * Math.tan(STEG / 2);
export const vinkel = i => Math.PI + (i + 1) * STEG;              // 0 är rakt fram, medurs. Ingången ligger bakom.
const FONT = '"Familjen Grotesk", system-ui, sans-serif';

const RUMSLJUS = `
  // Dagsljus genom taket: ljusast mitt i rummet och högt på väggarna
  vec3 takljus(vec3 p, vec3 n){ float upp = n.y * .5 + .5; return mix(vec3(.86, .835, .80), vec3(1.0, 1.0, .99), upp) * (.84 + .16 * smoothstep(0., 5., p.y)); }`;

function stuckMaterial(){
  return new THREE.ShaderMaterial({side: THREE.DoubleSide,
    vertexShader: 'attribute vec3 farg; attribute float glans; varying vec3 vF, vN, vP; varying float vG; void main(){ vF = farg; vG = glans; vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `varying vec3 vF, vN, vP; varying float vG; ${GLSL_BRUS} ${RUMSLJUS}
      void main(){ vec3 n = normalize(vN), v = normalize(cameraPosition - vP); if (dot(n, v) < 0.) n = -n;
        vec3 c = vF * takljus(vP, n) * (.86 + .22 * max(dot(n, normalize(vec3(-vP.x, 5., -vP.z))), 0.));
        c *= 1. - .30 * exp(-max(vP.y, 0.) * 7.) * step(.5, 1. - abs(n.y));
        vec3 r = reflect(-v, n); float g = smoothstep(-.3, .9, r.y) * .75 + .55 * pow(max(r.y, 0.), 6.) + .12 * brus(vP.xy * 30.);
        c = mix(c, vF * (.42 + .95 * g) + vec3(.22, .19, .12) * pow(max(r.y, 0.), 9.), vG);
        gl_FragColor = vec4(c, 1.); }`});
}

export function byggSalen(bilder){
  const scen = new THREE.Scene(), stuck = [], S = (geo, farg, glans = 0) => stuck.push({geo, farg: rgb(farg), glans: [glans]});
  const laddade = [];
  scen.background = new THREE.Color(.93, .92, .90);
  const vagg = (i) => { const g = new THREE.Group(), a = vinkel(i); g.position.set(Math.sin(a) * R, 0, -Math.cos(a) * R); g.rotation.y = -a; scen.add(g); return g; };   // lokala +z pekar in i rummet
  const plats = (geo, i) => { const a = vinkel(i); return geo.rotateY(-a).translate(Math.sin(a) * R, 0, -Math.cos(a) * R); };

  /* ---- Väggarna ---- */
  const verk = [];
  for (let i = -1; i < VERK.length; i++){
    const id = i < 0 ? null : VERK[i], d = id && RIKTNINGAR[id], g = vagg(i), farg = d ? d.vagg : '#e9e4da', ljust = !d || d.ljusVagg;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(HALV * 2, HOJD), new THREE.ShaderMaterial({
      uniforms: {uF: {value: new THREE.Vector3(...rgb(farg))}, uT: {value: d ? 1 : 0}, uH: {value: 0}},
      vertexShader: 'varying vec2 p; void main(){ p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `varying vec2 p; uniform vec3 uF; uniform float uT, uH; ${GLSL_BRUS}
        float lampa(float x, float y){ float d = max(5.15 - y, 0.), w = .50 + d * .40; return exp(-x * x / (w * w) * 1.5) * smoothstep(5.2, 4.1, y) * exp(-d * .13); }
        void main(){ float y = p.y + ${(HOJD / 2).toFixed(2)}, x = p.x, H = ${HALV.toFixed(3)};
          float l = .66 + .16 * smoothstep(0., 5.4, y); l += uT * (.44 + .14 * uH) * (lampa(x - 1.25, y) + lampa(x + 1.25, y));
          l *= 1. - .34 * exp(-(H - abs(x)) * 1.9); l *= 1. - .26 * exp(-y * 1.9); l *= 1. - .22 * exp(-(5.4 - y) * 2.4);
          vec2 q = abs(vec2(x, y - ${TY.toFixed(2)} + .10)) - vec2(${(TB / 2 + .10).toFixed(3)}, ${(TH / 2 + .10).toFixed(3)}); float s = length(max(q, 0.)) + min(max(q.x, q.y), 0.); l *= 1. - uT * .46 * exp(-max(s, 0.) * 7.);
          vec3 c = uF * l * (1. + .035 * (brus(p * 2.3) - .5) + .025 * (brus(p * vec2(60., 14.)) - .5)); c += vec3(.045, .03, .012) * exp(-y * .9);
          gl_FragColor = vec4(c, 1.); }`}));
    m.position.y = HOJD / 2; g.add(m);
    // Sockel, pilastrar och taklist
    S(plats(lada(0, .15, .035, HALV * 2, .30, .07), i), '#ded8cc'); S(plats(lada(0, .315, .05, HALV * 2, .035, .10), i), '#eae5da');
    S(plats(flytta(yta(1, 14, (u, v) => { const a = v * Math.PI / 2; return [(u - .5) * 2 * (HALV - Math.sin(a) * .62 * Math.tan(STEG / 2)), HOJD + (1 - Math.cos(a)) * .62 - .02, Math.sin(a) * .62]; }), 0, 0, 0), i), '#efebe2');
    S(plats(lada(0, HOJD - .06, .07, HALV * 2, .12, .16), i), '#f3efe7'); S(plats(lada(0, HOJD - .24, .035, HALV * 2, .05, .07), i), '#e8e3d8');
    const hv = new THREE.CylinderGeometry(.27, .27, HOJD, 10); { const a = vinkel(i) + STEG / 2, r = R / Math.cos(STEG / 2) - .06; S(hv.translate(Math.sin(a) * r, HOJD / 2, -Math.cos(a) * r), '#f1ede4'); S(new THREE.CylinderGeometry(.36, .38, .34, 10).translate(Math.sin(a) * r, .17, -Math.cos(a) * r), '#e6e1d6'); S(new THREE.CylinderGeometry(.42, .29, .22, 10).translate(Math.sin(a) * r, HOJD - .2, -Math.cos(a) * r), '#f5f1e9'); }
    const blackt = ljust ? '#191613' : '#fbf8f1';
    const text = (b, h, px, rita, x, y) => { const c = duk(px, Math.round(px * h / b), rita), t = textur(c), mm = new THREE.Mesh(new THREE.PlaneGeometry(b, h), new THREE.MeshBasicMaterial({map: t, transparent: true, depthWrite: false})); mm.position.set(x, y, .012); g.add(mm); return mm; };
    if (d){
      // Rubriken på väggen
      text(TB + .2, .72, 2048, (x, b, h) => { x.fillStyle = blackt; x.textBaseline = 'alphabetic'; x.font = `400 ${h * .335}px ${FONT}`; const ar = d.ar.join('–'), w = x.measureText(ar).width; x.textAlign = 'right'; x.fillText(ar, b - 50, h * .76); x.textAlign = 'left'; let s = h * .72; do { x.font = `700 ${s}px ${FONT}`; s *= .98; } while (x.measureText(d.namn).width > b - w - 150); x.fillText(d.namn, 0, h * .76); }, .06, TY + TH / 2 + .56);
      // Tavlan
      const mat = new THREE.ShaderMaterial({uniforms: {t: {value: null}, uFinns: {value: 0}, uHover: {value: 0}, uGrund: {value: new THREE.Vector3(...rgb('#e9e2d2'))}},
        vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
        fragmentShader: 'varying vec2 u; uniform sampler2D t; uniform float uFinns, uHover; uniform vec3 uGrund; void main(){ vec3 c = mix(uGrund, texture2D(t, u).rgb, uFinns); vec2 q = min(u, 1. - u) * vec2(1.5, 1.); float k = min(q.x, q.y); c *= .97 + .05 * uHover; c *= 1. - .28 * exp(-k * 95.); gl_FragColor = vec4(c, 1.); }'});
      const tavla = new THREE.Mesh(new THREE.PlaneGeometry(TB, TH), mat); tavla.position.set(0, TY, .055); tavla.userData.id = id; g.add(tavla);
      laddade.push(bilder(id).then(t => { if (t){ mat.uniforms.t.value = t; const s = performance.now(), f = () => { const k = Math.min(1, (performance.now() - s) / 600); mat.uniforms.uFinns.value = k; if (k < 1) requestAnimationFrame(f); }; f(); } }));
      // Ramen: en profil som löper runt tavlan
      const prof = d.ram === 'vit' ? [[0, .05], [0, .10], [.02, .115], [.16, .115], [.18, .10], [.18, 0]] : d.ram === 'svart' ? [[0, .05], [0, .13], [.05, .14], [.06, 0]] : [[0, .05], [.015, .085], [.05, .095], [.075, .15], [.12, .165], [.155, .125], [.19, .115], [.21, .07], [.21, 0]];
      const rf = {guld: '#c9993e', vit: '#f4f0e6', svart: '#1d1b1a', tra: '#7a4f2e'}[d.ram], gl = {guld: .85, vit: 0, svart: .22, tra: .25}[d.ram], hx = TB / 2, hy = TH / 2;
      for (let k = 0; k < prof.length - 1; k++){ const [a0, z0] = prof[k], [a1, z1] = prof[k + 1], h = (a, z) => [[-hx - a, -hy - a, z], [hx + a, -hy - a, z], [hx + a, hy + a, z], [-hx - a, hy + a, z]], A = h(a0, z0), B = h(a1, z1), p = []; for (let j = 0; j < 4; j++){ const q = (j + 1) % 4; p.push(...A[j], ...B[j], ...B[q], ...A[j], ...B[q], ...A[q]); } const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); geo.computeVertexNormals(); S(plats(geo.translate(0, TY, .0), i), rf, gl); }
      // Seurat och Signac målade gärna en kant av prickar runt motivet
      if (d.ram === 'vit'){ const c = duk(1500, 1000, (x, b, h) => { const f = ['#2a5796', '#574a9c', '#dd8a42', '#2c7254', '#a02a58', '#f3a848']; let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647; for (let q = 0; q < 5200; q++){ const v = r() * 2 * (b + h), t = r() * 34 + 5; const [px, py] = v < b ? [v, t] : v < b + h ? [b - t, v - b] : v < 2 * b + h ? [v - b - h, h - t] : [t, v - 2 * b - h]; x.fillStyle = f[r() * f.length | 0]; x.beginPath(); x.arc(px, py, 3.4 + r() * 1.6, 0, 7); x.fill(); } }); const p = new THREE.Mesh(new THREE.PlaneGeometry(TB + .30, TH + .30), new THREE.MeshBasicMaterial({map: textur(c), transparent: true, depthWrite: false})); p.position.set(0, TY, .1165); g.add(p); }
      const n = new THREE.Vector3(0, 0, 1).applyQuaternion(g.quaternion), mitt = new THREE.Vector3(0, TY, .055).applyMatrix4(g.matrixWorld.compose(g.position, g.quaternion, g.scale));
      verk.push({id, i, tavla, mat, vagg: m, n, mitt, a: vinkel(i)});
    } else {
// Lika bred som tavlorna, så att pelarna inte skymmer och texten ryms på en stående telefon
      text(TB, 3.3, 1600, (x, b, h) => { x.fillStyle = blackt; x.textBaseline = 'alphabetic'; x.font = `700 ${b * .235}px ${FONT}`; x.fillText('Ismerna', 0, h * .29); x.font = `400 ${b * .0615}px ${FONT}`; ['Mellan 1870 och 1940 bytte konsten', 'skepnad gång på gång.', 'Här hänger sju av riktningarna i', 'tidsordning.', 'Välj en tavla och kliv in i den.'].forEach((r, k) => x.fillText(r, 6, h * (.43 + k * .095 + (k > 1 ? .035 : 0) + (k > 3 ? .035 : 0)))); }, 0, 2.7);
    }
  }

  /* ---- Taket med lanterninen ---- */
  const hepta = (r, y) => Array.from({length: N}, (_, i) => { const a = vinkel(i) + STEG / 2; return [Math.sin(a) * r, y, -Math.cos(a) * r]; });
  const band = (r0, y0, r1, y1, farg) => { const a = hepta(r0, y0), b = hepta(r1, y1), p = []; for (let i = 0; i < N; i++){ const j = (i + 1) % N; p.push(...a[i], ...b[i], ...b[j], ...a[i], ...b[j], ...a[j]); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); S(g, farg); };
  const RY = (R - .6) / Math.cos(STEG / 2); band(RY, HOJD + .6, 6.0, HOJD + .72, '#f3efe7'); band(6.0, HOJD + .72, 5.85, HOJD + .60, '#e2dccf'); band(5.85, HOJD + .60, 5.7, HOJD + .72, '#efebe2'); band(5.7, HOJD + .72, 5.7, HOJD + 1.05, '#f8f5ee');
  { const a = hepta(5.7, HOJD + 1.05), p = [], u = []; for (let i = 0; i < N; i++){ const j = (i + 1) % N; p.push(...a[i], 0, HOJD + 2.9, 0, ...a[j]); u.push(0, 0, .5, 1, 1, 0); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2));
    scen.add(new THREE.Mesh(g, new THREE.ShaderMaterial({side: THREE.DoubleSide, vertexShader: 'varying vec2 u; varying vec3 p; void main(){ u = uv; p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `varying vec2 u; varying vec3 p; ${GLSL_BRUS} void main(){ vec3 c = mix(vec3(.80, .89, .97), vec3(1.), .55 + .45 * smoothstep(.3, .75, moln(p.xz * .28 + 3.))); float b = max(u.x - u.y * .5, 0.) / max(1. - u.y, .01); float s = min(abs(fract(b * 4. + .5) - .5) * (1. - u.y) * 1.05, abs(fract(u.y * 4. + .5) - .5) * 1.0); s = min(s, min(b, 1. - b) * (1. - u.y) * 3.); c = mix(vec3(.46, .47, .48), c, smoothstep(.016, .030, s)); gl_FragColor = vec4(c, 1.); }`}))); }

  /* ---- Bänken mitt i rummet ---- */
  S(svarv([[.001, .46], [.80, .46], [.87, .42], [.87, .34], [.82, .31], [.001, .31]].reverse(), 44), '#6b4a3c'); for (let i = 0; i < 7; i++){ const a = i / 7 * 6.2832; S(new THREE.CylinderGeometry(.03, .022, .31, 10).translate(Math.sin(a) * .66, .155, Math.cos(a) * .66), '#a77a4a'); }
  const st = new THREE.Mesh(slaIhop(stuck, {farg: 3, glans: 1}), stuckMaterial()); scen.add(st);

  /* ---- Golvet: fiskbensparkett som speglar rummet ---- */
  const spegel = new Spegel(0);
  const golv = new THREE.Mesh(new THREE.CircleGeometry(R / Math.cos(STEG / 2) + .1, 48).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({uniforms: {uS: {value: spegel.mal.texture, behall: true}, uM: {value: spegel.matris}, uPa: {value: 1}},
    vertexShader: 'uniform mat4 uM; varying vec3 vP; varying vec4 vS; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vS = uM * w; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `varying vec3 vP; varying vec4 vS; uniform sampler2D uS; uniform float uPa; ${GLSL_BRUS}
      void main(){ vec2 p = mat2(.7071, .7071, -.7071, .7071) * vP.xz / .125, q = floor(p); float n = 5., k = mod(q.x - q.y, 2. * n); vec2 id, u;
        if (k < n){ id = vec2(q.x - k, q.y); u = vec2((p.x - id.x) / n, fract(p.y)); } else { id = vec2(q.x, q.y - (2. * n - 1. - k)); u = vec2((p.y - id.y) / n, fract(p.x)); id += 71.; }
        float h = h21(id), a = brus(vec2(u.x * 5. + h * 90., u.y * 3.5 + h * 40.)), b = brus(vec2(u.x * 14. + h * 30., u.y * 26. + h * 77.));
        vec3 tra = mix(vec3(.60, .425, .265), vec3(.75, .575, .385), h * .62 + a * .38) * (.90 + .15 * b); float avst = length(cameraPosition - vP), f = smoothstep(9., 2., avst);
        vec2 e = min(u, 1. - u) * vec2(n, 1.); tra *= 1. - .42 * f * (1. - smoothstep(.0, .07, min(e.x, e.y)));
        float d = 1e3; for (int i = 0; i < ${N}; i++){ float w = 3.14159265 + float(i) * ${STEG.toFixed(6)}; d = min(d, ${R.toFixed(2)} - dot(vP.xz, vec2(sin(w), -cos(w)))); }
        float l = (.70 + .32 * exp(-dot(vP.xz, vP.xz) * .035)) * (1. - .42 * exp(-d * 2.6)) * (1. - .40 * exp(-max(length(vP.xz) - .74, 0.) * 4.));
        vec3 v = normalize(cameraPosition - vP); vec2 s = vS.xy / vS.w + (vec2(h, h21(id + 9.)) - .5) * .006 + (vec2(a, b) - .5) * .004; vec3 r = vec3(0.); float g = min(.006 + d * .0, .02);
        r += texture2D(uS, s).rgb * .28 + texture2D(uS, s + vec2(0., .007)).rgb * .18 + texture2D(uS, s - vec2(0., .007)).rgb * .18 + texture2D(uS, s + vec2(.004, .014)).rgb * .18 + texture2D(uS, s - vec2(.004, .014)).rgb * .18;
        float fr = .10 + .52 * pow(1. - max(v.y, 0.), 3.2); vec3 c = tra * l; c = mix(c, r * (.80 + .25 * tra), fr * uPa); gl_FragColor = vec4(c, 1.); }`}));
  scen.add(golv);
  // Tidslinjen i golvet: ett år är fyra grader
  const arVinkel = y => (y - 1905) * 4 * Math.PI / 180, golvtext = new THREE.Group(); scen.add(golvtext);
  const bage = (r0, r1, a0, a1, map, farg) => { const n = Math.max(6, Math.ceil(Math.abs(a1 - a0) * 26)), g = yta(n, 1, (u, v) => { const a = a0 + (a1 - a0) * u, r = r0 + (r1 - r0) * v; return [Math.sin(a) * r, .004, -Math.cos(a) * r]; }), uv = []; for (let j = 0; j <= 1; j++) for (let i = 0; i <= n; i++) uv.push(i / n, j); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({map, color: farg ? new THREE.Color(...rgb(farg)) : 0xffffff, transparent: true, opacity: map ? 1 : .9, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4})); golvtext.add(m); return m; };
  const RAD = {impressionism: 0, postimpressionism: 1, symbolism: 2, expressionism: 0, kubism: 1, futurism: 2, surrealism: 0};
  bage(3.62, 3.65, arVinkel(1868), arVinkel(1942), null, '#8a6a34');
  for (let y = 1870; y <= 1940; y += 5) bage(y % 10 ? 3.65 : 3.65, y % 10 ? 3.76 : 3.88, arVinkel(y) - .004, arVinkel(y) + .004, null, '#8a6a34');
  for (let y = 1870; y <= 1940; y += 10){ const b = .115; bage(3.92, 4.30, arVinkel(y) - b * 1.35, arVinkel(y) + b * 1.35, textur(duk(256, 76, (x, w, h) => { x.fillStyle = '#1d140a'; x.font = `700 ${h * .86}px ${FONT}`; x.textAlign = 'center'; x.fillText(y, w / 2, h * .82); }))); }
  for (const id of VERK){ const d = RIKTNINGAR[id], r = 3.30 - RAD[id] * .37, a0 = arVinkel(d.ar[0]), a1 = arVinkel(d.ar[1]), w = Math.round((a1 - a0) * (r + .15) * 330); bage(r, r + .30, a0 + .006, a1 - .006, textur(duk(w, 100, (x, b, h) => { x.fillStyle = d.vagg; x.fillRect(0, 0, b, h); x.fillStyle = d.ljusVagg ? '#191613' : '#fbf8f1'; let s = 62; do { x.font = `600 ${s}px ${FONT}`; s -= 2; } while (x.measureText(d.namn).width > b - 26 && s > 20); x.textBaseline = 'middle'; x.fillText(d.namn, 14, h * .54); }))); }

  return {
    scen, verk, golv, klar: Promise.all(laddade), vinkel,
    hall(p){ for (let i = -1; i < N - 1; i++){ const a = vinkel(i), nx = Math.sin(a), nz = -Math.cos(a), d = p.x * nx + p.z * nz, max = R - 1.5; if (d > max){ p.x -= nx * (d - max); p.z -= nz * (d - max); } } const r = Math.hypot(p.x, p.z); if (r < 1.45){ const k = r > .01 ? 1.45 / r : 1; p.x = r > .01 ? p.x * k : 0; p.z = r > .01 ? p.z * k : 1.45; } },
    storlek(b, h, kv){ spegel.storlek(b * (kv > .6 ? .5 : .33), h * (kv > .6 ? .5 : .33)); golv.material.uniforms.uPa.value = kv > .35 ? 1 : .0; },
    rita(r, kamera, kv = 1){ if (kv > .35){ golv.visible = golvtext.visible = false; spegel.rita(r, scen, kamera); golv.visible = golvtext.visible = true; } r.render(scen, kamera); },
  };
}
