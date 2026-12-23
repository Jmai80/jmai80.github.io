/* Figurerna: eget format från verktyg/figur.py, ben, poser och kläder */
import * as THREE from 'three';
export function lasFigur(b) {
  const hl = new DataView(b).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, hl))); let o = 4 + hl; const n = h.n, ta = (T, k) => { const a = new T(b.slice(o, o + n * k * T.BYTES_PER_ELEMENT)); o += a.byteLength; return a; };
  const P = ta(Uint16Array, 4), N = ta(Int8Array, 4), U = ta(Int16Array, 2), D = ta(Uint8Array, 4), I = ta(Uint8Array, 4), W = ta(Uint8Array, 4), T = new Uint32Array(b.slice(o, o + h.t * 12)); const p = new Float32Array(n * 3); for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) p[i * 3 + k] = h.lo[k] + P[i * 4 + k] / 65535 * (h.hi[k] - h.lo[k]);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 4, true)); const u = new Float32Array(n * 2); for (let i = 0; i < u.length; i++) u[i] = U[i] / 4096; g.setAttribute('uv', new THREE.BufferAttribute(u, 2)); g.setAttribute('del', new THREE.BufferAttribute(D, 4)); g.setAttribute('skinIndex', new THREE.BufferAttribute(I, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(W, 4, true)); g.setIndex(new THREE.BufferAttribute(T, 1));
  // normalerna behöver tre komponenter
  const nn = new Int8Array(n * 3); for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) nn[i * 3 + k] = N[i * 4 + k]; g.setAttribute('normal', new THREE.BufferAttribute(nn, 3, true)); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, .9, 0), 2); g.userData = h; return g;
}
const rgb = h => { const c = new THREE.Color(h); return new THREE.Vector3(c.r, c.g, c.b); };
//  0 jacka, 1 ok, 2 byxor, 3 skor, 4 vantar, 5 halsduk, 6 mössa, 7 hud, 8 rem/ram, 9 visir, 10 tofs, 11 detaljer
export const KLADER = [
  ['#1d4f8f', '#e8e4da', '#22262e', '#3a2f28', '#c4382f', '#c9a227', '#c4382f', '#e0b49a', '#16181c', '#ff9a3c', '#f2ede2', '#15171b'], ['#c33a2a', '#a32c20', '#2d3b52', '#22201f', '#e9e4d8', '#35543c', '#f0ebe0', '#c98f70', '#22252a', '#6fb7ff', '#c33a2a', '#17191d'],
  ['#dba61f', '#2b2e35', '#30343c', '#4a3527', '#2f5d57', '#2f5d57', '#262a33', '#e6bfa6', '#ececec', '#ff6a4a', '#dba61f', '#1b1c20'], ['#2f6b4f', '#24543e', '#6b5a44', '#2a2523', '#8d3b2f', '#d8d2c4', '#8d3b2f', '#8a5a41', '#14161a', '#ffc24a', '#d8d2c4', '#1a1b1e'],
  ['#7a3f7d', '#e6dcea', '#1f2230', '#3b3a40', '#e6dcea', '#4c8c9b', '#4c8c9b', '#d9a98d', '#f4f4f4', '#a77bff', '#e6dcea', '#191a1f'], ['#d9d5cb', '#c0522d', '#3c4a5e', '#5a4030', '#c0522d', '#8c2f39', '#2c3e57', '#e3b698', '#202329', '#58d0ff', '#8c2f39', '#25272c'] ].map(k => k.map(rgb));
