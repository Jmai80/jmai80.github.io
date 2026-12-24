/* ---------- Starten: scen, ljus och huvudslinga ---------- */
const duk=document.getElementById('c');
let rend,scen,kamera,sol,himmel,trä,träG,dygn=.16;
let kvalVal=0,kval=3;
const LJUS=[ // tid, sol, styrka, himmel, mark, styrka, dis, rum, natt
  [0,'#ffdcae',2.7,'#d5e6ee','#b8925f',1.15,'#e3d3b4','#fff1da',.12],[.12,'#fff0d6',3.1,'#dcebf2','#b8925f',1.25,'#e6dabf','#ffffff',0],[.52,'#fff0d6',3.1,'#dcebf2','#b8925f',1.25,'#e6dabf','#ffffff',0],[.64,'#ffc684',3,'#e2d6d2','#b0834f',1.1,'#e8c698','#ffdfb2',.25],
  [.73,'#ff9f6e',1.7,'#a9b2d4','#8a6a55',1,'#c99f8e','#c9a6a6',.8],[.8,'#b4c6ff',1.2,'#8fa5d8','#655e78',1.5,'#7480aa','#707ba6',1],[.9,'#b4c6ff',1.2,'#8fa5d8','#655e78',1.5,'#7480aa','#707ba6',1],[.96,'#ffbf93',1.8,'#c3c3d8','#94765c',1.05,'#d0b5a4','#d6bcb4',.55],[1,'#ffdcae',2.7,'#d5e6ee','#b8925f',1.15,'#e3d3b4','#fff1da',.12]].map(r=>r.map(v=>typeof v==='string'?new THREE.Color(v):v));
const solR=new THREE.Vector3(-.5,.76,-.42).normalize();
function uppdateraLjus(dt){dygn=(dygn+dt/780)%1;let i=0;while(LJUS[i+1][0]<dygn)i++;const a=LJUS[i],b=LJUS[i+1],t=smooth(0,1,(dygn-a[0])/(b[0]-a[0]));
  sol.color.lerpColors(a[1],b[1],t);sol.intensity=lerp(a[2],b[2],t);himmel.color.lerpColors(a[3],b[3],t);himmel.groundColor.lerpColors(a[4],b[4],t);himmel.intensity=lerp(a[5],b[5],t);scen.fog.color.lerpColors(a[6],b[6],t);rum.material.color.lerpColors(a[7],b[7],t);uni.uNatt.value=lerp(a[8],b[8],t);scen.environmentIntensity=lerp(1,.45,uni.uNatt.value);if(pölM){pölM.visible=uni.uNatt.value>.05;pölM.material.opacity=uni.uNatt.value*.62}
  const v=-2.3+dygn*2.1;solR.set(sin(v)*.66,.74-.16*sin(dygn*PI),cos(v)*.66).normalize();
  // skuggkameran följer med, i hela pixelsteg så att skuggorna står still
  const r=sol.shadow.camera.right,st=2*r/sol.shadow.mapSize.x,cx=läge==='titel'?10:kam.tx+sin(kam.yaw)*r*.42,cz=läge==='titel'?20:kam.tz+cos(kam.yaw)*r*.42;sol.target.position.set(round(cx/st)*st,läge==='titel'?2:kam.ty-1,round(cz/st)*st);sol.position.copy(sol.target.position).addScaledVector(solR,170);sol.target.updateMatrixWorld()}
