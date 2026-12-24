/* ---------- Styrning ---------- */
let tid=0,läge='titel';      // titel, gå, fordon, lina, kubb, film
let pausad=false,meny=null;  // meny = öppen dialog eller butik
const tang=new Set(),nytt=new Set();
const inp={mx:0,my:0,spring:false,hoppH:false,kdx:0,kdy:0,zoom:0,kast:false,kastH:false};
const joy={på:false,id:-1,x0:0,y0:0,x:0,y:0},dra={på:false,id:-1,x:0,y:0,rört:0};
let touchLäge=false,låst=false;
const KARTA={KeyW:'fram',ArrowUp:'fram',KeyS:'bak',ArrowDown:'bak',KeyA:'vä',ArrowLeft:'vä',KeyD:'hö',ArrowRight:'hö',ShiftLeft:'spring',ShiftRight:'spring',Space:'hopp',KeyE:'E',Enter:'E',KeyF:'F',KeyX:'X',KeyM:'M',KeyR:'R',KeyH:'H',Escape:'Esc',KeyQ:'Q',KeyC:'C',KeyN:'N',KeyP:'Esc',Digit1:'1',Digit2:'2',Digit3:'3',Digit4:'4'};
const tryck=k=>{if(!tang.has(k))nytt.add(k);tang.add(k)},släpp=k=>tang.delete(k);
addEventListener('keydown',e=>{const k=KARTA[e.code];if(!k||e.ctrlKey||e.metaKey||e.altKey)return;if(läge==='titel'&&k!=='E')return;if(läge==='titel'&&document.activeElement?.tagName==='BUTTON')return;e.preventDefault();if(e.repeat)return;touchAv();tryck(k)});
addEventListener('keyup',e=>{const k=KARTA[e.code];if(k)släpp(k)});
addEventListener('blur',()=>{tang.clear();joy.på=dra.på=false;inp.kastH=false});
function läsStyrning(){
  let x=(tang.has('hö')?1:0)-(tang.has('vä')?1:0),y=(tang.has('fram')?1:0)-(tang.has('bak')?1:0);inp.spring=tang.has('spring');
  if(joy.på){const dx=(joy.x-joy.x0)/52,dy=(joy.y-joy.y0)/52,l=hypot(dx,dy);if(l>.16){const k=min(1,l)/l;x=dx*k;y=-dy*k;if(l>1.02)inp.spring=true}}
  const l=hypot(x,y);if(l>1){x/=l;y/=l}inp.mx=x;inp.my=y;inp.hoppH=tang.has('hopp')}
const just=k=>nytt.has(k);

