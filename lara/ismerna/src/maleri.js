// Målarverktygen: prickar och penseldrag som läggs ut i tre dimensioner.
import * as THREE from '../three.module.min.js';
import {rgb, brus, klamp, duk, textur, GLSL_BRUS} from './verktyg.js';

/* ---------- Färger ---------- */

// En palett är en lista med rena färger och hur vanliga de är.
// val() plockar en färg, medel är den färg som ögat ser när prickarna flyter ihop.
export function palett(lista){
  const f = lista.map(([h, w]) => [rgb(h), w]), sum = f.reduce((s, x) => s + x[1], 0);
  const medel = [0, 1, 2].map(k => f.reduce((s, x) => s + x[0][k] * x[1], 0) / sum);
  return {medel, val(r){ let v = r * sum; for (const x of f){ v -= x[1]; if (v <= 0) return x[0]; } return f[0][0]; }};
}

/* ---------- Var färgen ska hamna ---------- */

// Håller reda på var det redan ligger färg, sett från mitten, så att prickarna inte klumpar ihop sig.
export class Raster {
  constructor(minst){
    this.minst = minst; this.n = Math.ceil(2 / (minst * .72));
    this.vem = new Int32Array(6 * this.n * this.n); this.rikt = new Float32Array(this.vem.length * 3);
  }
  ledig(x, y, z, vem){
    const ax = Math.abs(x), ay = Math.abs(y), az = Math.abs(z), n = this.n;
    let s, u, v;
    if (ax >= ay && ax >= az){ s = x > 0 ? 0 : 1; u = y / ax; v = z / ax; }
    else if (ay >= az){ s = y > 0 ? 2 : 3; u = x / ay; v = z / ay; }
    else { s = z > 0 ? 4 : 5; u = x / az; v = y / az; }
    const i = klamp((u + 1) / 2 * n | 0, 0, n - 1), j = klamp((v + 1) / 2 * n | 0, 0, n - 1), bas = s * n * n, m = Math.cos(this.minst);
    for (let q = Math.max(0, j - 1); q <= Math.min(n - 1, j + 1); q++) for (let p = Math.max(0, i - 1); p <= Math.min(n - 1, i + 1); p++){
      const k = bas + q * n + p;
      if (this.vem[k] === vem && this.rikt[k * 3] * x + this.rikt[k * 3 + 1] * y + this.rikt[k * 3 + 2] * z > m) return false;
    }
    const k = bas + j * n + i;
    this.vem[k] = vem; this.rikt[k * 3] = x; this.rikt[k * 3 + 1] = y; this.rikt[k * 3 + 2] = z;
    return true;
  }
}

