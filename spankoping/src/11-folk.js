/* ---------- Folket i Spånköping ---------- */
const invånare=[],bubblor=[];
const REPLIK=['Hej hej!','Fint väder idag. Eller så är det lampan.','Har du sett älgen?','Tåget är i tid. Jag blev också orolig.','Jag är av ek. Det hörs när jag ramlar.','Vem är det egentligen som dammar av oss?','Jag fick en flisa i foten. Min egen, visade det sig.',
  'Någon har ställt en kaffemugg norr om stan. Stor som en kyrka.','Min svåger ramlade av brädan. Han säger att det finns en hel värld där nere.','Björk är det nya furu.','Elektron snurrar på bra idag.','Har du varit uppe i vattentornet? Man ser ända till pennan.','Vi är inte så många, men vi är lackade.',
  'Ska du till Badet? Ta med bullar.','Kubb är ingen lek.','Det sägs att EPA:n går fortare än den borde.','Jag pendlar. Runt, runt, runt.','Det blir nog regn. Det säger jag varje dag.','Vattenhästen? Klappa den, så får du se.','Jag bodde i Stockholm ett tag. Där är allt av plast.',
  'Ursäkta, har du sett min andra sko?','Vi ses väl på torget när stången ska resas?','Slottet har större gräsmatta än vad det har folk.','Förr gick sjön ända upp hit. Sen kom järnvägen.','Man lyfter med knäna. Vi har inga knän.','Jag har stått här sedan i förmiddags. Det är så jag är gjord.','Bryggeriet stängde innan jag var ett frö.','Akta dig för kossorna. De bromsar inte.',
  'Jag väntar på sjöbuss. Det finns ingen sjöbuss.','Fint ådrad du är!'];
const AJ=['Aj!','Klonk!','Hoppsan!','Se dig för!','Akta lacken!','Oj oj oj!','Jag stod här först!','Men hallå!'],UPP=['Bara en repa.','Allt snurrar.','Var var jag?','Ingen fara, jag är av furu.','Puh.','Sånt händer.','Nu blev jag vaken.'];
const NAMN=['Berit','Göran','Samira','Kjell','Ulla','Ali','Lo','Birgitta','Oskar','Maja','Sten','Yasmin','Rolf','Ingrid','Milo','Eva','Hassan','Tuva','Bosse','Linnea','Nils','Aino','Pär','Fatima','Hugo','Siri'];
const TRÖJOR=['#c23b2c','#2f7fb5','#e8b84c','#3f7d5a','#df8fa4','#7a4fa0','#f3eee2','#cf7a35','#5b8f94','#4a5a78'],BYXOR=['#36566e','#5a4334','#3f4b45','#7a3b2e','#c9b08a','#2f3440'];
const slumpfigur=(o={})=>new Figur({färg:pick(TRÖJOR),byx:pick(BYXOR),hår:pick(['kort','lång','knut','flätor','krull','kort',null]),skägg:Math.random()<.16,skala:R(.92,1.06),...o});
function bubbla(f,t,s=2.6){for(const b of bubblor)if(b.f===f){b.t=t;b.kvar=s;b.ny=true;return}if(bubblor.length>=4){const i=bubblor.reduce((a,b,i)=>b.kvar<bubblor[a].kvar?i:a,0);bubblor.splice(i,1)}bubblor.push({f,t,kvar:s,ny:true})}

