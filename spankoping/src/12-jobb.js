/* ---------- Pengar, framsteg och uppdrag ---------- */
const statistik={vurpor:0,väggar:0,knuffar:0,tut:0,ramlat:0,lina:0,luftfärder:0,lådor:0};
const sett={};                                   // tips som redan visats
const spara_={spån:0,klart:{},bäst:{},kottar:[],hattar:{},hatt:null,tröja:'#c23b2c',epa:EPAFÄRG[0],fest:false,mål:0};
let jobb=null;                                   // pågående uppdrag
const NYCKEL='spankoping-1';
const spara=()=>{try{localStorage.setItem(NYCKEL,JSON.stringify(spara_))}catch(e){}};
function ladda(){try{const s=JSON.parse(localStorage.getItem(NYCKEL)||'null');if(s)for(const k in spara_)if(s[k]!==undefined&&typeof s[k]===typeof spara_[k]||k==='hatt'&&s)spara_[k]=s[k]??spara_[k]}catch(e){}}
function tjäna(n,tyst){n=round(n);if(!n)return;spara_.spån=max(0,spara_.spån+n);visaPengar(n);if(n>0&&!tyst)ljud('kassa');spara()}

const DELAR=['Själva stången','Tvärslån','Vänstra kransen','Högra kransen','Björklövet','Blommorna'];
const folk={};                                   // uppdragsgivare
const antalKlart=()=>JOBB.filter(j=>spara_.klart[j.id]).length;

