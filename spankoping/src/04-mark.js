/* ---------- Mark, sjö, räls och snickarbänk ---------- */
const BÄNK=-13;             // snickarbänkens höjd, långt under brädans kant
const NX=W+1,NZ=D+1,HG=new Float32Array(NX*NZ);     // höjd varannan meter
function byggHöjd(){for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++)HG[j*NX+i]=höjdExakt(i*2-W,j*2-D)}
function markH(x,z){if(x<=-W||x>=W||z<=-D||z>=D)return BÄNK;const u=(x+W)/2,v=(z+D)/2,i=min(floor(u),NX-2),j=min(floor(v),NZ-2),fx=u-i,fz=v-j,k=j*NX+i,a=HG[k],d=HG[k+NX+1];
  return fz>fx?a+fz*(HG[k+NX]-a)+fx*(d-HG[k+NX]):a+fx*(HG[k+1]-a)+fz*(d-HG[k+1])}
const mN=[0,1,0];
function markN(x,z){const e=.8,a=markH(x-e,z),b=markH(x+e,z),c=markH(x,z-e),d=markH(x,z+e);if(max(a,b,c,d)-min(a,b,c,d)>4){mN[0]=mN[2]=0;mN[1]=1;return mN}const nx=(a-b)/(2*e),nz=(c-d)/(2*e),l=1/sqrt(nx*nx+nz*nz+1);mN[0]=nx*l;mN[1]=l;mN[2]=nz*l;return mN}

// Avståndsfält: vägar, stigar, sand och skugga runt hus. Ger knivskarpa kanter i markens shader.
const TX=840,TZ=720,fält=[0,1,2,3].map(()=>new Float32Array(TX*TZ).fill(4));
function baka(F,x0,z0,x1,z1,fn){const i0=max(0,floor((x0+W)*2)),i1=min(TX-1,ceil((x1+W)*2)),j0=max(0,floor((z0+D)*2)),j1=min(TZ-1,ceil((z1+D)*2));
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const d=fn((i+.5)/2-W,(j+.5)/2-D),k=j*TX+i;if(d<F[k])F[k]=d}}
const fältV=(n,x,z)=>{const i=floor((x+W)*2),j=floor((z+D)*2);return i<0||j<0||i>=TX||j>=TZ?-4:fält[n][j*TX+i]};
const lådD=(x,z,r)=>{const qx=abs(x),qz=abs(z);return hypot(max(qx,0),max(qz,0))*(qx>0||qz>0?1:0)-r};
function rundLåd(px,pz,x,z,hw,hd,r){const dx=abs(px-x)-hw+r,dz=abs(pz-z)-hd+r;return hypot(max(dx,0),max(dz,0))+min(max(dx,dz),0)-r}
function bakaLinje(F,L,w){for(let i=0;i<L.length-1;i++){const a=L[i],b=L[i+1],m=w+4.2;baka(F,min(a[0],b[0])-m,min(a[1],b[1])-m,max(a[0],b[0])+m,max(a[1],b[1])+m,(x,z)=>segDist(x,z,a,b)-w)}}
function bakaFält(){
  for(const v of vägar)bakaLinje(fält[0],v.L,v.w);
  for(const s of stigar)bakaLinje(fält[1],s.L,s.w);
  for(const[x,z,a,b,r]of torg)baka(fält[1],x-a-4.2,z-b-4.2,x+a+4.2,z+b+4.2,(u,v)=>rundLåd(u,v,x,z,a,b,r));
  for(const[x,z,a,b,r]of sand)baka(fält[2],x-a-5,z-b-5,x+a+5,z+b+5,(u,v)=>rundLåd(u,v,x,z,a,b,r)+noise(u*.12,v*.12)*1.6);
  for(const o of fot){const c=cos(o.r),s=sin(o.r),m=hypot(o.w,o.d)/2+4.2;baka(fält[3],o.x-m,o.z-m,o.x+m,o.z+m,(u,v)=>{const dx=u-o.x,dz=v-o.z,lx=dx*c-dz*s,lz=dx*s+dz*c;return rundLåd(lx,lz,0,0,o.w/2,o.d/2,.1)})}
  for(const[x,z]of kolonier)baka(fält[3],x-7,z-7,x+7,z+7,(u,v)=>rundLåd(u,v,x,z,1.7,1.4,.1));
  baka(fält[3],torn.x-10,torn.z-10,torn.x+10,torn.z+10,(u,v)=>hypot(u-torn.x,v-torn.z)-3.4);
}
const skugga=(x,z,r)=>baka(fält[3],x-r-4,z-r-4,x+r+4,z+r+4,(u,v)=>hypot(u-x,v-z)-r);