// Gångnätet: punkter längs trottoarer. Grannar som ligger nära binds ihop om inget hus står i vägen.
const noder=[];
function byggNät(){const L=[[[-126,-5.4],[-101,-5.4]],[[-89,-5.4],[-20,-5.4],[20,-5.4],[89,-5.4]],[[101,-5.4],[126,-5.4]],[[-126,-14.5],[-76,-14.5]],[[-64,-14.5],[56,-14.5]],[[68,-14.5],[126,-14.5]],[[-89,51.7],[-5,51.7]],[[5,51.7],[89,51.7]],[[-89,60.3],[56,60.3]],[[68,60.3],[89,60.3]],[[-90.7,2],[-90.7,46]],[[-99.3,2],[-99.3,46]],[[90.7,2],[90.7,46]],[[99.3,-1],[99.3,9]],
    [[-3.9,36],[-3.9,48]],[[3.9,36],[3.9,48]],[[-17,0],[-17,33],[17,33],[17,0]],[[-9,1],[-9,31]],[[9,1],[9,31]],[[-30,-20],[-30,-25.4],[-46,-25.4]],[[-30,-25.4],[16,-25.4]],[[-99.5,24],[-112,25.6],[-119,29]],[[70,-46],[104,-47.5]],[[66,-41],[70,-46]]];
  for(const l of L)for(let i=0;i<l.length-1;i++){const[a,b]=[l[i],l[i+1]],d=dist(...a,...b),n=max(1,round(d/9));for(let k=i?1:0;k<=n;k++)noder.push({x:lerp(a[0],b[0],k/n),z:lerp(a[1],b[1],k/n),g:[]})}
  for(let i=0;i<noder.length;i++)for(let j=i+1;j<noder.length;j++){const a=noder[i],b=noder[j],d=dist(a.x,a.z,b.x,b.z);if(d>12||d<.2)continue;let ok=true;for(let t=.1;t<1;t+=.1){const x=lerp(a.x,b.x,t),z=lerp(a.z,b.z,t);if(fältV(3,x,z)<.35){ok=false;break}}if(ok){a.g.push(j);b.g.push(i)}}}

