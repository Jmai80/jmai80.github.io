/* ---------- Invånarna: svarvade figurer ----------
   Alla ritas med samma handfull delar. Varje bildruta samlas de synliga figurerna ihop på nytt. */
const TRÄSLAG=['#f0cf9f','#e3b27a','#c98f58','#a56c40','#7d4e30','#5f3a26'];
const HÅR=['#3a2a20','#6b4327','#a9713a','#e0b45c','#d9d5cc','#b4552e','#22201f'];
const DEL={
  ben:()=>new Bygg().svarv(0,0,0,[[0,0],[.25,0],[.3,.04],[.335,.18],[.34,.37]],'#ffffff',{seg:16,mjuk:true}).geo(),
  tröja:()=>{const b=new Bygg();b.svarv(0,0,0,[[.352,.35],[.355,.4],[.335,.52],[.285,.74],[.2,.9],[.16,.95],[.15,.99]],'#ffffff',{seg:16,mjuk:true});b.boll(0,.62,.315,.032,'#555555',{seg:6,ring:3});b.boll(0,.5,.34,.032,'#555555',{seg:6,ring:3});return b.geo()},
  huvud:()=>{const b=new Bygg();b.boll(0,1.21,0,.3,'#ffffff',{seg:18,ring:11,p:3});b.push(0,1.19,.27,0,PI/2);b.cyl(0,0,0,.055,.11,'#fff0e4',{seg:8,f:.02});b.pop();for(const s of[-1,1])b.boll(s*.17,1.125,.205,.062,'#ff8d78',{seg:8,ring:5});
    for(let i=-3;i<=3;i++){const a=i*.17;b.push(sin(a)*.284,1.075+i*i*.0045,cos(a)*.275,a);b.box(0,-.012,0,.05,.024,.02,'#7a3326',{f:0,p:10});b.pop()}return b.geo()},
  ögon:()=>{const b=new Bygg();for(const s of[-1,1]){b.push(s*.105,0,.274,s*.36,-.1);b.boll(0,0,0,.042,'#1c1a1a',{seg:8,ring:6,sy:1.35,p:10});b.boll(.012,.022,.034,.012,'#ffffff',{seg:5,ring:3,p:10});b.pop()}return b.geo()},
  arm:()=>new Bygg().svarv(0,-.42,0,[[0,0],[.062,.01],[.072,.12],[.078,.36],[.05,.43],[0,.45]],'#ffffff',{seg:9,mjuk:true}).geo(),
  hand:()=>new Bygg().boll(0,-.46,0,.088,'#ffffff',{seg:9,ring:6,p:3}).geo(),
  sko:()=>new Bygg().boll(0,.055,.05,.135,'#ffffff',{seg:10,ring:5,sy:.62}).geo()};
const kal=(b,r=0,f=1)=>b.push(0,1.21,0,0,-.42*f).svarv(0,0,-.012,[[.318+r,.02],[.31+r,.14],[.235+r,.24],[.1,.31],[0,.32]],'#ffffff',{seg:14,mjuk:true,p:3}).pop();
const FRISYR={kort:()=>kal(new Bygg()).geo(),
  lång:()=>{const b=kal(new Bygg());b.push(0,1.02,-.13,0,.08);b.svarv(0,-.2,0,[[0,0],[.2,.02],[.27,.2],[.29,.45]],'#ffffff',{seg:12,mjuk:true,p:3});b.pop();return b.geo()},
  knut:()=>{const b=kal(new Bygg());b.boll(0,1.55,-.14,.13,'#ffffff',{seg:9,ring:6,p:3});return b.geo()},
  flätor:()=>{const b=kal(new Bygg());for(const s of[-1,1])for(let i=0;i<4;i++)b.boll(s*(.3+i*.012),1.14-i*.105,-.05,.075-i*.006,'#ffffff',{seg:7,ring:5,p:3});return b.geo()},
  krull:()=>{const b=new Bygg();for(let i=0;i<13;i++){const a=i*2.4,h=i/12,r=.3*sqrt(1-h*h*.9);b.boll(sin(a)*r,1.29+h*.24,cos(a)*r*.95-.05,.115,'#ffffff',{seg:7,ring:5,p:3})}return b.geo()},
  skägg:()=>{const b=new Bygg();b.boll(0,1.0,.17,.175,'#ffffff',{seg:10,ring:7,sy:1.15,p:3});b.push(0,1.21,0,0,-.75);b.svarv(0,0,-.02,[[.32,-.06],[.316,.06],[.28,.14]],'#ffffff',{seg:14,mjuk:true,p:3});b.pop();return b.geo()}};