const RUFF = [.52, .52, .72, .6, .95, .97, .97, .55, .45, .06, 1, .4], VS1 = 'attribute vec4 del;flat varying float vD;varying float vS;varying vec2 vV;varying vec3 vB;\n';
export function material(pal) {
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, metalness: 0, envMapIntensity: 1 }); m.userData.pal = { value: pal }; m.userData.vit = { value: 0 }; m.userData.fuzz = { value: .35 };
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, m.userData); s.vertexShader = VS1 + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvD=del.x;vS=del.y/255.;vV=uv;vB=position;');
    s.fragmentShader = `float ss(float a,float b,float x){x=clamp((x-a)/(b-a),0.,1.);return x*x*(3.-2.*x);}flat varying float vD;varying float vS;varying vec2 vV;varying vec3 vB;uniform vec3 pal[12];uniform float vit,fuzz;const float RF[12]=float[12](${RUFF.map(x => x.toFixed(2)).join()});
float hh(vec2 q){return fract(sin(dot(q,vec2(12.98,78.23)))*43758.5);}float nn(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+1.),f.x),f.y);}
float stick(vec2 q){q*=vec2(95.,80.);float r=floor(q.x);vec2 f=vec2(fract(q.x)-.5,fract(q.y+abs(fract(q.x)-.5)*1.1));return (1.-ss(.12,.5,abs(abs(f.x)-.24)*2.2))*(.45+.55*sin(f.y*3.1416));}
float tyg(vec2 q){return .5*nn(q*vec2(60.,110.))+.35*nn(q*vec2(170.,260.));}
float relief(vec2 q){int d=int(vD+.5);return d==5||d==6||d==4?stick(q)*1.0:d==10?nn(q*300.):tyg(q)*.45;}\n` + s.fragmentShader
      .replace('#include <color_fragment>', `int dl=int(vD+.5);float lod=ss(.012,.003,fwidth(vV.x)+fwidth(vV.y));vec3 kf=pal[dl];if(dl==0){float ok=ss(1.312,1.318,vB.y+.02*abs(vB.x));kf=mix(kf,pal[1],ok);float som=ss(.004,.0,abs(vB.y+.02*abs(vB.x)-1.315));kf*=1.-.5*som;float zx=abs(vB.x);if(vB.z>.05&&vB.y<1.45){kf=mix(kf,pal[11],ss(.0085,.0065,zx));kf+=.25*ss(.0035,.002,zx)*step(.5,fract(vB.y*170.));}}if(dl==3)kf=mix(pal[11],kf,ss(.034,.038,vB.y));float rl=relief(vV);if(dl==5||dl==6||dl==4)kf*=mix(.82,.62+.5*rl,lod);if(dl==5)kf=mix(kf,kf*.42,step(.62,fract(vB.y*9.)));if(dl==6&&vB.y<1.706)kf*=.86;kf*=.9+.2*nn(vV*9.+3.);float gra=dot(kf,vec3(.3,.6,.1));kf=mix(vec3(gra),kf,.84);if(dl==9)kf*=.55;diffuseColor.rgb=kf;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=RF[int(vD+.5)];').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=int(vD+.5)==9?.85:0.;')
      .replace('#include <normal_fragment_maps>', `{float e=.0011;float h0=relief(vV),hx=relief(vV+vec2(e,0.))-h0,hy=relief(vV+vec2(0.,e))-h0;vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);vec2 ux=dFdx(vV),uy=dFdy(vV);float dt=ux.x*uy.y-ux.y*uy.x;float st=(int(vD+.5)>=4&&int(vD+.5)<=6?.0022:.0010)*ss(.012,.003,fwidth(vV.x)+fwidth(vV.y));if(abs(dt)>1e-12){vec3 T=normalize((px*uy.y-py*ux.y)*sign(dt)),B=normalize((py*ux.x-px*uy.x)*sign(dt));normal=normalize(normal-(T*hx+B*hy)/e*st);}}