class Invånare{
  constructor(o={}){this.f=o.f||slumpfigur(o.fig);this.namn=o.namn||pick(NAMN);Object.assign(this,{läge:'gå',nod:0,mål:0,fart:R(1.3,2.1),paus:0,sagt:-9,rep:o.rep||REPLIK,vx:0,vz:0,fast:false,åt:null},o);const n=o.nod??floor(R(0,noder.length));this.nod=n;if(o.x===undefined){this.f.x=noder[n].x+R(-.7,.7);this.f.z=noder[n].z+R(-.7,.7)}else{this.f.x=o.x;this.f.z=o.z}this.f.y=golv(this.f.x,this.f.z,max(markH(this.f.x,this.f.z),0)+1.2,.6);this.hemY=this.f.y;if(o.r!==undefined)this.f.rikt=o.r;this.hem=[this.f.x,this.f.z,this.f.rikt];this.välj();invånare.push(this)}
  välj(){if(this.läge!=='gå')return;const g=noder[this.nod].g.filter(k=>k!==this.förra);const n=g.length?pick(g):this.förra??this.nod;this.förra=this.nod;this.mål=n;this.ox=R(-.8,.8);this.oz=R(-.8,.8)}
  steg(dt){const f=this.f,d=dist(f.x,f.z,jag.x,jag.z);
    if(this.bärs)return;
    if(f.rull){f.rullT+=dt;const k=f.kropp,v=hypot(k.vx,k.vy,k.vz);if(f.rullT>1.5&&v<.9||f.rullT>6){f.res();this.paus=R(.8,1.6);if(d<16)bubbla(f,pick(UPP),1.8);if(this.läge==='gå')this.nod=närmNod(f.x,f.z),this.välj()}return}
    const nära=d<3.4&&abs(f.y-jag.y)<2;let v=0;
    if(this.läge==='gå'){
      if(this.paus>0){this.paus-=dt;if(nära&&!jag.rull)f.rikt=turnTo(f.rikt,atan2(jag.x-f.x,jag.z-f.z),4*dt)}
      else{const n=noder[this.mål],tx=n.x+this.ox,tz=n.z+this.oz,dx=tx-f.x,dz=tz-f.z,l=hypot(dx,dz);if(l<.5){this.nod=this.mål;this.välj();if(Math.random()<.12)this.paus=R(1,4)}else{f.rikt=turnTo(f.rikt,atan2(dx,dz),5*dt);v=this.fart;this.vx=damp(this.vx,sin(f.rikt)*v,6,dt);this.vz=damp(this.vz,cos(f.rikt)*v,6,dt)}
        if(nära&&tid-this.sagt>9&&!meny&&läge!=='titel'&&Math.random()<dt*1.1){this.sagt=tid;this.paus=2.4;bubbla(f,pick(this.rep),2.9)}}}
    else if(this.läge==='stå'||this.läge==='bad'){if(nära&&!this.stilla)f.rikt=turnTo(f.rikt,atan2(jag.x-f.x,jag.z-f.z),5*dt);else if(!this.stilla&&this.hem)f.rikt=turnTo(f.rikt,this.hem[2],2*dt);if(this.åter&&!f.rull){const dx=this.hem[0]-f.x,dz=this.hem[1]-f.z,l=hypot(dx,dz);if(l<1.3&&f.y<this.hemY-.5){plask(f.x,f.z,.5);f.x=this.hem[0];f.z=this.hem[1];f.y=this.hemY;f.trv=6}else if(l>.4&&d>3){f.rikt=turnTo(f.rikt,atan2(dx,dz),5*dt);v=1.8;this.vx=sin(f.rikt)*v;this.vz=cos(f.rikt)*v}}}
    else if(this.läge==='dans'){const c=this.ring,a=this.vink+tid*c.v,r=c.r+.22*sin(tid*4.2+this.vink*3);const tx=c.x+sin(a)*r,tz=c.z+cos(a)*r;this.vx=(tx-f.x)*6;this.vz=(tz-f.z)*6;const l=hypot(this.vx,this.vz);if(l>5){this.vx*=5/l;this.vz*=5/l}f.rikt=turnTo(f.rikt,a+PI/2*sign(c.v),8*dt);v=3;f.armv=max(f.armv,sin(tid*4.2+this.vink)>.9?7:f.armv)}
    if(!v){this.vx=damp(this.vx,0,5,dt);this.vz=damp(this.vz,0,5,dt)}
    f.x+=this.vx*dt;f.z+=this.vz*dt;const sf=hypot(this.vx,this.vz);
    if(sf>.05||this.läge==='pendlare'){const p={x:f.x,z:f.z};if(this.läge!=='dans'&&skjut(p,.34,f.y,f.y+1.4)){f.x=p.x;f.z=p.z;if(this.läge==='gå'&&Math.random()<dt*2){this.nod=närmNod(f.x,f.z);this.välj()}if(Nk.k.fart&&!Nk.k.fordon&&abs(tåg.v)>3){f.välta(Nk.k.vx+Nk.x*3,6,Nk.k.vz+Nk.z*3,6);ljud('duns',f.x,f.y,f.z,1)}}
      let g=golv(f.x,f.z,f.y,.6);if(!Gv.k&&under(f.x,f.z))g=max(g,-.55+sin(tid*2+f.x)*.05); // folk av trä flyter
      if(f.y-g>1.2){f.välta(this.vx,1,this.vz,2);return}f.y=damp(f.y,g,14,dt)}
    f.gång=damp(f.gång,clamp(sf/3,0,1),8,dt);f.fas+=sf*dt*2.5;f.fjädra(this.vx*1.2,this.vz*1.2,dt);f.tr=clamp(f.tr+sin(tid*2.2+f.x)*.0009,.55,1.45);
    // spelaren går in i någon
    if(!jag.rull&&läge==='gå'&&d<(this.läge==='pendlare'?.9:.72)&&abs(f.y-jag.y)<1.2){const nx=(f.x-jag.x)/(d||1),nz=(f.z-jag.z)/(d||1),vr=sp.vx*nx+sp.vz*nz,o=max(0,.72-d);
      if(this.fast){jag.x-=nx*o;jag.z-=nz*o;if(vr>0){sp.vx-=nx*vr;sp.vz-=nz*vr}if(vr>3)f.fjädra(nx*vr*70,nz*vr*70,.016)}
      else if(vr>6.6&&this.läge!=='pendlare'){f.välta(sp.vx*.9+nx*2,3.4,sp.vz*.9+nz*2,5);bubbla(f,pick(AJ),1.6);ljud('duns',f.x,f.y,f.z,.6);sp.vx*=.6;sp.vz*=.6;statistik.knuffar++}
      else if(this.läge==='pendlare'&&hypot(sp.vx,sp.vz)>1){ // en knuffad pendlare hamnar framför spelaren och följer med
        const v=hypot(sp.vx,sp.vz),dx=sp.vx/v,dz=sp.vz/v,tx=jag.x+dx*.8,tz=jag.z+dz*.8;if(nx*dx+nz*dz>-.2){this.vx=sp.vx*1.02+(tx-f.x)*7;this.vz=sp.vz*1.02+(tz-f.z)*7;f.rikt=turnTo(f.rikt,atan2(-dx,-dz),6*dt);f.fjädra(dx*v*9,dz*v*9,dt*3);if(tid-this.sagt>3.4){this.sagt=tid;bubbla(f,pick(this.aj),1.6)}}else{f.x+=nx*o;f.z+=nz*o}}
      else{f.x+=nx*o;f.z+=nz*o;if(vr>.5){const k=1;this.vx=nx*max(vr*k,hypot(this.vx,this.vz)*.4);this.vz=nz*max(vr*k,hypot(this.vx,this.vz)*.4);f.fjädra(nx*vr*26,nz*vr*26,.016);f.armv+=1.2;if(tid-this.sagt>4){this.sagt=tid;bubbla(f,pick(this.aj||AJ),1.6)}}}}
    // fordon
    for(const F of fordon){const s=sin(F.r),c=cos(F.r),dx=f.x-F.x,dz=f.z-F.z,a=clamp(dx*s+dz*c,-F.T.L*.42,F.T.L*.42),nx=dx-s*a,nz=dz-c*a,q=hypot(nx,nz),r=F.T.B*.5+.36;if(q<r&&abs(F.y-f.y)<1.8){const v2=hypot(F.vx,F.vz);if(v2>2.6){f.välta(F.vx*1.15+nx/q*2.5,4+v2*.24,F.vz*1.15+nz/q*2.5,4+v2*.4);bubbla(f,pick(AJ),1.6);ljud('duns',f.x,f.y,f.z,clamp(v2/14,.4,1));statistik.knuffar++;break}else if(q>.01){f.x+=nx/q*(r-q);f.z+=nz/q*(r-q)}}}
  }}