// Går igenom en form triangel för triangel och lägger ut punkter på ytan. Tätheten räknas per
// synvinkel från mitten av världen, så att nära och långt borta ser lika tätt målat ut.
let rasterNr = 1;
export function spridUt(geo, {tathet, mitt, nara = 2.2, rnd, baksida = .35, raster = null}, lagg){
  const g = geo.index ? geo.toNonIndexed() : geo, a = g.attributes.position.array, n = g.attributes.normal.array;
  const fram = rasterNr++, bak = rasterNr++, mx = mitt.x, my = mitt.y, mz = mitt.z, extra = raster ? 2 : 1;
  const del = (A, B, C, NA, NB, NC, djup) => {
    const cx = (A[0] + B[0] + C[0]) / 3 - mx, cy = (A[1] + B[1] + C[1]) / 3 - my, cz = (A[2] + B[2] + C[2]) / 3 - mz;
    const d = Math.max(Math.hypot(cx, cy, cz), nara);
    const e = [Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]), Math.hypot(B[0] - C[0], B[1] - C[1], B[2] - C[2]), Math.hypot(C[0] - A[0], C[1] - A[1], C[2] - A[2])];
    const l = Math.max(...e);
    if (l > d * .4 && djup < 12){
      const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2];
      if (l === e[0]){ const M = mid(A, B), N = mid(NA, NB); del(A, M, C, NA, N, NC, djup + 1); del(M, B, C, N, NB, NC, djup + 1); }
      else if (l === e[1]){ const M = mid(B, C), N = mid(NB, NC); del(A, B, M, NA, NB, N, djup + 1); del(A, M, C, NA, N, NC, djup + 1); }
      else { const M = mid(C, A), N = mid(NC, NA); del(A, B, M, NA, NB, N, djup + 1); del(M, B, C, N, NB, NC, djup + 1); }
      return;
    }
    const ux = B[0] - A[0], uy = B[1] - A[1], uz = B[2] - A[2], vx = C[0] - A[0], vy = C[1] - A[1], vz = C[2] - A[2];
    const X = uy * vz - uz * vy, Y = uz * vx - ux * vz, Z = ux * vy - uy * vx, L = Math.hypot(X, Y, Z);
    if (L < 1e-12) return;
    const vinkel = -(X * cx + Y * cy + Z * cz) / (L * d), mot = vinkel > 0;
    const vantat = L / 2 * tathet * extra / (d * d) * (.12 + .88 * Math.abs(vinkel)) * (mot ? 1 : baksida);
    for (let k = Math.floor(vantat + rnd()); k > 0; k--){
      let r = rnd(), s = rnd(); if (r + s > 1){ r = 1 - r; s = 1 - s; }
      const t = 1 - r - s, p = [A[0] * t + B[0] * r + C[0] * s, A[1] * t + B[1] * r + C[1] * s, A[2] * t + B[2] * r + C[2] * s];
      const dx = p[0] - mx, dy = p[1] - my, dz = p[2] - mz, dd = Math.hypot(dx, dy, dz) || 1;
      if (raster && dd > nara && !raster.ledig(dx / dd, dy / dd, dz / dd, mot ? fram : bak)) continue;
      const q = [NA[0] * t + NB[0] * r + NC[0] * s, NA[1] * t + NB[1] * r + NC[1] * s, NA[2] * t + NB[2] * r + NC[2] * s], ql = Math.hypot(...q) || 1;
      lagg(p, [q[0] / ql, q[1] / ql, q[2] / ql], Math.max(dd, nara));
    }
  };
  const h = (f, i) => [f[i], f[i + 1], f[i + 2]];
  for (let i = 0; i < a.length; i += 9) del(h(a, i), h(a, i + 3), h(a, i + 6), h(n, i), h(n, i + 3), h(n, i + 6), 0);
}

// Riktningar jämnt fördelade över en kula, för himmel, hav och mark
export function riktningar(antal, ryck, rnd, lagg){
  const g = Math.PI * (3 - Math.sqrt(5)), r = ryck / Math.sqrt(antal);
  for (let i = 0; i < antal; i++){
    let y = 1 - 2 * (i + .5) / antal + (rnd() - .5) * r; y = klamp(y, -1, 1);
    const a = i * g + (rnd() - .5) * r * 2, s = Math.sqrt(1 - y * y);
    lagg(Math.cos(a) * s, y, Math.sin(a) * s);
  }
}

/* ---------- Prickar ---------- */