/* Uppdragen. ikon ritas i 14-skärm.js. start() sätter upp, steg(dt) kör, städa() plockar undan. */
const JOBB=[
{id:'fika',titel:'Bullar till Badet',ikon:'bulle',vem:'gunvor',del:0,
  hej:['Stackars badgästerna! De har legat i solen sedan i morse, helt utan bullar.','Bär ut fem kartonger till Badet på andra sidan järnvägen. Spring lagom, för traven på huvudet vinglar.'],
  start(j){j.tid=170;j.lev=0;j.bricka={n:5,x:0,z:0,vx:0,vz:0};j.tapp=[];j.gäst=badgäster.map(n=>({n,klar:false}));visaKartonger(5);säg('Följ pilen till Badet. Går du lugnt håller sig traven rak.',5)},
  steg(j,dt){const b=j.bricka;
    if(b.n&&(läge==='gå'||läge==='fordon')&&!jag.rull){const mjuk=åker?.42:1,ax=(sp.vx-(b.ovx||0))/dt,az=(sp.vz-(b.ovz||0))/dt;b.ovx=sp.vx;b.ovz=sp.vz;b.ax=damp(b.ax||0,clamp(ax,-50,50),14,dt);b.az=damp(b.az||0,clamp(az,-50,50),14,dt);const l=hypot(b.x,b.z),T=.5,v=hypot(sp.vx,sp.vz)*mjuk,k=26*(1-1.15*(l/T)*(l/T)*(b.n>1?1:.6));b.vx+=(-b.x*k-b.vx*2.3-b.ax*.3*mjuk+R(-1,1)*(.5+v*v*.075))*dt;b.vz+=(-b.z*k-b.vz*2.3-b.az*.3*mjuk+R(-1,1)*(.5+v*v*.075))*dt;b.x+=b.vx*dt;b.z+=b.vz*dt;if(!sp.mark&&sp.vy>5){b.vx+=R(-1,1)*dt*9;b.vz+=R(-1,1)*dt*9}
      if(hypot(b.x,b.z)>T)this.tappa(j,1)}
    if(b.n&&jag.rull)this.tappa(j,b.n);if(b.n&&läge==='lina'){b.x=damp(b.x,0,3,dt);b.z=damp(b.z,0,3,dt)}
    // plocka upp det man tappat
    for(let i=j.tapp.length-1;i>=0;i--){const k=j.tapp[i];k.t+=dt;if(k.t>1.1&&!jag.rull&&(läge==='gå'||åker)&&dist(k.b.x,k.b.z,jag.x,jag.z)<(åker?2:1.05)&&abs(k.b.y-jag.y)<1.4){j.tapp.splice(i,1);göm(k.b);b.n++;b.vx=b.vz=0;b.x*=.4;b.z*=.4;visaKartonger(b.n);ljud('plopp')}else if(k.t>24){spruta(k.b.x,k.b.y,k.b.z,6,{c:['#f3eee2','#d08f45'],st:.1});göm(k.b);j.tapp.splice(i,1)}}
    for(const g of j.gäst){if(g.klar)continue;const f=g.n.f;f.vinka=dist(f.x,f.z,jag.x,jag.z)<60;if(b.n&&!jag.rull&&dist(f.x,f.z,jag.x,jag.z)<2.1&&abs(f.y-jag.y)<2.2){g.klar=true;f.vinka=false;b.n--;j.lev++;b.x*=.3;b.z*=.3;visaKartonger(b.n);ljud('plopp');spruta(f.x,f.y+1.6,f.z,8,{c:['#ffd88a','#f3eee2'],st:.09,upp:4});bubbla(f,pick(['Åh, nybakat!','Äntligen!','Du är en ängel. Av trä.','Ljuvligt!','Mums!']),2.4);f.trv=6;tjäna(12)}}
    mål_('Lämna bullar till badgästerna',{tid:j.tid,del:j.lev,av:5,extra:b.n+(b.n===1?' kartong kvar':' kartonger kvar')});j.pil=j.gäst.filter(g=>!g.klar&&b.n).map(g=>g.n.f);if(!b.n)j.pil=j.tapp.map(k=>k.b);
    if(j.lev===5||(!b.n&&!j.tapp.length))slutJobb(j.lev>=3,j.lev*14+(j.lev===5?round(j.tid*.5):0),j.lev>=5&&j.tid>85?3:j.lev>=5?2:1,j.lev===5?'Alla fem fick fika!':j.lev>=3?`${j.lev} av 5 fick fika.`:`Bara ${j.lev} av 5 fick fika.`)},
  tappa(j,n){const b=j.bricka;for(let i=0;i<n&&b.n>0;i++){b.n--;const k=kartonger.find(q=>q.dold);if(!k)break;k.dold=false;k.av=false;k.smutsig=true;k.x=jag.x+b.x*1.4;k.y=jag.y+1.9+b.n*.34;k.z=jag.z+b.z*1.4;k.gir(R(0,6));k.vx=b.x*5+sp.vx*.7+R(-1,1);k.vz=b.z*5+sp.vz*.7+R(-1,1);k.vy=2.4;k.wx=R(-4,4);k.wz=R(-4,4);k.väck();j.tapp.push({b:k,t:0})}b.x*=-.25;b.z*=-.25;b.vx=b.vz=0;visaKartonger(b.n);if(!sett.tapp){sett.tapp=1;säg('Hoppsan! Gå fram till kartongen för att plocka upp den.')}},
  städa(j){visaKartonger(0);for(const k of kartonger)göm(k);for(const g of badgäster)g.f.vinka=false}},

{id:'tåg',titel:'Alla ombord',ikon:'tåg',vem:'kent',del:1,
  hej:['Tåget står inne men ingen kliver på! De bara stirrar i telefonerna.','Putta in pendlarna genom dörrarna innan avgång. Går det trögt får du lyfta och kasta.'],
  start(j){j.tid=80;j.på=0;tåg.s=((tåg.stopp[0].s+TÅGL/2-VL/2)%spår.L+spår.L)%spår.L;tåg.v=0;tåg.läge='står';tåg.nästa=0;tåg.håll=true;tåg.öppen=1;uppdateraTåg(.0001);j.p=[];
    const pl=[[-46,-25.6],[-39,-26.4],[-33,-21.6],[-25,-26],[-8,-26.2],[0,-25.4],[7,-26.4],[15,-25.6]];pl.forEach(([x,z],i)=>{const n=pendlare[i];n.f.syns=true;n.f.rull=false;if(n.f.kropp)n.f.kropp.av=true;n.f.x=x;n.f.z=z;n.f.y=golv(x,z,3,.3);n.f.rikt=R(-.6,.6);n.vx=n.vz=0;n.läge='pendlare';n.klar=false;n.bärs=false;j.p.push(n)});dörrpilar.visible=true;säg(touchLäge?'Knuffa in dem genom dörrarna, eller lyft och kasta.':'Knuffa in dem genom dörrarna, eller lyft med E och kasta med F.',6)},
  dörrar(){const D=[];for(let i=0;i<3;i++)for(const u of[-3,3])D.push(tåg.vagnar[i].k.x+u);return D},
  steg(j,dt){const D=this.dörrar();D.forEach((x,i)=>{_M.compose(_v.set(x,2.15+.14*sin(tid*4+i),-27.4),_q.setFromEuler(_e.set(0,PI,0)),_s.setScalar(1));dörrpilar.setMatrixAt(i,_M)});dörrpilar.instanceMatrix.needsUpdate=true;
    for(const n of j.p){if(n.klar||n.bärs)continue;const f=n.f,dx=D.reduce((a,x)=>abs(x-f.x)<abs(a-f.x)?x:a,99);
      if(!f.rull&&n.vx*n.vx+n.vz*n.vz<.4&&Math.random()<dt*.35)bubbla(f,pick(['Tre procent batteri…','Går inte tåget snart?','Ett möte till.','Jag tar nästa.','Hör du mig? Du hackar.','Var är min plats?']),2);
      if(abs(dx-f.x)<1.9&&f.z<-26.95&&f.z>-31.5&&f.y<4.6){n.klar=true;j.på++;f.syns=false;f.rull=false;if(f.kropp)f.kropp.av=true;spruta(dx,2.6,-28.4,7,{c:['#ffd88a','#7fb0dd'],st:.1,upp:3});ljud('plopp');tjäna(6,1);bubbla({x:dx,y:2,z:-28.2,skala:1},pick(['Jaha, tack då.','Oj, en sittplats!','Hallå?!','Tack för hjälpen!']),1.6)}
      else if(f.y<1&&f.z<-28){f.x=clamp(f.x,-50,18);f.z=-25.6;f.y=1.8}}
    mål_('Få ombord pendlarna',{tid:j.tid,del:j.på,av:8});j.pil=j.p.filter(n=>!n.klar&&!n.bärs).map(n=>n.f);if(sp.bär)j.pil=[{x:D.reduce((a,x)=>abs(x-jag.x)<abs(a-jag.x)?x:a,999),y:2,z:-28}];
    if(j.på===8)slutJobb(true,70+round(j.tid),j.tid>30?3:2,'Alla åtta kom med!')},
  ut(j){slutJobb(j.på>=5,j.på*8,1,j.på>=5?`${j.på} av 8 kom med.`:`Bara ${j.på} av 8 kom med.`)},
  städa(j){tåg.håll=false;tåg.läge='stänger';tåg.vänta=1.2;dörrpilar.visible=false;if(sp.bär?.pendlare)släppSak(0);for(const n of j.p)if(!n.klar){n.läge='stå';n.åter=false;n.hem=null;bubbla(n.f,'Men va?',2);n.bort=8}}},

{id:'gräs',titel:'Slottsgräset',ikon:'gräs',vem:'algot',del:4,
  hej:['Slottsparken växer mig över huvudet. Bokstavligt talat.','Ta åkgräsklipparen och klipp minst tre fjärdedelar. Och snälla, kör inte i rabatterna!'],
  start(j){j.tid=125;gräset.väx();j.blom=0;const F=fordon.find(f=>f.typ==='klippare');F.hemåt();F.x=-126;F.z=-128.6;F.r=PI/2;F.y=2;F.klossar();if(åker)klivUr(true);klivI(F);for(const r of rabatter)r[2]=0;säg('Kör i täta varv så missar du inget.',4)},
  steg(j,dt){const k=1-gräset.kvar/gräset.tot,F=åker;j.k=k;if(F&&F.typ==='klippare')for(const r of rabatter)if(!r[2]&&dist(F.x,F.z,r[0],r[1])<1.9){r[2]=1;j.blom++;tjäna(-8);spruta(r[0],2,r[1],22,{c:['#d2422f','#e58fa0','#f0c53a','#5f9a4d'],upp:7,fart:4,st:.16});bubbla(folk.algot.f,pick(['Inte pelargonerna!','Mina dahlior!','Men snälla!']),2.4);säg('Rabatt! −8 spån');ljud('duns',F.x,2,F.z,.6)}
    mål_('Klipp slottets gräsmatta',{tid:j.tid,andel:k,gräns:.75});if(k>.985)this.ut(j)},
  ut(j){const k=j.k||0;slutJobb(k>=.75,round(k*90)+(k>.92?35:0)-j.blom*0,k>.92&&!j.blom?3:k>.88?2:1,`${floor(k*100)} procent klippt.`)},städa(){}},

{id:'älg',titel:'Älg på villovägar',ikon:'älg',vem:'siv',del:5,
  hej:['Nu är älgen inne på koloniområdet igen och snor äpplen.','Fös hem den till Älgskogen i öster. Den springer bort från dig, så håll dig på rätt sida!'],
  start(j){j.tid=150;j.inne=0;Object.assign(älg,{x:87,z:84,v:0,läge:'äter',rädd:0,t:0,dit:null});älgring.visible=true;säg('Gå runt älgen så att den springer åt rätt håll. Blå prick på kartan är älgen.',6)},
  steg(j,dt){const d=dist(älg.x,älg.z,älgmål.x,älgmål.z);if(d<älgmål.r){j.inne+=dt;älg.läge='inne';if(j.inne>.5){älg.dit=null;slutJobb(true,60+round(j.tid*.5),j.tid>85?3:j.tid>45?2:1,'Älgen är hemma igen!')}}else{j.inne=0;älg.läge='äter'}
    mål_('Fös älgen till Älgskogen',{tid:j.tid,extra:`${round(max(0,d-älgmål.r))} meter kvar`});j.pil=[{x:älgmål.x,z:älgmål.z,y:markH(älgmål.x,älgmål.z)}];j.blå=älg},
  ut(){slutJobb(false,0,0,'Älgen hittade tillbaka till äpplena.')},städa(j){älgring.visible=false;if(j.inne<=.5)älg.läge='äter'}},

{id:'epa',titel:'EPA-rundan',ikon:'epa',vem:'ronja',del:2,
  hej:['Skylten säger 30. Motorn säger något annat.','Ta ett varv genom alla portar innan tiden går ut. Och missa inte hoppet på Södra rundan!'],
  start(j){j.tid=100;j.t=0;j.i=0;const F=fordon.find(f=>f.typ==='epa');if(åker)klivUr(true);F.hemåt();F.x=95;F.z=30;F.r=PI;F.y=1.4;F.klossar();klivI(F);j.ner=3.2;F.stopp=1;port.visible=port2.visible=true;this.flytta(j)},
  flytta(j){const P=RUNDA,s=(g,p)=>{if(!p){g.visible=false;return}g.visible=true;g.position.set(p[0],markH(p[0],p[1]),p[1]);g.rotation.y=p[2]};s(port,P[j.i]);s(port2,P[j.i+1])},
  steg(j,dt){const F=fordon.find(f=>f.typ==='epa');if(j.ner>0){const a=ceil(j.ner);j.ner-=dt;j.tid+=dt;F.vx=F.vz=0;if(ceil(j.ner)!==a&&a<=4){stort(j.ner>0?String(ceil(j.ner)):'Kör!');ljud(j.ner>0?'pip':'start')}return}
    j.t+=dt;const p=RUNDA[j.i];if(p&&dist(F.x,F.z,p[0],p[1])<6.4){j.i++;ljud('port',0,0,0,j.i/RUNDA.length);spruta(p[0],F.y+2.5,p[1],14,{c:['#ffd88a','#c23b2c','#2f7fb5','#f3eee2'],upp:6,fart:5,st:.14});this.flytta(j);if(j.i===RUNDA.length){const t=j.t;slutJobb(true,t<58?130:t<70?90:60,t<58?3:t<70?2:1,`Varvtid ${t.toFixed(1).replace('.',',')} sekunder.`,t);return}}
    mål_('Kör genom portarna',{tid:j.tid,del:j.i,av:RUNDA.length});j.pil=[{x:p[0],z:p[1],y:F.y+1}]},
  ut(){slutJobb(false,0,0,touchLäge?'Tiden tog slut. Dra spaken längst ut så går det undan.':'Tiden tog slut. Håll in Skift så går det undan.')},städa(){port.visible=port2.visible=false}},

{id:'kubb',titel:'Kubb mot mästaren',ikon:'kubb',vem:'ingvar',del:3,
  hej:['Jag har varit obesegrad i den här parken sedan nittiotalet.','Sex pinnar, fem kubbar. Fäll minst tre. Men rör inte kungen förrän alla kubbar ligger!'],
  start(j){j.kast=0;j.sikte=0;j.kraft=0;j.ladd=false;j.vila=0;j.nere=0;j.fas='sikta';läge='kubb';if(åker)klivUr(true);ställKubb();const f=jag;f.x=kubbplan.x;f.z=kubbplan.z+kubbplan.hd-.5;f.y=markH(f.x,f.z);f.rikt=PI;f.sitter=false;j.tid=1e9;bågpilar.visible=true;säg(touchLäge?'Dra i sidled för att sikta. Håll in Kasta och släpp.':'Sikta med A och D eller musen. Håll in mellanslag eller musknappen och släpp.',7)},
  steg(j,dt){const f=jag,by=markH(kubbplan.x,kubbplan.z);
    const nere=kubbar.filter(k=>!k.dold&&k.r[4]<.72).length,kn=kung.r[4]<.72;if(nere>j.nere){j.nere=nere;ljud('ding',0,0,0,nere/5);tjäna(8,1)}
    if(j.fas==='sikta'){const s=(inp.mx||0)*.55*dt+(inp.kdx||0)*.35;j.sikte=clamp(j.sikte+s,-.42,.42);f.rikt=PI-j.sikte;const håll=inp.hoppH||inp.kastH||tang.has('E')&&tid-j.t0>.4||tang.has('F');j.t0=j.t0||tid;if(håll){j.ladd=true;j.p=(j.p||0)+dt*1.05;const q=j.p%2;j.kraft=q<1?q:2-q;f.arm=1.4;f.fjädra(sin(f.rikt)*-24*j.kraft,cos(f.rikt)*-24*j.kraft,dt)}
      else if(j.ladd){j.ladd=false;j.p=0;const b=pinnar[j.kast];b.dold=false;b.av=false;b.smutsig=true;const s=sin(f.rikt),c=cos(f.rikt);b.x=f.x-c*.34+s*.45;b.z=f.z+s*.34+c*.45;b.y=f.y+1.15;b.gir(f.rikt);const v=lerp(9,25,j.kraft);b.vx=s*v;b.vz=c*v;b.vy=KV;b.wx=c*-7;b.wz=s*7;b.wy=0;b.väck();j.kast++;j.fas='flyger';j.vila=0;j.kraft=0;f.fjädra(s*300,c*300,.016);f.armv=9;ljud('kast',f.x,f.y,f.z)}}
    else{j.vila+=dt;const lugnt=pinnar.every(p=>p.sover||p.dold)&&kubbar.every(k=>k.sover)&&kung.sover;f.gång=0;
      if(kn&&j.nere<5&&j.vila>1.1){slutJobb(false,j.nere*6,0,'Kungen föll för tidigt!');return}
      if((j.vila>1&&lugnt)||j.vila>3.6){if(kn&&j.nere===5){spara_.hattar.krona=1;slutJobb(true,150,3,'Alla kubbar och kungen! Kronan är din.');return}
        if(j.kast>=6){slutJobb(j.nere>=3,j.nere*16,j.nere>=5?2:1,`${j.nere} av 5 kubbar.`);return}j.fas='sikta'}}
    f.fjädra(0,0,dt);bågpilar.visible=j.fas==='sikta';if(bågpilar.visible){const v=lerp(9,25,j.ladd?j.kraft:.6),s=sin(f.rikt),c=cos(f.rikt),x0=f.x-c*.34+s*.45,z0=f.z+s*.34+c*.45;for(let i=0;i<11;i++){const t=.07+i*.058,y=f.y+1.15+KV*t-TYNGD/2*t*t;_M.compose(_v.set(x0+s*v*t,max(by+.1,y),z0+c*v*t),_q.identity(),_s.setScalar(y<by?0:.75-.03*i));bågpilar.setMatrixAt(i,_M)}bågpilar.instanceMatrix.needsUpdate=true}
    mål_('Fäll kubbarna',{del:j.nere,av:5,extra:`${6-j.kast} ${6-j.kast===1?'pinne':'pinnar'} kvar`,kraft:j.ladd?j.kraft:null})},
  kamera(j,cam,dt){const a=j.sikte*.6,x=kubbplan.x,z=kubbplan.z+kubbplan.hd,y=markH(x,z);_v.set(x+sin(a)*4+1.1,y+3.1,z+4.2);if(j.kam)cam.position.lerp(_v,1-exp(-5*dt));else{j.kam=1;cam.position.copy(_v)}if(abs(cam.fov-52)>.1){cam.fov=52;cam.updateProjectionMatrix()}cam.lookAt(x-sin(a)*7,y+.7,z-8)},
  städa(){if(läge==='kubb')läge='gå';bågpilar.visible=false;for(const b of[...kubbar,...pinnar,kung]){}kam.hand=9;kam.yaw=PI;sp.mark=true;sp.vx=sp.vz=0}},
];
const KV=4.7;                                    // hur högt kubbpinnen kastas
// EPA-rundans portar: x, z, vridning
const RUNDA=[[95,0,0],[58,-10,PI/2],[0,-10,PI/2],[-60,-10,PI/2],[-95,10,0],[-95,44,0],[-108,88,0],[-86,140,.75],[-30,160,PI/2],[38,159.4,PI/2],[92,142,2.2],[110,102,0],[101,62,.6],[95,30,0]];