const skog=(x,z)=>clamp(1.15*bump(x-180,z-32,22,34)+1.1*bump(x+168,z-154,38,20)+1.1*bump(x-190,z+150,22,26)+1.1*bump(x+196,z+146,14,28)+.9*bump(x+10,z-176,95,6)+.8*bump(x-110,z-174,60,6)+.9*bump(x+199,z-10,9,34)+.8*bump(x-202,z-95,8,45)+.8*bump(x-202,z+50,7,50)+.7*bump(x+60,z+177,100,5)+.6*bump(x-130,z+176,60,5)+.45*bump(x-172,z+86,8,40)+.5*bump(x+172,z+60,7,14),0,1);

function markMaterial(){
  const m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.78,metalness:0,envMapIntensity:.45});
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,uni);
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vP;uniform sampler2D uGrain;uniform sampler2D uSdf;')
     .replace('#include <color_fragment>',`#include <color_fragment>
      vec4 d=texture2D(uSdf,(vP.xz+vec2(${W}.,${D}.))/vec2(${2*W}.,${2*D}.));vec3 fc=diffuseColor.rgb;
      float g1=texture2D(uGrain,vP.zx*.11).r-.5,g2=texture2D(uGrain,vP.xz*.31).r-.5;
      float aa=fwidth(d.r)*.6+.012,ab=fwidth(d.g)*.6+.012,ac=fwidth(d.b)*.6+.03;
      fc*=1.+g1*.26;
      // bloett naera vattnet
      fc=mix(fc,vec3(.78,.62,.36),smoothstep(.55,.1,vP.y)*smoothstep(-2.,0.,vP.y));
      fc=mix(fc,vec3(.87,.70,.42)*(1.+g2*.16),smoothstep(ac,-ac,d.b));
      // stigar och torg
      vec2 k=vP.xz/vec2(1.1,.55);float rad=floor(k.y);k.x+=mod(rad,2.)*.5;vec2 kf=abs(fract(k)-.5);float kw=max(fwidth(k.x),fwidth(k.y));
      float fog=max(smoothstep(.44-kw,.48,kf.x),smoothstep(.4-kw,.46,kf.y))*clamp(.18/kw,0.,1.);
      vec3 sten=vec3(.50,.365,.235)*(1.+g2*.4)*(1.+.13*sin(rad*5.1+floor(k.x)*9.7)*clamp(.5/kw,0.,1.))*(1.-.3*fog);
      fc=mix(fc,sten,smoothstep(ab,-ab,d.g));
      fc*=1.-.42*smoothstep(.13+ab,.05,abs(d.g))*step(0.,d.r);
      // vagar: frasta spar
      vec3 raa=vec3(.80,.615,.375)*(1.+g1*.34+g2*.2);
      raa*=1.-.36*smoothstep(.17+aa,.07,abs(d.r+1.75))*clamp(.2/aa,0.,1.);
      fc=mix(fc,raa,smoothstep(aa,-aa,d.r));
      fc*=1.-.5*smoothstep(.16+aa,.04,abs(d.r))*clamp(.25/aa,0.,1.);
      fc*=mix(.5,1.,smoothstep(-.4,2.3,d.a));
      diffuseColor.rgb=fc;`)};
  return m}