const HATT={ // namn, pris och form. Alla sitter på huvudet vid y=1.21
  luva:{n:'Toppluva',pris:60,g:b=>{b.svarv(0,1.21,-.02,[[.335,.02],[.345,.06],[.335,.13],[.31,.2],[.25,.3],[.15,.38],[.05,.42]],['#f3eee2','#f3eee2','#3f7d5a','#f3eee2','#3f7d5a','#3f7d5a'],{seg:14,p:3});b.boll(0,1.68,-.02,.095,'#f3eee2',{seg:9,ring:6})}},
  keps:{n:'Bakåtkeps',pris:70,g:b=>{b.push(0,1.21,0,PI,-.12);b.svarv(0,0,0,[[.325,.1],[.32,.2],[.24,.31],[0,.35]],'#3f7d5a',{seg:14,mjuk:true});b.push(0,.11,.3,0,.1);b.box(0,0,.08,.36,.035,.3,'#2d5e43',{f:.015});b.pop().pop()}},
  student:{n:'Studentmössa',pris:120,g:b=>{b.push(0,1.21,0,0,-.08);b.svarv(0,0,0,[[.33,.08],[.33,.17],[.4,.27],[.36,.33],[0,.35]],['#22201f','#f6f2e8','#f6f2e8','#f6f2e8'],{seg:16});b.push(0,.09,.29,0,.35);b.box(0,0,.07,.34,.03,.2,'#22201f',{f:.012,p:10});b.pop();b.boll(0,.14,.335,.035,'#e8b84c',{seg:7,ring:4});b.pop()}},
  krans:{n:'Blomsterkrans',pris:90,g:b=>{for(let i=0;i<15;i++){const a=i/15*TAU;b.boll(sin(a)*.3,1.4+.03*cos(a),cos(a)*.3-.02,i%3?.075:.09,['#f6f3ea','#5f9a4d','#e58fa0','#4c8a46','#f0c53a','#5c86c9'][i%6],{seg:7,ring:4})}}},
  kräft:{n:'Kräfthatt',pris:80,g:b=>{b.push(0,1.42,-.02,0,-.1,.12);b.svarv(0,0,0,[[.22,0],[.165,.15],[.11,.3],[.05,.45],[0,.55]],['#d2422f','#f0c53a','#d2422f','#f0c53a'],{seg:14});b.boll(0,.55,0,.05,'#f3eee2',{seg:7,ring:4});b.pop()}},
  hink:{n:'Hink',pris:50,g:b=>{b.push(0,1.3,-.01,.4,-.1,.05);b.svarv(0,0,0,[[.38,0],[.38,.04],[.36,.05],[.285,.42],[0,.42]],['#d9e0e2','#d9e0e2','#b9c4c8','#a9b4b8'],{seg:16,p:10});b.pop()}},
  bulle:{n:'Kanelbulle',pris:150,g:b=>{b.push(0,1.44,-.01,0,-.06);b.svarv(0,0,0,[[0,0],[.3,.02],[.34,.09],[.3,.17],[.2,.2],[0,.2]],'#d08f45',{seg:16,mjuk:true});for(let i=0;i<30;i++){const t=i/29,a=t*TAU*2.4,r=.05+t*.23;b.boll(sin(a)*r,.2-t*t*.035,cos(a)*r,.03,'#8a4f22',{seg:5,ring:3})}for(let i=0;i<14;i++){const a=i*2.4,r=.07+i/14*.2;b.box(sin(a)*r,.2-i/14*.03,cos(a)*r,.045,.035,.045,'#fbf8ef',{f:0,p:10})}b.pop()}},
  tomte:{n:'Tomteluva',pris:0,g:b=>{b.svarv(0,1.21,-.02,[[.32,.1],[.31,.2],[.2,.36],[.1,.45]],'#c8261c',{seg:14,mjuk:true});b.svarv(0,1.27,-.02,[[.3,0],[.36,.02],[.37,.07],[.35,.11],[.3,.12]],'#f8f5ec',{seg:14,mjuk:true});b.push(0,1.64,-.02,0,-.9,.5);b.svarv(0,0,0,[[.105,0],[.05,.2]],'#c8261c',{seg:10});b.boll(0,.24,0,.085,'#f8f5ec',{seg:8,ring:5});b.pop()}},
  hjälm:{n:'Bygghjälm',pris:90,g:b=>{b.push(0,1.21,0,0,-.08);b.svarv(0,0,0,[[.4,.1],[.335,.12],[.32,.22],[.22,.33],[0,.36]],'#f0c53a',{seg:16,mjuk:false});b.box(0,.12,0,.07,.27,.6,'#e0b42c',{f:.02});b.pop()}},
  sydväst:{n:'Sydväst',pris:110,g:b=>{b.push(0,1.21,-.02,0,-.2);b.svarv(0,0,0,[[.5,.03],[.34,.13],[.315,.22],[.2,.33],[0,.36]],'#e9b92f',{seg:16});b.pop()}},
  kastrull:{n:'Kastrull',pris:75,g:b=>{b.push(0,1.33,0,.7);b.svarv(0,0,0,[[.35,0],[.35,.28],[.33,.3],[0,.3]],'#8d979b',{seg:16,p:10});b.push(0,.1,.35,0,PI/2);b.cyl(0,0,0,.035,.45,MÖRK,{seg:7,p:10});b.pop().pop()}},
  krona:{n:'Kubbkungens krona',pris:-1,g:b=>{b.svarv(0,1.36,-.01,[[.29,0],[.31,.02],[.31,.11],[.29,.11]],'#f0bd2c',{seg:16,p:10});for(let i=0;i<7;i++){const a=i/7*TAU;b.push(sin(a)*.3,1.46,cos(a)*.3-.01,a);b.svarv(0,0,0,[[.075,0],[0,.17]],'#f0bd2c',{seg:4,p:10});b.pop();b.boll(sin(a)*.3,1.65,cos(a)*.3-.01,.035,i%2?'#d2422f':'#2f7fb5',{seg:6,ring:4,p:10})}}},
  kottkrona:{n:'Guldkotten',pris:-1,g:b=>{b.push(0,1.44,0,0,-.05);kotte(b,.9);b.pop()}},
  // bara för invånare
  tåg:{g:b=>{b.push(0,1.21,0,0,-.08);b.svarv(0,0,0,[[.33,.08],[.33,.17],[.4,.27],[.36,.33],[0,.35]],['#b5342a','#25344f','#25344f','#25344f'],{seg:16});b.push(0,.09,.29,0,.35);b.box(0,0,.07,.34,.03,.2,'#22201f',{f:.012,p:10});b.pop().pop()}},
  halm:{g:b=>{b.push(0,1.21,0,0,-.1);b.svarv(0,0,0,[[.58,.1],[.33,.13],[.3,.31],[0,.33]],['#ecd08a','#ecd08a','#ecd08a'],{seg:16});b.svarv(0,0,0,[[.338,.14],[.33,.19]],'#c23b2c',{seg:16});b.pop()}},
  jägar:{g:b=>{b.push(0,1.21,0,0,-.08);b.svarv(0,0,0,[[.45,.1],[.33,.12],[.29,.32],[.14,.36],[0,.33]],'#4f6b43',{seg:16});b.svarv(0,0,0,[[.336,.13],[.33,.18]],'#8a5f3c',{seg:16});b.push(.3,.16,-.05,0,-.3,-.2);b.yta([[0,0,-.05],[0,0,.05],[0,.38,.03],[0,.42,-.03]],'#c23b2c');b.yta([[0,0,.05],[0,0,-.05],[0,.42,-.03],[0,.38,.03]],'#c23b2c');b.pop().pop()}},
  badmössa:{g:b=>{kal2(b,'#e5705a')}},badmössa2:{g:b=>{kal2(b,'#2f7fb5')}}};
