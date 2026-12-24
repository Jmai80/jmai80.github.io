/* ---------- Kollisioner mot allt som står stilla ----------
   En "kloss" är en vriden låda (eller en cylinder) med valfri form på ovansidan, så att tak, broar och ramper går att gå på. */
const CELL=12,celler=new Map(),rörliga=[];
const cellK=(x,z)=>(floor(x/CELL)+500)*1000+floor(z/CELL)+500,TOM=[];
const iCell=(x,z)=>celler.get(cellK(x,z))||TOM;
function läggKloss(o){const e=(o.rund?o.r:hypot(o.hw,o.hd))+4;for(let i=floor((o.x-e)/CELL);i<=floor((o.x+e)/CELL);i++)for(let j=floor((o.z-e)/CELL);j<=floor((o.z+e)/CELL);j++){const k=(i+500)*1000+j+500;let a=celler.get(k);if(!a)celler.set(k,a=[]);a.push(o)}return o}
const kloss=(x,z,r,hw,hd,y0,y1,o={})=>läggKloss({x,z,rot:r,c:cos(r),s:sin(r),hw,hd,y0,y1,topp:null,...o});
const stolpe=(x,z,r,y0,y1,o={})=>läggKloss({x,z,rund:true,r,y0,y1,...o});
const sadeltak=(x,z,r,hw,hd,y0,yt,h,längsX=true)=>kloss(x,z,r,hw,hd,y0,yt+h,{topp:längsX?(a,b)=>yt+h*(1-abs(b)/hd):(a,b)=>yt+h*(1-abs(a)/hw)});
const lutning=(x,z,r,hw,hd,y0,ya,yb,o={})=>kloss(x,z,r,hw,hd,y0,max(ya,yb),{topp:(a,b)=>lerp(ya,yb,(b+hd)/(2*hd)),...o});
const båge=(x,z,r,hw,hd,ya,h,o={})=>kloss(x,z,r,hw,hd,-9,ya+h,{topp:(a,b)=>ya+h*(1-(b/hd)*(b/hd)),...o});

// Högsta golvet man kan stå på vid (x,z) om fötterna är på höjd y
const Gv={y:0,k:null};
function golv(x,z,y,steg=.55,skip=null){let h=markH(x,z),k=null;if(h>y+3)h=BÄNK;
  const C=iCell(x,z);for(let i=0;i<C.length+rörliga.length;i++){const o=i<C.length?C[i]:rörliga[i-C.length];if(o===skip||o.av)continue;const dx=x-o.x,dz=z-o.z;let t;
    if(o.rund){if(dx*dx+dz*dz>o.r*o.r)continue;t=o.y1}
    else{const lx=dx*o.c-dz*o.s,lz=dx*o.s+dz*o.c;if(abs(lx)>o.hw||abs(lz)>o.hd)continue;t=o.topp?o.topp(lx,lz):o.y1}
    if(t<=y+steg&&t>h){h=t;k=o}}
  Gv.y=h;Gv.k=k;return h}