const marker=[];           // markbitarna, delade för att bara rita det som syns
function byggMark(scen){
  const mat=markMaterial(),A=färg('#6f9d47'),B=färg('#96ae54'),C=färg('#4d7a3c'),K=färg('#86a552');
  const rutor=5;
  for(let cj=0;cj<rutor;cj++)for(let ci=0;ci<rutor;ci++){
    const i0=floor(ci*(NX-1)/rutor),i1=floor((ci+1)*(NX-1)/rutor),j0=floor(cj*(NZ-1)/rutor),j1=floor((cj+1)*(NZ-1)/rutor),w=i1-i0+1,h=j1-j0+1;
    const p=new Float32Array(w*h*3),n=new Float32Array(w*h*3),c=new Float32Array(w*h*3),I=[];
    for(let j=0;j<h;j++)for(let i=0;i<w;i++){const x=(i0+i)*2-W,z=(j0+j)*2-D,k=(j*w+i)*3,y=HG[(j0+j)*NX+i0+i];p[k]=x;p[k+1]=y;p[k+2]=z;
      const gx=(a,b)=>HG[clamp(b,0,NZ-1)*NX+clamp(a,0,NX-1)],nx=(gx(i0+i-1,j0+j)-gx(i0+i+1,j0+j))/4,nz=(gx(i0+i,j0+j-1)-gx(i0+i,j0+j+1))/4,l=1/sqrt(nx*nx+nz*nz+1);n[k]=nx*l;n[k+1]=l;n[k+2]=nz*l;
      const s=skog(x,z),t=clamp(.5+noise(x*.022+3,z*.022)*.8+noise(x*.09,z*.09)*.25,0,1),hö=smooth(4,15,y);
      for(let q=0;q<3;q++){let v=lerp(A[q],B[q],t*.75);v=lerp(v,K[q],hö*.6);v=lerp(v,C[q],clamp(s*1.1,0,.85));c[k+q]=v}
      if(i<w-1&&j<h-1){const a=j*w+i,b=a+w,e=b+1,f=a+1;I.push(a,b,e,a,e,f)}}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('normal',new THREE.BufferAttribute(n,3));g.setAttribute('color',new THREE.BufferAttribute(c,3));g.setIndex(I);g.computeBoundingSphere();
    const m=new THREE.Mesh(g,mat);m.receiveShadow=true;m.matrixAutoUpdate=false;scen.add(m);marker.push(m)}
  // brädans kant i plywood
  const b=new Bygg(),bot=-13,kant=färg('#c79a63');
  const sida=(x0,z0,x1,z1,n)=>{for(let i=0;i<n;i++){const ax=lerp(x0,x1,i/n),az=lerp(z0,z1,i/n),bx=lerp(x0,x1,(i+1)/n),bz=lerp(z0,z1,(i+1)/n),ix=clamp(round((ax+W)/2),0,NX-1),iz=clamp(round((az+D)/2),0,NZ-1),jx=clamp(round((bx+W)/2),0,NX-1),jz=clamp(round((bz+D)/2),0,NZ-1);
    const ya=HG[iz*NX+ix],yb=HG[jz*NX+jx],u0=hypot(ax-x0,az-z0),u1=hypot(bx-x0,bz-z0);b.yta([[ax,bot,az],[bx,bot,bz],[bx,yb,bz],[ax,ya,az]],kant,12,[[u0,bot],[u1,bot],[u1,yb],[u0,ya]],[.5,.5,1,1])}};
  sida(-W,D,W,D,NX-1);sida(W,-D,-W,-D,NX-1);sida(W,D,W,-D,NZ-1);sida(-W,-D,-W,D,NZ-1);
  const m=new THREE.Mesh(b.geo(),trä);m.receiveShadow=true;scen.add(m);
}
function sdfTextur(){const d=new Uint16Array(TX*TZ*4);for(let i=0;i<TX*TZ;i++)for(let k=0;k<4;k++)d[i*4+k]=THREE.DataUtils.toHalfFloat(clamp(fält[k][i],-5,4));
  const t=new THREE.DataTexture(d,TX,TZ,THREE.RGBAFormat,THREE.HalfFloatType);t.magFilter=t.minFilter=THREE.LinearFilter;t.needsUpdate=true;uni.uSdf.value=t}