/* Saker som bara syns under vissa uppdrag */
let dörrpilar,älgring,port,port2,bågpilar,kartM;const kartonger=[],kubbar=[],pinnar=[],pendlare=[],badgäster=[];let kung;
const göm=b=>{b.dold=true;b.av=true;b.sover=true;b.smutsig=true;b.vx=b.vy=b.vz=0};
function visaKartonger(n){kartM.visible=n>0;kartM.count=n}
function ställKubb(){const{x,z,hd}=kubbplan;kubbar.forEach((k,i)=>{k.dold=false;k.av=false;k.hem=[x-3+i*1.5,markH(x,z)+.455,z-hd+.6,0,0,0,1];k.hemåt();k.smutsig=true});kung.dold=false;kung.av=false;kung.hem=[x,markH(x,z)+.565,z,0,0,0,1];kung.hemåt();kung.smutsig=true;pinnar.forEach(göm)}
function byggJobbsaker(scen){
  SORT.kartong={he:[.27,.15,.27],m:2.5,klang:3,g:b=>{b.box(0,-.15,0,.54,.28,.54,'#f3eee2',{f:.02});b.box(0,.1,0,.57,.06,.57,'#df9d87',{f:.02});b.push(0,.16,0);b.svarv(0,0,0,[[0,0],[.17,.01],[.19,.05],[.16,.1],[0,.11]],'#d08f45',{seg:12,mjuk:true});for(let i=0;i<12;i++){const t=i/11,a=t*TAU*1.8;b.boll(sin(a)*(.03+t*.11),.11-t*.02,cos(a)*(.03+t*.11),.018,'#8a4f22',{seg:4,ring:3})}b.pop()}};
  SORT.kubb={he:[.2,.45,.2],m:3.6,fr:.5,st:.12,g:b=>b.box(0,-.45,0,.4,.9,.4,'#e6c48f',{p:3,f:.025})};
  SORT.kung={he:[.2,.56,.2],m:9,fr:.55,st:.1,g:b=>{b.box(0,-.56,0,.4,.92,.4,'#d9ad6b',{p:3,f:.03});b.box(0,-.1,0,.43,.09,.43,'#c23b2c',{f:.01});for(const x of[-1,1])for(const z of[-1,1])b.box(x*.13,.34,z*.13,.13,.22,.13,'#f0bd2c',{f:.02})}};
  SORT.pinne={he:[.1,.52,.1],pts:[...rullpts(.12,.52,6),...rullpts(.12,.01,6)],m:3,fr:.5,st:.2,g:b=>b.svarv(0,-.52,0,[[0,0],[.115,0],[.115,1.04],[0,1.04]],['#e6c48f','#d9ad6b','#e6c48f'],{seg:10,p:3})};
  for(let i=0;i<5;i++){kartonger.push(nySak('kartong',-26,30+i,{y:-3}));kubbar.push(nySak('kubb',kubbplan.x-3+i*1.5,kubbplan.z-kubbplan.hd+.6))}kartonger.forEach(göm);kung=nySak('kung',kubbplan.x,kubbplan.z);for(let i=0;i<6;i++){const p=nySak('pinne',kubbplan.x+4.9,kubbplan.z+6-i*.3);pinnar.push(p)}
  const kb=new Bygg();SORT.kartong.g(kb);kartM=new THREE.InstancedMesh(kb.geo(),trä,5);kartM.frustumCulled=false;kartM.castShadow=true;kartM.visible=false;scen.add(kartM);
  const pb=new Bygg();pb.prisma([[-.34,.5],[0,0],[.34,.5],[.13,.5],[.13,1.05],[-.13,1.05],[-.13,.5]].slice(0,3),-.09,.09,'#ffcd00',{p:13});pb.box(0,.48,0,.26,.5,.18,'#ffcd00',{f:0,p:13});dörrpilar=new THREE.InstancedMesh(pb.geo(),trä,6);dörrpilar.frustumCulled=false;dörrpilar.visible=false;scen.add(dörrpilar);
  const rb=new Bygg();for(let i=0;i<30;i++){const a=i/30*TAU,x=älgmål.x+sin(a)*älgmål.r,z=älgmål.z+cos(a)*älgmål.r;rb.push(x,markH(x,z)-.1,z,a);rb.box(0,0,0,.5,1.1,.14,i%2?'#ffcd00':'#c8102e',{f:.03});rb.pop()}älgring=new THREE.Mesh(rb.geo(),trä);älgring.visible=false;scen.add(älgring);
  const gp=c=>{const g=new Bygg();for(const s of[-1,1]){g.cyl(s*4.3,-.6,0,.24,5.6,c,{seg:10});g.boll(s*4.3,5.2,0,.42,'#ffcd00',{seg:10,ring:6});for(let i=0;i<3;i++)g.svarv(s*4.3,.6+i*1.5,0,[[.26,0],[.26,.6]],'#f3eee2',{seg:10})}g.box(0,4.1,0,8.6,1,.22,'#f3eee2',{f:.03});for(let i=0;i<14;i++)for(let k=0;k<2;k++)if((i+k)%2)g.box(-4+i*.615,4.12+k*.48,0,.6,.48,.26,'#22201f',{f:0,p:10});return g.geo()};
  const m1=new THREE.Mesh(gp('#c23b2c'),trä);m1.castShadow=true;port=m1;const m2=new THREE.Mesh(gp('#c23b2c'),new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.32}));port2=m2;port.visible=port2.visible=false;scen.add(port,port2);
  const bb=new Bygg();bb.boll(0,0,0,.13,'#ffcd00',{seg:8,ring:5,p:13});bågpilar=new THREE.InstancedMesh(bb.geo(),trä,11);bågpilar.frustumCulled=false;bågpilar.visible=false;scen.add(bågpilar)}