function sättKval(){if(kvalVal===1)kval=1;else if(kvalVal===2)kval=3;const d=devicePixelRatio||1,pr=[.8,1,min(d,1.4),min(d,2)][kval];rend.setPixelRatio(pr);const sk=kval>0;if(rend.shadowMap.enabled!==sk){rend.shadowMap.enabled=sk;sol.castShadow=sk;scen.traverse(o=>{if(o.material)o.material.needsUpdate=true})}const sz=kval>1?2048:1024;if(sol.shadow.mapSize.x!==sz){sol.shadow.mapSize.set(sz,sz);sol.shadow.map?.dispose();sol.shadow.map=null}storlek()}
let mätT=0,mätN=0,mätLugn=0;
function mätFart(ms){if(kvalVal||läge==='titel'||document.hidden)return;mätT+=ms;mätN++;if(mätN<50)return;const m=mätT/mätN;mätT=mätN=0;if(m>25&&kval>0){kval--;mätLugn=-99;sättKval()}else if(m<13.5&&kval<3&&++mätLugn>12){kval++;mätLugn=-99;sättKval()}}
function storlek(){const w=innerWidth,h=innerHeight;rend.setSize(w,h,false);kamera.aspect=w/h;if(läge==='titel'){const r=$('#titel .ruta').getBoundingClientRect(),bred=w>780;kamera.setViewOffset(w,h,bred?-r.right*.5:0,bred?0:h*.17,w,h)}else kamera.clearViewOffset();kamera.updateProjectionMatrix()}

function miljö(){ // liten låtsasverkstad som lacken får spegla
  const s=new THREE.Scene();s.background=new THREE.Color('#b9a88c');const L=(x,y,z,w,h,c,k)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(k),side:THREE.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};L(-6,5,-5,5,5,'#eaf5ff',7);L(6,5,4,4,4,'#fff3dd',4);L(0,9,0,9,9,'#f4efe4',1.6);L(0,-6,0,24,24,'#8a6a45',.7);const p=new THREE.PMREMGenerator(rend),t=p.fromScene(s,.03).texture;p.dispose();return t}

/* Ljuspölar under gatlyktorna när det skymmer */
let pölM;
function byggPölar(){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,2,32,32,32);r.addColorStop(0,'rgba(255,205,120,1)');r.addColorStop(.45,'rgba(255,180,90,.42)');r.addColorStop(1,'rgba(255,170,80,0)');g.fillStyle=r;g.fillRect(0,0,64,64);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;
  pölM=new THREE.InstancedMesh(new THREE.PlaneGeometry(9,9).rotateX(-PI/2),new THREE.MeshBasicMaterial({map:t,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}),lampor.length);lampor.forEach(([x,y,z],i)=>{const n=markN(x,z);_M.compose(_v.set(x,markH(x,z)+.07,z),_q.setFromUnitVectors(_s.set(0,1,0),new THREE.Vector3(n[0],n[1],n[2])),_s.set(1,1,1));pölM.setMatrixAt(i,_M)});pölM.renderOrder=2;pölM.computeBoundingSphere();scen.add(pölM)}

/* Bokstäverna på Höjden: stora klossar som går att välta */
const bokstäver=[];
function byggBokstäver(){const T='SPÅNKÖPING',H=8.4;let tot=0;for(const c of T)tot+=BOKST[c][0]*H*.97;let x=HX+3+tot/2;const F=['#c23b2c','#f0b92f','#2374b4','#c23b2c','#f0b92f','#2374b4','#c23b2c','#f0b92f','#2374b4','#c23b2c'];
  [...T].forEach((c,i)=>{const[w,delar]=BOKST[c],bw=w*H*.97,cx=x-bw/2;x-=bw;const former=delar.map(p=>{const P=r=>{const a=[];for(let k=0;k<r.length;k+=2)a.push(new THREE.Vector2(r[k]*H,r[k+1]*H));return a};const s=new THREE.Shape(P(p[0]));s.holes=p.slice(1).map(h=>new THREE.Path(P(h)));return s});
    const g=new THREE.ExtrudeGeometry(former,{depth:1.1,bevelEnabled:true,bevelThickness:.12,bevelSize:.1,bevelOffset:-.08,bevelSegments:2,curveSegments:1});g.computeBoundingBox();const b=g.boundingBox,m=b.getCenter(new THREE.Vector3()),e=b.getSize(new THREE.Vector3()).multiplyScalar(.5);g.translate(-m.x,-m.y,-m.z);
    const n=g.attributes.position.count,C=new Float32Array(n*3),X=new Float32Array(n*3),f=färg(F[i]),r=färg('#d9ad6b');for(let k=0;k<n;k++){const fram=abs(g.attributes.normal.getZ(k))>.6;const q=fram?f:r;C.set(q,k*3);X.set([g.attributes.position.getX(k),g.attributes.position.getY(k),fram?0:3],k*3)}g.setAttribute('color',new THREE.BufferAttribute(C,3));g.setAttribute('tex',new THREE.BufferAttribute(X,3));
    const z=84+((cx-HX)/32)**2*4,my=max(markH(cx-e.x,z),markH(cx+e.x,z),markH(cx,z+.8)),lo=min(markH(cx-e.x,z-.8),markH(cx+e.x,z-.8)),y=my+.25;const q=B(cx,z);q.box(cx,lo-.4,z,bw-.12,y-lo+.4,1.5,'#9d978a',{p:5});kloss(cx,z,0,bw/2-.06,.75,lo-.5,y);
    const k=new Kropp({x:cx,y:y+e.y+.01,z,m:58,he:[e.x,e.y,.66],pts:[...lådpts(e.x*.94,e.y,.66),[0,-e.y+.05,.5,.05],[0,-e.y+.05,-.5,.05],[0,e.y*.95,0,.1]],fr:.6,st:.08,klang:0});k.gir(PI);k.hem=[k.x,k.y,k.z,k.qx,k.qy,k.qz,k.qw];k.mesh=new THREE.Mesh(g,trä);k.mesh.castShadow=k.mesh.receiveShadow=true;k.sort='bokstav';kroppar.push(k);scen.add(k.mesh);bokstäver.push(k);ritaBokstav(k)})}
