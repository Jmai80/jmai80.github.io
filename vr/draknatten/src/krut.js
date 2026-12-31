/* Fyrverkeriet. Varje gnista räknas ut på grafikkortet från sin startpunkt, fart och tid, så tusentals gnistor kostar nästan ingenting.
   Samma gnistor ritas en gång till upp och ner som spegling i vattnet. */
import * as THREE from 'three';
const N = 26000, V3 = THREE.Vector3, sl = (a, b) => a + Math.random() * (b - a);
export class Krut {
  constructor(t, PH, vatten) {
    const g = new THREE.BufferGeometry(); this.a = []; for (const n of ['a0', 'a1', 'a2', 'a3']) { const b = new THREE.BufferAttribute(new Float32Array(N * 4), 4); b.setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, b); this.a.push(b); }
    g.setAttribute('position', this.a[0]); this.i = 0; this.t = t; this.blixtar = [0, 1, 2, 3].map(() => ({ p: new V3(), f: new THREE.Color(), s: 0 }));
    const mat = m => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { t, PH, spegel: { value: m }, vatten: { value: vatten } },
      vertexShader: `attribute vec4 a0,a1,a2,a3;uniform float t,PH,spegel,vatten;varying vec4 f;float h(float n){return fract(sin(n)*43758.5);}
void main(){float T=t-a0.w,L=a1.w;f=vec4(0.);if(T<0.||T>L||L<=0.){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;return;}
float k=a3.x,e=(1.-exp(-k*T))/k,u=T/L;vec3 p=a0.xyz+a1.xyz*e;p.y-=a3.y*(T-e)/k;float s=a2.w*1.75*mix(.28,1.,smoothstep(0.,.45,T));
if(spegel>.5){p.y=2.*vatten-p.y;p.x+=sin(p.y*.35+t*2.6+a0.x)*1.1;s*=1.5;vec3 c=cameraPosition,y=c+(p-c)*((vatten-c.y)/(p.y-c.y));if(abs(atan(y.x,-y.z))>1.0||length(y.xz)>214.||p.y>vatten){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;return;}}
vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;float d=max(.2,-q.z);float px=s*PH/d;gl_PointSize=clamp(px,2.2,90.);
float a=pow(1.-u,1.3)*min(1.,px/2.2);if(a3.z>0.){float n=h(floor(t*18.)+a0.x*7.+a1.y);a*=mix(1.,step(.55,n)*2.2,a3.z*smoothstep(.25,.6,u));}
vec3 c=mix(vec3(1.,.96,.88),a2.rgb,smoothstep(0.,.16,T/L*1.6+a3.w));f=vec4(c,a*(spegel>.5?.34:1.));}`,
      fragmentShader: 'varying vec4 f;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.0,d);a=a*a*.55+smoothstep(.40,.08,d)*.95;gl_FragColor=vec4(f.rgb*f.a*a,1.);\n#include <colorspace_fragment>\n}' });
    this.m = new THREE.Points(g, mat(0)); this.s = new THREE.Points(g, mat(1)); for (const p of [this.m, this.s]) p.frustumCulled = false; this.m.renderOrder = 20; this.s.renderOrder = 5;
  }
  /** En gnista. drag bromsar, g är tyngd, blink ger sprak */
  gnista(p, v, liv, f, stl, drag = 1.4, g = 3, blink = 0, dro = 0, ton = 0) { const i = this.i; this.i = (i + 1) % N; const [A, B, C, D] = this.a.map(x => x.array), k = i * 4; A[k] = p.x; A[k + 1] = p.y; A[k + 2] = p.z; A[k + 3] = this.t.value + dro; B[k] = v.x; B[k + 1] = v.y; B[k + 2] = v.z; B[k + 3] = liv; C[k] = f.r; C[k + 1] = f.g; C[k + 2] = f.b; C[k + 3] = stl; D[k] = drag; D[k + 1] = g; D[k + 2] = blink; D[k + 3] = ton; this.fran = Math.min(this.fran ?? i, i); this.n = (this.n || 0) + 1; }
  /** Laddar upp det som är nytt sedan förra bilden */
  skicka() { if (!this.n) return; const slut = this.i, st = (slut - this.n + N) % N, r = st < slut ? [[st, slut - st]] : [[st, N - st], [0, slut]]; for (const b of this.a) { if (this.n < N) for (const [a, c] of r) if (c) b.addUpdateRange(a * 4, c * 4); b.needsUpdate = true; } this.n = 0; }
  blixt(p, f, s) { const b = this.blixtar.reduce((a, c) => c.s < a.s ? c : a); b.p.copy(p); b.f.copy(f); b.s = s; }
  steg(dt) { for (const b of this.blixtar) b.s *= Math.exp(-dt * 2.6); }
  svans(p, v, f, liv, st, drag, g, blink, n = 6) { for (let j = 0; j < n; j++) this.gnista(p, v, liv * (1 - j * .07), f, st * (1 - j * .13), drag, g, blink, j * .026); }
  /** typ: klot, ring, palm, pil, dubbel, hjarta, stjarna */
  small(p, typ, f, f2, st = 1, mot = null) {
    const v = new V3(), kr = 13 * st, u = mot ? new V3().subVectors(mot, p).setY(0).normalize() : new V3(0, 0, 1), h = new V3(0, 1, 0).cross(u).normalize(), up = new V3(0, 1, 0); this.blixt(p, f, 1.0 * st);
    if (typ === 'klot' || typ === 'dubbel') { const n = Math.round(110 * Math.min(1.5, st)); for (let i = 0; i < n; i++) { const y = 1 - 2 * (i + .5) / n, r = Math.sqrt(1 - y * y), a = i * 2.39996; v.set(Math.cos(a) * r, y, Math.sin(a) * r).multiplyScalar(kr * sl(.92, 1.06)); this.svans(p, v, f, sl(1.5, 2.1), .42 * st, 1.7, 3.2, .5); } if (typ === 'dubbel') for (let i = 0; i < 60; i++) { v.randomDirection().multiplyScalar(kr * .5); this.svans(p, v, f2, sl(1.4, 2), .46 * st, 1.6, 3, 1, 3); } }
    if (typ === 'ring') { const n = new V3().randomDirection(), a = new V3().crossVectors(n, up).normalize(), b = new V3().crossVectors(n, a); for (let i = 0; i < 64; i++) { const q = i / 64 * 6.283; v.copy(a).multiplyScalar(Math.cos(q)).addScaledVector(b, Math.sin(q)).multiplyScalar(kr * 1.05); this.svans(p, v, f, 1.8, .46 * st, 1.7, 2.6, .2); } for (let i = 0; i < 60; i++) { v.randomDirection().multiplyScalar(kr * .42); this.svans(p, v, f2, 1.7, .4 * st, 1.6, 2.6, .8, 2); } }
    if (typ === 'palm') for (let i = 0; i < 26; i++) { v.randomDirection(); v.y = Math.abs(v.y) * .8 + .25; v.multiplyScalar(kr * sl(.8, 1.1)); this.svans(p, v, f, sl(2.1, 2.7), .62 * st, 1.1, 6.5, .3, 12); }
    if (typ === 'pil') for (let i = 0; i < 74; i++) { v.randomDirection().multiplyScalar(kr * sl(.5, .95)); this.svans(p, v, f, sl(2.8, 3.8), .38 * st, 1.25, 4.6, .9, 7); }
    if (typ === 'hjarta' || typ === 'stjarna') for (let i = 0; i < 90; i++) { const q = i / 90 * 6.283; let x, y; if (typ === 'hjarta') { x = Math.sin(q) ** 3; y = (13 * Math.cos(q) - 5 * Math.cos(2 * q) - 2 * Math.cos(3 * q) - Math.cos(4 * q)) / 16; } else { const s = (i / 18) % 1, a0 = Math.floor(i / 18) * 1.2566, r = .42 + .58 * Math.abs(1 - 2 * s), a = a0 + s * 1.2566; x = Math.sin(a) * r; y = Math.cos(a) * r; } v.copy(h).multiplyScalar(x).addScaledVector(up, y).multiplyScalar(kr * 1.1); this.svans(p, v, f, 2.3, .5 * st, 1.7, 1.6, .15, 3); if (i % 2) { v.multiplyScalar(.55); this.svans(p, v, f2, 2, .4 * st, 1.7, 1.6, .8, 2); } }
  }
  /** Skriver med gnistor på himlen */
  text(s, p, bredd, f, mot) { const c = document.createElement('canvas'); c.width = 220; c.height = 60; const g = c.getContext('2d', { willReadFrequently: true }); g.font = '900 56px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 110, 32, 216); const d = g.getImageData(0, 0, 220, 60).data, pk = []; for (let y = 0; y < 60; y += 2) for (let x = 0; x < 220; x += 2) if (d[(y * 220 + x) * 4 + 3] > 128) pk.push([x, y]); const u = new V3().subVectors(mot, p).setY(0).normalize(), h = new V3(0, 1, 0).cross(u).normalize(), v = new V3(), k = 2.2; for (const [x, y] of pk) { v.copy(h).multiplyScalar((x - 110) / 220 * bredd * k).setY(-(y - 30) / 220 * bredd * k); this.gnista(p, v, sl(4.6, 5.6), f, .95, k, .35, .35); this.gnista(p, v, 1.2, f, .3, k, .35, 0, .06); } this.blixt(p, f, 1.6); }
}
