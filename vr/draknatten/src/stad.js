/* Staden, vattnet, himlen, klocktornet och taket man står på. Golvet på taket är y = 0. */
import * as THREE from 'three';
import { bakaIhop } from '../../src/bas.js';
export const MARK = -58; const V3 = THREE.Vector3; let fro = 7; const sr = () => { fro = (fro * 16807) % 2147483647; return fro / 2147483647; }, s2 = (a, b) => a + sr() * (b - a);
const BLIXT = `uniform vec3 bp[4];uniform vec4 bf[4];vec3 blixt(vec3 w,vec3 n){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec3 l=bp[i]-w;float d=length(l);c+=bf[i].rgb*bf[i].a*(.35+.65*max(0.,dot(n,l/d)))/(1.+d*d*.00075);}return c;}`;
const DIS = `const vec3 HOR=vec3(.022,.027,.080);`;
/** Riktningen 0 är rakt fram (-z). Där ligger viken. */
const vik = a => Math.abs(a) < 1.05;
export function byggStad(U) {
  const hus = [], prov = (x, z, r) => hus.every(h => (h.x - x) ** 2 + (h.z - z) ** 2 > (h.r + r) ** 2 * .72);
  for (let i = 0; i < 9000 && hus.length < 760; i++) { const a = s2(-Math.PI, Math.PI), r = vik(a) ? s2(225, 470) : 30 + 330 * Math.sqrt(sr()), x = Math.sin(a) * r, z = -Math.cos(a) * r, b = s2(9, 20), d = s2(9, 20); if (!prov(x, z, Math.max(b, d) / 1.7)) continue; let h = r < 90 ? s2(16, 44) : r < 200 ? s2(16, 62) : s2(18, 70); if (r > 150 && sr() < .09) h = s2(85, 135); hus.push({ x, z, b, d, h, r: Math.max(b, d) / 1.7, a, v: Math.round(s2(0, 6)) * .26 }); }
  const g = new THREE.BoxGeometry(1, 1, 1).translate(0, .5, 0), n = hus.length, info = new Float32Array(n * 2), M = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new V3(0, 1, 0); hus.forEach((h, i) => { info[i * 2] = sr() * 90 + 1; info[i * 2 + 1] = Math.floor(((h.a + Math.PI) / (2 * Math.PI)) * 12) % 12; }); g.setAttribute('info', new THREE.InstancedBufferAttribute(info, 2));
  const mat = sp => new THREE.ShaderMaterial({ side: sp ? THREE.DoubleSide : THREE.FrontSide, uniforms: { ...U, sp: { value: sp ? 1 : 0 } }, vertexShader: `attribute vec2 info;uniform float sp;varying vec3 w,l,n;varying vec2 inf;varying vec3 mt;void main(){mt=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));l=position*mt;n=normalize(mat3(instanceMatrix)*(normal/(mt*mt)));vec4 p=instanceMatrix*vec4(position,1.);w=p.xyz;inf=info;if(sp>.5)p.y=2.*(${MARK}.)-p.y;gl_Position=projectionMatrix*viewMatrix*p;}`,
    fragmentShader: `varying vec3 w,l,n;varying vec2 inf;varying vec3 mt;uniform float t,sp;uniform float kraft[12];${BLIXT}${DIS}
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
void main(){vec3 N=normalize(n);float kr=0.;for(int i=0;i<12;i++)if(abs(inf.y-float(i))<.5)kr=kraft[i];
vec3 bas=mix(vec3(.014,.017,.045),vec3(.030,.022,.050),fract(inf.x*.37));vec3 c=bas*(.55+.45*N.y);
float sid=step(abs(N.y),.5);float hz=abs(dot(N,vec3(1.,0.,0.)))>-1.?0.:0.;vec2 q=vec2(abs(l.x)>mt.x*.499?l.z:l.x,l.y);vec2 cell=vec2(2.7,3.3),id=floor(q/cell),f=fract(q/cell);vec2 aa=fwidth(q/cell);float far=smoothstep(.35,1.1,max(aa.x,aa.y));
vec2 e=smoothstep(vec2(.24,.26)-aa,vec2(.24,.26)+aa,f)*(1.-smoothstep(vec2(.76,.74)-aa,vec2(.76,.74)+aa,f));float r=h2(id+inf.x*3.1+floor(N.xz*2.+.5)*17.);float grp=h2(vec2(floor(id.y*.5),inf.x));float tand=kr*(.22+.55*grp);float pa=step(r,tand)*step(id.y*3.3+4.,mt.y);
vec3 ljus=mix(vec3(1.,.40,.10),vec3(1.,.70,.32),h2(id+inf.x));ljus=mix(ljus,vec3(.55,.80,1.),step(.93,h2(id*1.7+inf.x)));
float w1=mix(e.x*e.y*pa,.26*tand,far);c+=ljus*w1*sid*(.95+.25*kr);c+=vec3(.05,.065,.12)*e.x*e.y*(1.-far)*sid*.22;
if(N.y>.5)c+=vec3(.022,.028,.060);c+=vec3(1.,.5,.2)*kr*sid*.16*exp(-l.y*.22);
c+=blixt(w,N)*(N.y>.5?vec3(.50,.52,.60):vec3(.21,.19,.24));
float d=length(w-cameraPosition);c=mix(HOR*(1.+kr*.4)+vec3(.012,.005,.003)*kr,c,exp(-d*d*.0000062));gl_FragColor=vec4(c*(sp>.5?.55:1.),1.);
#include <colorspace_fragment>
}` });
  const ut = [0, 1].map(s => { const m = new THREE.InstancedMesh(g, mat(s), n); hus.forEach((h, i) => { M.compose(new V3(h.x, MARK, h.z), q.setFromAxisAngle(up, h.v), new V3(h.b, h.h, h.d)); m.setMatrixAt(i, M); }); m.frustumCulled = false; return m; }); ut[1].renderOrder = -9; return { m: ut[0], s: ut[1], hus };
}
export function byggVatten(U) {
  const m = new THREE.Mesh(new THREE.CircleGeometry(900, 64).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ transparent: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.SrcAlphaFactor, depthWrite: false, uniforms: U, vertexShader: 'varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
    fragmentShader: `varying vec3 w;uniform float t;uniform float kraft[12];${BLIXT}${DIS}
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
void main(){float r=length(w.xz),a=atan(w.x,-w.z);float d=length(w-cameraPosition);float land=smoothstep(1.02,1.05,abs(a))+smoothstep(214.,216.,r);land=min(1.,land)*(1.-smoothstep(560.,600.,r));int k=int(mod(floor((a+3.14159)/6.28318*12.),12.));float kr=0.;for(int i=0;i<12;i++)if(i==k)kr=kraft[i];
float n=no(w.xz*vec2(.10,.35)+vec2(t*.25,t*.5)),n2=no(w.xz*vec2(.35,1.1)-vec2(t*.6,0.));vec3 vat=vec3(.008,.014,.040)+vec3(.02,.03,.07)*n*n2+blixt(w,vec3(0,1,0))*(.05+.22*pow(n*n2,2.));
vec3 mk=vec3(.020,.022,.045)+vec3(1.,.55,.22)*kr*(.05+.30*pow(no(w.xz*.09),3.))+blixt(w,vec3(0,1,0))*vec3(.30,.31,.38);vec3 c=mix(vat,mk,land);float di=exp(-d*d*.0000052);c=mix(HOR,c,di);gl_FragColor=vec4(c,(1.-land)*mix(.0,.78,di));
#include <colorspace_fragment>
}` })); m.position.y = MARK; m.renderOrder = -8; m.frustumCulled = false; return m;
}
export function byggHimmel(U, PH) {
  const g = new THREE.Group(), m = new THREE.Mesh(new THREE.SphereGeometry(1500, 40, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: U, vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec3 d;uniform float t;uniform float kraft[12];uniform vec3 bp[4];uniform vec4 bf[4];${DIS}
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
void main(){vec3 v=normalize(d);float y=max(0.,v.y);float s=0.;for(int i=0;i<12;i++)s+=kraft[i]/12.;vec3 c=mix(HOR*(1.+s*.5)+vec3(.050,.018,.016)*s,vec3(.010,.013,.050),pow(y,.42));
vec2 p=v.xz/(y+.35);float mo=no(p*2.2+t*.012)*.6+no(p*5.+t*.02)*.4;mo=smoothstep(.45,.85,mo)*smoothstep(.0,.12,y)*.55;c+=vec3(.010,.012,.030)*mo;for(int i=0;i<4;i++){vec3 l=normalize(bp[i]);c+=bf[i].rgb*bf[i].a*(.012+.085*mo)*pow(max(0.,dot(l,v)),5.);}
vec3 md=normalize(vec3(-.62,.52,-.60));float q=dot(v,md);c+=vec3(.80,.74,.58)*smoothstep(.99905,.99925,q)*(.82+.18*no(v.xy*70.))+vec3(.20,.22,.34)*pow(max(0.,q),240.)*.3+vec3(.05,.06,.12)*pow(max(0.,q),18.);gl_FragColor=vec4(c+(h2(gl_FragCoord.xy)-.5)/255.,1.);
#include <colorspace_fragment>
}` })); m.renderOrder = -20; m.frustumCulled = false; g.add(m);
  const n = 1500, p = [], f = []; for (let i = 0; i < n; i++) { const y = Math.pow(sr(), .8) * .97 + .03, a = sr() * 6.283, r = Math.sqrt(1 - y * y); p.push(Math.cos(a) * r * 1400, y * 1400, Math.sin(a) * r * 1400); f.push(Math.pow(sr(), 4) * .85 + .15); } const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); sg.setAttribute('l', new THREE.Float32BufferAttribute(f, 1));
  const st = new THREE.Points(sg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { t: U.t, PH }, vertexShader: 'attribute float l;uniform float t,PH;varying float a;void main(){a=l*(.8+.2*sin(t*3.+position.x));gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=max(1.8,PH*(.0022+.0030*l));}', fragmentShader: 'varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(.85,.9,1.)*a*smoothstep(1.,.2,d),1.);}' })); st.renderOrder = -19; st.frustumCulled = false; g.add(st); return g;
}
/** Tornet med klockan som visar hur långt det är kvar till tolv */
export function byggTorn() {
  const g = new THREE.Group(), L = f => new THREE.MeshLambertMaterial({ color: f }), sten = L(0x4a4560), tak = L(0x2f6a68), guld = L(0xd9a23c), lag = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); g.add(o); return o; };
  lag(new THREE.BoxGeometry(11, 62, 11), sten, 0, -27, 0); lag(new THREE.BoxGeometry(12.6, 1.2, 12.6), L(0x6a6382), 0, 4.4, 0); lag(new THREE.BoxGeometry(9.6, 6, 9.6), sten, 0, 7.6, 0); lag(new THREE.ConeGeometry(7.6, 13, 4).rotateY(Math.PI / 4), tak, 0, 17, 0); lag(new THREE.CylinderGeometry(.16, .3, 5, 6), guld, 0, 25, 0); lag(new THREE.SphereGeometry(.7, 12, 8), guld, 0, 27.6, 0); for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) lag(new THREE.ConeGeometry(.9, 4.6, 6), tak, x * 5.6, 7.2, z * 5.6); bakaIhop(g);
  const c = document.createElement('canvas'); c.width = c.height = 512; const k = c.getContext('2d'); k.fillStyle = '#3a2c18'; k.beginPath(); k.arc(256, 256, 254, 0, 7); k.fill(); const gr = k.createRadialGradient(256, 256, 40, 256, 256, 236); gr.addColorStop(0, '#fff3cf'); gr.addColorStop(1, '#ffd88a'); k.fillStyle = gr; k.beginPath(); k.arc(256, 256, 234, 0, 7); k.fill(); k.fillStyle = '#2b1d12'; k.font = '700 54px Georgia,serif'; k.textAlign = 'center'; k.textBaseline = 'middle'; ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].forEach((s, i) => { k.save(); k.translate(256, 256); k.rotate(i * Math.PI / 6); k.fillText(s, 0, -188); k.restore(); }); const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4;
  const u = new THREE.Group(); u.position.set(0, -1.6, 5.56); g.add(u); const b = (geo, f, z) => { const o = new THREE.Mesh(geo, new THREE.MeshBasicMaterial(f)); o.position.z = z; u.add(o); return o; }; b(new THREE.CircleGeometry(4.7, 48), { map: tx }, 0); g.lang = b(new THREE.BoxGeometry(.34, 3.9, .1).translate(0, 1.6, 0), { color: 0x1c120a }, .12); g.kort = b(new THREE.BoxGeometry(.5, 2.6, .1).translate(0, 1, 0), { color: 0x1c120a }, .08); b(new THREE.CircleGeometry(.42, 20), { color: 0xb8862e }, .2);
  g.position.set(-46, 4, -62); g.rotation.y = Math.atan2(46, 62); g.tid = m => { g.lang.rotation.z = -m / 60 * 2 * Math.PI; g.kort.rotation.z = -(m / 720) * 2 * Math.PI; }; return g; // minuter efter tolv, negativt före
}
export function byggTak() {
  const g = new THREE.Group(), L = f => new THREE.MeshLambertMaterial({ color: f }), sno = L(0xc9d4ee), tra = L(0x6b4a34), tra2 = L(0x59402e), tegel = L(0x7a3f38), jarn = L(0x23283a), lag = (geo, m, x, y, z, rx = 0, ry = 0, rz = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); g.add(o); return o; }, lada = (b, h, d, ...r) => lag(new THREE.BoxGeometry(b, h, d), ...r);
  lada(6.4, 58, 6.4, L(0x3a3450), 0, -29.12, 1.2); lada(6.8, .24, 6.8, L(0x4b4462), 0, -.18, 1.2); for (let i = 0; i < 20; i++) lada(.27, .05, 5.7, i % 2 ? tra : tra2, -2.85 + i * .3, -.03, 1.35); const sn = (x, z, b, d) => lag(new THREE.SphereGeometry(1, 20, 10, 0, 6.3, 0, 1.57).scale(b, .10, d), sno, x, -.02, z); sn(-2.4, -.9, .9, .5); sn(2.5, -.8, .7, .6); sn(2.6, 2.7, .8, 1.2); sn(-2.5, 3.2, 1, 1); sn(1.2, 3.9, 1.6, .5);
  const stolpar = []; for (const x of [-2.9, -1.45, 0, 1.45, 2.9]) stolpar.push([x, -1.35]); for (const x of [-2.9, 2.9]) for (const z of [.4, 2.2, 4]) stolpar.push([x, z]); for (const [x, z] of stolpar) { lada(.08, .98, .08, jarn, x, .47, z); lag(new THREE.SphereGeometry(.07, 10, 8), sno, x, .99, z); }
  for (const y of [.3, .6]) { lada(5.8, .03, .03, jarn, 0, y, -1.35); for (const x of [-2.9, 2.9]) lada(.03, .03, 5.4, jarn, x, y, 1.35); } lada(5.9, .06, .11, tra, 0, .93, -1.35); lada(5.8, .035, .10, sno, 0, .972, -1.35); for (const x of [-2.9, 2.9]) { lada(.11, .06, 5.4, tra, x, .93, 1.35); lada(.10, .035, 5.3, sno, x, .972, 1.35); }
  lada(1.1, 2.3, .9, tegel, 1.9, 1.05, 3.3); lada(1.26, .14, 1.06, L(0x55302c), 1.9, 2.2, 3.3); lada(1.2, .08, 1, sno, 1.9, 2.3, 3.3); lada(.62, .42, .46, tra2, -1.35, .2, -.72, 0, .3); lada(.66, .05, .5, tra, -1.35, .42, -.72, 0, .3); for (let i = 0; i < 7; i++) { const x = -1.55 + (i % 4) * .13, z = -.80 + (i % 2) * .12; lag(new THREE.CylinderGeometry(.028, .028, .30, 8), L([0xff4f6d, 0xffd23f, 0x21d4fd, 0x4be08a][i % 4]), x, .58, z, .1 * (i % 3), 0, .12 * (i % 2)); lag(new THREE.ConeGeometry(.036, .07, 8), L(0xfff2d8), x - .018 * (i % 2), .76, z + .016 * (i % 3)); }
  for (const x of [-2.9, 2.9]) lada(.09, 2.5, .09, tra2, x, 1.2, -1.35); for (const x of [-2.9, 2.9]) lada(.09, 2.5, .09, tra2, x, 1.2, 4); bakaIhop(g);
  const pr = [], hang = (a, b, n) => { for (let i = 0; i <= n; i++) { const u = i / n; pr.push(new V3().lerpVectors(a, b, u).add(new V3(0, -.42 * 4 * u * (1 - u), 0))); } }, h = 2.42; hang(new V3(-2.9, h, -1.35), new V3(-2.9, h, 4), 13); hang(new V3(2.9, h, -1.35), new V3(2.9, h, 4), 13); hang(new V3(-2.9, h, 4), new V3(2.9, h, 4), 13); g.lampor = pr; return g;
}
