// Snön: en detaljerad remsa längs banan, ett grövre nät runt om och åsen bortom Torggatan.
import * as T from 'three';
import { N, S0, VAG, MAL, varld, hojd, hojdXZ, bredd, projicera, mjuk, brus, klamp } from './bana.js';
import { SOL } from './ljusluft.js';
const vS = `vec3(${SOL.x.toFixed(4)},${SOL.y.toFixed(4)},${SOL.z.toFixed(4)})`;
export function snomaterial(brusT, o = {}){
  const m = new T.MeshStandardMaterial({ color:'#ffffff', roughness:.82, envMapIntensity:.95, ...o });
  m.onBeforeCompile = s => { s.uniforms.brusT = { value:brusT };
    s.vertexShader = 'attribute vec4 yta;varying vec4 vY;varying vec3 vW;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvY=yta;vW=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader = `uniform sampler2D brusT;varying vec4 vY;varying vec3 vW;float gGnist;float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}\n` + s.fragmentShader
      .replace('#include <color_fragment>', `#include <color_fragment>
        float av=length(vViewPosition);vec4 b1=texture2D(brusT,vW.xz*.021),b2=texture2D(brusT,vW.xz*.13),b3=texture2D(brusT,vW.xz*.9),sp=texture2D(brusT,vec2(vY.z*.11,vY.w*.006)),sp2=texture2D(brusT,vec2(vY.z*.42+.3,vY.w*.011));
        float pack=clamp(vY.x*(.65+b1.b*.9),0.,1.),vag=smoothstep(.25,.75,vY.y);
        vec3 sno=mix(vec3(.93,.95,.99),vec3(.86,.90,.97),pack*.8)*(.93+.12*b2.b);float grus=smoothstep(.62,.80,b3.b*.6+b1.b*.5)*pack*.22;sno=mix(sno,vec3(.50,.44,.40),grus);
        vec3 asf=mix(vec3(.30,.30,.32),vec3(.74,.77,.83),smoothstep(.34,.62,b2.b*.7+sp.b*.5));diffuseColor.rgb*=mix(sno,asf,vag);`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(mix(.86,.50,pack),.72,vag);')
      .replace('#include <normal_fragment_maps>', `{float nara=1./(1.+av*.03);vec2 g=(b1.rg-.5)*.7+(b2.rg-.5)*mix(1.5,.6,pack)+(b3.rg-.5)*mix(1.2,.8,pack)*nara;vec3 wn=inverseTransformDirection(normal,viewMatrix);
        float sr=((sp.r-.5)*1.9+(sp2.r-.5)*1.4*nara)*pack*(1.-vag*.6);vec2 tv=vec2(dFdx(vY.z),dFdy(vY.z));vec3 px=dFdx(vW),py=dFdy(vW);vec3 rv=normalize(px*tv.x+py*tv.y+1e-5);wn=normalize(wn-vec3(g.x,0.,g.y)-rv*sr);normal=normalize((viewMatrix*vec4(wn,0.)).xyz);
        vec3 q1=vW*70.;vec3 c=floor(q1);float p1=smoothstep(.45,.15,length(q1-c-.5));float hh=h3(c);vec3 gn=normalize(vec3(h3(c+3.1),h3(c+7.7),h3(c+1.3))-.5);vec3 vv=normalize(cameraPosition-vW),hv=normalize(vv+${vS});gGnist=p1*step(.86,hh)*pow(max(dot(gn,hv),0.),30.)*smoothstep(22.,3.,av)*(1.-vag);
        vec3 q2=vW*24.;vec3 c2=floor(q2);float p2=smoothstep(.42,.12,length(q2-c2-.5));vec3 gn2=normalize(vec3(h3(c2+3.1),h3(c2+7.7),h3(c2+1.3))-.5);gGnist+=p2*step(.93,h3(c2))*pow(max(dot(gn2,hv),0.),60.)*smoothstep(90.,18.,av)*smoothstep(4.,18.,av)*.5;}`)
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
        {float dl=dot(reflectedLight.directDiffuse,vec3(.333));reflectedLight.directSpecular*=.55;reflectedLight.directSpecular+=vec3(1.,.86,.66)*gGnist*min(dl*26.,14.);reflectedLight.indirectDiffuse*=vec3(.92,.98,1.10);}`);
  }; return m;
}
const KOL = (() => { const k = []; for (let i = 0; i <= 64; i++){ const u = i / 64 * 2 - 1; k.push(Math.sign(u) * (Math.abs(u) * 15 + Math.pow(Math.abs(u), 3.2) * 19)); } return k; })();
export async function byggMark(scen, brusT, vila){
  const mat = snomaterial(brusT), M = KOL.length, DS = .5, s0 = -44, rader = Math.floor((N - S0 - 3 - s0) / DS), P = new Float32Array(rader * M * 3), Y = new Float32Array(rader * M * 4);
  for (let i = 0; i < rader; i++){ const s = s0 + i * DS, w = bredd(s); for (let j = 0; j < M; j++){ const d = KOL[j], p = varld(s, d), k = i * M + j; let y = hojd(p.x, p.z, s, d); if (j === 0 || j === M - 1) y -= 1.1; P[k*3] = p.x; P[k*3+1] = y; P[k*3+2] = p.z; const a = Math.abs(d); Y[k*4] = mjuk(w + .6, w - 1.6, a) * (s > 440 ? .72 : 1); Y[k*4+1] = Math.max(mjuk(4.6, 3.6, Math.abs(s - VAG)), mjuk(3.6, 2.8, Math.abs(s - 1146))); Y[k*4+2] = d; Y[k*4+3] = s; } if (i % 300 === 0) await vila(i / rader * .7); }
  // normaler över hela remsan
  const NO = new Float32Array(rader * M * 3); for (let i = 0; i < rader; i++) for (let j = 0; j < M; j++){ const a = Math.max(0,i-1)*M+j, b = Math.min(rader-1,i+1)*M+j, c = i*M+Math.max(1,j-1), e = i*M+Math.min(M-2,j+1), ux = P[b*3]-P[a*3], uy = P[b*3+1]-P[a*3+1], uz = P[b*3+2]-P[a*3+2], vx = P[e*3]-P[c*3], vy = P[e*3+1]-P[c*3+1], vz = P[e*3+2]-P[c*3+2]; let x = uy*vz-uz*vy, y = uz*vx-ux*vz, z = ux*vy-uy*vx; const l = (Math.hypot(x,y,z) || 1) * (y < 0 ? -1 : 1), k = (i*M+j)*3; NO[k] = x/l; NO[k+1] = y/l; NO[k+2] = z/l; }
  const BIT = 100; for (let b = 0; b < rader - 1; b += BIT){ const n = Math.min(BIT, rader - 1 - b) + 1, g = new T.BufferGeometry(), sk = (A, w) => A.slice(b*M*w, (b+n)*M*w); g.setAttribute('position', new T.BufferAttribute(sk(P,3), 3)); g.setAttribute('normal', new T.BufferAttribute(sk(NO,3), 3)); g.setAttribute('yta', new T.BufferAttribute(sk(Y,4), 4)); const ix = []; for (let i = 0; i < n - 1; i++) for (let j = 0; j < M - 1; j++){ const a = i*M+j; ix.push(a, a+1, a+M, a+1, a+M+1, a+M); } g.setIndex(ix); const m = new T.Mesh(g, mat); m.receiveShadow = true; scen.add(m); }
  const nat = async (x0, x1, z0, z1, st, sank, fr, till) => { const nx = Math.round((x1-x0)/st)+1, nz = Math.round((z1-z0)/st)+1, p = new Float32Array(nx*nz*3), y = new Float32Array(nx*nz*4), ix = []; for (let j = 0; j < nz; j++){ for (let i = 0; i < nx; i++){ const x = x0+i*st, z = z0+j*st, q = projicera(x, z), k = j*nx+i; let h = hojd(x, z, q.s, q.d); if (sank && q.s < N - S0 - 6) h -= 2.4 * mjuk(33, 27, Math.abs(q.d)); p.set([x,h,z], k*3); y.set([0,0,x,z], k*4); if (i < nx-1 && j < nz-1) ix.push(k, k+nx, k+1, k+1, k+nx, k+nx+1); } if (j % 24 === 0) await vila(fr + (till-fr)*j/nz); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p,3)); g.setAttribute('yta', new T.BufferAttribute(y,4)); g.setIndex(new T.BufferAttribute(new Uint32Array(ix), 1)); g.computeVertexNormals(); const m = new T.Mesh(g, mat); m.receiveShadow = true; m.frustumCulled = false; scen.add(m); };
  await nat(-360, 360, -160, 1400, 6, true, .7, .92); await nat(-1500, 1400, 1394, 2500, 34, false, .92, 1);
  // Ringvägen och Torggatan fortsätter åt sidorna
  for (const [s, b] of [[VAG, 3.6], [1146, 3]]){ const p = [], y = [], ix = []; let n = 0; for (let d = -230; d <= 230; d += 4){ const a = varld(s, d); let h = -1e9; for (const o of [-3, 0, 3]){ const q = varld(s + o, d); h = Math.max(h, hojdXZ(q.x, q.z)); } h += Math.abs(d) < 32 ? -1.5 : .22; for (const o of [-b, b]){ const q = varld(s + o, d); p.push(q.x, h, q.z); y.push(0, 1, d, s + o); } if (n) ix.push(n*2-2, n*2-1, n*2, n*2, n*2-1, n*2+1); n++; } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p,3)); g.setAttribute('yta', new T.Float32BufferAttribute(y,4)); g.setIndex(ix); g.computeVertexNormals(); const q = g.attributes.normal; if (q.getY(4) < 0){ for (let i = 0; i < ix.length; i += 3) [ix[i+1], ix[i+2]] = [ix[i+2], ix[i+1]]; g.setIndex(ix); g.computeVertexNormals(); } const m = new T.Mesh(g, mat); m.receiveShadow = true; m.frustumCulled = false; scen.add(m); }
  return mat;
}