// Knuffar ut en cirkel ur väggar. Normalen hamnar i Nk
const Nk={x:0,z:0,k:null};
let utanTunn=false;          // älgen hoppar över staket
function skjut(p,r,y0,y1,steg=.55,skip=null){let hit=false;const C=iCell(p.x,p.z);
  for(let i=0;i<C.length+rörliga.length;i++){const o=i<C.length?C[i]:rörliga[i-C.length];if(o===skip||o.av||o.y0>=y1||o.y1<=y0+steg||utanTunn&&o.tunn&&o.träd===undefined)continue;const dx=p.x-o.x,dz=p.z-o.z;
    if(o.rund){const q=r+o.r,d2=dx*dx+dz*dz;if(d2>=q*q)continue;const d=sqrt(d2)||.001;Nk.x=dx/d;Nk.z=dz/d;Nk.k=o;p.x=o.x+Nk.x*q;p.z=o.z+Nk.z*q;hit=true;continue}
    const lx=dx*o.c-dz*o.s,lz=dx*o.s+dz*o.c,cx=clamp(lx,-o.hw,o.hw),cz=clamp(lz,-o.hd,o.hd),ex=lx-cx,ez=lz-cz,d2=ex*ex+ez*ez;if(d2>=r*r)continue;
    if(o.topp&&o.topp(cx,cz)<=y0+steg)continue;
    let nx,nz,q;if(d2>1e-9){const d=sqrt(d2);nx=ex/d;nz=ez/d;q=r-d}else{const px=o.hw-abs(lx),pz=o.hd-abs(lz);if(px<pz){nx=lx<0?-1:1;nz=0;q=px+r}else{nx=0;nz=lz<0?-1:1;q=pz+r}}
    Nk.x=nx*o.c+nz*o.s;Nk.z=-nx*o.s+nz*o.c;Nk.k=o;p.x+=Nk.x*q;p.z+=Nk.z*q;hit=true}
  return hit}
// Är punkten fri? Används av kameran
function iVägg(x,y,z){if(markH(x,z)>y-.25)return true;for(const o of iCell(x,z)){if(o.tunn||o.y0>y||o.y1<y)continue;const dx=x-o.x,dz=z-o.z;if(o.rund){if(dx*dx+dz*dz<o.r*o.r)return true;continue}const lx=dx*o.c-dz*o.s,lz=dx*o.s+dz*o.c;if(abs(lx)<o.hw&&abs(lz)<o.hd&&(!o.topp||o.topp(lx,lz)>y))return true}return false}

/* ---------- Lösa saker: en liten stelkroppsmotor ----------
   Varje sak har provpunkter (hörn, ringar eller klot) som känner av mark, väggar och varandra. */
const TYNGD=19,kroppar=[],kin=[];
class Kropp{
  constructor(o){Object.assign(this,{x:0,y:0,z:0,qx:0,qy:0,qz:0,qw:1,vx:0,vy:0,vz:0,wx:0,wy:0,wz:0,m:10,he:null,kul:0,pts:[],fr:.55,st:.18,sover:true,tyst:0,flyt:1.9,av:false,ljud:1},o);
    this.im=1/this.m;const e=this.he||[this.kul,this.kul,this.kul],k=this.he?this.m/3:this.m*.4;
    this.ii=this.he?[1/(k*(e[1]*e[1]+e[2]*e[2])),1/(k*(e[0]*e[0]+e[2]*e[2])),1/(k*(e[0]*e[0]+e[1]*e[1]))]:[1/(k*e[0]*e[0]),1/(k*e[0]*e[0]),1/(k*e[0]*e[0])];
    this.R=0;for(const p of this.pts)this.R=max(this.R,hypot(p[0],p[1],p[2])+p[3]);this.r=new Float64Array(9);this.rot();this.hem=[this.x,this.y,this.z,this.qx,this.qy,this.qz,this.qw]}
  rot(){const{qx:x,qy:y,qz:z,qw:w,r}=this;r[0]=1-2*(y*y+z*z);r[1]=2*(x*y-z*w);r[2]=2*(x*z+y*w);r[3]=2*(x*y+z*w);r[4]=1-2*(x*x+z*z);r[5]=2*(y*z-x*w);r[6]=2*(x*z-y*w);r[7]=2*(y*z+x*w);r[8]=1-2*(x*x+y*y)}
  gir(a){this.qx=0;this.qz=0;this.qy=sin(a/2);this.qw=cos(a/2);this.rot();return this}
  // w += I^-1 (t)
  vrid(tx,ty,tz){const r=this.r,i=this.ii,a=(r[0]*tx+r[3]*ty+r[6]*tz)*i[0],b=(r[1]*tx+r[4]*ty+r[7]*tz)*i[1],c=(r[2]*tx+r[5]*ty+r[8]*tz)*i[2];this.wx+=r[0]*a+r[1]*b+r[2]*c;this.wy+=r[3]*a+r[4]*b+r[5]*c;this.wz+=r[6]*a+r[7]*b+r[8]*c}
  imp(rx,ry,rz,jx,jy,jz){this.vx+=jx*this.im;this.vy+=jy*this.im;this.vz+=jz*this.im;this.vrid(ry*jz-rz*jy,rz*jx-rx*jz,rx*jy-ry*jx)}
  // effektiv massa i riktning n vid r
  k(rx,ry,rz,nx,ny,nz){const tx=ry*nz-rz*ny,ty=rz*nx-rx*nz,tz=rx*ny-ry*nx,r=this.r,i=this.ii,a=r[0]*tx+r[3]*ty+r[6]*tz,b=r[1]*tx+r[4]*ty+r[7]*tz,c=r[2]*tx+r[5]*ty+r[8]*tz;return this.im+a*a*i[0]+b*b*i[1]+c*c*i[2]}
  väck(){this.sover=false;this.tyst=0;return this}
  halvhöjd(){const r=this.r,h=this.he;return h?abs(r[3])*h[0]+abs(r[4])*h[1]+abs(r[5])*h[2]:this.kul}
  hemåt(){[this.x,this.y,this.z,this.qx,this.qy,this.qz,this.qw]=this.hem;this.vx=this.vy=this.vz=this.wx=this.wy=this.wz=0;this.rot();this.sover=true}
}
const lådpts=(a,b,c,r=.02)=>{const P=[];for(const i of[-1,1])for(const j of[-1,1])for(const k of[-1,1])P.push([i*(a-r),j*(b-r),k*(c-r),r]);return P};
const rullpts=(R,h,n=12,r=.02)=>{const P=[];for(const j of[-1,1])for(let i=0;i<n;i++)P.push([sin(i/n*TAU)*(R-r),j*(h-r),cos(i/n*TAU)*(R-r),r]);return P};

