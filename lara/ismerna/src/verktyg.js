// Små hjälpfunktioner som alla världar använder.
import * as THREE from '../three.module.min.js';

// Slumptal som blir likadana varje gång, så att världen ser ut precis som på tavlan i salen.
export function slump(fro){
  let a = fro >>> 0;
  return () => {
    a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

export const klamp = (v, a, b) => v < a ? a : v > b ? b : v;
export const blanda = (a, b, t) => a + (b - a) * t;
export const mjuk = (a, b, v) => { const t = klamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const rgb = h => { const n = parseInt(h.slice(1), 16); return [(n >> 16) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };

// Mjukt brus i två och tre dimensioner, från 0 till 1
const hash = (x, y, z) => {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(z, 2147483647 - 1640531527) | 0;
  h = Math.imul(h ^ h >>> 13, 1274126177);
  return ((h ^ h >>> 16) >>> 0) / 4294967296;
};
export function brus(x, y, z = 0){
  const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z);
  let u = x - X, v = y - Y, w = z - Z;
  u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); w = w * w * (3 - 2 * w);
  const plan = k => blanda(
    blanda(hash(X, Y, k), hash(X + 1, Y, k), u),
    blanda(hash(X, Y + 1, k), hash(X + 1, Y + 1, k), u), v);
  return w ? blanda(plan(Z), plan(Z + 1), w) : plan(Z);
}
export function moln(x, y, z = 0, varv = 4){       // flera lager brus ovanpå varandra
  let s = 0, a = .5, n = 0;
  for (let i = 0; i < varv; i++){ s += a * brus(x, y, z); n += a; a *= .5; x = x * 2.03 + 17.1; y = y * 2.03 + 9.2; z = z * 2.03 + 3.7; }
  return s / n;
}

// Slår ihop flera former till en. Varje del kan få egna värden per hörn, till exempel en färg.
export function slaIhop(delar, extra = {}){
  let n = 0;
  const ut = delar.map(d => { const g = d.geo.index ? d.geo.toNonIndexed() : d.geo; n += g.attributes.position.count; return g; });
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), geo = new THREE.BufferGeometry();
  const fler = Object.entries(extra).map(([namn, antal]) => [namn, antal, new Float32Array(n * antal)]);
  let i = 0;
  ut.forEach((g, k) => {
    pos.set(g.attributes.position.array, i * 3);
    if (!g.attributes.normal) g.computeVertexNormals();
    nor.set(g.attributes.normal.array, i * 3);
    const m = g.attributes.position.count;
    for (const [namn, antal, falt] of fler){
      const v = delar[k][namn];
      if (v == null) continue;
      if (v.length === m * antal && m > 1) falt.set(v, i * antal);
      else for (let j = 0; j < m; j++) for (let q = 0; q < antal; q++) falt[(i + j) * antal + q] = v[q] ?? v;
    }
    i += m;
  });
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  for (const [namn, antal, falt] of fler) geo.setAttribute(namn, new THREE.BufferAttribute(falt, antal));
  return geo;
}

// Placerar en form: plats, vridning och skala i ett svep
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _s = new THREE.Vector3();
export function flytta(geo, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1, sy, sz){
  _m.compose(_p.set(x, y, z), _q.setFromEuler(_e.set(rx, ry, rz, 'YXZ')), _s.set(s, sy ?? s, sz ?? s));
  return geo.applyMatrix4(_m);
}

export function duk(b, h, rita){
  const c = document.createElement('canvas'); c.width = b; c.height = h;
  rita(c.getContext('2d'), b, h); return c;
}
export function textur(c, val = {}){
  const t = new THREE.CanvasTexture(c);
  t.anisotropy = 8;
  return Object.assign(t, val);
}

// Knuffar undan besökaren från träd, människor och annat som står i vägen
export function knuffa(p, hinder){
  for (const [x, z, r] of hinder){ const dx = p.x - x, dz = p.z - z, d = Math.hypot(dx, dz); if (d < r && d > .001){ p.x = x + dx / d * r; p.z = z + dz / d * r; } }
}

// Kastar bort allt i en scen när man lämnar världen
export function stada(scen){
  scen.traverse(o => {
    o.geometry?.dispose();
    for (const m of [].concat(o.material || [])){
      for (const v of Object.values(m)) if (v?.isTexture) v.dispose();
      for (const u of Object.values(m.uniforms || {})) if (u.value?.isTexture && !u.behall) u.value.dispose();
      m.dispose();
    }
  });
}

// Brus för grafikkortet
export const GLSL_BRUS = `
float h11(float p){ p=fract(p*.1031); p*=p+33.33; p*=p+p; return fract(p); }
float h21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float h31(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float brus(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float brus3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }
float moln(vec2 p){ float s=0.,a=.5; for(int i=0;i<4;i++){ s+=a*brus(p); p=p*2.03+vec2(17.1,9.2); a*=.5; } return s/.9375; }
float moln3(vec3 p){ float s=0.,a=.5; for(int i=0;i<4;i++){ s+=a*brus3(p); p=p*2.03+vec3(17.1,9.2,3.7); a*=.5; } return s/.9375; }
`;