/* ---------- Kamera ---------- */
const kam={yaw:PI,pitch:.3,d:7.6,zoom:1,cd:7.6,x:0,y:0,z:0,tx:0,ty:3,tz:0,hand:9,skak:0,fov:55};
const lugnt=matchMedia('(prefers-reduced-motion:reduce)').matches; // vissa mår illa av skakande kamera
const skaka=(k,x,z)=>{if(lugnt)return;const d=x===undefined?0:dist(x,z,jag.x,jag.z);kam.skak=min(1.2,kam.skak+k*clamp(1-d/40,0,1))};
function uppdateraKamera(cam,dt){
  if(läge==='titel'||läge==='film')return;
  let kx=inp.kdx,ky=inp.kdy;inp.kdx=inp.kdy=0;if(kx||ky)kam.hand=0;else kam.hand+=dt;
  kam.yaw=wrap(kam.yaw-kx);kam.pitch=clamp(kam.pitch+ky,-.35,1.3);
  if(inp.zoom){kam.zoom=clamp(kam.zoom*(1+inp.zoom*.0011),.45,2.3);inp.zoom=0}
  const F=åker,mål=F?{x:F.x,y:F.y+1.5,z:F.z}:{x:jag.x,y:jag.y+1.35,z:jag.z};
  let bd=F?F.T.kam:läge==='lina'?9:7.2;
  // följ efter bakom när spelaren rör sig och inte själv vrider på kameran
  const v=F?F.vf:hypot(sp.vx,sp.vz),vila=dra.på?0:smooth(.7,2,kam.hand);
  if(F&&abs(v)>1.5){const r=F.r+(v<-2&&inp.my<0?PI:0);kam.yaw=wrap(kam.yaw+wrap(r-kam.yaw)*(1-exp(-2.6*dt*vila)));kam.pitch=lerp(kam.pitch,.27,1-exp(-1.2*dt*vila))}
  else if(!F&&jag.z<-23.6&&jag.z>-28.6&&abs(jag.x+15)<37&&jag.y<3){ // på perrongen är det trångt bakom ryggen: titta längs med den
    if(abs(sp.vx)>abs(sp.vz)*1.3&&abs(sp.vx)>2||abs(cos(kam.yaw))>.5){const r=(abs(sp.vx)>1?sp.vx:sin(kam.yaw))>0?PI/2-.12:-PI/2+.12;kam.yaw=wrap(kam.yaw+wrap(r-kam.yaw)*(1-exp(-2.2*dt*vila)))}if(vila)kam.pitch=lerp(kam.pitch,.33,1-exp(-1.4*dt*vila))}
  else if(!F&&!jag.rull&&v>2){const r=atan2(sp.vx,sp.vz),d=wrap(r-kam.yaw);if(abs(d)<2.5)kam.yaw=wrap(kam.yaw+d*(1-exp(-1.15*dt*vila*min(1,abs(d)*1.4))));if(vila)kam.pitch=lerp(kam.pitch,.28,1-exp(-.7*dt*vila))}
  const k=1-exp(-14*dt);kam.tx=lerp(kam.tx,mål.x,F?1-exp(-22*dt):k);kam.ty=lerp(kam.ty,mål.y,1-exp(-9*dt));kam.tz=lerp(kam.tz,mål.z,F?1-exp(-22*dt):k);
  if(dist(kam.tx,kam.tz,mål.x,mål.z)>12){kam.tx=mål.x;kam.ty=mål.y;kam.tz=mål.z}
  const cp=cos(kam.pitch),dx=-sin(kam.yaw)*cp,dy=sin(kam.pitch),dz=-cos(kam.yaw)*cp,want=bd*kam.zoom;
  let fri=want;for(let s=.9;s<=want+.3;s+=.45){if(iVägg(kam.tx+dx*s,kam.ty+dy*s,kam.tz+dz*s)){fri=max(1.1,s-.75);break}}
  kam.cd=fri<kam.cd?lerp(kam.cd,fri,1-exp(-20*dt)):lerp(kam.cd,fri,1-exp(-3.4*dt));
  kam.skak=max(0,kam.skak-dt*2.6);const q=kam.skak*kam.skak*.5;
  cam.position.set(kam.tx+dx*kam.cd+sin(tid*61)*q,kam.ty+dy*kam.cd+sin(tid*73+1)*q,kam.tz+dz*kam.cd+sin(tid*67+2)*q);
  const g=markH(cam.position.x,cam.position.z)+.35;if(cam.position.y<g&&g-cam.position.y<4)cam.position.y=g;if(abs(cam.position.x)<W&&cam.position.y<.4&&cam.position.y>-1&&g<.4)cam.position.y=.4;
  cam.lookAt(kam.tx,kam.ty+.1,kam.tz);
  const fv=55+(lugnt?0:clamp((abs(v)-7)*.9,0,13));kam.fov=damp(kam.fov,fv,3,dt);const smal=cam.aspect<.8?12:0;if(abs(cam.fov-kam.fov-smal)>.05){cam.fov=kam.fov+smal;cam.updateProjectionMatrix()}}

