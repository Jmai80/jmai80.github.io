// Svartisen: djup, sprickor man ser ner i, bubblor, rimfrost, snöfläckar och speglingar.
import * as T from 'three';
import { DIS, DAG } from './ljusluft.js';
import { sno, tunn, strand, klamp } from './bana.js';
export const KARTA = { x:-330, z:-1010, b:1480, h:1090 };
function sprickbild(R){   // sprickmönster som går att upprepa, ritas av grafikkortet
  const rt = new T.WebGLRenderTarget(2048, 2048, { depthBuffer:false, generateMipmaps:true, minFilter:T.LinearMipmapLinearFilter, wrapS:T.RepeatWrapping, wrapT:T.RepeatWrapping, anisotropy:12 });
  const m = new T.ShaderMaterial({ vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader:`varying vec2 u;vec2 h(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453);}
    float n(vec2 p,float k){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(mod(i,k)).x,h(mod(i+vec2(1,0),k)).x,f.x),mix(h(mod(i+vec2(0,1),k)).x,h(mod(i+1.,k)).x,f.x),f.y);}
    vec2 vr(vec2 p,float k,out vec2 id){vec2 i=floor(p),f=fract(p),mr;float a=9.;vec2 mg;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),o=h(mod(i+g,k)),r=g+o-f;float d=dot(r,r);if(d<a){a=d;mr=r;mg=g;}}float e=9.;for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec2 g=mg+vec2(x,y),o=h(mod(i+g,k)),r=g+o-f;if(dot(mr-r,mr-r)>1e-4){float d=dot(.5*(mr+r),normalize(r-mr));if(d<e){e=d;}}}id=mod(i+mg,k);return vec2(e,sqrt(a));}
    float lin(vec2 p,float k,float b,float s){vec2 w=vec2(n(p*4.+s,k*4.),n(p*4.+s+3.7,k*4.))-.5,w2=vec2(n(p*16.,k*16.),n(p*16.+9.,k*16.))-.5,id;float e=vr(p+w*.16+w2*.035,k,id).x;float m=smoothstep(.34,.50,n(p*1.+s*2.,k));return (1.-smoothstep(0.,b,e))*m;}
    void main(){float a=lin(u*6.,6.,.0055,1.),a2=lin(u*6.+.37,6.,.10,1.)*0.;float b=lin(u*15.,15.,.011,4.),c=lin(u*40.,40.,.035,7.)*smoothstep(.45,.75,n(u*7.,7.));
      vec2 id;float bu=0.;for(int i=0;i<2;i++){float k=i==0?70.:120.;vec2 v=vr(u*k+vec2(0.),k,id);float r=h(id+7.).x;bu=max(bu,(1.-smoothstep(.10+.30*r,.16+.34*r,v.y))*step(.50,r));}bu*=smoothstep(.50,.72,n(u*9.+3.,9.)*.6+n(u*23.,23.)*.4);gl_FragColor=vec4(a+a2,b,c,bu);}`, depthTest:false });
  const s = new T.Scene(); s.add(new T.Mesh(new T.PlaneGeometry(2, 2), m)); R.setRenderTarget(rt); R.render(s, new T.OrthographicCamera(-1, 1, 1, -1, 0, 1)); R.setRenderTarget(null); return rt.texture;
}
export async function byggIs(R, scen, brusT, vila){
  const n = 1024, D = new Uint8Array(n * n * 4); for (let j = 0; j < n; j++){ for (let i = 0; i < n; i++){ const x = KARTA.x + (i + .5) / n * KARTA.b, z = KARTA.z + (j + .5) / n * KARTA.h, k = (j * n + i) * 4, d = strand(x, z); if (d > 6) continue; D[k] = sno(x, z) * 255; D[k+1] = tunn(x, z) * 255; D[k+2] = klamp(-d * 3, 0, 255); D[k+3] = 255; } if (j % 64 === 0) await vila(j / n); }
  const kt = new T.DataTexture(D, n, n); kt.magFilter = T.LinearFilter; kt.minFilter = T.LinearMipmapLinearFilter; kt.generateMipmaps = true; kt.anisotropy = 8; kt.needsUpdate = true;
  const U = { sp:{ value:sprickbild(R) }, brusT:{ value:brusT }, kt:{ value:kt }, refl:{ value:null }, rm:{ value:new T.Matrix4() }, dag:DAG, lp:{ value:new T.Vector3() }, lr:{ value:new T.Vector3(0, 0, 1) }, ls:{ value:1 }, hal:{ value:new T.Vector4(0, 0, 0, 0) }, rlod:{ value:1 } };
  const m = new T.MeshStandardMaterial({ color:'#ffffff', roughness:.8, envMapIntensity:.25 });
  m.onBeforeCompile = s => { Object.assign(s.uniforms, U); s.vertexShader = 'varying vec3 vW;uniform mat4 rm;varying vec4 vR;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;vR=rm*vec4(vW,1.);');
    s.fragmentShader = `varying vec3 vW;varying vec4 vR;uniform sampler2D sp,brusT,kt,refl;uniform float dag,ls,rlod;uniform vec3 lp,lr;uniform vec4 hal;float gSn;\n` + s.fragmentShader
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec4 K=texture2D(kt,(vW.xz-vec2(${KARTA.x}.,${KARTA.z}.))/vec2(${KARTA.b}.,${KARTA.h}.));vec4 b1=texture2D(brusT,vW.xz*.023),b2=texture2D(brusT,vW.xz*.21),b3=texture2D(brusT,vW.xz*1.3);
        float inne=step(.5,K.a);float ks=mix(smoothstep(.52,.70,b1.b),K.r,inne);gSn=smoothstep(.36,.66,ks+(b2.b-.45)*.55+(b3.b-.45)*.22);diffuseColor.rgb=vec3(.86,.90,.97)*(.86+.2*b2.b);`)
      .replace('#include <normal_fragment_maps>', `{vec2 g=(b2.rg-.5)*1.1+(b3.rg-.5)*.9;vec3 wn=normalize(vec3(-g.x*gSn,1.,-g.y*gSn));normal=normalize((viewMatrix*vec4(wn,0.)).xyz);}`)
      .replace('#include <opaque_fragment>', `{
        vec3 v=vW-cameraPosition;float dist=length(v);vec3 V=-v/dist;float nv=max(V.y,.012);vec2 wob=(b2.rg-.5)*.035+(b1.rg-.5)*.02;vec3 rf=refract(-V,normalize(vec3(wob.x,1.,wob.y)),.763);vec2 of=rf.xz/max(-rf.y,.2);
        float nara=smoothstep(130.,12.,dist),tu=K.g*inne,ku=0.,ku2=0.,bu=0.;
        vec2 dr=(texture2D(brusT,vW.xz*.05).rg-.5)*.030;for(int i=0;i<9;i++){float d=(float(i)+(i>0?b3.a*.8-.4:0.))*.054;vec2 q=vW.xz+of*d+dr*float(i);ku+=texture2D(sp,q*.0235).r*exp(-d*4.2)*(i==0?3.4:1.30);}
        for(int i=0;i<3;i++){float d=.02+float(i)*.055;ku2+=texture2D(sp,(vW.xz+of*d)*.031+.3).g*exp(-d*7.)*(i==0?2.:1.45);}
        for(int i=0;i<3;i++){float d=.05+float(i)*.11;vec4 q=texture2D(sp,(vW.xz+of*d)*.115+float(i)*.27);bu+=q.a*exp(-d*3.4)*(.5+.5*tu);}
        float rep=texture2D(sp,vW.xz*.09).b*.5+texture2D(sp,vW.zx*.21+.4).b*.35;float rim=smoothstep(.46,.74,b1.b*.62+b2.b*.42)*(1.-tu);
        float up=smoothstep(.42,.74,dag);vec3 S=solr(dag);vec3 am=mix(vec3(.030,.052,.115),vec3(.21,.28,.40),dag),sk=vec3(1.,.50,.22)*up*(.35+1.3*pow(max(dot(-V,S),0.),5.))+vec3(.34,.10,.06)*smoothstep(.1,.5,dag)*(1.-up)*(.3+pow(max(dot(-V,S),0.),3.));
        vec3 l=vW-lp;float ld=length(l);float lam=ls*smoothstep(.80,.97,dot(l/ld,lr))*14./(6.+ld*ld*.62);vec3 lj=am+sk+vec3(1.,.90,.72)*lam*1.5;
        float vit=clamp(ku*.40+ku2*.24,0.,2.4);vec3 djup=mix(vec3(.0022,.0075,.0115),vec3(.006,.026,.034),dag)*(1.-.75*tu)+lj*vec3(.010,.030,.036)*(1.-tu);
        vec3 c=djup+lj*vec3(.62,.86,.95)*vit*.62*(1.-tu*.6)*mix(.35,1.,nara)+lj*vec3(.80,.94,1.)*bu*.26*nara+lj*rep*.16*nara+lj*rim*.05;
        float ring=smoothstep(.10,.30,tu)*smoothstep(.62,.36,tu);c+=lj*vec3(.9,.97,1.)*ring*(.20+.35*b3.b);
        float hd=length(vW.xz-hal.xy)+(b3.b-.5)*.5;float h=hal.z>0.?smoothstep(hal.z,hal.z-.12,hd):0.;float hr=hal.z>0.?smoothstep(hal.z+.35,hal.z,hd)*(1.-h):0.;c=mix(c,vec3(.002,.005,.008),h);c+=lj*hr*.55;
        vec2 ru=vR.xy/vR.w;float ro=mix(.35,2.6,rim)+gSn*3.;ru+=wob*mix(.10,.25,tu)*(1.-.6*smoothstep(0.,60.,dist))+(b3.rg-.5)*.006*rim;float lod=clamp(rlod+ro*smoothstep(1.,26.,dist)*.8,0.,5.);
        vec3 re=textureLod(refl,ru,lod).rgb;re=mix(re,(textureLod(refl,ru+vec2(0.,.012),lod+.6).rgb+textureLod(refl,ru-vec2(0.,.012),lod+.6).rgb)*.5,.42);float fr=.022+.978*pow(1.-nv,5.);fr=mix(fr,fr*.72,rim);c=mix(c,min(re,vec3(9.)),clamp(fr*1.12+.03,0.,1.));
        vec3 sn=outgoingLight+diffuseColor.rgb*vec3(1.,.90,.72)*lam*.55;outgoingLight=mix(c,sn,gSn*(1.-h));}
        #include <opaque_fragment>`);
  };
  const g = new T.PlaneGeometry(5200, 5200, 1, 1).rotateX(-Math.PI / 2), q = new T.Mesh(g, m); q.position.set(400, 0, -1300); q.receiveShadow = true; q.layers.set(1); scen.add(q); return { m:q, U };
}
// Spegelbilden: världen ritad en gång till, sedd genom isen
export class Spegel {
  constructor(){ this.k = new T.PerspectiveCamera(); this.rt = null; this.p = new T.Vector3(); this.r = new T.Matrix4(); this.l = new T.Vector3(); this.u = new T.Vector3(); }
  storlek(b, h){ this.rt && this.rt.dispose(); this.rt = new T.WebGLRenderTarget(Math.max(2, b | 0), Math.max(2, h | 0), { type:T.HalfFloatType, generateMipmaps:true, minFilter:T.LinearMipmapLinearFilter, samples:0 }); }
  rita(R, scen, kam, U){ const k = this.k; kam.updateMatrixWorld(); this.p.setFromMatrixPosition(kam.matrixWorld); this.r.extractRotation(kam.matrixWorld); this.l.set(0, 0, -1).applyMatrix4(this.r).add(this.p); this.u.set(0, 1, 0).applyMatrix4(this.r); k.position.set(this.p.x, -this.p.y, this.p.z); k.up.set(-this.u.x, this.u.y, -this.u.z); k.lookAt(this.l.x, -this.l.y, this.l.z); k.far = kam.far; k.near = kam.near; k.updateMatrixWorld(); k.projectionMatrix.copy(kam.projectionMatrix); k.projectionMatrixInverse.copy(kam.projectionMatrixInverse); k.layers.set(0);
    U.rm.value.set(.5,0,0,.5, 0,.5,0,.5, 0,0,.5,.5, 0,0,0,1).multiply(k.projectionMatrix).multiply(k.matrixWorldInverse); const sk = R.shadowMap.autoUpdate; R.shadowMap.autoUpdate = false; R.setRenderTarget(this.rt); R.render(scen, k); R.setRenderTarget(null); R.shadowMap.autoUpdate = sk; U.refl.value = this.rt.texture; }
}
