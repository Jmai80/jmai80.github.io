/* ---------- Småverktyg ---------- */
const {sin,cos,abs,min,max,sqrt,PI,hypot,atan2,floor,ceil,round,exp,sign,asin}=Math;
const TAU=PI*2;
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const lerp=(a,b,t)=>a+(b-a)*t;
const smooth=(a,b,v)=>{const t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t)};
const damp=(a,b,k,dt)=>a+(b-a)*(1-exp(-k*dt));
const wrap=a=>{a=(a+PI)%TAU;if(a<0)a+=TAU;return a-PI};
const turnTo=(a,b,m)=>a+clamp(wrap(b-a),-m,m);
const dist=(ax,az,bx,bz)=>hypot(ax-bx,az-bz);
// Fast slump: världen ser likadan ut varje gång
const seeded=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const rnd=seeded(1992);
const rr=(a,b)=>a+(b-a)*rnd();
// Riktig slump: för sådant som händer under spelet
const R=(a,b)=>a+(b-a)*Math.random();
const pick=a=>a[floor(Math.random()*a.length)];
// Mjukt brus
const NP=new Uint8Array(512);{const r=seeded(7),p=[...Array(256).keys()];for(let i=255;i>0;i--){const j=floor(r()*(i+1));[p[i],p[j]]=[p[j],p[i]]}for(let i=0;i<512;i++)NP[i]=p[i&255]}
function noise(x,y){const X=floor(x),Y=floor(y),fx=x-X,fy=y-Y,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy);
  const h=(i,j)=>NP[NP[(X+i)&255]+((Y+j)&255)]/127.5-1;
  return lerp(lerp(h(0,0),h(1,0),u),lerp(h(0,1),h(1,1),u),v)}
// Mjuk kurva genom punkter [x,z]
function spline(p,closed,steg){const n=p.length,out=[],g=i=>closed?p[(i+n)%n]:p[clamp(i,0,n-1)];
  for(let i=0;i<(closed?n:n-1);i++){const a=g(i-1),b=g(i),c=g(i+1),d=g(i+2),k=max(1,ceil(dist(b[0],b[1],c[0],c[1])/steg));
    for(let j=0;j<k;j++){const t=j/k,t2=t*t,t3=t2*t,f=m=>.5*(2*b[m]+(c[m]-a[m])*t+(2*a[m]-5*b[m]+4*c[m]-d[m])*t2+(3*b[m]-a[m]-3*c[m]+d[m])*t3);out.push([f(0),f(1)])}}
  if(!closed)out.push(p[n-1].slice());return out}
function segDist(px,pz,a,b){const dx=b[0]-a[0],dz=b[1]-a[1],l=dx*dx+dz*dz,t=l?clamp(((px-a[0])*dx+(pz-a[1])*dz)/l,0,1):0;return hypot(px-a[0]-dx*t,pz-a[1]-dz*t)}
function lineDist(px,pz,L,closed){let m=1e9;for(let i=0;i<L.length-(closed?0:1);i++)m=min(m,segDist(px,pz,L[i],L[(i+1)%L.length]));return m}
function polyDist(px,pz,P){let m=1e9,ins=false;for(let i=0,j=P.length-1;i<P.length;j=i++){m=min(m,segDist(px,pz,P[j],P[i]));if((P[i][1]>pz)!==(P[j][1]>pz)&&px<(P[j][0]-P[i][0])*(pz-P[i][1])/(P[j][1]-P[i][1])+P[i][0])ins=!ins}return ins?-m:m}