const kal2=(b,c)=>b.push(0,1.21,0,0,-.35).svarv(0,0,-.01,[[.315,0],[.312,.13],[.24,.24],[.1,.31],[0,.32]],c,{seg:14,mjuk:true}).pop();
function kotte(b,k=1){for(let i=0;i<6;i++)b.svarv(0,i*.095*k,0,[[0,0],[(.2-abs(i-1.6)*.038)*k,.02*k],[(.1-i*.012)*k,.13*k]],i%2?'#ffc933':'#f2ad1e',{seg:8,vrid:i*.4,p:0});b.svarv(0,.57*k,0,[[.05*k,0],[0,.08*k]],'#f2ad1e',{seg:6})}

const figurer=[],fr={};              // fr = ritdelarna
const MAXF=90;
function skapaFigurdelar(scen){const ny=(k,g,n,tr)=>{const m=new THREE.InstancedMesh(g,tr||trä,n);m.frustumCulled=false;m.castShadow=true;m.receiveShadow=true;m.count=0;m.setColorAt(0,new THREE.Color(1,1,1));m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);scen.add(m);fr[k]=m};
  const två={arm:1,hand:1,sko:1};for(const k in DEL)ny(k,DEL[k](),två[k]?MAXF*2:MAXF);for(const k in FRISYR)ny('h_'+k,FRISYR[k](),40);for(const k in HATT){const b=new Bygg();HATT[k].g(b);ny('t_'+k,b.geo(),24)}
  fr.ögon.castShadow=false}