/* ---------- Spelaren ---------- */
let jag;                       // figuren man styr
const sp={vx:0,vy:0,vz:0,mark:true,luft:0,buff:0,bas:null,bär:null,simmar:false,fall:0,ut:0,trött:0,steg:0,sista:[0,0,0]};
let åker=null;                 // fordonet man sitter i
const under=(x,z)=>{const h=markH(x,z);return h<-.75&&h>-9};     // sjöbotten, inte snickarbänken
// Lösa saker som golv och hinder
function sakGolv(x,z,y,steg){let h=-1e9,k=null;for(const b of kroppar){if(b.av||b.fig||abs(b.x-x)>b.R+.3||abs(b.z-z)>b.R+.3)continue;const hh=b.halvhöjd(),t=b.y+hh;if(t>y+steg||t<h)continue;
    if(b.kul){if(dist(x,z,b.x,b.z)<b.kul*.7){h=t;k=b}continue}const r=b.r,dx=x-b.x,dz=z-b.z,lx=r[0]*dx+r[6]*dz,ly=r[1]*dx+r[7]*dz,lz=r[2]*dx+r[8]*dz,e=b.he;if(abs(lx)<e[0]+.1&&abs(ly)<e[1]+.1&&abs(lz)<e[2]+.1){h=t;k=b}}
  sakGolv.k=k;return h}
function skjutSaker(p,r,y0,y1,egen=35){for(const b of kroppar){if(b.av||b===sp.bär||b===jag.kropp||abs(b.x-p.x)>b.R+r||abs(b.z-p.z)>b.R+r)continue;const hh=b.halvhöjd();if(b.y+hh<y0+.42||b.y-hh>y1)continue;const m=b.R0,dy=clamp(b.y,y0+.3,y1)-b.y,dx=p.x-b.x,dz=p.z-b.z;let ex,ez;
    if(b.kul){const d=hypot(dx,dz)||.01,o=r+b.kul-d;if(o<=0)continue;ex=dx/d*o;ez=dz/d*o}
    else{const q=b.r,e=b.he,lx=q[0]*dx+q[3]*dy+q[6]*dz,ly=q[1]*dx+q[4]*dy+q[7]*dz,lz=q[2]*dx+q[5]*dy+q[8]*dz,cx=lx-clamp(lx,-e[0],e[0]),cy=ly-clamp(ly,-e[1],e[1]),cz=lz-clamp(lz,-e[2],e[2]);let wx=q[0]*cx+q[1]*cy+q[2]*cz,wz=q[6]*cx+q[7]*cy+q[8]*cz,d=hypot(wx,wz);if(d>=r)continue;if(d<.01){d=hypot(dx,dz)||.01;wx=dx;wz=dz;const o=.12;ex=wx/d*o;ez=wz/d*o}else{const o=r-d;ex=wx/d*o;ez=wz/d*o}}
    const f=b.m/(b.m+egen);p.x+=ex*f;p.z+=ez*f}}

function väckNära(x,z,r){for(const b of kroppar)if(b.sover&&!b.av&&dist(b.x,b.z,x,z)<r+b.R&&abs(b.y-jag.y-.6)<1.4+b.R)b.väck()}
function ställ(x,z,r=0){const y=golv(x,z,60,0);jag.x=x;jag.y=y;jag.z=z;jag.rikt=r;jag.rull=false;if(jag.kropp)jag.kropp.av=true;jag.resT=0;sp.vx=sp.vy=sp.vz=0;sp.mark=true;sp.fall=0;kam.yaw=r;kam.tx=x;kam.ty=y+1.3;kam.tz=z}
function fallOmkull(vx,vy,vz,snurr){if(jag.rull)return;if(sp.bär)släppSak(0);jag.välta(vx,vy,vz,snurr);sp.mark=false;statistik.vurpor++}
function lyft(b){if(b.m>60){säg(b.sort==='ko'?'Kossan är för tung. Men den rullar!':'För tung att lyfta. Prova att knuffa.');return}
  sp.bär=b;b.bärs=true;b.av=true;b.sover=false;ljud('lyft',jag.x,jag.y,jag.z)}