/* Sjön: blankt målad, med penseldrag som rör sig */
let vatten;
function byggSjö(scen){
  const P=[],A=[],I=[],s=3,x0=-W,x1=147,z0=-138,z1=-42,nx=round((x1-x0)/s),nz=round((z1-z0)/s),id=new Map();
  const v=(i,j)=>{const k=j*999+i;if(id.has(k))return id.get(k);const x=x0+i*s,z=z0+j*s;P.push(x,0,z);A.push(sjöD(x,z));id.set(k,P.length/3-1);return P.length/3-1};
  for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){if(sjöD(x0+(i+.5)*s,z0+(j+.5)*s)>4)continue;const a=v(i,j),b=v(i,j+1),c=v(i+1,j+1),d=v(i+1,j);I.push(a,b,c,a,c,d)}
  // fallet över brädans kant
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('djup',new THREE.Float32BufferAttribute(A,1));g.setIndex(I);
  const n=new Float32Array(P.length);for(let i=1;i<n.length;i+=3)n[i]=1;g.setAttribute('normal',new THREE.BufferAttribute(n,3));
  const m=new THREE.MeshStandardMaterial({color:'#2f7fb5',roughness:.16,metalness:0,envMapIntensity:1.1});
  m.onBeforeCompile=q=>{Object.assign(q.uniforms,uni);
    q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nattribute float djup;varying float vD;varying vec3 vP;uniform float uTid;')
      .replace('#include <begin_vertex>','#include <begin_vertex>\nvD=djup;vP=position;transformed.y+=(sin(position.x*.21+uTid*.9)+sin(position.z*.27-uTid*.7))*.035*smoothstep(0.,-5.,djup);');
    q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nvarying float vD;varying vec3 vP;uniform float uTid;uniform sampler2D uGrain;')
      .replace('#include <color_fragment>',`#include <color_fragment>
       vec3 djupt=vec3(.018,.115,.30),grunt=vec3(.16,.50,.60);
       diffuseColor.rgb=mix(grunt,djupt,smoothstep(0.,-9.,vD));
       float drag=texture2D(uGrain,vP.zx*vec2(.055,.012)+vec2(uTid*.004,uTid*.002)).r;
       diffuseColor.rgb*=.86+drag*.3;
       // malade vagor
       vec2 c=vP.xz/vec2(7.,3.4);c.x+=floor(c.y)*.5+sin(uTid*.25+floor(c.y))*.18;vec2 i=floor(c),f=fract(c)-.5;float h=fract(sin(dot(i,vec2(127.1,311.7)))*43758.5);
       float bage=abs(f.y-.12*cos(f.x*9.)+(h-.5)*.3),w=fwidth(c.y);
       float vag=smoothstep(.045+w,.015,bage)*smoothstep(.36,.26,abs(f.x))*step(.48,h)*(.5+.5*sin(uTid*.8+h*30.))*smoothstep(-2.,-5.,vD);
       // skum vid stranden
       float s1=smoothstep(.22,.05,abs(vD+.5+.35*sin(uTid*.9+vP.x*.35+vP.z*.2)));
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.82,.93,.95),clamp(vag*.75+s1*.7+smoothstep(-.35,.1,vD)*.5,0.,1.));`)};
  vatten=new THREE.Mesh(g,m);vatten.receiveShadow=true;vatten.position.y=0;scen.add(vatten)}

/* Rälsen: en slinga med jämn höjd */
const RY=1.35,RT=.26;
const spår=(()=>{const P=spårP,n=P.length,S=[0];for(let i=0;i<n;i++)S.push(S[i]+dist(P[i][0],P[i][1],P[(i+1)%n][0],P[(i+1)%n][1]));const L=S[n];
  const at=(s,o={})=>{s=((s%L)+L)%L;let a=0,b=n;while(b-a>1){const m=(a+b)>>1;if(S[m]<=s)a=m;else b=m}const p=P[a],q=P[(a+1)%n],t=(s-S[a])/(S[a+1]-S[a]);o.x=lerp(p[0],q[0],t);o.z=lerp(p[1],q[1],t);return o};
  const nära=(x,z)=>{let m=1e9,r=0;for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n],dx=b[0]-a[0],dz=b[1]-a[1],t=clamp(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz),0,1),d=hypot(x-a[0]-dx*t,z-a[1]-dz*t);if(d<m){m=d;r=S[i]+t*(S[i+1]-S[i])}}return{s:r,d:m}};
  return{L,at,nära}})();