const kont=[];let nk=0;
function kontakt(a,b,px,py,pz,nx,ny,nz,d,vx,vy,vz,fr,st,tak){
  let c=kont[nk];if(!c)c=kont[nk]={};nk++;
  c.a=a;c.b=b;c.ax=px-a.x;c.ay=py-a.y;c.az=pz-a.z;if(b){c.bx=px-b.x;c.by=py-b.y;c.bz=pz-b.z}
  c.nx=nx;c.ny=ny;c.nz=nz;c.d=d;c.vx=vx;c.vy=vy;c.vz=vz;c.fr=fr;c.tak=tak;c.jn=0;c.j1=0;c.j2=0;
  // två riktningar längs ytan
  if(abs(ny)>.7){c.sx=ny;c.sy=-nx;c.sz=0}else{c.sx=nz;c.sy=0;c.sz=-nx}const l=1/hypot(c.sx,c.sy,c.sz);c.sx*=l;c.sy*=l;c.sz*=l;c.tx=ny*c.sz-nz*c.sy;c.ty=nz*c.sx-nx*c.sz;c.tz=nx*c.sy-ny*c.sx;
  c.kn=a.k(c.ax,c.ay,c.az,nx,ny,nz)+(b?b.k(c.bx,c.by,c.bz,nx,ny,nz):0);c.k1=a.k(c.ax,c.ay,c.az,c.sx,c.sy,c.sz)+(b?b.k(c.bx,c.by,c.bz,c.sx,c.sy,c.sz):0);c.k2=a.k(c.ax,c.ay,c.az,c.tx,c.ty,c.tz)+(b?b.k(c.bx,c.by,c.bz,c.tx,c.ty,c.tz):0);
  const v=relV(c,nx,ny,nz);c.mål=v<-1.4?-v*st:0;
  if(v<-2.2&&a.ljud){const s=-v*min(a.m,30);if(s>25)klonk(px,py,pz,a.m,-v,a.klang);if(a.vidSmäll&&v<-3)a.vidSmäll(-v)}
  return c}
