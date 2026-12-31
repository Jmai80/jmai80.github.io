/* Gnesta i ett lätt format för headset: rutor med tre detaljnivåer, en texturkarta och inbakat ljus. Bakas av skripten i verktyg/ ur skärmspelet EPA-Gnesta. */
import * as THREE from 'three';
import { MeshoptDecoder } from 'meshoptimizer/decoder';
const V3 = THREE.Vector3; export const SOL = new V3(-.58, .46, .67).normalize();
/* Tre stämningar. Färgerna är linjära. */
export const VADER = {
  dag: { namn: 'Dag', sol: [2.7, 2.45, 2.05], zen: [.075, .20, .50], hor: [.56, .68, .80], himmel: [.62, .74, .98], mark: [.24, .24, .17], dis: .00055, sno: 0, natt: 0, moln: .30, exp: .92 },
  kvall: { namn: 'Nyårskväll', sol: [.055, .075, .16], zen: [.0035, .006, .024], hor: [.020, .024, .060], himmel: [.050, .068, .145], mark: [.022, .021, .026], dis: .0013, sno: .82, natt: 1, moln: .18, exp: 1.5 },
  sno: { namn: 'Snö', sol: [.34, .36, .40], zen: [.36, .41, .48], hor: [.60, .65, .71], himmel: [.80, .86, .96], mark: [.42, .44, .48], dis: .0042, sno: .95, natt: .12, moln: .95, exp: .92 },
};
export const U = { atlas: { value: null }, plattor: { value: null }, mark: { value: null }, markR: { value: new THREE.Vector4() }, sol: { value: SOL }, solF: { value: new V3() }, zen: { value: new V3() }, hor: { value: new V3() }, himmel: { value: new V3() }, markF: { value: new V3() }, dis: { value: .001 }, sno: { value: 0 }, natt: { value: 0 }, exp: { value: 1 }, moln: { value: .3 }, molnT: { value: null }, drift: { value: 0 }, lyktP: { value: new V3() }, lyktR: { value: new V3(0, 0, 1) }, blixt: { value: new V3() } };
export const TON = `vec3 ton(vec3 c){c*=ex;c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));}`;
const VS = `precision highp float;in vec4 position;in vec4 normal;in vec4 farg;in vec4 ljus;in vec2 uv;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;out vec3 w,n;out vec4 f,l;out vec2 t;flat out float lager;out float mk;void main(){float k=position.w;float d=step(127.5,k);lager=k-d*128.;vec4 q=modelMatrix*vec4(position.xyz,1.);w=q.xyz;n=mat3(modelMatrix)*normal.xyz;f=farg;l=ljus;mk=normal.w;t=lager>1.5?uv*64.:uv;gl_Position=projectionMatrix*viewMatrix*q;gl_Position.z-=d*.00035*gl_Position.w;}`;
const FS = `precision highp float;precision highp sampler2DArray;in vec3 w,n;in vec4 f,l;in vec2 t;flat in float lager;in float mk;out vec4 ut;uniform sampler2D atlas,mark;uniform sampler2DArray plattor;uniform vec4 markR;uniform vec3 sol,solF,zen,hor,himmel,markF,lyktP,lyktR,blixt,cameraPosition,tint;uniform float dis,sno,natt,ex;${TON}
void main(){vec3 N=normalize(n),V=cameraPosition-w;float av=length(V);V/=av;vec3 c=f.rgb*f.rgb*(f.rgb*.3+.7);
#ifdef TINT
c=tint;
#endif
float a=1.,ruta=0.;if(lager>.5){vec4 q=lager<1.5?texture(atlas,t):texture(plattor,vec3(t,lager-2.));if(abs(lager-7.)<.1){vec3 m=pow(q.rgb,vec3(1./2.2));vec3 fo=vec3(.03,.045,.06)+m.b*vec3(.92,.93,.95);ruta=m.g*(1.-smoothstep(.2,.6,m.b));c=mix(c*m.r,fo,m.g);
if(natt>.05&&ruta>.01){vec2 k=floor(t);float r=fract(sin(dot(k+floor(f.rgb.rg*31.),vec2(41.3,289.1))+floor(w.x*.02+w.z*.013))*43758.5);ruta*=step(.52,r)*(.5+r);}else ruta=0.;}else c*=q.rgb;a=q.a;}
#ifdef ALFA
if(a<.5)discard;
#endif
vec3 L=l.rgb;if(mk>.5){vec2 m=(w.xz-markR.xy)/markR.zw;if(m.x>0.&&m.x<1.&&m.y>0.&&m.y<1.){L=texture(mark,m).rgb;}}
#ifdef INNE
float s=0.;
#else
float s=sno*smoothstep(.45,.85,N.y)*smoothstep(.12,.5,mk>.5?L.g+.2:L.g-.3);
#endif
c=mix(c,vec3(.80,.84,.92),s*(mk>.5&&f.r<.5&&abs(f.r-f.g)<.06&&abs(f.g-f.b)<.08?.42:.93));
float nl=max(0.,dot(N,sol));vec3 E=solF*nl*L.r+mix(markF,himmel,N.y*.5+.5)*L.g+vec3(1.7,1.02,.46)*L.b*natt*1.5+blixt*(N.y*.5+.5)*L.g;
#ifdef INNE
E+=vec3(.62,.44,.31)*natt*(.55+.45*N.y);
#endif
if(natt>.05){vec3 q=w-lyktP;float z=dot(q,lyktR),r=length(q-lyktR*z);float k=smoothstep(.34,.06,r/max(z,.1))*step(.2,z);E+=vec3(1.25,1.12,.86)*k*5.5*natt/(1.+z*z*.010)*(.25+.75*max(0.,-dot(N,lyktR)+.35));}
vec3 o=c*E;float g=f.a*(1.-s);if(g>.02){vec3 R=reflect(-V,N);float fr=.05+.95*pow(1.-max(0.,dot(N,V)),5.);vec3 h=mix(hor,zen,clamp(R.y*1.4,0.,1.))+solF*pow(max(0.,dot(R,sol)),60.)*L.r*1.2;o=mix(o,h,g*fr*L.g);}
o+=c*l.a*2.2*step(mk,.5)+vec3(1.,.62,.26)*ruta*natt*.55;
float F=1.-exp(-dis*dis*av*av-dis*av*.35);o=mix(o,hor+solF*.05*pow(max(0.,dot(-V,sol)),6.),F);ut=vec4(ton(o),1.);}`;
const mat = (def = {}, tint = null) => new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, defines: def, uniforms: { ...U, ex: U.exp, tint: { value: tint || new V3(1, 1, 1) } }, vertexShader: VS, fragmentShader: FS });
export const M = { fast: mat(), alfa: mat({ ALFA: 1 }), inne: mat({ INNE: 1 }) }, lackMat = farg => mat({ TINT: 1 }, farg);
/** Lägger hörnen i en enda buffert på grafikkortet: läge, normal, färg, ljus och uv, 24 byte per hörn */
function geometri(buf, ix) { const G = new THREE.BufferGeometry(), n = buf.byteLength / 24, a = (T, off, st, sz, norm) => { const src = new T(buf), ut = new T(n * sz); for (let i = 0; i < n; i++) for (let c = 0; c < sz; c++) ut[i * sz + c] = src[i * st + off + c]; return new THREE.BufferAttribute(ut, sz, norm); }; G.setAttribute('position', a(Int16Array, 0, 12, 4, false)); G.setAttribute('normal', a(Int8Array, 8, 24, 4, true)); G.setAttribute('farg', a(Uint8Array, 12, 24, 4, true)); G.setAttribute('ljus', a(Uint8Array, 16, 24, 4, true)); G.setAttribute('uv', a(Uint16Array, 10, 12, 2, true)); G.setIndex(new THREE.BufferAttribute(ix, 1)); for (const k in G.attributes) G.attributes[k].onUpload(function () { this.array = null; }); return G; }

