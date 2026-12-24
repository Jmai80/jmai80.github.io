/* ---------- Trä och färg ----------
   Allt i stan delar ett material. Varje hörn bär med sig (u, v, mönster) i attributet "tex",
   och mönstret ritas i shadern: 0 målat, 1 stående panel, 2 taktegel, 3 rått trä, 4 plankor, 5 tegel,
   6 årsringar, 7 fönsterglas, 8 randig markis, 9 björknäver, 10 slätt, 11 tågräls, 12 plywoodkant, 13 lampa */
const uni={uJagD:{value:-99},uGrain:{value:null},uNatt:{value:0},uTid:{value:0},uSdf:{value:null},uJag:{value:null}};   // uJag = var spelaren syns på skärmen: x, y, avstånd, på/av

function ådring(){const n=256,d=new Uint8Array(n*n*4),r=seeded(31),lin=[];
  const lager=[[5,.5],[13,.3],[37,.22],[90,.16]].map(([k,a])=>({k,a,v:Array.from({length:k},()=>r()*2-1)}));
  for(let x=0;x<n;x++){let s=0;for(const{k,a,v}of lager){const f=x/n*k,i=floor(f),t=f-i;s+=a*lerp(v[i%k],v[(i+1)%k],t*t*(3-2*t))}lin[x]=s}
  const kvist=[[70,60,16],[190,180,12]];
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){let u=x+5*sin(y/n*TAU+1)+2.2*sin(y/n*TAU*3)+1.1*sin(y/n*TAU*7+x*.05);let mörk=0;
    for(const[kx,ky,kr]of kvist){const dx=x-kx,dy=(y-ky)*.45,q=exp(-(dx*dx+dy*dy)/(kr*kr));u+=-dx*q*.75;mörk+=exp(-(dx*dx+dy*dy*2)/(kr*kr*.09))*.7}
    u=((u%n)+n)%n;const i=floor(u),t=u-i;const v=lerp(lin[i],lin[(i+1)%n],t)-mörk;const o=(y*n+x)*4;d[o]=d[o+1]=d[o+2]=clamp(128+v*105,0,255);d[o+3]=255}
  const t=new THREE.DataTexture(d,n,n);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t}

const träFrag=`
  float pid=floor(vTex.z+.5);vec2 q=vTex.xy;vec3 fc=diffuseColor.rgb;float glod=0.;
  if(pid>12.5){glod=1.7;}
  else if(pid<.5){fc*=1.+(texture2D(uGrain,q*.42).r-.5)*.2;}
  else if(pid<1.5){float b=q.x/.46,w=fwidth(b),f=abs(fract(b)-.5),l=smoothstep(.43-w,.47,f)*clamp(.09/w,0.,1.);
    fc*=(1.+(texture2D(uGrain,q*vec2(.5,.3)+floor(b)*.37).r-.5)*.24)*(1.-.34*l)*(1.+.05*sin(floor(b)*12.9));}
  else if(pid<2.5){float r=q.y/.5,rad=floor(r),k=q.x/.42+mod(rad,2.)*.5,w=fwidth(r)+fwidth(k),s=clamp(.5/w,0.,1.);
    float sk=smoothstep(0.,.9,fract(r)),l=smoothstep(.4,.5,abs(fract(k)-.5));
    fc*=mix(.9,mix(.68,1.08,sk)*(1.-.22*l),s)*(1.+.09*sin(rad*7.3+floor(k)*4.1)*s);}
  else if(pid<3.5){fc*=1.+(texture2D(uGrain,q*.36).r-.5)*.62;}
  else if(pid<4.5){float b=q.y/.62,w=fwidth(b),i=floor(b),f=abs(fract(b)-.5),l=smoothstep(.44-w,.48,f)*clamp(.09/w,0.,1.);
    fc*=(1.+(texture2D(uGrain,vec2(q.y*.6+i*.31,q.x*.16)).r-.5)*.5)*(1.-.42*l)*(1.+.09*sin(i*5.7));}
  else if(pid<5.5){float r=q.y/.3,i=floor(r),k=q.x/.66+mod(i,2.)*.5,w=max(fwidth(r),fwidth(k)),s=clamp(.3/w,0.,1.);
    float m=max(smoothstep(.4-w,.46,abs(fract(r)-.5)),smoothstep(.45-w,.48,abs(fract(k)-.5)));
    fc=mix(fc*(1.+.14*sin(i*3.1+floor(k)*7.7)*s),vec3(.62,.53,.43),m*.55*s);}
  else if(pid<6.5){float r=length(q);fc*=1.+(texture2D(uGrain,vec2(r*.9,.13)).r-.5)*.7;}
  else if(pid<7.5){float s=fract((q.x+q.y)*.55);fc=mix(fc,vec3(.62,.8,.9),.5*smoothstep(.1,.14,s)*smoothstep(.42,.38,s));
    glod=step(.3,fract(sin(dot(floor(q*.3+.01),vec2(12.99,78.2)))*437.5));}
  else if(pid<8.5){float b=q.x/.9,w=fwidth(b);fc=mix(fc,vec3(.93,.9,.83),smoothstep(-w,w,abs(fract(b)-.5)-.25));}
  else if(pid<9.5){vec2 c=vec2(q.x*2.2,q.y*3.4),i=floor(c),f=fract(c);float h=fract(sin(dot(i,vec2(41.3,289.1)))*4375.5);
    fc=mix(fc,vec3(.07,.06,.055),step(.62,h)*smoothstep(.5,.38,abs(f.y-.5))*smoothstep(.12,.2,f.x)*smoothstep(h,h-.12,f.x)*.9);}
  else if(pid<10.5){}
  else if(pid<11.5){float a=abs(abs(q.x)-.78),w=fwidth(q.x),l=smoothstep(.17+w,.13,a);
    float j=fract(q.y/12.),jl=smoothstep(.012+fwidth(q.y/12.),.004,min(j,1.-j));
    fc*=(1.+(texture2D(uGrain,vec2(q.x*.4,q.y*.12)).r-.5)*.5)*(1.-.52*l)*(1.-.45*jl);}
  else{float r=q.y/1.15,i=floor(r),f=abs(fract(r)-.5);fc*=mix(.62,1.12,mod(i,2.))*(1.-.35*smoothstep(.42,.5,f))*(1.+(texture2D(uGrain,vec2(q.y*.3+i*.4,q.x*.05)).r-.5)*.5);}
  diffuseColor.rgb=fc;`;