function uppdateraKartonger(){if(!kartM.visible||!jobb?.bricka)return;const b=jobb.bricka,f=jag;const ty=åker?0:0;for(let i=0;i<b.n;i++){const h=1.62+(f.hatt?.0:0)+.1+i*.36,k=(i+1)/3.2;_M.compose(_v.set(f.x+f.lx*1.5+b.x*k*k*1.15+b.x*k*.5,f.y+h+abs(sin(f.fas))*.1*f.gång-(b.x*b.x+b.z*b.z)*k*.4+ty,f.z+f.lz*1.5+b.z*k*k*1.15+b.z*k*.5),_q.setFromEuler(_e.set(b.z*k*.75,f.rikt+i*.13,-b.x*k*.75)),_s.setScalar(1));kartM.setMatrixAt(i,_M)}kartM.instanceMatrix.needsUpdate=true}

function startaJobb(d){if(jobb)return;if(sp.bär)släppSak(0);tona(()=>{jobb={def:d,tid:90,pil:[]};stängMeny();d.start(jobb);if(läge!=='kubb'){kam.yaw=åker?åker.r:jag.rikt;kam.pitch=.27;kam.hand=2;kam.tx=1e6}ljud('start');musikLäge(1)})}
function slutJobb(ok,spån,stj,text,tidv){const j=jobb;if(!j||j.slut)return;j.slut=true;const d=j.def,ny=ok&&!spara_.klart[d.id];const rek=ok&&(stj>(spara_.bäst[d.id]||0));if(ok){spara_.klart[d.id]=1;spara_.bäst[d.id]=max(stj,spara_.bäst[d.id]||0)}d.städa(j);jobb=null;musikLäge(0);if(spån)tjäna(spån);ljud(ok?'seger':'förlust');visaDelar();spara();
  if(ok)for(let i=0;i<3;i++)spruta(jag.x,jag.y+2.4,jag.z,16,{c:['#ffd88a','#c23b2c','#2f7fb5','#f3eee2','#3f7d5a'],upp:9,fart:5,st:.14,liv:1.8,g:8,luft:1.6});
  resultat({ok,titel:ok?(ny?'Uppdrag klart!':'Bra jobbat!'):'Det gick inte den här gången',text,spån,stj,del:ny?DELAR[d.del]:null,rek,igen:()=>startaJobb(d)});visaStång()}