const _A=new THREE.Matrix4(),_B=new THREE.Matrix4(),_C=new THREE.Matrix4(),_q1=new THREE.Quaternion(),_q2=new THREE.Quaternion(),_v1=new THREE.Vector3(),_v2=new THREE.Vector3(),_e1=new THREE.Euler(0,0,0,'YXZ'),colC=new Map();
const col3=h=>{let c=colC.get(h);if(!c)colC.set(h,c=new THREE.Color(h));return c};
const del=(k,m,c)=>{const f=fr[k];if(!f||f.count>=f.instanceMatrix.count)return;f.setMatrixAt(f.count,m);f.setColorAt(f.count,col3(c||'#ffffff'));f.count++};

class Figur{
  constructor(o={}){Object.assign(this,{x:0,y:0,z:0,rikt:0,fas:R(0,6),gång:0,lx:0,lz:0,lvx:0,lvz:0,tr:1,trv:0,arm:0,armv:0,upp:0,grepp:0,blink:R(0,4),skala:1,syns:true,sitter:false,
      färg:'#c23b2c',byx:'#36566e',trä:pick(TRÄSLAG),hår:null,hårC:pick(HÅR),hatt:null,sko:'#4a3428',skägg:false,kropp:null,rull:false,resT:0,ligg:0},o);figurer.push(this)}
  // fjädrar som ger vingligheten
  fjädra(ax,az,dt,k=120,d=7){this.lvx+=(-this.lx*k-this.lvx*d+ax)*dt;this.lvz+=(-this.lz*k-this.lvz*d+az)*dt;this.lx=clamp(this.lx+this.lvx*dt,-1.1,1.1);this.lz=clamp(this.lz+this.lvz*dt,-1.1,1.1);
    this.trv+=((1-this.tr)*260-this.trv*13)*dt;this.tr=clamp(this.tr+this.trv*dt,.55,1.45);this.armv+=((0-this.arm)*70-this.armv*6)*dt;this.arm=clamp(this.arm+this.armv*dt,-.4,2.4)}
  // välter: figuren blir en lös kägla
  välta(vx=0,vy=0,vz=0,snurr=5){if(this.rull)return;let k=this.kropp;const s=this.skala;if(!k){k=this.kropp=new Kropp({m:30,he:[.3*s,.74*s,.3*s],pts:[[0,.49*s,0,.3*s],[0,.1*s,0,.27*s],[0,-.36*s,0,.33*s],[.2*s,-.66*s,.2*s,.07],[-.2*s,-.66*s,.2*s,.07],[.2*s,-.66*s,-.2*s,.07],[-.2*s,-.66*s,-.2*s,.07],[0,.72*s,0,.1]],fr:.42,st:.34,flyt:1.55,klang:1});k.fig=this;kroppar.push(k)}
    k.av=false;k.x=this.x;k.y=this.y+.76*s;k.z=this.z;_e1.set(0,this.rikt,0);_q1.setFromEuler(_e1);_q2.setFromAxisAngle(_v1.set(this.lz,0,-this.lx).normalize(),min(.6,hypot(this.lx,this.lz)));_q2.multiply(_q1);k.qx=_q2.x;k.qy=_q2.y;k.qz=_q2.z;k.qw=_q2.w;k.rot();k.vx=vx;k.vy=vy;k.vz=vz;const l=hypot(vx,vz)||1;k.wx=vz/l*snurr+R(-1,1);k.wz=-vx/l*snurr+R(-1,1);k.wy=R(-3,3);k.väck();this.rull=true;this.rullT=0;this.sitter=false;this.arm=1.6;this.armv=6}
  res(){const k=this.kropp;this.rull=false;k.av=true;this.x=k.x;this.z=k.z;this.y=max(golv(k.x,k.z,k.y+.3,.6),k.y-.8,under(k.x,k.z)?-.55:-99);this.resQ=[k.qx,k.qy,k.qz,k.qw,k.x,k.y,k.z];this.resT=.42;const r=k.r;this.rikt=atan2(r[2],r[8]);this.lx=this.lz=this.lvx=this.lvz=0;this.tr=.8}
  rita(){
    const s=this.skala;
    if(this.rull){const k=this.kropp;_A.compose(_v1.set(k.x,k.y,k.z),_q1.set(k.qx,k.qy,k.qz,k.qw),_v2.set(s,s,s));_A.multiply(_B.makeTranslation(0,-.76,0));this.x=k.x;this.y=k.y-.76*s;this.z=k.z}
    else{const g=this.gång,f=this.fas,vag=cos(f)*.15*g,yaw=this.rikt+sin(f)*.13*g,hopp=abs(sin(f))*.1*g;const lx=this.lx+(this.basx||0),lz=this.lz+(this.basz||0),l=hypot(lx,lz);
      _q1.setFromEuler(_e1.set(-this.ligg*1.35,yaw+(this.rygg||0)*PI,vag));if(l>.001){_q2.setFromAxisAngle(_v1.set(lz/l,0,-lx/l),l);_q1.premultiply(_q2)}
      let x=this.x,y=this.y+hopp,z=this.z;if(this.rygg){const u=.72*this.rygg;x-=sin(this.rikt)*u;z-=cos(this.rikt)*u}
      if(this.resT>0){const t=1-this.resT/.42,e=t*t*(3-2*t),q=this.resQ;_q2.set(q[0],q[1],q[2],q[3]).slerp(_q1,e);_q1.copy(_q2);const u=.76*(1-e);_v1.set(0,-.76*s,0).applyQuaternion(_q1);x=lerp(q[4]+_v1.x,x,e);y=lerp(q[5]+_v1.y,y,e)+sin(t*PI)*.25;z=lerp(q[6]+_v1.z,z,e)}
      const b=1/sqrt(this.tr);_A.compose(_v1.set(x,y,z),_q1,_v2.set(s*b,s*this.tr,s*b))}
    this.M=(this.M||new THREE.Matrix4()).copy(_A);
    del('ben',_A,this.byx);del('tröja',_A,this.färg);del('huvud',_A,this.trä);
    const bl=this.blink<.13?.12:this.rull?1.5:1;_B.makeTranslation(0,1.25,0);_C.makeScale(1,bl,1);_B.multiply(_C);_C.multiplyMatrices(_A,_B);del('ögon',_C);
    if(this.hår&&!(this.hatt&&this.hår==='knut'))del('h_'+this.hår,_A,this.hårC);if(this.skägg)del('h_skägg',_A,this.hårC);if(this.hatt)del('t_'+this.hatt,_A);
    const sv=sin(this.fas)*.9*this.gång;
    for(const u of[-1,1]){let ax=u*sv,az=u*(.2+max(0,this.arm)*.9);if(this.upp>.01){ax=lerp(ax,-2.95,this.upp);az=lerp(az,u*.12,this.upp)}if(this.grepp>.01){ax=lerp(ax,-1.35,this.grepp);az=lerp(az,u*-.05,this.grepp)}if(this.rygg>.3){ax=lerp(ax,-this.fas*.55+(u>0?PI:0),this.rygg);az=u*.42}if(this.vinka&&u>0){ax=0;az=2.5+sin(tid*9)*.35}if(this.pek&&u>0){ax=-1.5;az=0}
      _B.makeRotationFromEuler(_e1.set(ax,0,az));_B.setPosition(u*.265,.845,0);_C.multiplyMatrices(_A,_B);del('arm',_C,this.färg);del('hand',_C,this.trä)}
    if(!this.utanSkor){const st=this.gång;for(const u of[-1,1]){const p=sin(this.fas+(u>0?0:PI));_B.makeTranslation(u*.145,max(0,p)*.1*st,p*.13*st+.06);if(this.sitter)_B.makeTranslation(u*.15,.05,.26);_C.multiplyMatrices(_A,_B);del('sko',_C,this.sko)}}
  }}