function släppSak(kraft){const b=sp.bär;if(!b)return;sp.bär=null;b.bärs=false;const F=[sin(jag.rikt),cos(jag.rikt)];
  if(b.pendlare){const n=b.pendlare;n.bärs=false;const f=n.f;f.x=jag.x+F[0]*.9;f.z=jag.z+F[1]*.9;f.y=jag.y+(kraft?1.2:.1);f.ligg=0;if(kraft)f.välta(F[0]*kraft*.72+sp.vx,3.4,F[1]*kraft*.72+sp.vz,4);else n.y=f.y;ljud(kraft?'kast':'ner',jag.x,jag.y,jag.z);return}
  b.av=false;b.smutsig=true;b.x=jag.x+F[0]*(kraft?.55:.95);b.z=jag.z+F[1]*(kraft?.55:.95);b.y=jag.y+(kraft?1.95:.2)+b.halvhöjd()*(kraft?.3:1);b.ignorera=null;b.vx=F[0]*kraft+sp.vx*.8;b.vz=F[1]*kraft+sp.vz*.8;b.vy=kraft?4.6:0;b.wx=F[1]*kraft*.35;b.wz=-F[0]*kraft*.35;b.wy=R(-1,1);b.väck();b.kastad=tid;ljud(kraft?'kast':'ner',jag.x,jag.y,jag.z);jag.armv=8;jag.fjädra(F[0]*60,F[1]*60,.016)}

