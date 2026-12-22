/* Världen: den ljusspårade gatan som bakgrund, med djup per bildpunkt så att figurer hamnar bakom bilar och stolpar */
import * as THREE from 'three';
export const OGA = 1.6, LON = 85 * Math.PI / 180, LAT = 50 * Math.PI / 180, STN = { u: -1, v: -.6 };
/** Gatans koordinater (u längs, v åt vänster) till 3D: kameran i origo ser mot -z */
export const plats = (u, v, y = 0, ut = new THREE.Vector3()) => ut.set(-(v - STN.v), y, -(u - STN.u));
export const EXP = 2.9;
const KURVA = `vec3 kurva(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
vec3 CustomToneMapping(vec3 c){c*=toneMappingExposure;float l=max(max(c.r,c.g),c.b)+1e-6;return kurva(c)*.6+c/l*kurva(vec3(l))*.4;}`;
THREE.ShaderChunk.tonemapping_pars_fragment = THREE.ShaderChunk.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }', KURVA);
const VS = 'varying vec2 p;void main(){p=position.xy;gl_Position=vec4(position.xy,0.,1.);}';
const TRI = new THREE.BufferGeometry(); TRI.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
export const GEM = { inv: { value: new THREE.Matrix4() }, vy: { value: new THREE.Matrix4() }, pr: { value: new THREE.Matrix4() }, pano: { value: null }, djup: { value: null }, vall: { value: null }, t: { value: 0 }, huk: { value: 0 } };
export const SS='float ss(float a,float b,float x){x=clamp((x-a)/(b-a),0.,1.);return x*x*(3.-2.*x);}';
export const GLSL = `${SS}uniform sampler2D djup;const float LON=${LON.toFixed(6)},LAT=${LAT.toFixed(6)};
vec2 sfar(vec3 r){return vec2(atan(r.x,-r.z)/LON*.5+.5,asin(clamp(r.y,-1.,1.))/LAT*.5+.5);}
float avst(vec2 q){vec4 d=texture2D(djup,q);return .5*pow(1000.,(d.r*255.*64.+d.g*63.75)/16383.);}
float avstM(vec2 q){vec2 n=vec2(textureSize(djup,0)),t=q*n-.5,f=fract(t),b=(floor(t)+.5)/n,o=1./n;float a=avst(b),c=avst(b+vec2(o.x,0.)),e=avst(b+vec2(0.,o.y)),g=avst(b+o);float hi=max(max(a,c),max(e,g)),lo=min(min(a,c),min(e,g));return hi-lo>.12*lo?avst(q):mix(mix(a,c,f.x),mix(e,g,f.x),f.y);}`;
export function helskarm(fs, extra = {}, opt = {}) { const m = new THREE.Mesh(TRI, new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms: { ...GEM, ...extra }, depthTest: false, depthWrite: false, toneMapped: false, ...opt })); m.frustumCulled = false; return m; }
export const bakgrund = helskarm(`varying vec2 p;uniform mat4 inv,vy,pr;uniform sampler2D pano;uniform float t;${GLSL}
void main(){vec4 q=inv*vec4(p,1.,1.);vec3 r=normalize(q.xyz/q.w);vec2 s=sfar(r);vec4 c=texture2D(pano,s);
float l=ss(.55,1.,c.r)*ss(.06,.3,c.r-c.b);vec4 c2=texture2D(pano,s+vec2(.0032,.0))+texture2D(pano,s-vec2(.0,.0055));l*=ss(1.0,.55,(c2.r+c2.g)*.5);vec2 g=floor(s*vec2(520.,310.));float n=fract(sin(dot(g,vec2(12.98,78.2)))*43758.5);c.rgb*=1.+l*.22*sin(t*(1.5+n*4.)+n*40.);
float d=avst(s);vec4 e=vy*vec4(r*d,0.);vec4 k=pr*vec4(e.xyz,1.);gl_FragDepth=clamp(k.z/k.w*.5+.5,0.,1.);gl_FragColor=vec4(c.rgb,1.);
#include <colorspace_fragment>
}`, {}, { depthTest: true, depthWrite: true, depthFunc: THREE.AlwaysDepth });
export const vallen = helskarm(`varying vec2 p;uniform mat4 inv;uniform sampler2D vall;uniform float huk;${GLSL}
void main(){vec4 q=inv*vec4(p,1.,1.);vec3 r=normalize(q.xyz/q.w);float lat=asin(clamp(r.y,-1.,1.))-huk;vec2 s=vec2(atan(r.x,-r.z)/LON*.5+.5,clamp(lat/1.0472+1.,.02,1.));if(lat>0.)discard;vec4 c=texture2D(vall,s);if(c.a<.01)discard;gl_FragColor=c;
#include <colorspace_fragment>
}`, {}, { transparent: true });

