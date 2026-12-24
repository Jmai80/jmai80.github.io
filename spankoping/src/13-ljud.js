/* ---------- Ljud och musik, allt syntat på plats ---------- */
const MUSV=.55;
let ac=null,ut,sfx,mus,brusB,ljudPå=true,musikPå=true,musL=0;
const senast={};
function startaLjud(){if(ac){ac.resume?.();return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;try{ac=new A()}catch(e){return}
  const k=ac.createDynamicsCompressor();k.threshold.value=-14;k.ratio.value=5;ut=ac.createGain();ut.gain.value=ljudPå?.9:0;ut.connect(k);k.connect(ac.destination);sfx=ac.createGain();sfx.gain.value=.62;sfx.connect(ut);mus=ac.createGain();mus.gain.value=musikPå?MUSV:0;
  // lite rum åt musiken
  const d=ac.createDelay(.5),f=ac.createGain(),l=ac.createBiquadFilter();d.delayTime.value=.19;f.gain.value=.26;l.type='lowpass';l.frequency.value=1900;mus.connect(ut);mus.connect(d);d.connect(l);l.connect(f);f.connect(d);f.connect(ut);
  brusB=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const q=brusB.getChannelData(0);for(let i=0;i<q.length;i++)q[i]=Math.random()*2-1;
  motorer();setInterval(spelman,90)}
const env=(g,t,v,a,d)=>{g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(max(.0002,v),t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)};
function ton(t,f0,f1,d,v,typ='sine',o=sfx,a=.004){const s=ac.createOscillator(),g=ac.createGain();s.type=typ;s.frequency.setValueAtTime(f0,t);if(f1!==f0)s.frequency.exponentialRampToValueAtTime(max(20,f1),t+d);env(g,t,v,a,d);s.connect(g);g.connect(o);s.start(t);s.stop(t+a+d+.05)}
function brus(t,d,v,typ,f0,f1,q=1,o=sfx,a=.003){const s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=brusB;s.loop=true;b.type=typ;b.Q.value=q;b.frequency.setValueAtTime(f0,t);b.frequency.exponentialRampToValueAtTime(max(30,f1),t+d);env(g,t,v,a,d);s.connect(b);b.connect(g);g.connect(o);s.start(t,Math.random());s.stop(t+a+d+.05)}
// träklang: två partialer och ett klick
const trä_=(t,f,v,o=sfx,d=.09)=>{ton(t,f,f*.97,d,v,'sine',o,.001);ton(t,f*2.76,f*2.7,d*.45,v*.45,'sine',o,.001);brus(t,.012,v*.7,'highpass',2200,2200,.7,o,.001)};
const LJUD={
  steg:(t,k,o)=>trä_(t,R(520,640),.13*k,o,.05),gräs:(t,k,o)=>brus(t,.06,.1*k,'bandpass',R(1800,2600),1200,1,o),hopp:(t,k,o)=>{ton(t,260,520,.13,.16,'triangle',o);trä_(t,430,.12,o)},land:(t,k,o)=>{trä_(t,300,.35*k,o,.1);brus(t,.08,.2*k,'lowpass',700,200,1,o)},duns:(t,k,o)=>{trä_(t,210,.6*k,o,.15);trä_(t+.07,330,.3*k,o);trä_(t+.13,280,.2*k,o);brus(t,.13,.35*k,'lowpass',500,120,1,o)},
  studs:(t,k,o)=>{ton(t,150,470,.22,.4,'sine',o);ton(t+.02,300,900,.16,.1,'triangle',o)},res:(t,k,o)=>{trä_(t,480,.2,o);trä_(t+.09,620,.2,o)},lyft:(t,k,o)=>ton(t,330,560,.09,.14,'triangle',o),ner:(t,k,o)=>trä_(t,360,.2,o),kast:(t,k,o)=>brus(t,.18,.26,'bandpass',700,2400,1.4,o,.03),
  plask:(t,k,o)=>{brus(t,.5*k+.12,.45*k,'bandpass',1500,380,.7,o,.01);ton(t+.05,420,130,.18,.14*k,'sine',o);for(let i=0;i<3;i++)ton(t+.16+i*.07,R(500,900),R(900,1500),.05,.06*k,'sine',o)},lina:(t,k,o)=>brus(t,1.2,.2,'bandpass',900,3000,6,o,.2),krock:(t,k,o)=>{brus(t,.16,.5*k,'lowpass',1500,200,1,o);trä_(t,160,.6*k,o,.18);trä_(t+.03,390,.3*k,o)},sladd:(t,k,o)=>brus(t,.22,.12*k,'bandpass',1500,1100,5,o,.03),dörr:(t,k,o)=>{trä_(t,250,.3,o);trä_(t+.07,180,.35,o)},
  kras:(t,k,o)=>{for(let i=0;i<7;i++)trä_(t+i*.028+R(0,.02),R(260,900),.32,o,.07);brus(t,.25,.4,'bandpass',2200,700,.8,o)},plopp:(t,k,o)=>{ton(t,380,820,.08,.25,'sine',o);ton(t+.07,700,1200,.07,.14,'sine',o)},mynt:(t,k,o)=>{const f=[988,1109,1319,1480][floor(R(0,4))];trä_(t,f,.17,o,.1);trä_(t+.055,f*1.5,.15,o,.13)},kassa:(t,k,o)=>{[784,988,1319].forEach((f,i)=>trä_(t+i*.06,f,.2,o,.16))},kotte:(t,k,o)=>{[659,831,988,1319,1661].forEach((f,i)=>{trä_(t+i*.075,f,.25,o,.3);ton(t+i*.075,f*2,f*2,.35,.05,'sine',o)})},
  ding:(t,k,o)=>trä_(t,600*(1+k*.8),.32,o,.22),pip:(t,k,o)=>trä_(t,660,.4,o,.18),start:(t,k,o)=>{trä_(t,880,.4,o,.3);trä_(t+.1,1320,.35,o,.4)},port:(t,k,o)=>{trä_(t,500+k*500,.35,o,.2);trä_(t+.08,750+k*750,.3,o,.25)},tick:(t,k,o)=>trä_(t,1250,.22,o,.03),seger:(t,k,o)=>{[[0,587],[.12,740],[.24,880],[.42,784],[.54,880],[.66,1175]].forEach(([d,f])=>{trä_(t+d,f,.34,o,.32);ton(t+d,f/2,f/2,.3,.1,'triangle',o)})},förlust:(t,k,o)=>{[[0,440],[.17,415],[.34,370],[.55,294]].forEach(([d,f])=>{trä_(t+d,f,.3,o,.26);ton(t+d,f/2,f/2*.98,.26,.1,'triangle',o)})},
  tut_epa:(t,k,o)=>{for(const f of[392,494,587])ton(t,f,f,.55,.11,'sawtooth',o,.02)},tut_flak:(t,k,o)=>{ton(t,520,500,.22,.16,'square',o,.01);ton(t+.26,520,500,.2,.16,'square',o,.01)},tut_klippare:(t,k,o)=>ton(t,700,640,.2,.16,'square',o,.01),tut_traktor:(t,k,o)=>{ton(t,196,190,.6,.26,'sawtooth',o,.03);ton(t,247,240,.6,.18,'sawtooth',o,.03)},tut_eka:(t,k,o)=>trä_(t,300,.3,o),
  dörrpip:(t,k,o)=>{for(let i=0;i<6;i++)ton(t+i*.19,i%2?880:1046,i%2?880:1046,.1,.1,'square',o,.005)},vissla:(t,k,o)=>{for(const f of[466,587])ton(t,f*.97,f,.75,.17,'sawtooth',o,.05);brus(t,.7,.12,'bandpass',1300,1300,3,o,.05)},pys:(t,k,o)=>brus(t,.8,.24,'highpass',2400,1200,.6,o,.02),bom:(t,k,o)=>{ton(t,1180,1180,.34,.13,'sine',o,.002);ton(t,2830,2830,.16,.05,'sine',o,.002)},
  älg:(t,k,o)=>{const s=ac.createOscillator(),b=ac.createBiquadFilter(),g=ac.createGain();s.type='sawtooth';s.frequency.setValueAtTime(130,t);s.frequency.linearRampToValueAtTime(185,t+.2);s.frequency.linearRampToValueAtTime(105,t+.85);b.type='bandpass';b.Q.value=3;b.frequency.setValueAtTime(380,t);b.frequency.linearRampToValueAtTime(760,t+.3);b.frequency.linearRampToValueAtTime(330,t+.85);env(g,t,.75,.07,.8);s.connect(b);b.connect(g);g.connect(o);s.start(t);s.stop(t+1)},
  jubel:(t,k,o)=>{brus(t,1.5,.3,'bandpass',900,1300,.8,o,.2);LJUD.seger(t+.1,1,o)},klocka:(t,k,o)=>{for(const[m,v,d]of[[1,.34,3],[2.02,.2,2.2],[2.9,.14,1.4],[4.1,.08,.9]])ton(t,220*m,220*m,d,v,'sine',o,.004)},fågel:(t,k,o)=>{const f=R(2300,3300);for(let i=0;i<floor(R(2,5));i++)ton(t+i*R(.09,.14),f*R(.9,1.15),f*R(.95,1.35),.07,.028,'sine',o,.012)},bubbel:(t,k,o)=>{for(let i=0;i<3;i++)trä_(t+i*.055,R(500,820),.07,o,.04)},menyklick:(t,k,o)=>trä_(t,740,.22,o,.06),
};
const TÄTT={steg:.05,gräs:.05,mynt:.04,krock:.09,duns:.08,sladd:.12,bubbel:.12,plask:.08};
function ut3(x,y,z){if(x===undefined||!lyss)return{g:sfx,v:1};const dx=x-lyss.x,dz=z-lyss.z,d=hypot(dx,(y||0)-lyss.y,dz),v=1/(1+max(0,d-7)*.085+max(0,d-40)*.12);if(v<.025)return null;const g=ac.createGain();g.gain.value=v;if(ac.createStereoPanner){const p=ac.createStereoPanner(),q=wrap(atan2(dx,dz)-kam.yaw);p.pan.value=clamp(-sin(q)*min(1,d/12)*.75,-1,1);g.connect(p);p.connect(sfx)}else g.connect(sfx);return{g,v}}
let lyss=null;
function ljud(n,x,y,z,k=1){if(!ac||!ljudPå||!LJUD[n]||ac.state!=='running')return;const t=ac.currentTime;if(t-(senast[n]||-9)<(TÄTT[n]||.03))return;const o=ut3(x,y,z);if(!o)return;senast[n]=t;LJUD[n](t+.001,k,o.g)}
function klonk(x,y,z,m,v,kl){if(!ac||!ljudPå||ac.state!=='running')return;const t=ac.currentTime;if(t-(senast.klonk||-9)<.028)return;const o=ut3(x,y,z);if(!o)return;senast.klonk=t;const k=clamp((v-1.5)/11,.05,1);
  if(kl===3){brus(t,.06,.35*k,'lowpass',900,200,1,o.g);ton(t,190,120,.08,.25*k,'sine',o.g)}else if(kl===2){ton(t,1240,1230,.28,.13*k,'sine',o.g,.001);ton(t,2950,2940,.18,.06*k,'sine',o.g,.001);trä_(t,500,.12*k,o.g)}else trä_(t,clamp(1150/m**.42,130,900)*R(.93,1.07),.5*k,o.g,.05+m*.0014)}

/* Motorer och tågets dån ligger på hela tiden och styrs med volymen */
let mo=null;
function motorer(){const o1=ac.createOscillator(),o2=ac.createOscillator(),f=ac.createBiquadFilter(),g=ac.createGain();o1.type='sawtooth';o2.type='square';f.type='lowpass';f.frequency.value=420;g.gain.value=0;o1.connect(f);o2.connect(f);f.connect(g);g.connect(sfx);o1.start();o2.start();
  const b=ac.createBufferSource(),bf=ac.createBiquadFilter(),bg=ac.createGain();b.buffer=brusB;b.loop=true;bf.type='lowpass';bf.frequency.value=260;bg.gain.value=0;b.connect(bf);bf.connect(bg);bg.connect(sfx);b.start();
  const v=ac.createBufferSource(),vf=ac.createBiquadFilter(),vg=ac.createGain();v.buffer=brusB;v.loop=true;vf.type='bandpass';vf.frequency.value=520;vf.Q.value=.5;vg.gain.value=.012;v.connect(vf);vf.connect(vg);vg.connect(ut);v.start();mo={o1,o2,f,g,bf,bg,vf,vg,skarv:0}}
function uppdateraLjud(dt){if(!mo||ac.state!=='running')return;const t=ac.currentTime,F=åker,m=F&&F.T.motor;const på=m&&!pausad;const v=F?abs(F.vf):0;const f=på?m[0]*(1+v/F.T.v*1.5+(F.gas?.22:0)+(F.mark?0:.35)):40;mo.o1.frequency.setTargetAtTime(f,t,.05);mo.o2.frequency.setTargetAtTime(f*.5,t,.05);mo.f.frequency.setTargetAtTime(260+v*46+(F&&F.gas?260:0),t,.06);mo.g.gain.setTargetAtTime(på?.085*m[1]+(F.gas?.045:0):0,t,.08);
  const vg=tåg.vagnar[1];if(vg){const d=dist(vg.k.x,vg.k.z,jag.x,jag.z),k=clamp(1-d/85,0,1);mo.bg.gain.setTargetAtTime(k*k*min(1,tåg.v/12)*.75,t,.1);mo.bf.frequency.setTargetAtTime(120+tåg.v*16,t,.1);mo.skarv+=tåg.v*dt;if(mo.skarv>12&&k>.05){mo.skarv=0;ljud('land',vg.k.x,1.5,vg.k.z,.5)}}
  const lf=!sp.mark&&läge==='gå'?clamp(-sp.vy/20,0,1):läge==='lina'?.7:v>10?.3:0;mo.vg.gain.setTargetAtTime(.011+lf*.12,t,.15);mo.vf.frequency.setTargetAtTime(480+lf*700,t,.15);
  if(Math.random()<dt*.16&&dygn<.72)ljud('fågel',jag.x+R(-25,25),6,jag.z+R(-25,25))}

/* Musiken: en egen liten trätakt i tretakt (e-dorisk), spelad på marimba, nyckelharpa och bas.
   [tonsteg, längd i åttondelar], null är paus */
const VISA={
  A:[[0,2],[4,1],[3,1],[2,1],[1,1], [2,3],[0,1],[-1,2], [1,2],[3,1],[2,1],[1,1],[-1,1], [0,4],[2,2], [4,2],[6,1],[5,1],[4,1],[3,1], [4,3],[2,1],[1,2], [3,1],[2,1],[1,1],[0,1],[-1,1],[1,1], [0,5],[null,1]],
  B:[[7,1],[6,1],[4,2],[6,2], [5,1],[4,1],[3,2],[5,2], [4,1],[3,1],[2,2],[4,1],[2,1], [1,3],[2,1],[3,2], [7,1],[8,1],[7,1],[6,1],[4,2], [5,2],[3,1],[4,1],[5,2], [4,1],[2,1],[1,1],[3,1],[2,1],[-1,1], [0,5],[null,1]]};
const ACK={A:[0,2,-1,0,0,2,-1,0],B:[0,3,2,-1,0,3,-1,0]},DOR=[0,2,3,5,7,9,10],hz=(n,o=0)=>{const q=floor(n/7),s=((n%7)+7)%7;return 329.63*2**((DOR[s]+12*(q+o))/12)};
let mt=0,mk=null,mfas=0;
function musikLäge(n){musL=n;mk=null;mt=0}
const marimba=(t,f,v)=>{ton(t,f,f,.42,v,'sine',mus,.002);ton(t,f*3.98,f*3.98,.09,v*.32,'sine',mus,.001)};
const harpa=(t,f,d,v)=>{const s=ac.createOscillator(),s2=ac.createOscillator(),l=ac.createOscillator(),lg=ac.createGain(),b=ac.createBiquadFilter(),g=ac.createGain();s.type=s2.type='sawtooth';s.frequency.value=f;s2.frequency.value=f*1.004;l.frequency.value=5.6;lg.gain.value=f*.006;l.connect(lg);lg.connect(s.frequency);b.type='lowpass';b.frequency.value=1500;b.Q.value=.8;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.05);g.gain.setValueAtTime(v,t+d*.75);g.gain.linearRampToValueAtTime(.0001,t+d);s.connect(b);s2.connect(b);b.connect(g);g.connect(mus);for(const q of[s,s2,l]){q.start(t);q.stop(t+d+.05)}};
function spelman(){if(!ac||ac.state!=='running'||!musikPå||!ljudPå||document.hidden){mk=null;return}const nu=ac.currentTime,e=[.31,.215,.25][musL];
  if(!mk||mt<nu-.5){mk={del:'A',i:0,varv:mfas++,takt:0};mt=nu+.15}
  while(mt<nu+.35){const k=mk,L=VISA[k.del];
    // en hel del i taget, not för not
    let t=mt,pos=0;const full=musL===2,job=musL===1,vv=k.varv%4,tyst=musL===0&&vv===3;
    if(!tyst)for(const[n,l]of L){if(n!==null){const o=musL===0&&vv===1?-1:0;marimba(t,hz(n,o),full?.2:.15);if((full||vv===2)&&l>=1)harpa(t,hz(n,full?0:-1),l*e*.96,full?.05:.034);if(job&&l>=2)marimba(t+e,hz(n+2,o),.05)}t+=l*e}
    ACK[k.del].forEach((r,b)=>{const t0=mt+b*6*e;const bas=(q,n,v)=>ton(t0+q*e,hz(n,-2),hz(n,-2),.5,v,'triangle',mus,.006);bas(0,r,.24);if(!tyst||b%2===0){bas(2,r+4,.13);bas(4,r+2,.13)}for(const q of[2,4]){marimba(t0+q*e,hz(r+2,-1),.045);marimba(t0+q*e,hz(r+4,-1),.045)}
      if(job||full)for(let q=0;q<6;q++)trä_(t0+q*e,q?q%2?1500:1100:700,q%2?.025:q?.05:.09,mus,.03);if(full)for(const q of[2,4])brus(t0+q*e,.05,.16,'bandpass',1500,1500,1.2,mus)});
    mt+=48*e;k.takt++;if(k.takt%2===0){k.del=k.del==='A'?'B':'A';if(k.del==='A'){k.varv=mfas++;if(musL===0)mt+=e*6*2}}}
}