const ritaBokstav=k=>{k.mesh.position.set(k.x,k.y,k.z);k.mesh.quaternion.set(k.qx,k.qy,k.qz,k.qw)};

/* Skyltar som svävar över folk som behöver hjälp, och pekare över mål */
const svävare=[];let pekM,kompass;
function byggSvävare(){for(const j of[...JOBB,{ikon:'stång',vem:'majlis',id:'stång'}]){const T=o=>{const t=new THREE.CanvasTexture(märkbild(j.ikon,o,128));t.colorSpace=THREE.SRGBColorSpace;return t},a=T({}),b=T(KLAR),s=new THREE.Sprite(new THREE.SpriteMaterial({map:a,fog:false,transparent:true}));scen.add(s);svävare.push({j,s,a,b})}
  const b=new Bygg();b.svarv(0,0,0,[[0,0],[.34,.62],[.34,.7],[0,.7]],['#ffcd00','#c8102e','#c8102e'],{seg:14,p:13});pekM=new THREE.InstancedMesh(b.geo(),trä,8);pekM.frustumCulled=false;pekM.visible=false;scen.add(pekM);
  const k=new Bygg();k.push(0,0,0,0,PI/2);for(const[m,c,y]of[[1.28,'#c8102e',0],[1,'#ffcd00',.02]])k.yta([[0,-.62*m],[.42*m,.3*m],[0,.1*m],[-.42*m,.3*m]].map(([a,q])=>[a,q,-y]).reverse(),c,13);k.pop();kompass=new THREE.Mesh(k.geo(),new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide,depthTest:false,transparent:true}));kompass.renderOrder=9;kompass.visible=false;scen.add(kompass)}
function ritaSvävare(){const D6=antalKlart()===6;for(const{j,s,a,b}of svävare){const f=folk[j.vem].f,klar=j.id==='stång'?!(D6&&!spara_.fest)&&!!spara_.mål:!!spara_.klart[j.id];s.visible=!jobb&&läge!=='titel'&&läge!=='film'&&!f.rull&&meny!=='butik';if(!s.visible)continue;const d=dist(f.x,f.z,kamera.position.x,kamera.position.z);const k=(klar?.62:1)*clamp(d*.045,.72,3.2);s.material.map=klar?b:a;s.scale.set(k,k,1);s.position.set(f.x,f.y+2.15+k*.55+sin(tid*2.4+f.x)*.09,f.z)}
  const P=jobb?.pil||[];pekM.visible=P.length>0&&läge!=='kubb'&&jobb?.def.id!=='epa';if(pekM.visible){const n=min(8,P.length);for(let i=0;i<n;i++){const p=P[i],d=dist(p.x,p.z,kamera.position.x,kamera.position.z),k=clamp(d*.035,.9,3);_M.compose(_v.set(p.x,(p.y??0)+2.2+.2*k+abs(sin(tid*3.6))*.35*k,p.z),_q.setFromEuler(_e.set(0,tid*2,0)),_s.setScalar(k));pekM.setMatrixAt(i,_M)}pekM.count=n;pekM.instanceMatrix.needsUpdate=true}
  let m=null,md=1e9;for(const p of P){const d=dist(p.x,p.z,jag.x,jag.z);if(d<md){md=d;m=p}}kompass.visible=!!m&&md>9&&läge!=='kubb'&&läge!=='film'&&!meny&&!jag.rull;if(kompass.visible){const a=atan2(m.x-jag.x,m.z-jag.z),r=åker?3.3:1.5;kompass.position.set(jag.x+sin(a)*r,(åker?åker.y:jag.y)+.25,jag.z+cos(a)*r);kompass.rotation.y=a+PI;kompass.scale.setScalar(åker?1.5:.85)}}