async function hamta(url, framsteg) { const r = await fetch(url); if (!r.ok) throw new Error('Kunde inte hämta ' + url); const tot = +r.headers.get('content-length') || 30e6, l = r.body.getReader(), d = []; let n = 0; for (;;) { const { done, value } = await l.read(); if (done) break; d.push(value); n += value.length; framsteg(n / tot); } return new Blob(d); }
const bild = src => new Promise((ok, ej) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ej(new Error('Kunde inte hämta ' + src)); i.src = src; });
export class Gnesta {
  constructor() { this.g = new THREE.Group(); this.rutor = []; this.nivaFar = [50, 160]; }
  async ladda(bas, R, framsteg) {
    const [blob, atlas, plattor, mark] = await Promise.all([hamta(bas + 'gnesta.bin', x => framsteg(Math.min(.85, x * .85))), bild(bas + 'atlas.webp'), bild(bas + 'plattor.webp'), bild(bas + 'mark.webp')]); await MeshoptDecoder.ready;
    const an = Math.min(8, R.capabilities.getMaxAnisotropy()), T = (i, srgb) => { const t = new THREE.Texture(i); t.flipY = false; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = srgb ? an : 2; t.needsUpdate = true; return t; }; U.atlas.value = T(atlas, true); U.mark.value = T(mark, false);
    { const n = plattor.height / 256, c = document.createElement('canvas'); c.width = 256; c.height = plattor.height; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(plattor, 0, 0); const t = new THREE.DataArrayTexture(new Uint8Array(g.getImageData(0, 0, 256, plattor.height).data.buffer), 256, 256, n); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = an; t.needsUpdate = true; U.plattor.value = t; }
    const data = new Uint8Array(await new Response(blob.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()), dv = new DataView(data.buffer), H = JSON.parse(new TextDecoder().decode(data.subarray(8, 8 + dv.getUint32(0, true)))), o0 = dv.getUint32(4, true); U.markR.value.set(...H.mark); let sist = performance.now();
    for (let i = 0; i < H.rutor.length; i++) { const r = H.rutor[i], ruta = { o: new V3(...r.o), r: r.r, t: r.t, m: [], n: -1 }; r.l.forEach((l, q) => { if (!l) { ruta.m[q] = ruta.m[q - 1]; return; } const [vn, inn, a, al, b, bl] = l, vb = new Uint8Array(vn * 24), st = vn < 65536 ? 2 : 4, ib = new Uint8Array(inn * st); MeshoptDecoder.decodeVertexBuffer(vb, vn, 24, data.subarray(o0 + a, o0 + a + al)); MeshoptDecoder.decodeIndexBuffer(ib, inn, st, data.subarray(o0 + b, o0 + b + bl)); const G = geometri(vb.buffer, st === 2 ? new Uint16Array(ib.buffer) : new Uint32Array(ib.buffer)); G.boundingSphere = new THREE.Sphere(new V3(), r.r / r.s); const m = new THREE.Mesh(G, r.a ? M.alfa : M.fast); m.position.copy(ruta.o); m.scale.setScalar(r.s); m.matrixAutoUpdate = false; m.updateMatrix(); m.visible = false; m.renderOrder = r.t > 200 ? 2 : r.a ? 1 : 0; this.g.add(m); ruta.m[q] = m; }); this.rutor.push(ruta); if (performance.now() - sist > 60) { framsteg(.85 + .15 * i / H.rutor.length); await new Promise(f => setTimeout(f)); sist = performance.now(); } } framsteg(1);
  }
  /** Väljer detaljnivå efter avstånd, med lite tröghet så att det inte blinkar fram och tillbaka */
  steg(p, far = 1e9) { for (const r of this.rutor) { const d = Math.hypot(r.o.x - p.x, r.o.z - p.z) - (r.t === 128 ? 66 : 0), [a, b] = this.nivaFar, h = 6; let n = r.t !== 128 ? 0 : r.n < 0 ? (d < a ? 0 : d < b ? 1 : 2) : r.n; if (r.t === 128) { if (n === 0 && d > a + h) n = 1; if (n === 1 && d < a - h) n = 0; if (n === 1 && d > b + h) n = 2; if (n === 2 && d < b - h) n = 1; } const syns = d - r.r < far; if (n !== r.n || syns !== r.s) { r.n = n; r.s = syns; const pa = r.m[n]; for (const m of r.m) if (m) m.visible = false; if (pa) pa.visible = syns; } } }
}

/** Egna saker i samma ljus som staden. delar = [{ g: geometri, m: Matrix4, f: färg, gl: glans 0-1, em: lyser 0-1, ao }] */
const _c = new THREE.Color(); export function modell(delar, material = M.fast) {
  let n = 0; const gs = delar.map(d => { const g = (d.g.index ? d.g.toNonIndexed() : d.g.clone()); if (d.m) g.applyMatrix4(d.m); n += g.attributes.position.count; return g; }); let mx = .001; for (const g of gs) { const p = g.attributes.position.array; for (let i = 0; i < p.length; i++) mx = Math.max(mx, Math.abs(p[i])); } const s = mx / 32000, P = new Int16Array(n * 4), N = new Int8Array(n * 4), F = new Uint8Array(n * 4), L = new Uint8Array(n * 4), X = new Uint16Array(n * 2); let k = 0;
  gs.forEach((g, q) => { const d = delar[q], p = g.attributes.position, nn = g.attributes.normal; _c.set(d.f ?? 0xffffff); const c = [_c.r, _c.g, _c.b].map(v => { let t = v ** .5; for (let i = 0; i < 4; i++) t -= (t * t * (.7 + .3 * t) - v) / (1.4 * t + .9 * t * t + 1e-4); return Math.round(klm(t, 0, 1) * 255); }); for (let i = 0; i < p.count; i++, k++) { P[k * 4] = p.getX(i) / s; P[k * 4 + 1] = p.getY(i) / s; P[k * 4 + 2] = p.getZ(i) / s; N[k * 4] = nn.getX(i) * 127; N[k * 4 + 1] = nn.getY(i) * 127; N[k * 4 + 2] = nn.getZ(i) * 127; F.set(c, k * 4); F[k * 4 + 3] = (d.gl || 0) * 255; const ao = d.ao ?? 1; L[k * 4] = (d.sol ?? ao) * 255; L[k * 4 + 1] = ao * 240; L[k * 4 + 3] = (d.em || 0) * 255; } });
  const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.BufferAttribute(P, 4)); G.setAttribute('normal', new THREE.BufferAttribute(N, 4, true)); G.setAttribute('farg', new THREE.BufferAttribute(F, 4, true)); G.setAttribute('ljus', new THREE.BufferAttribute(L, 4, true)); G.setAttribute('uv', new THREE.BufferAttribute(X, 2, true)); G.boundingSphere = new THREE.Sphere(new V3(), mx * 1.8 / s); const m = new THREE.Mesh(G, material); m.scale.setScalar(s); m.frustumCulled = false; const y = new THREE.Group(); y.add(m); y.yta = m; return y;
} const klm = (x, a, b) => Math.max(a, Math.min(b, x));