function relV(c,nx,ny,nz){const a=c.a,b=c.b;let vx=a.vx+a.wy*c.az-a.wz*c.ay-c.vx,vy=a.vy+a.wz*c.ax-a.wx*c.az-c.vy,vz=a.vz+a.wx*c.ay-a.wy*c.ax-c.vz;
  if(b){vx-=b.vx+b.wy*c.bz-b.wz*c.by;vy-=b.vy+b.wz*c.bx-b.wx*c.bz;vz-=b.vz+b.wx*c.by-b.wy*c.bx}return vx*nx+vy*ny+vz*nz}
function ge(c,nx,ny,nz,j){c.a.imp(c.ax,c.ay,c.az,nx*j,ny*j,nz*j);if(c.b)c.b.imp(c.bx,c.by,c.bz,-nx*j,-ny*j,-nz*j)}

function motFast(a,P0,P1,P2,rad){
  const gh=markH(P0,P2),d=gh-(P1-rad);
  if(d>0){if(d>2.5){const u=W-abs(P0),v=D-abs(P2);if(u<v)kontakt(a,null,P0,P1,P2,sign(P0),0,0,min(u,.3),0,0,0,a.fr,a.st,1e9);else kontakt(a,null,P0,P1,P2,0,0,sign(P2),min(v,.3),0,0,0,a.fr,a.st,1e9)}
    else{const n=markN(P0,P2);kontakt(a,null,P0,P1-rad,P2,n[0],n[1],n[2],d*n[1],0,0,0,a.fr,a.st,1e9)}}
  const C=a.C;for(let i=0;i<C.length+rörliga.length;i++){const o=i<C.length?C[i]:rörliga[i-C.length];if(o.av||o===a.ignorera||o.y0>P1+rad||o.y1<P1-rad)continue;const dx=P0-o.x,dz=P2-o.z;let vx=0,vy=0,vz=0;if(o.fart){vx=o.vx+o.w*dz;vy=o.vy||0;vz=o.vz-o.w*dx}
    if(o.rund){const q=o.r+rad,d2=dx*dx+dz*dz;if(d2>q*q)continue;const D1=sqrt(d2)||.01,s=q-D1,t=o.y1-(P1-rad);if(t<s&&t<.4)kontakt(a,null,P0,P1,P2,0,1,0,t,vx,vy,vz,a.fr,a.st,1e9);else kontakt(a,null,P0,P1,P2,dx/D1,0,dz/D1,s,vx,vy,vz,a.fr*.5,a.st,1e9);continue}
    const lx=dx*o.c-dz*o.s,lz=dx*o.s+dz*o.c,px=o.hw+rad-abs(lx),pz=o.hd+rad-abs(lz);if(px<0||pz<0)continue;const t=o.topp?o.topp(clamp(lx,-o.hw,o.hw),clamp(lz,-o.hd,o.hd)):o.y1,pt=t-(P1-rad),pb=P1+rad-o.y0;if(pt<0)continue;
    const m=min(px,pz);
    if(pt<m+.12||pt<.14){let nx=0,ny=1,nz=0,q=pt;if(o.topp){const e=.15,gx=(o.topp(lx+e,lz)-o.topp(lx-e,lz))/(2*e),gz=(o.topp(lx,lz+e)-o.topp(lx,lz-e))/(2*e),l=1/sqrt(gx*gx+gz*gz+1);nx=(-gx*o.c-gz*o.s)*l;nz=(gx*o.s-gz*o.c)*l;ny=l;q=pt*l}kontakt(a,null,P0,P1,P2,nx,ny,nz,q,vx,vy,vz,a.fr,a.st,1e9)}
    else if(pb<m&&o.y0>P1-1.5)kontakt(a,null,P0,P1,P2,0,-1,0,pb,vx,vy,vz,a.fr,a.st,1e9);
    else{const X=px<pz,nx=X?(lx<0?-1:1):0,nz=X?0:(lz<0?-1:1);kontakt(a,null,P0,P1,P2,nx*o.c+nz*o.s,0,-nx*o.s+nz*o.c,m,vx,vy,vz,a.fr*.6,a.st,1e9)}}
  for(const k of kin){const dx=P0-k.x,dy=P1-k.y,dz=P2-k.z,q=k.r+rad,d2=dx*dx+dy*dy+dz*dz;if(d2>=q*q)continue;const s=sqrt(d2)||.01;kontakt(a,null,P0,P1,P2,dx/s,dy/s,dz/s,q-s,k.vx,k.vy,k.vz,.3,.1,k.tak)}
}
const kont2=(a,b,x,y,z,nx,ny,nz,d,fr,st)=>a.sover?kontakt(b,a,x,y,z,-nx,-ny,-nz,d,0,0,0,fr,st,1e9):kontakt(a,b,x,y,z,nx,ny,nz,d,0,0,0,fr,st,1e9);
function parvis(a,b){ // a:s punkter mot b:s form
  const r=b.r,h=b.he;for(const p of a.pts){const q=a.r,wx=q[0]*p[0]+q[1]*p[1]+q[2]*p[2]+a.x,wy=q[3]*p[0]+q[4]*p[1]+q[5]*p[2]+a.y,wz=q[6]*p[0]+q[7]*p[1]+q[8]*p[2]+a.z,rad=p[3],dx=wx-b.x,dy=wy-b.y,dz=wz-b.z;
    if(!h){const s=b.kul+rad,d2=dx*dx+dy*dy+dz*dz;if(d2<s*s){const l=sqrt(d2)||.01;kont2(a,b,wx-dx/l*rad,wy-dy/l*rad,wz-dz/l*rad,dx/l,dy/l,dz/l,s-l,(a.fr+b.fr)/2,max(a.st,b.st))}continue}
    const lx=r[0]*dx+r[3]*dy+r[6]*dz,ly=r[1]*dx+r[4]*dy+r[7]*dz,lz=r[2]*dx+r[5]*dy+r[8]*dz,px=h[0]+rad-abs(lx);if(px<0)continue;const py=h[1]+rad-abs(ly);if(py<0)continue;const pz=h[2]+rad-abs(lz);if(pz<0)continue;
    let i=1,d=py,s=ly<0?-1:1;if(px<d-.01){i=0;d=px;s=lx<0?-1:1}if(pz<d-.01){i=2;d=pz;s=lz<0?-1:1}
    kont2(a,b,wx,wy,wz,r[i]*s,r[3+i]*s,r[6+i]*s,d,(a.fr+b.fr)/2,(a.st+b.st)/2)}}