function byggRäls(b){
  const n=round(spår.L/2),top=RY+RT,wd=1.65,c=färg('#dcb67c'),cs=färg('#b98d55'),o={},pr=[];
  for(let i=0;i<=n;i++){const s=i/n*spår.L;spår.at(s-.6,o);const ax=o.x,az=o.z;spår.at(s+.6,o);const bx=o.x,bz=o.z,l=hypot(bx-ax,bz-az)||1;spår.at(s,o);pr.push([o.x,o.z,(bz-az)/l,-(bx-ax)/l,s])}
  for(let i=0;i<n;i++){const a=pr[i],q=pr[i+1],B=b((a[0]+q[0])/2,(a[1]+q[1])/2),P=(p,k)=>[p[0]+p[2]*k,p[1]+p[3]*k];
    const[ax,az]=P(a,wd),[bx,bz]=P(q,wd),[cx,cz]=P(q,-wd),[dx,dz]=P(a,-wd),y0=RY-.6;
    const över=sjöD((a[0]+q[0])/2,(a[1]+q[1])/2)<3,yb=över?RY-.45:y0;
    B.yta([[dx,top,dz],[cx,top,cz],[bx,top,bz],[ax,top,az]].reverse(),c,11,[[wd,a[4]],[wd,q[4]],[-wd,q[4]],[-wd,a[4]]]);
    B.yta([[ax,yb,az],[ax,top,az],[bx,top,bz],[bx,yb,bz]].reverse(),cs,3);B.yta([[dx,yb,dz],[cx,yb,cz],[cx,top,cz],[dx,top,dz]].reverse(),cs,3);
    if(över){B.yta([[ax,yb,az],[bx,yb,bz],[cx,yb,cz],[dx,yb,dz]].reverse(),cs,3);
      if(i%3===0)for(const k of[1.25,-1.25]){const[px,pz]=P(a,k);B.cyl(px,-4,pz,.26,4+RY-.4,'#a87b48',{p:3,seg:8})}}}
}

/* Snickarboden runt omkring: himlen är ett suddigt rum med stora fönster.
   Bilden täcker vinklarna -8 till 60 grader över horisonten. */
