// Färger som ändras med ljuset. Varje material har en ljus och en mörk färg för varje tid,
// och allt ligger i en liten bild som grafikkortet slår upp färgerna i.
import * as THREE from '../three.module.min.js';
import {rgb, blanda, GLSL_BRUS} from './verktyg.js';

export function gorDagspalett(M){
  const namn = Object.keys(M), B = 64, H = namn.length * 2, d = new Uint8Array(B * H * 4);
  namn.forEach((k, r) => M[k].forEach((rad, s) => {
    const f = rad.split(' ').map(x => rgb('#' + x));
    for (let i = 0; i < B; i++){
      const t = i / (B - 1) * (f.length - 1), a = Math.min(f.length - 2, Math.floor(t)), q = t - a, p = ((r * 2 + s) * B + i) * 4;
      for (let c = 0; c < 3; c++) d[p + c] = blanda(f[a][c], f[a + 1][c], q) * 255;
      d[p + 3] = 255;
    }
  }));
  const t = new THREE.DataTexture(d, B, H); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true;
  return {textur: t, nr: Object.fromEntries(namn.map((k, i) => [k, i])), glsl: `
    uniform sampler2D uPalett; uniform float uDag; uniform vec3 uSol;
    vec3 pal(float m, float s){ return texture2D(uPalett, vec2(uDag * .984 + .008, (m * 2. + s + .5) / ${H.toFixed(1)})).rgb; }`};
}

// Skuggor från höstackar och träd, uträknade direkt för varje penseldrag.
// Varje hinder: x, z, radie, höjd. Negativ radie betyder en kon.
export const skuggGLSL = n => `
  uniform vec4 uHinder[${n}];
  float skuggad(vec3 p){
    float s = 0.; vec2 d = uSol.xz; float l = max(length(d), .001); d /= l; float lut = max(uSol.y, .02) / l;
    for (int i = 0; i < ${n}; i++){
      vec4 h = uHinder[i]; vec2 v = h.xy - p.xz; float a = dot(v, d);
      if (a < -abs(h.z)) continue;
      float y = max(a, 0.) * lut + p.y; if (y > h.w) continue;
      float r = h.z < 0. ? -h.z * (1. - y / h.w) : h.z * sqrt(max(0., 1. - pow(2. * y / h.w - 1., 2.)));
      s = max(s, 1. - smoothstep(r * .8, r * 1.15 + a * .02, abs(v.x * d.y - v.y * d.x)));
    }
    return s;
  }`;

// Ytan under penseldragen, i samma färger
export function grundmaterial(uniforms, P, skugga = '', extra = {}){
  return new THREE.ShaderMaterial({uniforms, side: THREE.DoubleSide, ...extra,
    vertexShader: `attribute float mtrl; varying float vM, vL; varying vec3 vP; ${GLSL_BRUS} ${P.glsl} ${skugga}
      void main(){ vM = mtrl; vP = position; vec4 w = modelMatrix * vec4(position, 1.); vec3 n = normalize(mat3(modelMatrix) * normal);
        vL = dot(n, uSol) * .6 + .45; ${skugga ? 'vL -= skuggad(w.xyz) * .7;' : ''}
        gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `varying float vM, vL; varying vec3 vP; ${GLSL_BRUS} ${P.glsl}
      void main(){ float l = smoothstep(.2, .75, vL + (brus3(vP * 1.7) - .5) * .4);
        gl_FragColor = vec4(mix(pal(floor(vM + .5), 1.), pal(floor(vM + .5), 0.), l) * .97, 1.); }`});
}

// Solens väg över himlen. t går från gryning (0) till skymning (1).
export function solvag(t, fran, till, topp, v = new THREE.Vector3()){
  const az = fran + (till - fran) * t, e = .05 + topp * Math.sin(Math.PI * t) ** 1.25;
  return v.set(Math.sin(az) * Math.cos(e), Math.sin(e), -Math.cos(az) * Math.cos(e));
}