/* Vad händer om man trycker på E här? */
const SAK={låda:'lådan',tunna:'tunnan',kanna:'mjölkkannan',kon:'konen',fotboll:'fotbollen',badboll:'badbollen',däck:'däcket',stol:'stolen',bord:'bordet',kruka:'blomkrukan',får:'fåret',stock:'stocken',kartong:'kartongen',pinne:'kubbpinnen',kubb:'kubben',ko:'kossan',höbal:'höbalen'};
function hittaMål(){if(meny||jag.rull||läge!=='gå')return null;const f=jag,nära=(x,z,r,y)=>{const d=dist(f.x,f.z,x,z);return d<r&&(y===undefined||abs(f.y-y)<1.8)?d:0};
  if(sp.bär)return{t:sp.bär.pendlare?'Ställ ner pendlaren':'Ställ ner '+(SAK[sp.bär.sort]||'saken'),f:()=>släppSak(0),kast:true};
  if(jobb?.p){let b=null,m=1.6;for(const n of jobb.p){if(n.klar||n.f.rull)continue;const d=nära(n.f.x,n.f.z,m,n.f.y);if(d){m=d;b=n}}if(b)return{t:'Lyft pendlaren',f:()=>{b.bärs=true;sp.bär={pendlare:b,m:30,sort:'pendlare',halvhöjd:()=>.5};ljud('lyft',f.x,f.y,f.z);bubbla(b.f,pick(['Vad gör du?!','Släpp mig!','Ursäkta mig?!']),1.6)}}}
  if(!jobb)for(const k in folk){const n=folk[k];if(n.f.rull||!nära(n.f.x,n.f.z,2.3,n.f.y))continue;const namn=n.namn.split(/[ ,]/)[0]==='Tågvärd'||/^(Trädgårds|Viltvårdare)/.test(n.namn)?n.namn.split(' ')[1]:n.namn.split(/[ ,]/)[0];return{t:k==='yusuf'?'Handla på Loppis':'Prata med '+namn,f:()=>prata(k)}}
  if(nära(linbana.a[0],linbana.a[2],2.3,BALKONG))return{t:'Åk linbanan',f:börjaLina};
  if(!jobb&&nära(100.4,22,2.4))return{t:'Måla om EPA:n',f:()=>butik('epa')};
  if(nära(26,-25.6,2.5,MARK))return{t:'Klappa vattenhästen',f:vattenhäst};
  if(nära(88.4,-137,2.6))return{t:'Ring i kyrkklockan',f:()=>{ljud('klocka',83.5,12,-137);skaka(.2);for(const n of invånare)if(n.läge==='gå'&&dist(n.f.x,n.f.z,83,-137)<90)n.f.trv=4}};
  let b=null,m=9;for(const F of fordon){const s=sin(F.r),c=cos(F.r),dx=f.x-F.x,dz=f.z-F.z,a=clamp(dx*s+dz*c,-F.T.L*.4,F.T.L*.4),d=hypot(dx-s*a,dz-c*a)-F.T.B*.5;if(d<1.35&&d<m&&abs(f.y-F.y)<(F.T.båt?1.9:1.6)&&hypot(F.vx,F.vz)<9){m=d;b=F}}if(b&&!(jobb?.bricka&&b.typ!=='flak'))return{t:(b.T.båt?'Kliv i ':'Kör ')+b.T.namn.toLowerCase().replace('epa','EPA'),f:()=>klivI(b)};
  if(jobb&&jobb.bricka)return null;
  let q=null;m=1.55;for(const k of kroppar){if(k.av||k.fig||k.dold||k.loss||k.sort==='bokstav')continue;const d=hypot(k.x-f.x-sin(f.rikt)*.35,k.z-f.z-cos(f.rikt)*.35)-min(.5,k.R*.4);if(d<m&&k.y-f.y<1.7&&k.y-f.y>-.6){m=d;q=k}}
  if(q)return{t:(q.m>60||q.sort==='ko'?'Lyfta ':'Lyft ')+(SAK[q.sort]||'saken')+(q.m>60||q.sort==='ko'?'?':''),f:()=>lyft(q),svag:true};if(sp.påBänk&&sp.mark)return{t:'Lyft upp mig på brädan',f:()=>tillbaka()};return null}