/* Snöfläckar och skuggor läggs på det som bakgrundens djup säger finns där: vägg, bil eller mark */
const DEKFS = `varying vec3 vP;varying vec4 vA;varying vec3 vN;uniform vec3 oga;${GLSL}
float h(vec2 q){return fract(sin(dot(q,vec2(12.98,78.23)))*43758.5);}float nz(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float form(vec2 q,float k){float a=atan(q.y,q.x),r=length(q);float ut=.52+.20*nz(vec2(cos(a),sin(a))*2.2+k)+.16*nz(vec2(cos(a),sin(a))*4.5+k*3.);float s=ss(ut,ut-.16,r);vec2 zc=q*6.+k*7.,zi=floor(zc),zo=vec2(h(zi),h(zi+7.3))*.5+.25;float st=ss(.24,.12,length(fract(zc)-zo)/(.35+.8*h(zi+3.1)))*step(.5,h(zi+1.7))*ss(1.05,.6,r);return max(s*(.75+.35*nz(q*7.+k)),st*.8);}
void main(){vec3 r=normalize(vP-oga);float d=avstM(sfar(r));vec3 P=oga+r*d;vec3 q=P-vA.xyz;float hd=dot(q,vN);`;
const dekVS = `attribute vec4 a;attribute vec4 b;varying vec3 vP;varying vec4 vA;varying vec3 vN;varying float vF;uniform vec3 oga;void main(){vA=a;vN=b.xyz;vF=b.w;vec3 f=normalize(oga-a.xyz),x=normalize(cross(vec3(0,1,0),f)),y=cross(f,x);vec3 P=a.xyz+f*.25+(x*position.x+y*position.y)*a.w*1.35;vP=P;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`;
export class Dekaler {
  constructor(n, skugga) {
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); this.a = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4); this.b = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4); g.setAttribute('a', this.a); g.setAttribute('b', this.b); g.instanceCount = 0; this.g = g; this.n = n; this.i = 0;
    const fs = skugga ? `${DEKFS}float e=length(q.xz)/vA.w;float s=(1.-ss(.1,1.,e))*ss(.5,.0,abs(q.y));gl_FragColor=vec4(.10,.11,.19,s*vF);}`
      : `${DEKFS}vec3 X=normalize(abs(vN.y)>.8?cross(vN,vec3(0,0,1)):cross(vec3(0,1,0),vN)),Y=cross(vN,X);vec2 z=vec2(dot(q,X),dot(q,Y))/vA.w;float k=vF;float f=form(z,k)*ss(.34,.12,abs(hd));if(f<.03)discard;vec2 e=vec2(.05,0.);vec2 gr=vec2(form(z+e,k)-form(z-e,k),form(z+e.yx,k)-form(z-e.yx,k));float lj=.80-gr.y*.42+gr.x*.10+.10*nz(z*22.+k);vec3 c=mix(vec3(.42,.47,.66),vec3(.80,.81,.90),clamp(lj,0.,1.));gl_FragColor=vec4(c*c,min(1.,f*1.7));
#include <colorspace_fragment>
}`;
    this.m = new THREE.Mesh(g, new THREE.ShaderMaterial({ vertexShader: dekVS, fragmentShader: fs.replace('varying vec3 vN;', 'varying vec3 vN;varying float vF;'), uniforms: { ...GEM, oga: { value: new THREE.Vector3(0, OGA, 0) } }, transparent: true, depthTest: false, depthWrite: false, toneMapped: false })); this.m.frustumCulled = false;
  }
  satt(p, r, n, k) { const i = this.i++ % this.n; this.a.setXYZW(i, p.x, p.y, p.z, r); this.b.setXYZW(i, n.x, n.y, n.z, k); this.a.needsUpdate = this.b.needsUpdate = true; this.g.instanceCount = Math.min(this.i, this.n); }
  tom() { this.i = 0; this.g.instanceCount = 0; }
}
/* Djupet i minnet, för att snöbollar ska träffa saker */
let DD = null, DW = 0, DH = 0; const _r = new THREE.Vector3();
export function lasDjup(img) { const c = document.createElement('canvas'); DW = c.width = img.width; DH = c.height = img.height; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0); const d = x.getImageData(0, 0, DW, DH).data; DD = new Float32Array(DW * DH); for (let i = 0; i < DD.length; i++) DD[i] = .5 * Math.pow(1000, (d[i * 4] * 64 + d[i * 4 + 1] / 4) / 16383); }
export function djupI(r) { const l = r.length(), x = Math.atan2(r.x, -r.z) / LON * .5 + .5, y = Math.asin(r.y / l) / LAT * .5 + .5; if (x < 0 || x >= 1 || y < 0 || y >= 1) return 999; return DD[Math.floor((1 - y) * DH) * DW + Math.floor(x * DW)] ?? 999; }
export function punktI(r, ut = new THREE.Vector3()) { const d = djupI(r); return ut.copy(r).normalize().multiplyScalar(Math.min(d, 300)).setY(ut.y + OGA); }
export function normalI(r) { const a = new THREE.Vector3(), b = new THREE.Vector3(), o = new THREE.Vector3(); punktI(r, o); const e = .013; punktI(_r.copy(r).normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), -e), a); const ho = new THREE.Vector3(r.z, 0, -r.x).normalize(); punktI(_r.copy(r).normalize().applyAxisAngle(ho, e), b); if (b.y < o.y) punktI(_r.copy(r).normalize().applyAxisAngle(ho, -e), b); const n = a.sub(o).cross(b.sub(o)).normalize(); if (n.dot(r) > 0) n.negate(); if (!isFinite(n.x) || n.lengthSq() < .5) n.copy(r).normalize().negate(); if (n.y > .6 || o.y < .16) n.set(0, 1, 0); return n; }
/** Markens höjd: plogvallarna längs gatan */
export function markY(v, u) { let y = .05; if (u < 44 || Math.abs(v) < 4) { const b = Math.min(1, Math.exp(-(((Math.abs(v) - 4.75) / .6) ** 2))); y += .34 * b * (Math.abs(u - 7.5) < 1.3 && v > 0 ? .1 : 1); } return y; }