function ritaFigurer(cam,dt){for(const k in fr)fr[k].count=0;for(const f of figurer){f.blink-=dt;if(f.blink<0)f.blink=R(1.8,5);if(f.resT>0)f.resT-=dt;if(!f.syns)continue;const d=dist(f.x,f.z,cam.x,cam.z);if(d>170)continue;f.rita()}
  for(const k in fr){const m=fr[k];m.visible=m.count>0;if(m.count){m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true}}}

/* ---------- Flisor, stänk och konfetti ---------- */
let flisM;const flis=[];const MAXP=320;
function skapaFlis(scen){const b=new Bygg();b.box(0,-.5,0,1,1,.28,'#ffffff',{f:.08});flisM=new THREE.InstancedMesh(b.geo(),trä,MAXP);flisM.frustumCulled=false;flisM.count=0;flisM.setColorAt(0,new THREE.Color());flisM.castShadow=true;scen.add(flisM)}
function spruta(x,y,z,n,o={}){for(let i=0;i<n;i++){if(flis.length>=MAXP)flis.shift();const a=R(0,TAU),f=R(.3,1)*(o.fart??4);flis.push({x:x+R(-.5,.5)*(o.sprid||.3),y:y+R(-.2,.3)*(o.sprid||.3),z:z+R(-.5,.5)*(o.sprid||.3),vx:sin(a)*f+(o.vx||0),vy:R(.4,1)*(o.upp??5),vz:cos(a)*f+(o.vz||0),r:R(0,6),s:R(0,6),wr:R(-9,9),ws:R(-9,9),t:0,liv:R(.7,1.3)*(o.liv||1),st:R(.6,1.3)*(o.st||.14),g:o.g??TYNGD*.8,luft:o.luft||.4,c:Array.isArray(o.c)?pick(o.c):(o.c||'#e2b877')})}}
const plask=(x,z,k=1)=>{spruta(x,.1,z,round(16*k),{fart:3.2*k,upp:7*k,st:.2,c:['#9fd3e6','#e4f4f8','#5fb0d2'],liv:.8});ljud('plask',x,0,z,k)};
function uppdateraFlis(dt){let n=0;for(let i=flis.length-1;i>=0;i--){const p=flis[i];p.t+=dt;if(p.t>p.liv){flis[i]=flis[flis.length-1];flis.pop()}}
  for(const p of flis){p.vy-=p.g*dt;const k=1-p.luft*dt;p.vx*=k;p.vz*=k;if(p.luft>1)p.vy*=1-p.luft*.6*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;const g=markH(p.x,p.z);if(p.y<g+.05&&g>-.1){p.y=g+.05;p.vy=abs(p.vy)*.3;p.vx*=.6;p.vz*=.6;p.wr*=.5;p.ws*=.5}p.r+=p.wr*dt;p.s+=p.ws*dt;
    const s=p.st*min(1,(p.liv-p.t)*4);_M.compose(_v.set(p.x,p.y,p.z),_q.setFromEuler(_e.set(p.r,p.s,0)),_s.set(s,s,s));flisM.setMatrixAt(n,_M);flisM.setColorAt(n,col3(p.c));n++}
  flisM.count=n;flisM.visible=n>0;if(n){flisM.instanceMatrix.needsUpdate=true;flisM.instanceColor.needsUpdate=true}}