function fysik(dt){const N=2,h=dt/N;
  for(let n=0;n<N;n++){nk=0;
    for(const b of kroppar){if(b.sover||b.av)continue;b.vy-=TYNGD*h;b.C=iCell(b.x,b.z);const ld=1-.12*h,ad=1-(b.rull??.7)*h;b.vx*=ld;b.vz*=ld;b.wx*=ad;b.wy*=ad;b.wz*=ad;
      // trä flyter
      if(b.y-b.R<0&&markH(b.x,b.z)<-.1&&abs(b.x)<W&&abs(b.z)<D){const r=b.r,g=TYNGD*b.m*b.flyt*h/b.pts.length;let våt=0;for(const p of b.pts){const y=r[3]*p[0]+r[4]*p[1]+r[5]*p[2],s=clamp((.05-(b.y+y-p[3]))/.5,0,1);if(!s)continue;våt+=s;b.imp(r[0]*p[0]+r[1]*p[1]+r[2]*p[2],y,r[6]*p[0]+r[7]*p[1]+r[8]*p[2],0,g*s,0)}
        if(våt){våt/=b.pts.length;const k=1-min(1,2.6*h*våt),q=1-min(1,3.2*h*våt);b.vx*=k;b.vz*=k;b.vy*=1-min(1,3.4*h*våt);b.wx*=q;b.wy*=q;b.wz*=q;if(!b.blöt&&b.vy<-3)plask(b.x,b.z,min(1.4,b.m/20+.3));b.blöt=true;b.tyst*=.9}else b.blöt=false}
      for(const p of b.pts){const r=b.r;motFast(b,r[0]*p[0]+r[1]*p[1]+r[2]*p[2]+b.x,r[3]*p[0]+r[4]*p[1]+r[5]*p[2]+b.y,r[6]*p[0]+r[7]*p[1]+r[8]*p[2]+b.z,p[3])}}
    for(let i=0;i<kroppar.length;i++){const a=kroppar[i];if(a.sover||a.av)continue;for(let j=0;j<kroppar.length;j++){if(j===i)continue;const b=kroppar[j];if(b.av||(!b.sover&&j<i)||a.vän===b)continue;const s=a.R+b.R,dx=a.x-b.x,dz=a.z-b.z;if(dx>s||dx<-s||dz>s||dz<-s||abs(a.y-b.y)>s||dx*dx+dz*dz>s*s)continue;
      const k0=nk;parvis(a,b);parvis(b,a);if(nk>k0&&b.sover&&(a.vx*a.vx+a.vy*a.vy+a.vz*a.vz>.12||a.wx*a.wx+a.wy*a.wy+a.wz*a.wz>.3))b.väck()}}
    for(let it=0;it<8;it++)for(let i=0;i<nk;i++){const c=kont[i],bs=c.b&&c.b.sover,spara=bs?c.b:null;
      // sovande grannar räknas som fasta
      if(bs)c.b=null;
      let v=relV(c,c.nx,c.ny,c.nz),bias=min(3.2,.18/h*max(0,c.d-.012)),j=(max(c.mål,bias)-v)/c.kn,o=c.jn;c.jn=clamp(o+j,0,c.tak*h);j=c.jn-o;if(j)ge(c,c.nx,c.ny,c.nz,j);
      const mx=c.fr*c.jn;v=relV(c,c.sx,c.sy,c.sz);o=c.j1;c.j1=clamp(o-v/c.k1,-mx,mx);if(c.j1!==o)ge(c,c.sx,c.sy,c.sz,c.j1-o);v=relV(c,c.tx,c.ty,c.tz);o=c.j2;c.j2=clamp(o-v/c.k2,-mx,mx);if(c.j2!==o)ge(c,c.tx,c.ty,c.tz,c.j2-o);
      if(bs)c.b=spara}
    for(const b of kroppar){if(b.sover||b.av)continue;const vm=hypot(b.vx,b.vy,b.vz);if(vm>32){const k=32/vm;b.vx*=k;b.vy*=k;b.vz*=k}const wm=hypot(b.wx,b.wy,b.wz);if(wm>22){const k=22/wm;b.wx*=k;b.wy*=k;b.wz*=k}
      b.x+=b.vx*h;b.y+=b.vy*h;b.z+=b.vz*h;const{qx:x,qy:y,qz:z,qw:w,wx,wy,wz}=b,q=h/2;b.qx+=q*(wx*w+wy*z-wz*y);b.qy+=q*(wy*w+wz*x-wx*z);b.qz+=q*(wz*w+wx*y-wy*x);b.qw-=q*(wx*x+wy*y+wz*z);const l=1/hypot(b.qx,b.qy,b.qz,b.qw);b.qx*=l;b.qy*=l;b.qz*=l;b.qw*=l;b.rot();
      if(b.y<BÄNK-6||!isFinite(b.x)){b.hemåt();continue}
      if(vm*vm+wm*wm*.12<.05){b.tyst+=h;if(b.tyst>.55&&!b.vaken){b.sover=true;b.vx=b.vy=b.vz=b.wx=b.wy=b.wz=0}}else b.tyst=0}}
}
