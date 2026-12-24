// Startar den färdiga sidan som på en telefon och på en dator, och prövar det man gör första minuten.
//   node start.mjs            skriver vad som hände, och vilka fel som kom
import {öppna} from './prov.mjs';
const bild=process.env.BILDER; // mapp för skärmbilder, om man vill titta
const hak={top:0,right:59,bottom:21,left:59,topMax:59,rightMax:59,bottomMax:34,leftMax:59};
const FALL={telefon:{w:390,h:700,pek:true},liggande:{w:844,h:340,pek:true,hak},liten:{w:667,h:320,pek:true},dator:{w:1200,h:720}};
let nej=0;const kolla=(s,ok,x='')=>{if(!ok)nej++;console.log(ok?'  ok  ':'  FEL ',s,x)};
for(const[namn,o]of Object.entries(FALL)){console.log(namn);
  const{b,cx,pg,fel,hämtat}=await öppna({...o,fil:'spankoping/index.html'}),foto=n=>bild&&pg.screenshot({path:`${bild}/${namn}_${n}.png`});
  const syns=s=>pg.evaluate(s=>{const e=document.querySelector(s);if(!e||e.hidden)return null;const r=e.getBoundingClientRect();return r.width?[r.left,r.top,innerWidth-r.right,innerHeight-r.bottom].map(Math.round):null},s);
  const inne=async(s,h=[0,0,0,0])=>{const r=await syns(s);kolla(s+' får plats',r&&r.every((v,i)=>v>=h[i]),JSON.stringify(r))};
  const kant=o.hak?[hak.left,hak.top,hak.right,hak.bottom]:[0,0,0,0];
  kolla('3D-biblioteket kommer från samma sida',hämtat.includes('/spankoping/three.module.min.js'));kolla('hem.js laddad',hämtat.includes('/hem.js')&&await pg.evaluate(()=>window.__hemknapp===true));
  await pg.waitForTimeout(700);await foto('titel');await inne('#titel .ruta',kant);await inne('#titel a',kant);
  const tryck=async s=>o.pek?pg.tap(s):pg.click(s);
  await tryck('#spela');await pg.waitForFunction(()=>!document.getElementById('hud').hidden,null,{timeout:20000});await pg.waitForTimeout(1500);await foto('start');
  for(const s of['#pengar','#kartruta','#pausknapp',...(o.pek?['#tH','#tX']:[])])await inne(s,kant);
  if(o.pek){const k=await Promise.all(['#pausknapp','#tH','#tX','#plats','#kartruta'].map(s=>pg.evaluate(s=>{const r=document.querySelector(s).getBoundingClientRect();return[s,r.left,r.top,r.right,r.bottom]},s))),krock=[];k.forEach((a,i)=>k.slice(i+1).forEach(b=>{if(a[1]<b[3]-1&&b[1]<a[3]-1&&a[2]<b[4]-1&&b[2]<a[4]-1)krock.push(a[0]+' på '+b[0])}));kolla('knapparna ligger fritt',!krock.length,krock.join(', '))}
  if(o.pek){const c=await cx.newCDPSession(pg),T=(type,x,y)=>c.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y,id:1}]});const x=o.hak?120:90,y=o.h-130;
    await T('touchStart',x,y);await T('touchMove',x,y-50);await pg.waitForTimeout(500);const r=await pg.evaluate(()=>{const e=document.getElementById('spak').getBoundingClientRect();return[Math.round(e.left+e.width/2),Math.round(e.top+e.height/2)]});kolla('spaken hamnar under tummen',Math.abs(r[0]-x)<2&&Math.abs(r[1]-y)<2,JSON.stringify([r,[x,y]]));await pg.waitForTimeout(1200);await foto('spak');await T('touchEnd')}
  else{await pg.keyboard.down('KeyW');await pg.waitForTimeout(1500);await pg.keyboard.up('KeyW')}
  await pg.waitForTimeout(300);if(o.pek)await tryck('#pausknapp');else{await pg.keyboard.press('Escape');await pg.waitForTimeout(400);if(!await syns('#meny'))await pg.keyboard.press('Escape')}
  await pg.waitForTimeout(400);await foto('paus');kolla('pausmenyn är öppen',!!await syns('#meny'));await inne('#meny [data-a=ok]',kant);const l=await pg.$('#meny a');kolla('länk till alla spel i pausen',await l?.getAttribute('href')==='https://jmai80.github.io/');
  await l?.scrollIntoViewIfNeeded();await l?.click();await pg.waitForFunction(()=>document.querySelector('.bento'),null,{timeout:15000}).then(()=>kolla('kommer till startsidan',true),()=>kolla('kommer till startsidan',false,pg.url()));
  const egna=fel.filter(f=>!/WrongDocument|pointer lock/i.test(f));kolla('inga fel i webbläsaren',!egna.length,egna.join(' | ').slice(0,400));await b.close()}
console.log(nej?nej+' saker att rätta':'allt gick bra');process.exit(nej?1:0);