export class Prickar {
  constructor(){ this.pos = []; this.farg = []; this.matt = []; }
  lagg(p, f, radie, rorelse = 0){ this.pos.push(p[0], p[1], p[2]); this.farg.push(f[0], f[1], f[2]); this.matt.push(radie, rorelse); }
  mesh(uniforms, rorelse = ''){
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('farg', new THREE.Float32BufferAttribute(this.farg, 3));
    g.setAttribute('matt', new THREE.Float32BufferAttribute(this.matt, 2));
    this.pos = this.farg = this.matt = null;
    const m = new THREE.ShaderMaterial({
      uniforms, alphaToCoverage: true,
      vertexShader: `
        attribute vec3 farg; attribute vec2 matt;
        uniform float uSkala, uStorlek, uTid;
        varying vec3 vF; varying float vFro;
        void main(){
          vec3 p = position; float ror = matt.y;
          ${rorelse}
          vec4 mv = modelViewMatrix * vec4(p, 1.);
          vFro = fract(sin(dot(position.xz, vec2(12.9898, 78.233))) * 43758.5453);
          vF = farg;
          gl_PointSize = clamp(2. * matt.x * uStorlek * uSkala / -mv.z, 1.6, 160.);
          gl_Position = projectionMatrix * mv;
          // Pricken räknas som lite närmare än den är, annars skär marken bort halva
          vec4 n = projectionMatrix * vec4(mv.xyz * .93, 1.);
          gl_Position.z = n.z / n.w * gl_Position.w;
        }`,
      fragmentShader: `
        varying vec3 vF; varying float vFro;
        void main(){
          vec2 q = gl_PointCoord * 2. - 1.;
          float v = atan(q.y, q.x), r = length(q) * (1. + .07 * sin(v * 3. + vFro * 40.) + .05 * sin(v * 5. - vFro * 70.));
          float a = 1. - smoothstep(.84, 1., r);
          if (a < .04) discard;
          // Lite tjock färg: ljusare upptill, mörkare i underkanten
          gl_FragColor = vec4(vF * (1. - .10 * q.y * r) + .025 * (1. - r), a);
        }`,
    });
    const o = new THREE.Points(g, m); o.frustumCulled = false; return o;
  }
}

/* ---------- Penseldrag ---------- */

// Åtta penslar i en bild. Röd kanal: var det finns färg. Grön kanal: stråna i penseln.
let _penslar;
export function penslar(){
  if (_penslar) return _penslar;
  const B = 256, H = 64, c = duk(B * 2, H * 4, (x) => {
    const bild = x.createImageData(B * 2, H * 4), d = bild.data;
    for (let k = 0; k < 8; k++) for (let j = 0; j < H; j++) for (let i = 0; i < B; i++){
      const u = i / (B - 1), v = j / (H - 1), f = k * 31.7;
      const stra = brus(v * 26 + f, u * 2.2 + f) * .6 + brus(v * 9 + f, u * 1.1 - f) * .4;
      const kant = Math.abs(v * 2 - 1) + (brus(u * 7 + f, k) - .5) * .22;
      const borjan = .05 + .10 * brus(v * 12, f) + .10 * (v * 2 - 1) ** 2, slut = .96 - .26 * brus(v * 15, f + 9) - .08 * (v * 2 - 1) ** 2;
      let a = klamp((.93 - kant) * 7, 0, 1) * klamp((u - borjan) * 22, 0, 1) * klamp((slut - u) * 14, 0, 1);
      a *= 1 - klamp((u - .55) * 2, 0, 1) * klamp((.46 - stra) * 9, 0, 1);         // penseln torkar mot slutet
      const p = ((k >> 1) * H + j) * B * 2 + (k & 1) * B + i;
      d[p * 4] = a * 255; d[p * 4 + 1] = klamp((stra - .5) * 1.7 + .5, 0, 1) * 255; d[p * 4 + 2] = 0; d[p * 4 + 3] = 255;
    }
    x.putImageData(bild, 0, 0);
  });
  _penslar = textur(c, {generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, flipY: false});
  return _penslar;
}