const RV=[-8,60];
function rumstextur(){const w=2048,h=640,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d',{willReadFrequently:true}),r=seeded(5);
  const Y=e=>h*(1-(e-RV[0])/(RV[1]-RV[0])),X=a=>a/360*w,G=6; // grader till bildpunkter
  let gr=g.createLinearGradient(0,Y(60),0,Y(-8));gr.addColorStop(0,'#d7dedd');gr.addColorStop(.5,'#e9e4d8');gr.addColorStop(1,'#dccdb0');g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(let a=0;a<360;a+=4.5){g.fillStyle=`rgba(110,90,62,${.10+r()*.08})`;g.fillRect(X(a),0,3,h);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(X(a)+3,0,3,h)}
  const fönster=(a,b)=>{const x=X(a),q=X(b),t=Y(41),u=Y(2.4);g.fillStyle='rgba(90,66,40,.25)';g.fillRect(x-14,t-10,q+34,u-t+30);g.fillStyle='#fdfaf2';g.fillRect(x-14,t-14,q+28,u-t+26);
    const s=g.createLinearGradient(0,t,0,u);s.addColorStop(0,'#4fa6dc');s.addColorStop(.55,'#93cdea');s.addColorStop(1,'#dff1f4');g.fillStyle=s;g.fillRect(x,t,q,u-t);g.save();g.beginPath();g.rect(x,t,q,u-t);g.clip();
    for(let i=0;i<9;i++){const cx=x+r()*q,cy=Y(6+r()*24),k=16+r()*26;for(let j=0;j<6;j++){g.fillStyle=j<2?'rgba(225,238,244,.9)':'rgba(255,255,255,.95)';g.beginPath();g.ellipse(cx+(j-2.5)*k*.62,cy-sin(j/5*PI)*k*.42+(j<2?5:0),k*.62,k*.4,0,0,TAU);g.fill()}}
    for(const[e,f,am]of[[7.4,'#9cc3b4',3],[5.6,'#7fae86',2.6],[4,'#6a9a5c',1.6]]){g.fillStyle=f;g.beginPath();g.moveTo(x,u);for(let i=0;i<=60;i++){const v=i/60;g.lineTo(x+q*v,Y(e+am*noise(a*.13+v*7,e)+am*.4*noise(a+v*22,e*3)))}g.lineTo(x+q,u);g.fill()}g.restore();
    g.fillStyle='#fdfaf2';for(const k of[1/3,2/3])g.fillRect(x+q*k-6,t,12,u-t);g.fillRect(x,Y(21)-5,q,10);g.fillStyle='#d9c7a1';g.fillRect(x-24,u+10,q+48,14);g.fillStyle='rgba(90,66,40,.3)';g.fillRect(x-20,u+24,q+40,7)};
  for(const a of[8,98,188,278])fönster(a,58);
  const FF=['#b5412f','#2f7fb5','#e7b93f','#5e8f6e','#f3eee2','#c9803a','#7c98a6','#8a4a6a'];
  const hylla=(a,b,e)=>{const x=X(a),q=X(b),y=Y(e);g.fillStyle='rgba(90,66,40,.28)';g.fillRect(x-2,y+12,q+4,14);g.fillStyle='#a87443';g.fillRect(x-4,y,q+8,12);let k=x+4;while(k<x+q-26){const m=15+r()*19,hh=20+r()*32,f=FF[floor(r()*FF.length)];g.fillStyle=f;g.fillRect(k,y-hh,m,hh);g.fillStyle='rgba(255,255,255,.55)';g.fillRect(k,y-hh*.72,m,hh*.3);g.fillStyle='rgba(0,0,0,.14)';g.fillRect(k+m*.7,y-hh,m*.3,hh);g.fillStyle='#cfd4d4';g.fillRect(k-1,y-hh-5,m+2,6);k+=m+3+r()*12}};
  hylla(70,24,6);hylla(70,24,15);hylla(71,22,24);hylla(250,24,5.5);hylla(251,22,14.5);
  // tavla med verktyg
  const tavla=(a)=>{const x=X(a),t=Y(33),q=X(25),u=Y(6);g.fillStyle='#c99a62';g.fillRect(x,t,q,u-t);g.fillStyle='rgba(90,60,30,.35)';for(let i=0;i<9;i++)for(let j=0;j<11;j++)g.fillRect(x+10+i*15,t+12+j*22,4,4);
    g.fillStyle='#8a939a';g.beginPath();g.moveTo(x+18,t+36);g.lineTo(x+118,t+52);g.lineTo(x+118,t+72);g.lineTo(x+18,t+78);g.fill();g.fillStyle='#8a4a2f';g.fillRect(x+8,t+30,22,52);
    for(const[i,l]of[[0,96],[1,84],[2,70]]){g.fillStyle='#b07a45';g.fillRect(x+24+i*38,t+112,8,l);g.fillStyle='#59616a';g.fillRect(x+10+i*38,t+100,36,17)}g.strokeStyle='#59616a';g.lineWidth=9;g.beginPath();g.moveTo(x+124,t+100);g.lineTo(x+124,t+190);g.lineTo(x+86,t+190);g.stroke()};
  tavla(161);tavla(340);
  // hänglampor
  for(const a of[86,176,266,356]){const x=X(a)%w;g.fillStyle='#5b5148';g.fillRect(x-1.5,0,3,Y(47));g.fillStyle='#3f7d5a';g.beginPath();g.moveTo(x-26,Y(43));g.lineTo(x-9,Y(49));g.lineTo(x+9,Y(49));g.lineTo(x+26,Y(43));g.fill();g.fillStyle='#fff3cf';g.beginPath();g.arc(x,Y(42.6),9,0,TAU);g.fill()}
  g.fillStyle='#c69a62';g.fillRect(0,Y(-2),w,h);
  // lite oskärpa, som om kameran bara ser stan skarpt
  const I=g.getImageData(0,0,w,h),d=I.data,T=new Float32Array(max(w,h)*3);
  const sudd=(n,k,st,runt,rad)=>{for(let a=0;a<k;a++){const o=st(a,0),q=st(a,1)-o,s=[0,0,0],v=(i,e)=>{i=runt?(i+n)%n:clamp(i,0,n-1);return d[o+i*q+e]};for(let e=0;e<3;e++)for(let i=-rad;i<=rad;i++)s[e]+=v(i,e);
    for(let i=0;i<n;i++)for(let e=0;e<3;e++){T[i*3+e]=s[e]/(2*rad+1);s[e]+=v(i+rad+1,e)-v(i-rad,e)}for(let i=0;i<n;i++)for(let e=0;e<3;e++)d[o+i*q+e]=T[i*3+e]}};
  for(let i=0;i<2;i++){sudd(w,h,(a,i)=>(a*w+i)*4,true,3);sudd(h,w,(a,i)=>(i*w+a)*4,false,4)}
  g.putImageData(I,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;return t}
let rum;
const ramp={x:120,z:D+31,L:62,h:14.3};   // tumstocken upp till brädan
function byggRum(scen){
  const kl=new THREE.SphereGeometry(1150,48,40),kp=kl.attributes.position,ku=kl.attributes.uv;for(let i=0;i<kp.count;i++)ku.setY(i,clamp((asin(clamp(kp.getY(i)/1150,-1,1))*180/PI-RV[0])/(RV[1]-RV[0]),.002,.998));
  rum=new THREE.Mesh(kl,new THREE.MeshBasicMaterial({map:rumstextur(),side:THREE.BackSide,fog:false,depthWrite:false}));rum.rotation.y=2.2;rum.renderOrder=-5;scen.add(rum);
  // bänkskivan och jättestora saker på den
  const b=new Bygg(),Y=-13,rå='#c08f58';
  b.yta([[-900,Y,900],[900,Y,900],[900,Y,-900],[-900,Y,-900]],rå,4,[[-90,90],[90,90],[90,-90],[-90,-90]].map(([x,y])=>[x*1.4,y*.09]));
  // skugga runt brädan
  const sk=färg('#5a3b1f'),lj=färg(rå);const ring=[[W,D],[-W,D],[-W,-D],[W,-D]];
  for(let i=0;i<4;i++){const p=ring[i],q=ring[(i+1)%4],u=1.16;const id=[b.v(p[0],Y+.15,p[1],0,1,0,sk,0,0,10),b.v(p[0]*u,Y+.15,p[1]*u,0,1,0,lj,0,0,10),b.v(q[0]*u,Y+.15,q[1]*u,0,1,0,lj,0,0,10),b.v(q[0],Y+.15,q[1],0,1,0,sk,0,0,10)];b.tri(id[0],id[2],id[1]);b.tri(id[0],id[3],id[2]);b.tri(id[0],id[1],id[2]);b.tri(id[0],id[2],id[3])}
  // penna
  b.push(-60,Y+7,D+62,.12,0,PI/2);b.svarv(0,-150,0,[[8,0],[8,250]],'#d9382c',{seg:6});b.svarv(0,100,0,[[8,0],[2.6,26]],'#e6c48f',{seg:6,p:3});b.svarv(0,126,0,[[2.6,0],[0,9]],'#2b2b2e',{seg:6});b.svarv(0,-162,0,[[8.2,0],[8.2,12]],'#c9ccd0',{seg:12});b.svarv(0,-176,0,[[0,0],[7.4,0],[7.4,14]],'#e88f86',{seg:12});b.pop();
  // tumstock: en del ligger lutad mot brädan och blir en ramp upp igen
  const tum=(x,y,z,ry,rx,L)=>{b.push(x,y,z,ry,rx);b.box(0,0,0,14,1.6,L,'#f0c93b',{f:.4});for(let k=1;k<L/4;k++){const u=k*4-L/2;b.box(k%5?-5.4:-4,1.62,u,k%5?3.2:6,.06,.45,'#2b2b2e',{f:0,p:10})}b.pop()};
  tum(ramp.x,BÄNK+ramp.h/2-.8,ramp.z,0,atan2(ramp.h,ramp.L),hypot(ramp.h,ramp.L));
  tum(ramp.x+44,Y+.2,ramp.z+30,1.1,0,96);tum(ramp.x+96,Y+1.9,ramp.z+16,2.2,0,96);
  // färgburk och locket som fångar sjön
  b.svarv(-W-26,Y,-83,[[0,0],[24,0],[25,1],[25,4.4],[23.6,4.4],[23.2,2.6],[0,2.6]],['#c9cfd1','#c9cfd1','#c9cfd1','#e6eaeb','#c9cfd1','#2f7fb5'],{p:10,seg:30});
  b.svarv(-W-74,Y,-142,[[0,0],[34,0],[34,3],[33,4],[33,58],[34.6,60],[34.6,63],[31,63],[30.5,58],[0,58]],['#c9cfd1','#c9cfd1','#c9cfd1','#f6f1e4','#c9cfd1','#c9cfd1','#e6eaeb','#c9cfd1','#2f7fb5'],{p:10,seg:30});b.svarv(-W-74,Y+15,-142,[[33.2,0],[33.2,32]],'#2f7fb5',{p:10,seg:30});
  // kaffemugg
  b.svarv(120,Y,-D-86,[[0,0],[28,0],[34,5],[36,60],[33,60],[31,8],[0,8]],'#b5412f',{p:10,seg:26,mjuk:false});b.svarv(120,Y+52,-D-86,[[0,0],[32.6,0]],'#3c2415',{p:10,seg:26});
  for(let i=0;i<12;i++){const a=-.9+i*.16+PI,q=a+.17;b.push(120+48*cos(0)-2,Y+32,-D-86);const r=17,s=(t)=>[cos(t)*r*.8-10,sin(t)*r];const[e,f]=s(-1.5+i*.26),[g,h]=s(-1.5+(i+1)*.26);b.push((e+g)/2,(f+h)/2,0,0,0,atan2(h-f,g-e));b.box(0,-3,0,5.4,6,7,'#b5412f',{p:10,f:1});b.pop().pop()}
  // limflaska och spånkrullar
  b.svarv(-150,Y,-D-70,[[0,0],[22,0],[24,4],[24,54],[14,66],[8,70],[8,78]],'#f6f1e4',{p:10,seg:22});b.svarv(-150,Y+78,-D-70,[[9,0],[8,14],[2.4,28],[0,28]],'#d9382c',{p:10,seg:16});b.svarv(-150,Y+14,-D-70,[[24.4,0],[24.4,28]],'#e7b93f',{p:10,seg:22});
  const krull=(x,z,r,v,n,k)=>{const c=färg('#ecc98f');let a=0;const w=r*.9;let P=null;for(let i=0;i<=n;i++){a=i/n*TAU*v;const q=r*(1-.55*i/n),px=cos(a)*q,py=sin(a)*q+r,pz=i/n*w*.8;const L=[px,py,pz-w/2],H=[px,py,pz+w/2];if(P){b.push(x,Y,z,k);b.yta([P[0],L,H,P[1]],c,3);b.yta([P[1],H,L,P[0]],c,3);b.pop()}P=[L,H]}};
  const rk=seeded(12);for(let i=0;i<26;i++){const s=floor(rk()*4),t=rk()*2-1,ut=24+rk()*70;const x=s<2?t*(W+40):(s===2?1:-1)*(W+ut),z=s<2?(s?1:-1)*(D+ut):t*(D+40);if(x<-W&&abs(z+83)<60||z>D&&x>-215)continue;krull(x,z,4+rk()*8,1.4+rk()*1.4,26,rk()*6)}
  const m=new THREE.Mesh(b.geo(),trä);m.receiveShadow=false;scen.add(m);
  // blå färg rinner över kanten ner i locket
  const f=new Bygg();for(let i=0;i<18;i++){const k=t=>[-W+1-10.5*t,.06-(abs(BÄNK)-2.7)*t*t*t*(1.6-.6*t)],[x0,y0]=k(i/18),[x1,y1]=k((i+1)/18),w=t=>6.6-2.4*smooth(0,1,t);const a=w(i/18),c=w((i+1)/18);f.yta([[x0,y0,-82.6+a],[x0,y0,-82.6-a],[x1,y1,-82.6-c],[x1,y1,-82.6+c]].reverse(),'#2f7fb5',10)}
  scen.add(new THREE.Mesh(f.geo(),new THREE.MeshStandardMaterial({color:'#2f7fb5',roughness:.14,side:THREE.DoubleSide,envMapIntensity:1.1})));
}