function prata(k){const n=folk[k];if(k==='majlis'){prataMajlis();if(!spara_.mål){spara_.mål=1;spara()}return}if(k==='yusuf'){butik('loppis');return}if(k==='korv'){dialog(n,[pick(n.rep)],[{t:'Tack, nej tack'},{t:'En korv (5 spån)',gör:()=>{if(spara_.spån<5){säg('Du har inte råd. Kerstin bjuder.')}else tjäna(-5,1);ljud('plopp');jag.trv=8;jag.armv=9;säg('Smakar trä. Gott!');spruta(jag.x,jag.y+1.3,jag.z,6,{c:['#e3b26d','#b8442f','#f0c53a'],st:.09})}}]);return}
  const j=JOBB.find(q=>q.vem===k),kl=spara_.klart[j.id];dialog(n,kl?[pick(['Vad bra att du kom! Vill du köra en gång till?','Du igen! En runda till?','Jag har mer att göra, om du vill ha fler spån.'])]:j.hej,[{t:kl?'Kör igen':'Jag hjälper till',gör:()=>startaJobb(j)},{t:'Inte nu'}])}
let hästT=0;
function vattenhäst(){if(tid-hästT<1.2)return;hästT=tid;ljud('plask',27.4,3,-26.3,1.3);const f=jag;f.x=27.3;f.z=-27.2;f.y=2.4;const a=atan2(36.4-f.x,-20.7-f.z);for(let i=0;i<3;i++)spruta(27.3,3.4,-26.6,16,{c:['#9fd3e6','#e4f4f8','#5fb0d2'],upp:9,fart:3.6,st:.2,vx:sin(a)*5,vz:cos(a)*5});sp.vy=17.6;sp.vx=sin(a)*9;sp.vz=cos(a)*9;f.rikt=a;sp.mark=false;sp.luft=1;jag.armv=12;skaka(.4);säg('Den spottas!',2)}

/* Huvudslingan */
let förr=0,mål=null,idéT=0,redo=false;
function simulera(dt){tid+=dt;uni.uTid.value=tid;kin.length=0;uppdateraTåg(dt);
  if(läge!=='titel'){for(const F of fordon)if(F!==åker)F.steg(dt,0,0,false);
    mål=hittaMål();if(mål&&just('E')&&!meny){nytt.delete('E');const m=mål;mål=null;m.f()}
    uppdateraSpelare(dt)}
  for(const n of invånare){if(n.läge==='borta'||!n.f.syns&&n.läge!=='gå')continue;n.steg(dt);if(n.bort){n.bort-=dt;if(n.bort<=0&&dist(n.f.x,n.f.z,jag.x,jag.z)>14){n.bort=0;n.läge='borta';n.f.syns=false}else if(n.bort<=0)n.bort=.5}}
  uppdateraÄlg(dt);fysik(dt);for(const b of kroppar)if(b.fig&&!b.av&&!b.fig.rull)b.av=true;stegJobb(dt);stegFest(dt,kamera);kollaLådor(dt);
  if(gräset){const F=åker;if(F&&F.typ==='klippare'&&hypot(F.vx,F.vz)>.6){const n=gräset.klipp(F.x+sin(F.r)*.2,F.z+cos(F.r)*.2,1.42);if(n)spruta(F.x+cos(F.r)*1.2,F.y+.5,F.z-sin(F.r)*1.2,min(3,n),{c:['#7fae50','#8bb95a','#6f9c45'],fart:2.4,upp:3.4,st:.13,liv:.7,vx:cos(F.r)*2.4,vz:-sin(F.r)*2.4})}
    if(F&&F.typ!=='eka'){säden.klipp(F.x,F.z,1.15,.18);säd2.klipp(F.x,F.z,1.15,.2)}}
  uppdateraMynt(dt);uppdateraFlis(dt);uppdateraTräd(dt);uppdateraLossbara(dt);for(const r of rör)r.f(r.m,tid,dt)}