function stegJobb(dt){if(!jobb||meny||pausad)return;const j=jobb;if(j.tid<1e8){const a=j.tid;j.tid-=dt;if(j.tid<10&&ceil(a)!==ceil(j.tid))ljud('tick');if(j.tid<=0){j.tid=0;if(j.def.ut)j.def.ut(j);else slutJobb((j.lev||0)>=3,(j.lev||0)*14,1,'Tiden tog slut.');return}}j.def.steg(j,dt);if(!jobb)mål_(null)}
function avbrytJobb(){const j=jobb;if(!j)return;j.def.städa(j);jobb=null;musikLäge(0);mål_(null);säg('Uppdraget avbröts.')}

/* Vem som står var */
function byggFolk(){
  const g=(id,namn,x,z,r,fig,o={})=>folk[id]=new Invånare({namn,läge:'stå',x,z,r,fast:true,f:new Figur({x,z,rikt:r,...fig}),...o});
  g('gunvor','Gunvor på Kafé Kanelknuten',-18.6,4.4,PI/2,{färg:'#df8fa4',byx:'#f3eee2',hår:'knut',hårC:'#d9d5cc',trä:TRÄSLAG[1]});
  g('kent','Tågvärd Kent',-20,-24.9,.3,{färg:'#25344f',byx:'#25344f',hår:'kort',hårC:'#6b4327',hatt:'tåg',trä:TRÄSLAG[2]});
  g('algot','Trädgårdsmästare Algot',-101.5,-132.2,.2,{färg:'#5b7a4a',byx:'#5a4334',hår:'skägg',hårC:'#e9e4d8',hatt:'halm',trä:TRÄSLAG[0]});
  g('siv','Viltvårdare Siv',104.6,85.4,PI/2,{färg:'#4f6b43',byx:'#5a4334',hår:'flätor',hårC:'#b4552e',hatt:'jägar',trä:TRÄSLAG[1]});
  g('ronja','Ronja vid Verkstan',100.6,12.6,-PI/2,{färg:'#cf7a35',byx:'#36566e',hår:'krull',hårC:'#22201f',trä:TRÄSLAG[4]});
  g('ingvar','Ingvar, kubbmästare',-107.4,22.4,-PI/2,{färg:'#7a3b2e',byx:'#3f4b45',hår:'skägg',hårC:'#d9d5cc',trä:TRÄSLAG[2],skala:1.04});
  g('majlis','Maj-Lis från Byalaget',4.4,14.6,PI,{färg:'#2f7fb5',byx:'#c23b2c',hår:'lång',hårC:'#e0b45c',hatt:'krans',trä:TRÄSLAG[0]});
  g('yusuf','Yusuf på Loppis',18.8,5.6,-PI/2,{färg:'#7a4fa0',byx:'#3f4b45',hår:'kort',hårC:'#22201f',skägg:true,trä:TRÄSLAG[3]});
  g('korv','Korv-Kerstin',58,-4.6,PI,{färg:'#f3eee2',byx:'#c23b2c',hår:'knut',hårC:'#a9713a',trä:TRÄSLAG[1]},{rep:['Med eller utan bröd? Den är av trä, det blir med.','Kokt eller grillad? Det är samma.','Senap är målarfärg. Gult.']});
  for(const[x,z,r]of[[70,-50.4,PI*.9],[92,-50.6,PI],[104.5,-51,PI*1.1],[79.1,-70.5,-PI/2],[75.8,-82.3,PI*.8]])badgäster.push(new Invånare({läge:'bad',x,z,r,fast:false,åter:true,aj:['Akta kaffet!','Jag solar!','Hallå!'],rep:['Skönt i vattnet!','Trä flyter, det är det fina.','Jag har glömt mig själv i solen. Jag mörknar.'],f:slumpfigur({x,z,rikt:r,hatt:Math.random()<.5?'badmössa':'badmössa2',hår:null,byx:pick(['#2f7fb5','#c23b2c','#e8b84c']),färg:pick(['#f0c9a0','#e5705a','#5fb0d2']),utanSkor:true})}));
  for(let i=0;i<8;i++){const n=new Invånare({läge:'stå',x:-40+i*3,z:-60,f:slumpfigur({x:-30,z:-22,färg:pick(['#4a5a78','#5a5f66','#7a3b2e','#36566e']),byx:'#2f3440'}),aj:['Jag är i ett möte!','Ursäkta?','Inte min vagn.','Vänta, jag skriver.','Oj!']});n.f.syns=false;n.f.pek=true;n.läge='borta';pendlare.push(n)}
  for(let i=0;i<24;i++)new Invånare({nod:floor(i*noder.length/24+R(0,2))%noder.length});
  for(let i=0;i<5;i++){const n=new Invånare({läge:'dans',x:-128+R(-3,3),z:36+R(-3,3),ring:{x:-128,z:36,r:3.6,v:.55}});n.vink=i/5*TAU}
}