function träMaterial(o={},extra={}){
  const m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.58,metalness:0,envMapIntensity:.6,...o});
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,uni);
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 tex;varying vec3 vTex;uniform float uTid;').replace('#include <begin_vertex>','#include <begin_vertex>\nvTex=tex;'+(extra.vert||''));
    // det som skymmer spelaren löses upp i ett raster
    const genom=extra.genom?`\n{vec2 s=gl_FragCoord.xy/uJag.zw;vec2 e=(s-uJag.xy)*vec2(uJag.z/uJag.w,1.);float g=max(smoothstep(.20,.09,length(e))*step(vViewPosition.z,uJagD-1.1),smoothstep(3.,1.3,vViewPosition.z));
      if(g>0.){vec2 p=floor(mod(gl_FragCoord.xy,4.));float b=mod(p.x*5.+p.y*7.+mod(p.x*p.y,3.)*3.,16.)/16.;if(b<g*.93)discard;}}`:'';
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vTex;uniform sampler2D uGrain;uniform float uNatt;uniform vec4 uJag;uniform float uJagD;')
      .replace('#include <color_fragment>','#include <color_fragment>'+genom+träFrag)
      .replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=vec3(1.,.66,.28)*glod*uNatt*1.5;')};
  m.customProgramCacheKey=()=>'trä'+(extra.key||'');
  return m}

/* ---------- Byggsats ----------
   Samlar trianglar i en enda geometri. Allt ritas i "meter", med push/pop för läge och vridning. */