/* ---------- Spån (pengar) och guldkottar ---------- */
let myntM;const mynt=[];const MAXM=260;
function skapaMynt(scen){const b=new Bygg();const n=20;for(let i=0;i<n;i++){const t=i/n,u=(i+1)/n,P=v=>{const a=v*TAU*1.55,r=.3-.17*v;return[cos(a)*r,sin(a)*r]},[ax,ay]=P(t),[bx,by]=P(u),w=.15;for(const s of[1,-1]){const Q=[[ax,ay,w],[ax,ay,-w],[bx,by,-w],[bx,by,w]];b.yta(s>0?Q:Q.reverse(),i%2?'#ffd88a':'#f7c566',3)}}
  myntM=new THREE.InstancedMesh(b.geo(),new THREE.MeshStandardMaterial({vertexColors:true,roughness:.5,emissive:'#7a4a10',emissiveIntensity:.5}),MAXM);myntM.frustumCulled=false;myntM.castShadow=true;scen.add(myntM)}
const nyttMynt=(x,y,z,o={})=>{if(mynt.length>=MAXM)return;mynt.push({x,y,z,vx:0,vy:0,vz:0,t:0,fas:R(0,6),fast:true,borta:0,...o})};
const strömynt=(x,y,z,n)=>{for(let i=0;i<n;i++){const a=R(0,TAU);nyttMynt(x,y+.3,z,{vx:sin(a)*R(1,3.4),vy:R(4,7),vz:cos(a)*R(1,3.4),fast:false,t:-.45})}};
let kottM;const kottar=[];
function skapaKottar(scen){const b=new Bygg();kotte(b,1.25);kottM=new THREE.InstancedMesh(b.geo(),new THREE.MeshStandardMaterial({vertexColors:true,roughness:.3,metalness:.25,emissive:'#8a5200',emissiveIntensity:.55}),24);kottM.frustumCulled=false;kottM.castShadow=true;scen.add(kottM)}