/** Himmel med moln, stjärnor på kvällen, och sjön */
export function himmel() {
  const N = 256, d = new Uint8Array(N * N * 4), r = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(77), okt = [4, 8, 16, 32, 64].map(k => { const g = Array.from({ length: k * k }, r); return (x, y) => { x *= k; y *= k; const X = Math.floor(x), Y = Math.floor(y), u = x - X, v = y - Y, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v), h = (i, j) => g[((j % k + k) % k) * k + (i % k + k) % k]; return (h(X, Y) * (1 - a) + h(X + 1, Y) * a) * (1 - b) + (h(X, Y + 1) * (1 - a) + h(X + 1, Y + 1) * a) * b; }; }); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let s = 0, a = .5, t = 0; for (const f of okt) { s += a * f(x / N, y / N); t += a; a *= .55; } const i = (y * N + x) * 4; d[i] = d[i + 1] = d[i + 2] = s / t * 255; d[i + 3] = 255; } const t = new THREE.DataTexture(d, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; U.molnT.value = t;
  const sky = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, depthTest: true, uniforms: { ...U, ex: U.exp }, vertexShader: 'varying vec3 d;void main(){d=position;vec4 q=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position*100.,1.);gl_Position=q.xyww;}', fragmentShader: `varying vec3 d;uniform vec3 sol,solF,zen,hor,himmel,blixt;uniform float moln,drift,natt,ex;uniform sampler2D molnT;${TON}
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
void main(){vec3 D=normalize(d);float y=max(0.,D.y);vec3 c=mix(hor,zen,pow(y,.55));float s=max(0.,dot(D,sol));c+=solF*(pow(s,7.)*.09*(1.-y)+pow(s,900.)*4.*(1.-natt));
if(natt>.5){vec2 q=vec2(atan(D.z,D.x)*46.,D.y*90.);vec2 i=floor(q),f=fract(q)-.5;float r=h(i);c+=vec3(.9,.95,1.1)*step(.965,r)*smoothstep(.22,.0,length(f-(vec2(h(i+3.),h(i+7.))-.5)*.5))*.5*(r-.95)*20.*smoothstep(.02,.25,y);}
if(D.y>.01){vec2 q=D.xz/(D.y+.16)*.20;float n=texture2D(molnT,q+drift).r*.65+texture2D(molnT,q*2.7-drift*1.7).r*.35;float m=smoothstep(.72-moln*.5,.90-moln*.42,n)*smoothstep(.0,.14,D.y);c=mix(c,mix(himmel*1.15,himmel*.62+hor*.1,smoothstep(.55,.85,n))+solF*.10*pow(s,3.)+blixt*.35,m*.9);}
gl_FragColor=vec4(ton(c),1.);}` })); sky.frustumCulled = false; sky.renderOrder = 5; return sky;
}
export function sjo(y) { const m = new THREE.Mesh(new THREE.PlaneGeometry(12000, 12000, 24, 24).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ uniforms: { ...U, ex: U.exp }, vertexShader: 'varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}', fragmentShader: `varying vec3 w;uniform vec3 sol,solF,zen,hor,himmel;uniform float drift,dis,ex;uniform sampler2D molnT;${TON}
void main(){vec3 V=cameraPosition-w;float a=length(V);V/=a;vec2 q=w.xz*.035;float e=.012;float n0=texture2D(molnT,q+drift*3.).r+texture2D(molnT,q*2.3-drift*4.).r;float nx=texture2D(molnT,q+vec2(e,0.)+drift*3.).r+texture2D(molnT,q*2.3+vec2(e*2.3,0.)-drift*4.).r;float nz=texture2D(molnT,q+vec2(0.,e)+drift*3.).r+texture2D(molnT,q*2.3+vec2(0.,e*2.3)-drift*4.).r;float k=1./(1.+a*.01);vec3 N=normalize(vec3((n0-nx)*1.6*k,1.,(n0-nz)*1.6*k));vec3 R=reflect(-V,N);float f=.04+.96*pow(1.-max(0.,dot(N,V)),5.);vec3 c=mix(vec3(.035,.085,.10)*himmel*1.3,mix(hor,zen,clamp(R.y,0.,1.)),f)+solF*pow(max(0.,dot(R,sol)),220.)*1.6;float F=1.-exp(-dis*dis*a*a-dis*a*.35);gl_FragColor=vec4(ton(mix(c,hor,F)),1.);}` })); m.position.y = y; m.renderOrder = 3; m.frustumCulled = false; return m; }
/** Tonar över till ett väder. k = 1 byter direkt. */
export function sattVader(v, k = 1) { const L = (u, a) => { u.value.x += (a[0] - u.value.x) * k; u.value.y += (a[1] - u.value.y) * k; u.value.z += (a[2] - u.value.z) * k; }; L(U.solF, v.sol); L(U.zen, v.zen); L(U.hor, v.hor); L(U.himmel, v.himmel); L(U.markF, v.mark); for (const n of ['dis', 'sno', 'natt', 'moln', 'exp']) U[n].value += (v[n] - U[n].value) * k; }