const färgC=new Map();
const färg=h=>{let c=färgC.get(h);if(!c){const k=new THREE.Color(h);c=[k.r,k.g,k.b];färgC.set(h,c)}return c};
class Bygg{
  constructor(){this.p=[];this.n=[];this.c=[];this.t=[];this.i=[];this.m=[1,0,0,0,1,0,0,0,1,0,0,0];this.s=[]}
  // läge x,y,z och vridning (radianer) runt y, x, z
  push(x=0,y=0,z=0,ry=0,rx=0,rz=0,k=1){this.s.push(this.m);const a=this.m,cy=cos(ry),sy=sin(ry),cx=cos(rx),sx=sin(rx),cz=cos(rz),sz=sin(rz);
    // R = Ry*Rx*Rz
    const r=[cy*cz+sy*sx*sz,-cy*sz+sy*sx*cz,sy*cx,cx*sz,cx*cz,-sx,-sy*cz+cy*sx*sz,sy*sz+cy*sx*cz,cy*cx];
    const o=new Array(12);for(let i=0;i<3;i++){for(let j=0;j<3;j++)o[i*3+j]=(a[i*3]*r[j]+a[i*3+1]*r[3+j]+a[i*3+2]*r[6+j])*k;o[9+i]=a[i*3]*x+a[i*3+1]*y+a[i*3+2]*z+a[9+i]}
    this.m=o;return this}
  pop(){this.m=this.s.pop();return this}
  v(x,y,z,nx,ny,nz,c,u,v,pid){const m=this.m;this.p.push(m[0]*x+m[1]*y+m[2]*z+m[9],m[3]*x+m[4]*y+m[5]*z+m[10],m[6]*x+m[7]*y+m[8]*z+m[11]);
    let a=m[0]*nx+m[1]*ny+m[2]*nz,b=m[3]*nx+m[4]*ny+m[5]*nz,d=m[6]*nx+m[7]*ny+m[8]*nz;const l=1/(hypot(a,b,d)||1);this.n.push(a*l,b*l,d*l);this.c.push(c[0],c[1],c[2]);this.t.push(u,v,pid);return this.p.length/3-1}
  tri(a,b,c){this.i.push(a,b,c)}
  // plan yta med valfria hörn (moturs sett utifrån)
  yta(P,col,pid=0,uv,ao){const c=typeof col==='string'?färg(col):col,a=P[0],b=P[1],d=P[P.length-1];
    let ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],wx=d[0]-a[0],wy=d[1]-a[1],wz=d[2]-a[2];
    let nx=uy*wz-uz*wy,ny=uz*wx-ux*wz,nz=ux*wy-uy*wx;const l=1/(hypot(nx,ny,nz)||1);nx*=l;ny*=l;nz*=l;
    const ul=1/(hypot(ux,uy,uz)||1);ux*=ul;uy*=ul;uz*=ul;const vx=ny*uz-nz*uy,vy=nz*ux-nx*uz,vz=nx*uy-ny*ux;const f=[];
    P.forEach((p,i)=>{const e=uv?uv[i]:[(p[0]-a[0])*ux+(p[1]-a[1])*uy+(p[2]-a[2])*uz,(p[0]-a[0])*vx+(p[1]-a[1])*vy+(p[2]-a[2])*vz];const k=ao?ao[i]:1;f.push(this.v(p[0],p[1],p[2],nx,ny,nz,k===1?c:[c[0]*k,c[1]*k,c[2]*k],e[0],e[1],pid))});
    for(let i=1;i<f.length-1;i++)this.tri(f[0],f[i],f[i+1])}
  // klots: mitten av botten i (x,y,z), fasade kanter
  box(x,y,z,w,h,d,col,o={}){const c=typeof col==='string'?färg(col):col,pid=o.p||0,f=min(o.f??.05,w*.3,h*.3,d*.3),X=w/2,Z=d/2,ao=o.ao??1,ur=o.ur??(pid===0||pid===3?rnd()*9:0);
    const mörk=[c[0]*ao,c[1]*ao,c[2]*ao],top=o.top?färg(o.top):c,tp=o.tp??(pid===1||pid===5||pid===2?0:pid);
    const uvF=(a,b,la,lb)=>(pid===0||pid===3)&&la>lb?[b+ur,a+ur]:[a+ur,b+ur];
    const F=(n,P)=>{const id=P.map(([px,py,pz])=>{const k=n[1]>0?top:n[1]<0?mörk:(py<h/2?mörk:c);let u;if(n[0])u=uvF(pz,py,d,h);else if(n[1])u=uvF(px,pz,w,d);else u=uvF(px,py,w,h);if(pid===7)u=[px+x*.7,py+y*.9+z];return this.v(x+px,y+py,z+pz,n[0],n[1],n[2],k,u[0],u[1],n[1]>0?tp:pid)});this.tri(id[0],id[1],id[2]);if(id.length>3)this.tri(id[0],id[2],id[3])};
    const x1=X-f,z1=Z-f,y0=f,y1=h-f;
    F([1,0,0],[[X,y0,z1],[X,y0,-z1],[X,y1,-z1],[X,y1,z1]]);F([-1,0,0],[[-X,y0,-z1],[-X,y0,z1],[-X,y1,z1],[-X,y1,-z1]]);
    F([0,1,0],[[-x1,h,z1],[x1,h,z1],[x1,h,-z1],[-x1,h,-z1]]);if(!o.öppen)F([0,-1,0],[[-x1,0,-z1],[x1,0,-z1],[x1,0,z1],[-x1,0,z1]]);
    F([0,0,1],[[-x1,y0,Z],[x1,y0,Z],[x1,y1,Z],[-x1,y1,Z]]);F([0,0,-1],[[x1,y0,-Z],[-x1,y0,-Z],[-x1,y1,-Z],[x1,y1,-Z]]);
    if(f>.001){const s=.7071,s3=.577;
      for(const a of[1,-1])for(const b of[1,-1]){
        const q=(n,P)=>F(n,a*b>0?P:P.slice().reverse());
        q([a*s,0,b*s],[[a*x1,y0,b*Z],[a*X,y0,b*z1],[a*X,y1,b*z1],[a*x1,y1,b*Z]]);
        const ya=b>0?y1:y0,yb=b>0?h:0;
        const e=(n,P)=>F(n,a*b>0?P:P.slice().reverse());
        e([a*s,b*s,0],[[a*X,ya,z1],[a*X,ya,-z1],[a*x1,yb,-z1],[a*x1,yb,z1]]);
        e([0,b*s,a*s],[[-x1,ya,a*Z],[x1,ya,a*Z],[x1,yb,a*z1],[-x1,yb,a*z1]]);
        for(const g of[1,-1]){const P=[[a*x1,g>0?y1:y0,b*Z],[a*X,g>0?y1:y0,b*z1],[a*x1,g>0?h:0,b*z1]];F([a*s3,g*s3,b*s3],a*b*g>0?P:P.reverse())}}}
    return this}
  // svarvad form: profil [[radie,y],...] nerifrån och upp
  svarv(x,y,z,prof,col,o={}){const seg=o.seg||12,pid=o.p||0,cf=i=>{const k=Array.isArray(col)&&typeof col[0]!=='number'?col[min(i,col.length-1)]:col;return typeof k==='string'?färg(k):k};
    for(let i=0;i<prof.length-1;i++){const[r0,y0]=prof[i],[r1,y1]=prof[i+1];if(r0===r1&&y0===y1)continue;const c=cf(i);let dr=r1-r0,dy=y1-y0;const l=hypot(dr,dy)||1;let na=dy/l,nb=-dr/l,na0=na,nb0=nb,na1=na,nb1=nb;
      if(o.mjuk){const av=(j)=>{const a=prof[max(j-1,0)],b=prof[j],e=prof[min(j+1,prof.length-1)];let u=0,w=0;for(const[s,t]of[[a,b],[b,e]]){const q=hypot(t[0]-s[0],t[1]-s[1]);if(q){u+=(t[1]-s[1])/q;w-=(t[0]-s[0])/q}}const q=hypot(u,w)||1;return[u/q,w/q]};[na0,nb0]=av(i);[na1,nb1]=av(i+1)}
      const platt=abs(dy)<1e-6,id=[];
      for(let s=0;s<=seg;s++){const a=s/seg*TAU+(o.vrid||0),ca=sin(a),sa=cos(a),u=s/seg*TAU*max(r0,r1,.15);
        id.push(this.v(x+ca*r0,y+y0,z+sa*r0,ca*na0,nb0,sa*na0,c,platt?ca*r0:u,platt?sa*r0:y0,platt&&pid===3?6:pid),this.v(x+ca*r1,y+y1,z+sa*r1,ca*na1,nb1,sa*na1,c,platt?ca*r1:u,platt?sa*r1:y1,platt&&pid===3?6:pid))}
      for(let s=0;s<seg;s++){const a=id[s*2],b=id[s*2+1],e=id[s*2+2],f=id[s*2+3];if(r0>0)this.tri(a,e,b);if(r1>0)this.tri(b,e,f)}}
    return this}
  cyl(x,y,z,r,h,col,o={}){const t=o.r2??r,f=min(o.f??.03,r*.3,h*.3);return this.svarv(x,y,z,[[0,0],[r-f,0],[r,f],[t,h-f],[max(t-f,0),h],[0,h]],col,{p:0,...o})}
  boll(x,y,z,r,col,o={}){const k=o.ring||6,P=[];for(let i=0;i<=k;i++){const a=-PI/2+i/k*PI;P.push([max(0,cos(a)*r),sin(a)*r*(o.sy||1)])}return this.svarv(x,y,z,P,col,{mjuk:true,...o})}
  // profil i xy som dras ut längs z (konvex, moturs)
  prisma(P,z0,z1,col,o={}){const pid=o.p||0;this.yta(P.map(([x,y])=>[x,y,z1]),col,o.pg??pid,P.map(([x,y])=>[x,y]));this.yta(P.map(([x,y])=>[x,y,z0]).reverse(),col,o.pg??pid,P.map(([x,y])=>[x,y]).reverse());
    for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];if(o.hoppa&&o.hoppa.includes(i))continue;this.yta([[a[0],a[1],z1],[a[0],a[1],z0],[b[0],b[1],z0],[b[0],b[1],z1]],o.sida||col,pid)}return this}
  geo(){const g=new THREE.BufferGeometry(),A=(a,n)=>new THREE.BufferAttribute(new Float32Array(a),n);g.setAttribute('position',A(this.p,3));g.setAttribute('normal',A(this.n,3));g.setAttribute('color',A(this.c,3));g.setAttribute('tex',A(this.t,3));g.setIndex(this.p.length/3>65535?new THREE.BufferAttribute(new Uint32Array(this.i),1):new THREE.BufferAttribute(new Uint16Array(this.i),1));g.computeBoundingSphere();return g}
}