function uppdateraSpelare(dt){
  const f=jag;f.upp=damp(f.upp,sp.bär?1:0,12,dt);
  if(läge==='fordon'){styrFordon(dt);return}
  if(läge==='lina'){åkLina(dt);return}
  if(läge==='kubb'||läge==='film'){sp.vx=sp.vz=0;f.gång=damp(f.gång,0,8,dt);f.fjädra(0,0,dt);return}
  const lås=meny||pausad,mx=lås?0:inp.mx,my=lås?0:inp.my;
  const Fx=sin(kam.yaw),Fz=cos(kam.yaw);let wx=Fx*my-Fz*mx,wz=Fz*my+Fx*mx;
  if(f.rull){const k=f.kropp;f.rullT+=dt;k.vaken=true;const vm=hypot(k.vx,k.vy,k.vz);k.vx+=wx*7*dt;k.vz+=wz*7*dt;k.wx+=wz*9*dt;k.wz-=wx*9*dt;sp.vx=k.vx;sp.vz=k.vz;
    if((f.rullT>.85&&vm<1.4)||(f.rullT>.55&&just('hopp'))||f.rullT>7){const s=just('hopp');f.res();sp.vx=k.vx*.5;sp.vz=k.vz*.5;sp.vy=s?6:0;sp.mark=!s;sp.simmar=false;ljud('res',f.x,f.y,f.z)}
    kollaKant();return}
  if(just('X')&&!lås){const v=hypot(sp.vx,sp.vz);fallOmkull(sp.vx*1.15,2.4+v*.12,sp.vz*1.15,3+v*.7);ljud('hopp',f.x,f.y,f.z);return}
  // följ med underlaget (tåg, flak)
  const bas=sp.bas;if(bas&&bas.fart&&sp.mark){const dr=wrap(bas.rot-bas.prot),rx=f.x-bas.px,rz=f.z-bas.pz,c=cos(dr),s=sin(dr);f.x=bas.x+rx*c+rz*s;f.z=bas.z-rx*s+rz*c;f.rikt+=dr;if(kam.hand>.3)kam.yaw+=dr;const k=dist(bas.x,bas.z,bas.px,bas.pz);if(k<6){kam.tx+=bas.x-bas.px;kam.tz+=bas.z-bas.pz}}
  const tung=sp.bär?clamp(1-sp.bär.m/90,.5,1):1;
  let fart=(sp.simmar?3.4:inp.spring?8.4:5.2)*tung;if(jobb?.bricka)fart*=.96;
  const tx=wx*fart,tz=wz*fart,ac=sp.simmar?2.6:sp.mark?(wx||wz?9:11):wx||wz?2.4:.3;const ox=sp.vx,oz=sp.vz;sp.vx=damp(sp.vx,tx,ac,dt);sp.vz=damp(sp.vz,tz,ac,dt);
  if(wx||wz)f.rikt=wrap(f.rikt+wrap(atan2(wx,wz)-f.rikt)*(1-exp(-13*dt)));
  // hopp
  sp.buff=just('hopp')&&!lås?.14:max(0,sp.buff-dt);sp.luft=sp.mark?0:sp.luft+dt;
  if(sp.buff>0&&(sp.luft<.11||sp.simmar)&&sp.vy<3){sp.vy=sp.simmar?6.4:8.7;sp.buff=0;sp.luft=1;sp.mark=false;sp.simmar=false;f.tr=.8;f.trv=7;f.armv=9;ljud('hopp',f.x,f.y,f.z);if(bas&&bas.fart){sp.vx+=bas.vx;sp.vz+=bas.vz}sp.bas=null}
  sp.vy-=(sp.vy>0&&inp.hoppH?17:23)*dt;if(sp.vy<-34)sp.vy=-34;
  const py=f.y;f.x+=sp.vx*dt;f.z+=sp.vz*dt;f.y+=sp.vy*dt;
  // brädans sida är en vägg om man står på bänken
  if(f.y<-4&&abs(f.x)<W+.42&&abs(f.z)<D+.42){if(W-abs(f.x)<D-abs(f.z))f.x=sign(f.x)*(W+.42);else f.z=sign(f.z)*(D+.42)}
  // väggar
  const p={x:f.x,z:f.z};if(skjut(p,.36,f.y,f.y+1.55,sp.mark?.55:.3)){const o=Nk.k,vn=sp.vx*Nk.x+sp.vz*Nk.z;
      if(o.fart){const rel=(o.vx-sp.vx)*Nk.x+(o.vz-sp.vz)*Nk.z;if(rel>3.6){f.x=p.x;f.z=p.z;fallOmkull(o.vx*1.05+Nk.x*2,4+rel*.25,o.vz*1.05+Nk.z*2,rel*.8);skaka(.7);ljud('duns',f.x,f.y,f.z,1);return}}
      if(vn<-6.6&&sp.mark&&!o.fart&&!o.studs){f.x=p.x;f.z=p.z;const vx=sp.vx,vz=sp.vz;fallOmkull(-vx*.35+Nk.x,3,-vz*.35+Nk.z,-5);skaka(.35);ljud('duns',f.x,f.y,f.z,.8);if(o.träd!==undefined)smällTräd(o.träd,-Nk.x,-Nk.z,2.4);statistik.väggar++;return}
      if(vn<0){sp.vx-=Nk.x*vn;sp.vz-=Nk.z*vn;if(vn<-2&&o.träd!==undefined)smällTräd(o.träd,-Nk.x,-Nk.z,.7)}}
  skjutSaker(p,.36,f.y,f.y+1.5);f.x=p.x;f.z=p.z;
  // golv
  const steg=sp.mark?.55:.22;let g=golv(f.x,f.z,max(f.y,py),steg),gk=Gv.k;const sg=sakGolv(f.x,f.z,max(f.y,py),steg);if(sg>g){g=sg;gk=null}
  const våt=!gk&&sg<-1e8&&under(f.x,f.z);
  if(våt&&f.y<-.02&&sp.vy<=0){ // trä flyter
    if(!sp.simmar){const h=sp.fall-f.y;if(sp.vy<-4)plask(f.x,f.z,clamp(-sp.vy/12,.4,1.5));dykpoäng(h,-sp.vy);sp.simmar=true}
    const y=-.03+sin(tid*2.1)*.05;f.y=damp(f.y,y,7,dt);sp.vy=max(sp.vy*.8,-1.5);if(f.y>-.12)sp.vy=0;sp.mark=false;sp.fall=f.y;sp.bas=null}
  else if(f.y<=g&&sp.vy<=.01+(sp.mark?6:0)){const v=-sp.vy;
    if(gk&&gk.studs&&!lås){const k=clamp(max(v*.93+(inp.hoppH?2.4:0),inp.hoppH?10.5:0),0,19.5);if(k>3){sp.vy=k;f.y=g;sp.mark=false;sp.luft=1;f.tr=.65;f.trv=9;f.armv=8;ljud('studs',f.x,f.y,f.z,k/15);sp.fall=f.y;return}}
    if(!sp.mark&&v>4){f.trv-=min(9,v*.55);ljud('land',f.x,f.y,f.z,clamp(v/16,.2,1));if(v>8)spruta(f.x,g+.1,f.z,5,{fart:2.2,upp:1.6,st:.1,liv:.5,c:'#e6cfa5'})}
    if(!sp.mark&&v>18.4){f.y=g;fallOmkull(sp.vx*.7+R(-1,1),v*.22,sp.vz*.7+R(-1,1),v*.45);skaka(.6);ljud('duns',f.x,f.y,f.z,1);return}
    f.y=g;sp.vy=0;sp.mark=true;sp.simmar=false;sp.bas=gk;sp.fall=f.y}
  else if(sp.mark&&f.y-g<.42&&sp.vy<=0){f.y=g;sp.vy=0;sp.bas=gk;sp.simmar=false;sp.fall=f.y}
  else{sp.mark=false;sp.simmar=false;sp.fall=max(sp.fall,f.y);if(bas&&bas.fart&&!sp.ärvt){sp.vx+=bas.vx*.9;sp.vz+=bas.vz*.9}sp.bas=null}
  // utseende
  const v=hypot(sp.vx,sp.vz);f.gång=damp(f.gång,sp.mark?clamp(v/5,0,1.25):0,10,dt);const of=f.fas;f.fas+=v*dt*(inp.spring?1.75:2.1);
  if(sp.mark&&v>1&&floor(of/PI)!==floor(f.fas/PI)){ljud(fältV(0,f.x,f.z)<0||fältV(1,f.x,f.z)<0||gk?'steg':'gräs',f.x,f.y,f.z,clamp(v/8,.4,1));if(inp.spring&&Math.random()<.5)spruta(f.x,f.y+.05,f.z,1,{fart:.8,upp:1.2,st:.07,liv:.45,c:'#e6cfa5'})}
  const ax=(sp.vx-ox)/dt,az=(sp.vz-oz)/dt;f.fjädra(-ax*1.35+sp.vx*2,-az*1.35+sp.vz*2,dt);
  if(!sp.mark&&!sp.simmar)f.armv+=clamp(-sp.vy,-4,14)*dt*9;
  f.ligg=damp(f.ligg,sp.simmar?1.08:0,7,dt);f.rygg=damp(f.rygg||0,sp.simmar?1:0,9,dt);if(f.rygg<.004)f.rygg=0;if(sp.simmar){f.gång=damp(f.gång,.25,5,dt);f.fas+=dt*(v>.6?9:1.2);if(v>1&&Math.random()<dt*7)spruta(f.x-sin(f.rikt)*.4,.05,f.z-cos(f.rikt)*.4,1,{fart:.7,upp:2.2,st:.12,liv:.5,c:'#dff1f6'})}
  // lägg krafter på lösa saker
  if(v>.3||!sp.mark){väckNära(f.x,f.z,.55);const K=950+v*170;kin.push({x:f.x,y:f.y+.42,z:f.z,r:.4,vx:sp.vx,vy:0,vz:sp.vz,tak:K},{x:f.x,y:f.y+1.05,z:f.z,r:.32,vx:sp.vx,vy:0,vz:sp.vz,tak:K})}
  if(sp.bär){const b=sp.bär;if(b.pendlare){const n=b.pendlare.f;n.rikt=f.rikt+PI/2;n.ligg=1.1;n.x=f.x+f.lx*1.8+cos(f.rikt)*-.75;n.z=f.z+f.lz*1.8+sin(f.rikt)*.75;n.y=f.y+1.75;n.gång=1;n.fas+=dt*16}else{b.x=f.x+f.lx*1.8;b.z=f.z+f.lz*1.8;b.y=f.y+1.62+b.halvhöjd();const y=f.rikt;b.qx=b.qz=0;b.qy=sin(y/2);b.qw=cos(y/2);if(b.sort==='stock'){b.qx=0;b.qy=0;_q.setFromEuler(_e.set(0,y,PI/2));b.qx=_q.x;b.qy=_q.y;b.qz=_q.z;b.qw=_q.w;b.y=f.y+1.95}b.rot()}
    if(just('F')||inp.kast){släppSak(9.5)}}
  if(sp.mark&&!sp.bas?.fart&&f.y>0)sp.sista=[f.x,f.z,f.rikt];
  kollaKant()}