/* Midsommarstången: delarna ligger på torget tills alla är hemma */
let stång,stångDelar=[],fest=0;
function byggStång(scen){stång=new THREE.Group();stång.rotation.order='YXZ';scen.add(stång);const löv=(b,x,y,z,r)=>b.boll(x,y,z,r,pick(['#5f9a4d','#6fae58','#4c8a46']),{seg:6,ring:4}),ny=f=>{const b=new Bygg();f(b);const m=new THREE.Mesh(b.geo(),trä);m.castShadow=true;stång.add(m);stångDelar.push(m);return m};
  ny(b=>b.cyl(0,0,0,.17,10,'#f3eee2',{seg:10,r2:.12}));ny(b=>b.box(0,7.6,0,5,.2,.2,'#f3eee2'));
  for(const s of[-1,1])ny(b=>{for(let i=0;i<22;i++){const a=i/22*TAU;löv(b,s*2.2+sin(a)*.85,6.45+cos(a)*.85,0,.18)}b.box(s*2.2,7.2,0,.05,.5,.05,'#c23b2c',{f:0})});
  ny(b=>{for(let i=0;i<60;i++){const y=.8+i*.15,a=i*1.1;löv(b,sin(a)*.2,y,cos(a)*.2,.17)}for(let i=0;i<34;i++){const x=-2.4+i*.145;löv(b,x,7.7+sin(i)*.06,cos(i*2)*.12,.16)}});
  ny(b=>{const f=(x,y,z)=>{b.boll(x,y,z,.13,pick(['#f6f3ea','#f0c53a','#5c86c9','#e58fa0']),{seg:7,ring:4})};for(let i=0;i<24;i++){const y=1.2+i*.37,a=i*2.3;f(sin(a)*.34,y,cos(a)*.34)}for(const s of[-1,1])for(let i=0;i<9;i++){const a=i/9*TAU;f(s*2.2+sin(a)*.85,6.45+cos(a)*.85,.2)}b.boll(0,10.2,0,.3,'#f0c53a',{seg:10,ring:7})});visaStång()}
function visaStång(){if(!stång)return;const ord=[0,1,2,3,4,5];JOBB.forEach(j=>stångDelar[ord[j.del]].visible=!!spara_.klart[j.id]);if(spara_.fest){stång.position.set(0,MARK,18);stång.rotation.set(0,PI,0)}else{stång.position.set(-5.2,MARK+.5,22);stång.rotation.set(PI/2,PI/2,0)}}
function prataMajlis(){const n=antalKlart();if(spara_.fest){dialog(folk.majlis,['Vilken fest! Stången står rakare än vattentornet.','Nu är du en riktig Spånköpingsbo. Gör precis vad du vill.']);return}
  if(n===6){dialog(folk.majlis,['Alla sex delar är hemma! Jag blir alldeles rörd. Eller om det är lacken.','Då reser vi stången. Är du med?'],[{t:'Res stången!',gör:startaFest},{t:'Vänta lite'}]);return}
  if(!n)dialog(folk.majlis,['Där är du ju, nysvarvad och fin! Jag heter Maj-Lis.','Midsommarstången ska resas här på torget, men sex personer har lånat varsin del. Hjälp dem, så lämnar de tillbaka.','Runda skyltar på kartan visar vem som behöver hjälp. Gunvor på kaféet står precis här bredvid.']);
  else dialog(folk.majlis,[`${n} av 6 delar är hemma. Det fattas ${DELAR.filter((d,i)=>!spara_.klart[JOBB.find(j=>j.del===i).id]).map(d=>d.toLowerCase()).join(', ').replace(/, ([^,]*)$/,' och $1')}.`,'Titta på kartan så ser du vilka som väntar på hjälp.'])}
function startaFest(){tona(()=>{stängMeny();läge='film';fest=.001;if(åker)klivUr(true);spara_.fest=true;spara();stång.position.set(0,MARK,18);
    const L=invånare.filter(n=>n.läge==='gå'||Object.values(folk).includes(n));L.forEach((n,i)=>{const yttre=i%2;n.gammal={läge:n.läge,x:n.f.x,z:n.f.z,r:n.f.rikt};if(n.f.rull){n.f.rull=false;n.f.kropp.av=true}n.läge='dans';n.fast=false;n.ring={x:0,z:18,r:yttre?7.4:5,v:yttre?-.34:.42};n.vink=i/L.length*TAU*1.0+yttre*.2;const a=n.vink+tid*n.ring.v;n.f.x=sin(a)*n.ring.r;n.f.z=18+cos(a)*n.ring.r;n.f.y=MARK;n.f.syns=true});
    jag.x=0;jag.z=25;jag.y=MARK;jag.rikt=PI;musikLäge(2)})}