float upp=dot(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz);float gr=.6*nn(vV*46.+9.)+.4*nn(vV*140.);float puder=ss(.70,1.05,upp+.5*(gr-.5)+vit*.8)*.6+ss(.80-vit*1.1,.88-vit*1.1,gr)*.8+ss(.28,.02,vB.y)*ss(.42,.62,gr)*.6;puder*=step(vD,8.5)*(vD>6.5&&vD<7.5?0.:1.);puder=clamp(puder,0.,1.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.89,.95),puder);roughnessFactor=mix(roughnessFactor,.8,puder);`)
      .replace('#include <aomap_fragment>', `float ao=mix(vS,1.,.12);reflectedLight.indirectDiffuse*=ao;reflectedLight.indirectSpecular*=ao*ao;reflectedLight.directDiffuse*=mix(ao,1.,.4);float kant=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);int dk=int(vD+.5);if(dk==4||dk==5||dk==6||dk==10)reflectedLight.indirectDiffuse+=pal[dk]*kant*.16*fuzz;`);
  }; return m;
}
/* ---- poser: vinklar per ben ---- */
const P0 = () => ({ hy: 0, hz: 0, h: [0, 0, 0], r: [0, 0, 0], b: [0, 0, 0], n: [0, 0, 0], av: [-.2, 0, -.5], fv: .7, ah: [-.2, 0, .5], fh: .7, lv: [0, 0, .03], kv: .06, lh: [0, 0, -.03], kh: .06, tv: 0, th: 0 });
export const POSE = {
  star: t => ({ ...P0(), hy: Math.sin(t * 2.2) * .008, b: [.05, Math.sin(t * .8) * .08, 0], n: [.02, Math.sin(t * .6) * .25, 0], av: [-.35, 0, -.45], fv: 1.1, ah: [-.35, 0, .45], fh: 1.1 }),
  spring: (t, k = 1) => { const a = t, s = Math.sin(a), c = Math.cos(a), kn = x => .25 + 1.25 * Math.max(0, x) ** 1.2; return { ...P0(), hy: -.05 + Math.abs(c) * .055 * k, h: [.16, s * .14, 0], r: [.08, -s * .12, 0], b: [.06, -s * .22, 0], n: [-.22, s * .1, 0], lv: [-.28 - s * .78 * k, 0, .02], kv: kn(c) * k, lh: [-.28 + s * .78 * k, 0, -.02], kh: kn(-c) * k, av: [-.15 + s * .85, 0, -.42], fv: 1.55, ah: [-.15 - s * .85, 0, .42], fh: 1.55, tv: -.1, th: -.1 }; },
  huk: t => ({ ...P0(), hy: -.50, hz: -.08, h: [.35, 0, 0], r: [.3, 0, 0], b: [.28, 0, 0], n: [-.55, Math.sin(t * 1.3) * .2, 0], lv: [-1.95, 0, .22], kv: 2.25, lh: [-1.95, 0, -.22], kh: 2.25, tv: -.15, th: -.15, av: [-1.0, 0, -.55], fv: 1.2 + Math.sin(t * 9) * .12, ah: [-1.0, 0, .55], fh: 1.2 + Math.cos(t * 9) * .12 }),
  sats: () => ({ ...P0(), hy: -.06, h: [-.05, -.45, 0], r: [-.1, -.25, 0], b: [-.12, -.5, .1], n: [0, .95, 0], ah: [-2.0, .3, -1.05], fh: 1.75, av: [-1.45, .2, -.35], fv: .35, lv: [-.5, 0, .1], kv: .35, lh: [.25, 0, -.15], kh: .5 }),
  slapp: () => ({ ...P0(), hy: -.09, h: [.22, .35, 0], r: [.2, .25, 0], b: [.28, .5, -.1], n: [-.4, -.8, 0], ah: [-1.15, -.2, -.05], fh: .25, av: [.5, 0, -.7], fv: 1.0, lv: [-.65, 0, .05], kv: .65, lh: [.45, 0, -.1], kh: .35, th: .5 }),
  fall: t => ({ ...P0(), hy: -.74, hz: -.35, h: [-1.42, .1, 0], r: [.12, 0, 0], b: [.15, 0, 0], n: [.35, .2, 0], av: [-.3, 0, .75], fv: .5, ah: [-.4, 0, -.8], fh: .7, lv: [-.55, 0, .3], kv: .9 + .2 * Math.sin(t * 14), lh: [-.25, 0, -.25], kh: .4 }),
  sitt: t => ({ ...P0(), hy: -.72, hz: -.2, h: [-.15, 0, 0], r: [.15, 0, 0], b: [.1, Math.sin(t * 9) * .1, 0], n: [0, Math.sin(t * 9) * .35, 0], lv: [-1.45, 0, .22], kv: .5, lh: [-1.4, 0, -.24], kh: .35, av: [-.3, 0, -.2], fv: .5, ah: [-1.6, 0, .1], fh: 1.8 }),
  jubel: t => ({ ...P0(), hy: Math.abs(Math.sin(t * 7)) * .14, av: [-.2, 0, 1.75], fv: .5, ah: [-.2, 0, -1.75], fh: .5, n: [-.25, 0, 0], lv: [-.2, 0, .1], kv: .4, lh: [-.2, 0, -.1], kh: .4 }),
  vink: t => ({ ...P0(), ah: [-.2, 0, -1.7 + Math.sin(t * 10) * .25], fh: .6, n: [0, .1, 0] }) };
const VX = new THREE.Vector3(-.766, -.643, 0).normalize(), HX = new THREE.Vector3(-.766, .643, 0).normalize(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), NYCK = Object.keys(P0());
export class Figur {
  constructor(g, gl, pal, skala = 1) {
    const h = g.userData, B = {}, far = { rygg: 'hoft', brost: 'rygg', nacke: 'brost', huvud: 'nacke', overarmV: 'brost', underarmV: 'overarmV', handV: 'underarmV', overarmH: 'brost', underarmH: 'overarmH', handH: 'underarmH', larV: 'hoft', vadV: 'larV', fotV: 'vadV', larH: 'hoft', vadH: 'larH', fotH: 'vadH' }; const ben = h.ben.map(n => { const b = new THREE.Bone(); b.name = n; return B[n] = b; });
    for (const n of h.ben) { const p = far[n], a = h.leder[n], o = p ? h.leder[p] : [0, 0, 0]; B[n].position.set(a[0] - o[0], a[1] - o[1], a[2] - o[2]); if (p) B[p].add(B[n]); } this.B = B; this.h0 = B.hoft.position.y; this.rot = new THREE.Group(); this.rot.add(B.hoft); this.rot.updateMatrixWorld(true); const sk = new THREE.Skeleton(ben); this.mat = material(pal);
    this.m = [g, gl].map(q => { const m = new THREE.SkinnedMesh(q, this.mat); m.frustumCulled = false; m.bind(sk, new THREE.Matrix4()); this.rot.add(m); return m; }); B.huvud.scale.setScalar(1.13); this.rot.scale.setScalar(skala); this.skala = skala; this.p = P0(); this.hand = new THREE.Vector3(); this.huvud = new THREE.Vector3(); this.brost = new THREE.Vector3(); this.hoft = new THREE.Vector3(); this.kna = new THREE.Vector3();
  }
  klader(pal) { this.mat.userData.pal.value = pal; }
  mot(p, k) { const c = this.p; for (const n of NYCK) if (typeof p[n] === 'number') c[n] += (p[n] - c[n]) * k; else for (let i = 0; i < 3; i++) c[n][i] += (p[n][i] - c[n][i]) * k; }
  klar(avst) {
    const { B, p } = this, E = (b, a) => b.quaternion.setFromEuler(_e.set(a[0], a[1], a[2])); B.hoft.position.set(0, this.h0 + p.hy, p.hz); E(B.hoft, p.h); E(B.rygg, p.r); E(B.brost, p.b); E(B.nacke, p.n.map(x => x * .4)); E(B.huvud, p.n.map(x => x * .6)); E(B.overarmV, p.av); E(B.overarmH, p.ah); B.underarmV.quaternion.setFromAxisAngle(VX, p.fv); B.underarmH.quaternion.setFromAxisAngle(HX, p.fh); E(B.larV, p.lv); E(B.larH, p.lh); E(B.vadV, [p.kv, 0, 0]); E(B.vadH, [p.kh, 0, 0]); E(B.fotV, [p.tv - Math.min(.5, p.kv * .15), 0, 0]); E(B.fotH, [p.th - Math.min(.5, p.kh * .15), 0, 0]);
    this.m[0].visible = avst < 13; this.m[1].visible = avst >= 13; this.rot.updateMatrixWorld(true); this.hand.set(-.62, .90, .03).applyMatrix4(_m.multiplyMatrices(B.handH.matrixWorld, this.inv('handH'))); this.huvud.set(0, 1.64, .02).applyMatrix4(_m.multiplyMatrices(B.huvud.matrixWorld, this.inv('huvud'))); this.brost.set(0, 1.28, .02).applyMatrix4(_m.multiplyMatrices(B.brost.matrixWorld, this.inv('brost'))); this.hoft.setFromMatrixPosition(B.hoft.matrixWorld); this.kna.setFromMatrixPosition(B.vadV.matrixWorld).add(_v.setFromMatrixPosition(B.vadH.matrixWorld)).multiplyScalar(.5);
  }
  inv(n) { const s = this.m[0].skeleton; return s.boneInverses[s.bones.indexOf(this.B[n])]; }
}
const _m = new THREE.Matrix4(), _v = new THREE.Vector3();