function rita(dt){for(const F of fordon)F.visa(dt);for(const k of bokstäver)if(!k.sover)ritaBokstav(k);
  if(läge==='titel'){const a=.28*sin(tid*.07),sm=kamera.aspect<.9;kamera.position.set(HX-12+sin(a)*70,sm?44:27,26-cos(a)*(sm?104:68));kamera.lookAt(HX-(sm?0:9),sm?4:8.5,72);if(abs(kamera.fov-46)>.1){kamera.fov=46;kamera.updateProjectionMatrix()}}
  else if(läge==='kubb'&&jobb)jobb.def.kamera(jobb,kamera,dt);else uppdateraKamera(kamera,dt);
  if(läge==='gå'||läge==='fordon'){kamera.updateMatrixWorld();_v.set(jag.x,jag.y+.9,jag.z).project(kamera);const u=uni.uJag.value,q=rend.getPixelRatio();u.set(_v.x*.5+.5,_v.y*.5+.5,innerWidth*q,innerHeight*q);uni.uJagD.value=hypot(jag.x-kamera.position.x,jag.y+.9-kamera.position.y,jag.z-kamera.position.z)}else uni.uJagD.value=-99;
  lyss=kamera.position;uppdateraLjus(dt);uppdateraKartonger();ritaFigurer(kamera.position,dt);ritaSaker();ritaSvävare();rum.position.set(kamera.position.x*.5,0,kamera.position.z*.5);
  rend.render(scen,kamera)}
function skärm(dt){ritaBubblor(kamera,dt);ritaMini(dt);if(sägT>0){sägT-=dt;if(sägT<=0)vis(el.säg,false)}if(stortT>0){stortT-=dt;if(stortT<=0)vis(el.stort,false)}
  const p=mål&&!meny;vis(el.prompt,!!p&&!touchLäge);if(p&&!touchLäge){const t=mål.t+(mål.kast?'|Kasta':'');if(el.prompt.dataset.t!==t){el.prompt.dataset.t=t;el.prompt.innerHTML='<span><kbd>E</kbd> </span>'+(mål.kast?'<span><kbd>F</kbd> Kasta</span>':'');el.prompt.firstChild.append(mål.t)}}
  vis(el.touch,touchLäge&&!meny&&läge!=='titel'&&läge!=='film');if(touchLäge){vis(el.tE,!!p||läge==='fordon'||läge==='lina');const t=läge==='fordon'?'Kliv ur':läge==='lina'?'Släpp':mål?.t||'';if(el.tE.textContent!==t)el.tE.textContent=t;vis(el.tF,!!sp.bär||läge==='fordon');el.tF.textContent=läge==='fordon'?'Tuta':'Kasta';const h=läge==='kubb'?'Kasta':läge==='fordon'?'Broms':'Hoppa';if(el.tH.textContent!==h)el.tH.textContent=h;vis(el.tX,läge==='gå'&&!sp.bär)}
  vis(el.avbryt,!!jobb&&!meny);el.hud.classList.toggle('film',läge==='film');idéT-=dt;if(!jobb&&idéT<0&&läge!=='titel'&&läge!=='film'){idéT=.5;const n=antalKlart();let t='',f=null,ik='stång';if(!spara_.mål){f=folk.majlis.f;t='Prata med Maj-Lis på torget'}else if(n===6&&!spara_.fest){f=folk.majlis.f;t='Alla delar är hemma. Gå till Maj-Lis!'}else if(n<6){let m=1e9;for(const j of JOBB)if(!spara_.klart[j.id]){const q=folk[j.vem].f,d=dist(q.x,q.z,jag.x,jag.z);if(d<m){m=d;f=q;t=j.titel;ik=j.ikon}}}
    if(t&&dist(f.x,f.z,jag.x,jag.z)>5){mål_(t,{ikon:ik,extra:`${round(dist(f.x,f.z,jag.x,jag.z))} meter bort`})}else mål_(null)}}