function stegFest(dt,cam){if(!fest)return;fest+=dt;const t=fest,u=smooth(.8,5.2,t);stång.rotation.set((1-u)*PI/2,PI,sin(t*3)*.03*(1-u));if(t>5&&t-dt<=5){ljud('duns',0,2,18,1);ljud('seger');skaka(.6,0,18);stort('Glad midsommar!')}
  if(t>5&&Math.random()<dt*9){const a=R(0,TAU);spruta(sin(a)*R(0,9),R(6,11),18+cos(a)*R(0,9),7,{c:['#ffd88a','#c23b2c','#2f7fb5','#f3eee2','#e58fa0','#5f9a4d'],upp:3,fart:3,st:.15,liv:3.4,g:3.4,luft:2.2})}
  if(läge==='film'){const a=t*.16+2.4,r=lerp(11,19,smooth(0,9,t));cam.position.set(sin(a)*r,MARK+lerp(2.4,8,smooth(0,9,t)),18+cos(a)*r);cam.lookAt(0,MARK+lerp(1,4.2,smooth(1,6,t)),18);jag.fjädra(0,0,dt);if(t>7)jag.vinka=true;if(t>17){jag.vinka=false;läge='gå';kam.yaw=PI;kam.hand=0;tjäna(300);spara_.hattar.krans=1;säg('Midsommarstången står! Du fick 300 spån och en blomsterkrans.',7);kam.tx=0;kam.ty=3;kam.tz=25}}
  if(t>75&&fest){fest=0;musikLäge(0);for(const n of invånare)if(n.gammal){const g=n.gammal;n.gammal=null;n.läge=g.läge;if(g.läge==='gå'){n.nod=närmNod(n.f.x,n.f.z);n.välj()}else{n.fast=true;n.f.x=g.x;n.f.z=g.z;n.f.rikt=g.r;n.f.y=golv(g.x,g.z,4,.6)}}}}

function dykpoäng(h,v){if(h<2.6||dist(jag.x,jag.z,80,-90)>9)return;const p=clamp(4.2+h*.62+R(-.6,.6),3,10);säg(`${h>5.4?'Från toppen!':'Fint hopp!'} Domarna ger ${p.toFixed(1).replace('.',',')}`);for(const b of badgäster)if(Math.random()<.6){b.f.armv=9;b.f.trv=5}tjäna(round(p/2),1)}
function hoppPoäng(t){const n=round(t*8);säg(`Luftfärd ${t.toFixed(1).replace('.',',')} s, +${n} spån`);tjäna(n,1)}

/* Guldkottarna är gömda lite överallt: x, z, och höjd om de inte ligger på marken */
const KOTTAR=[[torn.x-1.5,torn.z+5.4,BALKONG+.5],[79.6,-90.2,7.1],[Ö.x-2,Ö.z+1.2],[38,-20,99],[bro.x,bro.z,.55],[-164.5,88],[åkrar[0][0]+4,åkrar[0][1]-6],[-71.5,0,99],[84,46.4,99],[193,48],[-199,-168],[164.2,92],[-20,D+92,BÄNK+.6],[W+70,-96,BÄNK+.6],[31.4,-26.4],[23,94],[177,152,99],[-108,-140,99],[60,-134],['tåg']];
function läggKottar(){KOTTAR.forEach((k,i)=>{if(k[0]==='tåg'){kottar.push({i,tåg:true,x:0,y:0,z:0});return}const[x,z,y]=k;kottar.push({i,x,z,y:y===undefined?max(markH(x,z),golv(x,z,markH(x,z)+1.6,.1))+.35:y===99?golv(x,z,90,0)+.35:y})})}
function läggMynt(){const rad=(x0,z0,x1,z1,n,h=99)=>{for(let i=0;i<n;i++){const x=lerp(x0,x1,n>1?i/(n-1):0),z=lerp(z0,z1,n>1?i/(n-1):0);nyttMynt(x,(h===99?golv(x,z,60,0):h)+.55,z)}};
  rad(-10,-1,10,-1,5);rad(-7,26,7,26,5);rad(62,-20,62,-38,5);rad(80,-56,80,-76,6);rad(-70,-20,-70,-42,5);rad(-40,-26,10,-26,7);rad(-153,-101,-153,-68,8);rad(0,60,-12,76,5);rad(-15,88,4,102,5);rad(28,-46,28,-57,4);rad(-95,0,-95,40,6);rad(95,36,95,50,3);rad(112,27,156,28,8);rad(110,80,109,110,5);rad(130,92,154,92,5);rad(140,146,151,146,4,4.4);rad(-60,150,30,160,8);rad(-112,-154,-60,-151,6);rad(20,-150,90,-150,8);rad(160,-60,160,-110,6);rad(-124,-100,-92,-100,5);rad(-140,96,-128,92,4);rad(ramp.x,D+58,ramp.x,D+6,6);rad(-118,34,-112,26,3);
  for(let i=0;i<26;i+=3){const a=-2.8+i*.3;nyttMynt(torn.x+sin(a)*5.1,TORNY+.5*(i+1)+.55,torn.z+cos(a)*5.1)}for(let i=1;i<9;i++){const p=linP(i/9);nyttMynt(p.x,p.y-1.1,p.z)}}