// Varje drag: plats, riktning och mått (längd, bredd, böj, slumptal), plus värden som världen själv väljer.
export class Drag {
  constructor(extra = 4){ this.pos = []; this.rikt = []; this.matt = []; this.x = []; this.extra = extra; }
  lagg(p, r, langd, bredd, boj, fro, x){
    this.pos.push(p[0], p[1], p[2]); this.rikt.push(r[0], r[1], r[2]); this.matt.push(langd, bredd, boj, fro);
    for (let i = 0; i < this.extra; i++) this.x.push(x[i] || 0);
  }
  get antal(){ return this.pos.length / 3; }
  // farg: GLSL som sätter A och B, penselns två färger. Får också ändra p, dir, L och W.
  mesh({uniforms, huvud = '', farg, leder = 3, narmare = .965, frag = ''}){
    const g = new THREE.InstancedBufferGeometry(), v = [], ix = [];
    for (let i = 0; i <= leder; i++) v.push(i / leder - .5, -.5, 0, i / leder - .5, .5, 0);
    for (let i = 0; i < leder; i++) ix.push(i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3);
    g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setIndex(ix);
    const ins = (namn, a, n) => g.setAttribute(namn, new THREE.InstancedBufferAttribute(new Float32Array(a), n));
    ins('iPos', this.pos, 3); ins('iRikt', this.rikt, 3); ins('iMatt', this.matt, 4); ins('iX', this.x, this.extra);
    g.instanceCount = this.antal;
    this.pos = this.rikt = this.matt = this.x = null;
    uniforms.uPensel = {value: penslar(), behall: true};
    const m = new THREE.ShaderMaterial({
      uniforms, alphaToCoverage: true, side: THREE.DoubleSide,
      vertexShader: `
        attribute vec3 iPos, iRikt; attribute vec4 iMatt; attribute vec${this.extra} iX;
        uniform float uTid;
        varying vec2 vUv; varying vec3 vA, vB; varying float vFro;
        ${GLSL_BRUS}
        ${huvud}
        void main(){
          vec3 p = iPos, dir = iRikt, A = vec3(1.), B = vec3(1.);
          float L = iMatt.x, W = iMatt.y, K = iMatt.z, fro = iMatt.w;
          ${farg}
          vA = A; vB = B; vFro = fro; vUv = position.xy + .5;
          vec4 mv = modelViewMatrix * vec4(p, 1.);
          vec3 t = (modelViewMatrix * vec4(dir, 0.)).xyz;
          float tl = length(t.xy); vec2 d = tl > .001 ? t.xy / tl : vec2(1., 0.);
          L *= mix(.45, 1., tl);
          float u = position.x;
          mv.xy += d * u * L + vec2(-d.y, d.x) * (position.y * W + (u * u - .08) * K * L);
          gl_Position = projectionMatrix * mv;
          vec4 n = projectionMatrix * vec4(mv.xyz * ${narmare.toFixed(3)}, 1.);
          gl_Position.z = n.z / n.w * gl_Position.w;
        }`,
      fragmentShader: `
        uniform sampler2D uPensel;
        varying vec2 vUv; varying vec3 vA, vB; varying float vFro;
        void main(){
          vec2 cell = vec2(floor(fract(vFro * 13.) * 2.), floor(fract(vFro * 29.) * 4.));
          vec4 s = texture2D(uPensel, (clamp(vUv, .01, .99) + cell) / vec2(2., 4.));
          if (s.r < .3) discard;
          vec3 c = mix(vA, vB, smoothstep(.30, .72, s.g)) * (.90 + .20 * s.g);
          ${frag}
          gl_FragColor = vec4(c, smoothstep(.25, .6, s.r));
        }`,
    });
    const o = new THREE.Mesh(g, m); o.frustumCulled = false; return o;
  }
}

/* ---------- Skuggor ---------- */

// Räknar ut om en punkt ligger i skugga bakom något runt, till exempel en trädkrona
export function iSkugga(p, sol, klot){
  for (const k of klot){
    const x = (p[0] - k[0]) / k[3], y = (p[1] - k[1]) / k[4], z = (p[2] - k[2]) / k[5];
    const a = sol[0] / k[3], b = sol[1] / k[4], c = sol[2] / k[5];
    const A = a * a + b * b + c * c, B = x * a + y * b + z * c, C = x * x + y * y + z * z - 1;
    if (C < 0) continue;                                  // punkten sitter på själva formen
    if (B < 0 && B * B - A * C > 0) return true;
  }
  return false;
}