function bild(ms){requestAnimationFrame(bild);if(!redo||document.hidden){förr=ms;return}const råms=ms-förr;förr=ms;mätFart(min(200,råms));let dt=min(.05,max(.001,råms/1000));bildruta(dt)}
function bildruta(dt){läsStyrning();
  if(storÖppen){if(just('M')||just('Esc')||just('E'))visaStor(false);nytt.clear();rita(.0001);return}
  if(meny)menyTangent();else if(läge!=='titel'){if(just('M')){visaStor(true);nytt.clear();return}if(just('Esc')){pausmeny();nytt.clear();return}if(just('N')){musikPå=!musikPå;if(mus)mus.gain.value=musikPå?MUSV:0;säg(musikPå?'Musiken är på':'Musiken är av',1.6)}if(just('R')&&läge==='gå'&&(sp.påBänk||jag.y<-3)){tillbaka()}}
  if(meny!=='paus'){const n=dt>.023?2:1;for(let i=0;i<n;i++){simulera(dt/n);nytt.clear();inp.kast=false}}
  if(läge==='kubb')inp.kdx=inp.kdy=0;rita(meny==='paus'?.0001:dt);skärm(dt);uppdateraLjud(dt)}

async function starta(){
  const steg=async(t,p)=>{el.laddtext.textContent=t;el.laddbar.style.width=p+'%';await new Promise(r=>setTimeout(r,0))};
  try{rend=new THREE.WebGLRenderer({canvas:duk,antialias:true,powerPreference:'high-performance'})}catch(e){el.laddtext.textContent='Webbläsaren kunde inte starta 3D-grafiken. Prova en annan webbläsare eller slå på maskinvaruacceleration.';return}
  rend.toneMapping=THREE.NeutralToneMapping??THREE.ACESFilmicToneMapping;rend.toneMappingExposure=.86;rend.shadowMap.enabled=true;rend.shadowMap.type=THREE.PCFSoftShadowMap;
  scen=new THREE.Scene();scen.fog=new THREE.Fog('#e6dabf',150,1000);kamera=new THREE.PerspectiveCamera(55,1,.25,2400);kamera.position.set(0,40,-80);
  uni.uGrain.value=ådring();uni.uJag.value=new THREE.Vector4(.5,.5,1,1);trä=träMaterial();träG=träMaterial({},{key:'G',genom:true});ladda();
  await steg('Hyvlar till marken',8);byggHöjd();bakaFält();
  sol=new THREE.DirectionalLight('#fff0d6',3);sol.castShadow=true;sol.shadow.mapSize.set(2048,2048);const sc=sol.shadow.camera;sc.left=sc.bottom=-62;sc.right=sc.top=62;sc.near=20;sc.far=330;sol.shadow.bias=-.0004;sol.shadow.normalBias=.06;scen.add(sol,sol.target);himmel=new THREE.HemisphereLight('#dcebf2','#b8925f',1.2);scen.add(himmel);scen.environment=miljö();
  await document.fonts?.load?.('800 40px Skylt').catch(()=>{});
  await steg('Spikar ihop husen',26);hus.forEach(byggHus);byggSpecial(scen);
  await steg('Reser vattentornet',44);byggTorn();byggVatten();byggSmått();byggFlaggor(scen);byggBokstäver();byggRäls(B);
  for(const r of rabatter){const b=B(r[0],r[1]),y=markH(r[0],r[1]);b.svarv(r[0],y-.1,r[1],[[1.7,0],[1.75,.3],[1.5,.34],[0,.42]],['#b3aa9a','#b3aa9a','#6b4a30'],{seg:16});for(let i=0;i<26;i++){const a=i*2.4,q=sqrt(i/26)*1.35;b.boll(r[0]+sin(a)*q,y+.46+(i%3)*.07,r[1]+cos(a)*q,.17,['#d2422f','#e58fa0','#5f9a4d','#f0c53a'][i%4],{seg:6,ring:4})}}
  await steg('Planterar skogen',58);planteraTräd(scen);byggGräs(scen);
  await steg('Häller i sjön',72);uni.uSdf.value=null;sdfTextur();byggMark(scen);byggSjö(scen);byggRum(scen);
  for(const b of bitar.values()){const m=b.mesh=new THREE.Mesh(b.geo(),träG);m.castShadow=m.receiveShadow=true;m.matrixAutoUpdate=false;scen.add(m)}
  {const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(skyltar.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(skyltar.n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(skyltar.u,2));g.setIndex(skyltar.i);const t=new THREE.CanvasTexture(skyltar.c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;const m=skyltar.mesh=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:t,roughness:.6}));m.receiveShadow=true;m.frustumCulled=false;scen.add(m)}
  await steg('Svarvar invånarna',86);skapaFigurdelar(scen);skapaFlis(scen);skapaMynt(scen);skapaKottar(scen);byggNät();
  jag=new Figur({färg:spara_.tröja,byx:'#36566e',trä:TRÄSLAG[1],hår:'kort',hårC:'#6b4327',hatt:spara_.hatt});jag.x=0;jag.z=28;jag.y=MARK;
  byggTåg(scen);byggJobbsaker(scen);strösaker();byggFolk();byggÄlg(scen);byggStång(scen);
  fordon.push(new Fordon(scen,'epa',99.6,17,PI,{färg:spara_.epa}),new Fordon(scen,'flak',-15.4,-3.4,-PI/2),new Fordon(scen,'klippare',-91,-130,PI/2),new Fordon(scen,'traktor',-133,88,-PI/2),new Fordon(scen,'eka',25.4,-55,.2),new Fordon(scen,'eka',77.2,-73,2.6),new Fordon(scen,'flak',68,-39.6,-PI/2));
  skapaSakdelar(scen);byggPölar();läggKottar();läggMynt();byggSvävare();ritaKarta();
  await steg('Lackar',96);visaPengar();visaDelar();kopplaPekare();storlek();addEventListener('resize',storlek);new ResizeObserver(storlek).observe(document.documentElement);if(touchLäge)kval=2;sättKval();
  simulera(.016);rita(.016);redo=true;await steg('Klart',100);document.body.classList.add('redo');if(antalKlart()||spara_.spån)el.spela.textContent='Fortsätt spela';el.spela.disabled=false}