const närmNod=(x,z)=>{let m=1e9,k=0;noder.forEach((n,i)=>{const d=dist(n.x,n.z,x,z);if(d<m){m=d;k=i}});return k};

/* ---------- Älgen: en dragleksak på hjul som gillar fallfrukt ---------- */
let älg=null;
function byggÄlg(scen){const b=new Bygg(),br='#7a5236',mb='#5f3f2a',g=new THREE.Group();g.rotation.order='YXZ';
  b.box(0,.42,0,1.1,.16,2.7,'#c98f55',{p:3,f:.04});for(const x of[-1,1])for(const z of[-1,1])b.box(x*.3,.55,z*.78,.2,1.25,.22,mb,{f:.04,p:3});
  b.push(0,1.75,0);b.box(0,-.05,-.1,.95,.95,2.05,br,{f:.24,p:3});b.box(0,.55,.55,.8,.45,.85,br,{f:.18,p:3});b.pop();b.push(0,2.35,.95,0,-.75);b.box(0,-.2,0,.55,.95,.62,br,{f:.14,p:3});b.pop();b.box(0,1.95,-1.18,.18,.3,.1,mb,{f:.03});
  const h=new Bygg();h.box(0,-.25,.35,.5,.52,1.15,br,{f:.13,p:3});h.box(0,-.33,.95,.56,.5,.42,mb,{f:.15,p:3});h.box(0,-.75,.25,.12,.42,.16,mb,{f:.04});for(const s of[-1,1]){h.boll(s*.255,.1,.42,.06,'#1c1a1a',{seg:8,ring:5});h.boll(s*.27,.12,.46,.018,'#fff',{seg:5,ring:3,p:10});h.boll(s*.13,-.12,1.15,.05,'#2b1c12',{seg:6,ring:4});h.box(s*.36,.1,-.1,.3,.2,.08,br,{f:.03});
    h.push(s*.16,.22,0,0,0,-s*1.05);h.cyl(0,0,0,.055,.5,'#d9b98a',{seg:7,p:3});h.pop();h.push(s*.95,.52,-.02,0,0,-s*.42);h.box(0,-.05,0,.55,.95,.12,'#e2c597',{f:.05,p:3});for(let i=0;i<5;i++){h.push(s*.24,.02+i*.2,0,0,0,-s*(1.25-i*.24));h.svarv(0,0,0,[[.065,0],[.03,.42],[0,.46]],'#e2c597',{seg:6,p:3});h.pop()}h.pop()}
  const kr=new THREE.Mesh(b.geo(),trä),hu=new THREE.Mesh(h.geo(),trä);kr.castShadow=hu.castShadow=true;hu.position.set(0,2.95,1.35);g.add(kr,hu);const hj=[];for(const x of[-1,1])for(const z of[-1,1]){const m=new THREE.Mesh(hjul(.4,.18,'#c23b2c'),trä);m.position.set(x*.64,.4,z*.95);m.castShadow=true;g.add(m);hj.push(m)}scen.add(g);
  älg={g,hu,hj,x:88,z:84,y:0,r:0,v:0,rädd:0,mål:null,rl:0,rlv:0,läge:'äter',t:0,syns:true,mums:0}}