function kollaKant(){const f=jag;if(f.y<-6&&!sp.påBänk){sp.påBänk=true;säg('Du ramlade av brädan! Den gula tumstocken är vägen upp igen.',7);statistik.ramlat++}else if(f.y>-1)sp.påBänk=false;
  if((abs(f.x)>W+150||abs(f.z)>D+130||f.y<BÄNK-4)&&!sp.ut){tillbaka('Oj, där tog bänken nästan slut.')}}
function tillbaka(t){tona(()=>{if(åker)klivUr(true);const[x,z,r]=sp.sista;ställ(x,z,r);if(t)säg(t)})}

/* Linbanan från vattentornet */
const lina={t:0,v:0};
const linP=(t,o={})=>{const[ax,ay,az]=linbana.a,[bx,by,bz]=linbana.b;o.x=lerp(ax,bx,t);o.y=lerp(ay,by,t)-1.1*sin(t*PI);o.z=lerp(az,bz,t);return o};
function börjaLina(){if(sp.bär)släppSak(0);läge='lina';lina.t=.012;lina.v=3;jag.armv=0;ljud('lina',jag.x,jag.y,jag.z);statistik.lina++}
function åkLina(dt){const L=hypot(linbana.b[0]-linbana.a[0],linbana.b[1]-linbana.a[1],linbana.b[2]-linbana.a[2]);lina.v=min(27,lina.v+7*dt)*(lina.t>.93?1-2.2*dt:1);lina.t+=lina.v*dt/L;const p=linP(lina.t),f=jag;const r=atan2(linbana.b[0]-linbana.a[0],linbana.b[2]-linbana.a[2]);
  f.upp=1;f.x=p.x;f.z=p.z;f.y=p.y-1.95;f.rikt=r;f.fjädra(-sin(r)*30+sin(tid*2.3)*16,-cos(r)*30+cos(tid*1.9)*16,dt,60,3);sp.vx=sin(r)*lina.v;sp.vz=cos(r)*lina.v;if(Math.random()<dt*14)spruta(p.x,p.y,p.z,1,{fart:.6,upp:.6,st:.06,liv:.4,c:'#ffd88a'});
  if(lina.t>.985||(lina.t>.05&&(just('hopp')||just('E')))){läge='gå';sp.vy=lina.t>.985?1:4;f.upp=.8;sp.mark=false;sp.luft=1;sp.fall=f.y;const k=lina.t>.985?.5:.85;sp.vx*=k;sp.vz*=k}}