function spela(){if(!redo||läge!=='titel')return;startaLjud();ljud('start');musVill=!touchLäge&&matchMedia('(pointer:fine)').matches;tona(()=>{läge='gå';vis(el.titel,false);vis(el.hud,true);storlek();vis(el.touch,touchLäge);ställ(-2,-3.4,0);dygn=.14;kam.cd=7;mätT=mätN=0;if(!spara_.mål)säg(touchLäge?'Vänster tumme styr. Dra till höger för att titta runt.':'Gå med W A S D, spring med Skift, hoppa med mellanslag.',7);el.spela.blur();fångaMus()})}
el.spela.onclick=spela;addEventListener('keydown',e=>{if(e.code==='Enter'&&läge==='titel'&&redo){e.preventDefault();spela()}});el.titelhjälp.innerHTML=hjälpHTML();if(matchMedia('(pointer:coarse)').matches)touchPå();requestAnimationFrame(bild);
addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend?.():ac.resume?.()});
for(const n of['pointerup','keydown'])addEventListener(n,()=>{if(ac&&ac.state!=='running')ac.resume?.()}); // telefoner släpper ibland inte på ljudet förrän man rör skärmen igen
starta().catch(e=>{console.error(e);el.laddtext.textContent='Något gick snett när staden skulle byggas. Ladda om sidan och prova igen.'});