function uppdateraÄlg(dt){const e=älg;if(!e)return;e.t+=dt;const hot=åker||jag,d=dist(e.x,e.z,hot.x,hot.z),aktiv=jobb&&jobb.def.id==='älg',hem=[88,84];let vill=0,rikt=e.r;e.rädd=max(0,e.rädd-dt);
  const fritt=(x,z)=>abs(x)<W-4&&abs(z)<D-4&&fältV(3,x,z)>.9&&markH(x,z)>.5&&(dist(x,z,älgmål.x,älgmål.z)<älgmål.r+4||fältV(3,x,z)>1.1);
  if(e.läge==='inne'){if(e.t>2.2&&(!e.dit||dist(e.x,e.z,...e.dit)<1.5)){e.t=0;const a=R(0,TAU);e.dit=[älgmål.x+sin(a)*6,älgmål.z+cos(a)*6]}if(e.dit&&dist(e.x,e.z,...e.dit)>1.4){rikt=atan2(e.dit[0]-e.x,e.dit[1]-e.z);vill=1.6}}
  else if(d<11||e.rädd>0){const bort=atan2(e.x-hot.x,e.z-hot.z);let b=-9;for(let i=-5;i<=5;i++){const a=bort+i*.3;let p=cos(i*.3)*1.1-abs(wrap(a-e.r))*.12;for(const q of[3,6,9])if(!fritt(e.x+sin(a)*q,e.z+cos(a)*q))p-=1.5/q*3;if(p>b){b=p;rikt=a}}vill=lerp(8.8,4.4,clamp((d-3)/8,0,1));if(e.rädd>0)vill=9.4;if(d<6&&!e.skrämd){e.skrämd=1;ljud('älg',e.x,2,e.z);bubblaFri(e,pick(['Mööh!','Mmmäh?','Möö!']),1.4)}}
  else{e.skrämd=0;const l=dist(e.x,e.z,...hem);if(aktiv&&l>8&&e.t>7){rikt=atan2(hem[0]-e.x,hem[1]-e.z);vill=1.7}else if(!aktiv&&l>10){rikt=atan2(hem[0]-e.x,hem[1]-e.z);vill=2.4}else{if(!e.dit||dist(e.x,e.z,...e.dit)<1){if(e.t>4){e.t=0;e.dit=[R(75,98),R(81,87)]}}if(e.dit&&dist(e.x,e.z,...e.dit)>1){rikt=atan2(e.dit[0]-e.x,e.dit[1]-e.z);vill=1.2}else e.mums+=dt}}
  if(d<11||e.rädd>0)e.t=0;
  e.v=damp(e.v,vill,vill>e.v?3.2:2.2,dt);const dr=clamp(wrap(rikt-e.r),-3.6*dt,3.6*dt);e.r=wrap(e.r+dr);e.x+=sin(e.r)*e.v*dt;e.z+=cos(e.r)*e.v*dt;
  const p={x:e.x,z:e.z};utanTunn=true;if(skjut(p,.85,e.y+.1,e.y+2.4,.7)){if(Nk.k.träd!==undefined&&e.v>4)smällTräd(Nk.k.träd,-Nk.x,-Nk.z,1.4);e.v*=1-2*dt}utanTunn=false;e.x=clamp(p.x,-W+3,W-3);e.z=clamp(p.z,-D+3,D-3);
  const g=golv(e.x,e.z,e.y+.5,.9);e.y=damp(e.y,g,12,dt);const s=sin(e.r),c=cos(e.r),nick=-atan2(markH(e.x+s,e.z+c)-markH(e.x-s,e.z-c),2);
  e.rlv+=(-e.rl*70-e.rlv*4.5+dr/dt*e.v*.55)*dt;e.rl=clamp(e.rl+e.rlv*dt,-.34,.34);const mm=e.v<.6&&d>11;e.gn=damp(e.gn||0,mm?1:0,3,dt);
  e.g.position.set(e.x,e.y,e.z);e.g.rotation.set(damp(e.g.rotation.x,nick,10,dt),e.r,e.rl);e.hu.rotation.x=e.gn*(.85+sin(e.mums*7)*.08)+sin(tid*2)*.04-min(.25,e.v*.02);e.hu.position.y=2.95-e.gn*.25;e.hu.rotation.y=sin(tid*.7)*.2*(1-e.gn);for(const m of e.hj)m.rotation.x+=e.v/.4*dt;
  if(e.v>5&&Math.random()<dt*14)spruta(e.x-s,e.y+.1,e.z-c,1,{fart:1.4,upp:2,st:.16,liv:.7,c:'#e6cfa5',luft:2});
  if(e.v>1.5){väckVid(e.x,e.y,e.z,2);for(const o of[.9,-.7])kin.push({x:e.x+s*o,y:e.y+1,z:e.z+c*o,r:.85,vx:s*e.v,vy:1,vz:c*e.v,tak:9000})}
  // knuffar omkull folk som står i vägen
  if(e.v>4)for(const n of invånare)if(!n.fast&&!n.f.rull&&!n.bärs&&dist(n.f.x,n.f.z,e.x,e.z)<1.4){n.f.välta(s*e.v,5,c*e.v,5);bubbla(n.f,'Älg!',1.6);ljud('duns',n.f.x,n.f.y,n.f.z,.7)}
  if(läge==='gå'&&!jag.rull&&d<1.35&&!åker){const nx=(jag.x-e.x)/(d||1),nz=(jag.z-e.z)/(d||1);jag.x+=nx*(1.35-d);jag.z+=nz*(1.35-d);if(e.v>6.5&&s*nx+c*nz>.5)fallOmkull(s*e.v*.9,4.5,c*e.v*.9,5)}
}
const bubblaFri=(o,t,s)=>bubbla({x:0,z:0,y:0,skala:1.9,följ:o,get rull(){return false}},t,s);