function uppdateraMynt(dt,cam){let n=0;const px=jag.x,py=jag.y+.8,pz=jag.z;for(let i=mynt.length-1;i>=0;i--){const m=mynt[i];if(m.borta>0){m.borta-=dt;continue}m.t+=dt;const dx=px-m.x,dy=py-m.y,dz=pz-m.z,d=hypot(dx,dy,dz);
    if(!m.fast){m.vy-=15*dt;m.x+=m.vx*dt;m.y+=m.vy*dt;m.z+=m.vz*dt;const g=golv(m.x,m.z,m.y+.4,.4)+.35;if(m.y<g){m.y=g;m.vy=abs(m.vy)*.45;m.vx*=.7;m.vz*=.7}}
    if(m.t>0&&d<(åker?4.4:2.6)&&läge!=='titel'){const k=min(1,dt*13);m.x+=dx*k;m.y+=dy*k;m.z+=dz*k;if(d<.95){spara_.spån+=m.v||1;visaPengar(m.v||1,1);ljud('mynt');if(m.fast){m.borta=150;m.x=m.hx??m.x;m.y=m.hy??m.y;m.z=m.hz??m.z;m.t=0}else mynt.splice(i,1);continue}}else if(m.fast&&m.hx!==undefined&&d>4){m.x=m.hx;m.y=m.hy;m.z=m.hz}if(m.fast&&m.hx===undefined){m.hx=m.x;m.hy=m.y;m.hz=m.z}
    if(d>95&&läge!=='titel')continue;const s=m.t<0?1:1;_M.compose(_v.set(m.x,m.y+sin(tid*2.4+m.fas)*.08,m.z),_q.setFromEuler(_e.set(0,tid*2.2+m.fas,0)),_s.setScalar(s));if(n<MAXM)myntM.setMatrixAt(n++,_M)}
  myntM.count=n;myntM.instanceMatrix.needsUpdate=true;n=0;for(const k of kottar){if(spara_.kottar.includes(k.i))continue;if(k.tåg){const v=tåg.vagnar[3].k;k.x=v.x-v.s*3.4;k.z=v.z-v.c*3.4;k.y=TG+1.6}const d=hypot(px-k.x,py-k.y,pz-k.z);if(d<(åker?2.6:1.35)&&läge!=='titel'){spara_.kottar.push(k.i);const a=spara_.kottar.length;ljud('kotte');spruta(k.x,k.y,k.z,22,{c:['#ffc933','#ffe9a8','#f2ad1e'],upp:7,fart:4,st:.12});tjäna(25,1);säg(a===KOTTAR.length?'Alla guldkottar! Guldkotten går nu att bära som hatt.':`Guldkotte ${a} av ${KOTTAR.length}, +25 spån`,4);if(a===KOTTAR.length)spara_.hattar.kottkrona=1;visaDelar();spara();continue}if(d>150)continue;_M.compose(_v.set(k.x,k.y+sin(tid*1.8+k.i)*.12,k.z),_q.setFromEuler(_e.set(0,tid*1.4+k.i,.12)),_s.setScalar(1));kottM.setMatrixAt(n++,_M)}kottM.count=n;kottM.visible=n>0;kottM.instanceMatrix.needsUpdate=true}

/* Lösa saker runt om i stan */
function strösaker(){
  const L=(k,a)=>a.forEach(p=>nySak(k,p[0],p[1],{r:p[2]||0,...(p[3]?{y:p[3]}:{})}));
  const pyr=(x,z,y0)=>{const y=(y0??golv(x,z,60,0));for(let r=0;r<3;r++)for(let i=0;i<3-r;i++)nySak('låda',x+(i-(2-r)/2)*.98,z,{y:y+.47+r*.925})};
  pyr(24,-15.8);pyr(52.6,-19.4);pyr(-62,-49);pyr(99,3.4);pyr(-56,-49.6);pyr(-126,90);nySak('låda',26.4,-17.4,{r:.4});nySak('låda',-138,96,{r:.7});nySak('låda',-137,97.4,{r:.2});nySak('låda',146,132,{r:.3});nySak('låda',28.4,-57,{r:.3});
  L('tunna',[[-88,-51],[-86.8,-51],[-87.4,-50],[-85.6,-50.8],[-65.4,-53],[-64.4,-53.6],[-64.6,-52.4],[103,3]]);L('kanna',[[-141,84],[-140.3,84.5],[-139.6,84],[-140,83.2],[-84,5.4],[-85,5.6]]);
  for(const[x,z]of[[-122,104],[-125,107],[-128,104.4],[-119,108],[-131,108],[-142,103]]){const b=nySak('höbal',x,z,{r:R(0,3)});_q.setFromEuler(_e.set(0,R(0,3),PI/2));b.qx=_q.x;b.qy=_q.y;b.qz=_q.z;b.qw=_q.w;b.rot();b.y=markH(x,z)+.96;b.hem=[b.x,b.y,b.z,b.qx,b.qy,b.qz,b.qw]}
  L('kon',[[91.6,8],[91.6,11],[98.6,24.6],[126,139],[129,136.4],[132,150],[142.6,152],[-6,-8.2],[46,-6.6],[120,142]]);L('fotboll',[[142,92],[-54,56.8+5],[-12,28]]);L('badboll',[[88,-48],[66,-48.6],[98,-49]]);L('däck',[[102.6,25.4],[102.6,25.4,0,1.9],[102.6,25.4,0,2.2],[104,26],[116.4,24.8],[103.6,-12.6]]);
  for(const[x,z]of[[-16,0],[-16.4,9.6],[-14,12.4]]){nySak('bord',x,z);for(const a of[.4,2.6,4.6])nySak('stol',x+sin(a)*1.05,z+cos(a)*1.05,{r:a+PI})}
  L('kruka',[[-21,1.6],[-21,10.6],[21,1.4],[21,10.8],[-8.4,-24.2],[-4.8,-15],[-25,-15.2],[-3,33.4],[3,33.4]]);L('stock',[[-150,120],[-149,121],[-148,120.2]]);
  for(const s of ritS.stock||[]){_q.setFromEuler(_e.set(0,.3,PI/2));s.qx=_q.x;s.qy=_q.y;s.qz=_q.z;s.qw=_q.w;s.rot();s.y=markH(s.x,s.z)+.3;s.hem=[s.x,s.y,s.z,s.qx,s.qy,s.qz,s.qw]}
  L('får',[[-126,64,1],[-122,67,2.4],[-129,66,.2],[-120,71,4],[-126,72,5.4],[-118,63,3]]);L('ko',[[-133,103,.6],[-150,104,2],[-124,99,4]]);
  for(const b of kroppar)if(b.sort==='låda')b.vidSmäll=v=>{if(v>8.6&&!b.trasig)b.trasig=1};
}
function kollaLådor(dt){for(const b of kroppar){if(b.trasig===1){b.trasig=2;b.åter=70;göm(b);spruta(b.x,b.y,b.z,14,{c:['#d6a566','#b9813f','#e8c48c'],upp:6,fart:5,st:.26});strömynt(b.x,b.y,b.z,3);ljud('kras',b.x,b.y,b.z);statistik.lådor++}else if(b.trasig===2){b.åter-=dt;if(b.åter<0&&dist(jag.x,jag.z,b.hem[0],b.hem[2])>30){b.trasig=0;b.dold=false;b.av=false;b.hemåt();b.smutsig=true}}
    if(b.sort==='fotboll'&&!b.sover&&abs(b.z-plan.z)<2.9&&b.y<3.9){const u=abs(b.x-plan.x);if(u>20.2&&u<21.6&&!b.iMål){b.iMål=1;ljud('jubel',b.x,2,b.z);säg('Mål! +10 spån');tjäna(10,1);spruta(b.x,2.5,b.z,26,{c:['#ffd88a','#2f7fb5','#f3eee2','#c23b2c'],upp:8,fart:5,st:.14});setTimeout(()=>{b.x=plan.x;b.z=plan.z;b.y=2.4;b.vx=b.vy=b.vz=0;b.iMål=0;b.väck()},2200)}}}}