/* ---------- Lösa saker som går att knuffa, bära och kasta ---------- */
const SORT={};         // geometri, mått, vikt
{const S=(k,o)=>SORT[k]=o;
  S('låda',{he:[.46,.46,.46],m:12,g:b=>{b.box(0,-.44,0,.88,.88,.88,'#d6a566',{p:3,f:.03});for(const s of[-1,1])for(const t of[-1,1]){b.box(s*.41,-.46,t*.41,.12,.92,.12,'#b9813f',{p:3,f:.02});b.box(0,s*.4-.06,t*.43,.92,.12,.08,'#b9813f',{p:3,f:.02});b.box(t*.43,s*.4-.06,0,.08,.12,.92,'#b9813f',{p:3,f:.02})}}});
  S('tunna',{he:[.36,.58,.36],pts:rullpts(.43,.58,12),m:20,g:b=>{b.svarv(0,-.58,0,[[0,.04],[.34,.04],[.35,0],[.37,0],[.45,.38],[.46,.58],[.45,.78],[.37,1.16],[.35,1.16],[.34,1.12],[0,1.12]],'#b47a45',{seg:14,p:3});for(const y of[-.36,.26])b.svarv(0,y,0,[[.445,0],[.45,.05],[.445,.1]],MÖRK,{seg:14,p:10})}});
  S('kanna',{he:[.24,.42,.24],pts:rullpts(.28,.42,10),m:7,klang:2,g:b=>b.svarv(0,-.42,0,[[0,0],[.27,0],[.28,.03],[.28,.5],[.16,.64],[.16,.74],[.2,.76],[.2,.82],[0,.84]],'#cdd4d6',{seg:14,p:10})});
  S('höbal',{he:[.8,.68,.8],pts:rullpts(.95,.68,18),m:70,fr:.7,st:.05,klang:3,g:b=>{b.svarv(0,-.68,0,[[0,0],[.95,0],[.95,1.36],[0,1.36]],'#e3bd57',{seg:20,p:3});for(const y of[-.3,.3])b.svarv(0,y,0,[[.955,-.03],[.96,.03]],'#a8803a',{seg:20})}});
  S('kon',{he:[.26,.36,.26],m:3,klang:3,g:b=>{b.box(0,-.36,0,.56,.07,.56,'#d9552b',{f:.02,p:10});b.svarv(0,-.29,0,[[.2,0],[.15,.2],[.1,.42],[.05,.63],[0,.65]],['#d9552b','#f6f1e4','#d9552b','#d9552b'],{seg:12,p:10})}});
  S('fotboll',{kul:.34,m:2,st:.66,fr:.5,rull:.35,klang:3,g:b=>{b.boll(0,0,0,.34,'#f6f3ea',{seg:16,ring:10});for(let i=0;i<9;i++){const y=1-i/8*2,r=sqrt(max(0,1-y*y)),a=i*2.4;b.boll(sin(a)*r*.29,y*.29,cos(a)*r*.29,.085,'#2b2b2e',{seg:7,ring:4})}}});
  S('badboll',{kul:.52,m:.9,st:.78,fr:.4,rull:.8,luft:1,klang:3,g:b=>{const c=['#d2422f','#f6f3ea','#f0c53a','#f6f3ea','#2f7fb5','#f6f3ea'];for(let i=0;i<6;i++){const s=4;for(let k=0;k<8;k++){const a0=i/6*TAU,a1=(i+1)/6*TAU,p0=-PI/2+k/8*PI,p1=-PI/2+(k+1)/8*PI;for(let j=0;j<2;j++){const u0=lerp(a0,a1,j/2),u1=lerp(a0,a1,(j+1)/2),P=(a,p)=>[sin(a)*cos(p)*.52,sin(p)*.52,cos(a)*cos(p)*.52],id=[P(u0,p0),P(u1,p0),P(u1,p1),P(u0,p1)].map(q=>b.v(...q,...q,färg(c[i]),0,0,10));b.tri(id[0],id[1],id[2]);b.tri(id[0],id[2],id[3])}}}}});
  S('däck',{he:[.36,.15,.36],pts:rullpts(.42,.15,12),m:8,st:.5,fr:.8,klang:3,g:b=>b.svarv(0,-.15,0,[[.2,.03],[.36,0],[.42,.05],[.42,.25],[.36,.3],[.2,.27],[.2,.03]],'#2b2b2e',{seg:18,p:10})});
  S('stol',{he:[.26,.44,.26],m:4,g:b=>{for(const x of[-.2,.2])for(const z of[-.2,.2])b.box(x,-.44,z,.06,z<0?.88:.44,.06,'#e9e2d2',{f:0});b.box(0,-.02,0,.5,.06,.5,'#3f7d5a',{f:.02});b.box(0,.22,-.2,.44,.18,.05,'#3f7d5a',{f:.01})}});
  S('bord',{he:[.42,.38,.42],m:11,g:b=>{b.svarv(0,.3,0,[[0,0],[.5,0],[.52,.04],[.5,.08],[0,.08]],'#efe6d3',{seg:18});b.cyl(0,-.34,0,.06,.66,MÖRK,{seg:8,p:10});b.svarv(0,-.38,0,[[0,0],[.3,0],[.28,.05],[0,.06]],MÖRK,{seg:12,p:10})}});
  S('stock',{he:[.24,1.5,.24],pts:[...rullpts(.27,1.5,10),...rullpts(.27,.01,10)],m:42,g:b=>b.svarv(0,-1.5,0,[[0,0],[.27,0],[.27,3],[0,3]],['#e8c48c','#8a5f3c','#e8c48c'],{seg:12,p:3})});
  S('kruka',{he:[.26,.4,.26],m:6,klang:2,g:b=>{b.svarv(0,-.4,0,[[0,0],[.2,0],[.28,.38],[.3,.38],[.3,.46],[.25,.46],[.24,.4],[0,.4]],'#b8603f',{seg:12});for(let i=0;i<8;i++){const a=i*2.4;b.boll(sin(a)*.16,.13+(i%3)*.07,cos(a)*.16,.11,i%3?'#5f9a4d':['#d2422f','#e58fa0','#f0c53a'][floor(i/3)%3],{seg:7,ring:4})}}});
  const djur=(k,o)=>S(k,{...o,rull:.2,g:b=>{const{L,H,Br,c,h}=o;b.box(0,-H*.5,0,Br+.12,.12,L+.25,'#b9813f',{p:3});for(const x of[-1,1])for(const z of[-1,1]){b.push(x*(Br/2+.1),-H*.5,z*L*.4,0,0,PI/2);b.svarv(0,-.07,0,[[0,0],[.2*o.k,0],[.2*o.k,.14],[0,.14]],'#c23b2c',{seg:14});b.pop();b.box(x*Br*.3,-H*.42,z*L*.34,.13*o.k,H*.45,.13*o.k,h,{f:.02})}o.rita(b)}});
  djur('får',{he:[.42,.6,.62],m:14,fr:.07,L:1.1,H:1.2,Br:.6,k:1,c:'#f3eee2',h:'#3a3230',klang:4,rita:b=>{b.boll(0,.12,-.05,.42,'#f3eee2',{seg:10,ring:7});for(let i=0;i<14;i++){const a=i*2.4,y=1-i/13*1.7,r=sqrt(max(0,1-y*y));b.boll(sin(a)*r*.33,.14+y*.3,cos(a)*r*.45-.05,.18,i%2?'#f3eee2':'#e8e0d0',{seg:7,ring:5})}b.push(0,.3,.5,0,.35);b.boll(0,0,0,.2,'#3a3230',{seg:9,ring:6,sy:1.15});for(const s of[-1,1]){b.boll(s*.09,.06,.15,.035,'#f8f5ec',{seg:6,ring:4});b.box(s*.24,.02,-.02,.16,.06,.09,'#3a3230',{f:.02})}b.pop()}});
  djur('ko',{he:[.6,.95,1.15],m:52,fr:.09,L:2,H:1.9,Br:.9,k:1.5,c:'#b8623a',h:'#f3eee2',klang:4,rita:b=>{b.box(0,-.05,-.1,.95,.85,1.75,'#b05a34',{f:.2,p:3});for(const[x,y,z,r]of[[.48,.45,.2,.24],[-.48,.3,-.4,.28],[.48,.25,-.6,.2]])b.boll(x*.92,y,z,r,'#f3eee2',{seg:8,ring:5});b.push(0,.75,.95,0,.2);b.box(0,-.28,.05,.46,.5,.6,'#b05a34',{f:.1,p:3});b.box(0,-.26,.36,.4,.3,.2,'#e9b9a2',{f:.08});for(const s of[-1,1]){b.boll(s*.17,.08,.34,.05,'#1c1a1a',{seg:6,ring:4});b.box(s*.36,.05,-.05,.28,.1,.14,'#b05a34',{f:.03});b.push(s*.16,.2,-.08,0,0,-s*.5);b.svarv(0,0,0,[[.06,0],[0,.24]],'#f3eee2',{seg:7});b.pop()}b.pop();b.svarv(0,.18,.95,[[.1,0],[.13,.02],[.09,.16],[0,.17]],'#d9b65a',{seg:9,p:10})}});
}
const ritS={};
function nySak(k,x,z,o={}){const S=SORT[k],h=S.he?S.he[1]:S.kul,y=o.y??golv(x,z,60,0)+h+.01;const pts=S.pts||(S.kul?[[0,0,0,S.kul]]:lådpts(...S.he));
  const b=new Kropp({x,y,z,m:S.m,he:S.he||null,kul:S.kul||0,pts,fr:S.fr??.55,st:S.st??.18,rull:S.rull,klang:S.klang,...o,sort:k});if(o.r!==undefined)b.gir(o.r);b.hem=[b.x,b.y,b.z,b.qx,b.qy,b.qz,b.qw];kroppar.push(b);(ritS[k]||(ritS[k]=[])).push(b);return b}
const sakM={};
function skapaSakdelar(scen){for(const k in ritS){const b=new Bygg();SORT[k].g(b);const m=new THREE.InstancedMesh(b.geo(),trä,ritS[k].length+(k==='låda'?10:4));m.frustumCulled=false;m.castShadow=true;m.receiveShadow=true;sakM[k]=m;scen.add(m);ritS[k].forEach((s,i)=>ritaSak(s,i));m.count=ritS[k].length}}
function ritaSak(s,i){const m=sakM[s.sort];if(!m)return;const g=s.dold?0:1;_M.compose(_v.set(s.x,s.y,s.z),_q.set(s.qx,s.qy,s.qz,s.qw),_s.set(g,g,g));m.setMatrixAt(i,_M);m.instanceMatrix.needsUpdate=true}
function ritaSaker(){for(const k in ritS){const L=ritS[k];for(let i=0;i<L.length;i++){const s=L[i];if(!s.sover||s.bärs||s.smutsig){ritaSak(s,i);s.smutsig=!s.sover||s.bärs}}}}
