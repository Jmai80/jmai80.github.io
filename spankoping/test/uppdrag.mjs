// Går igenom hela berättelsen med bara E-knappen: Maj-Lis, de sex uppdragen och festen.
// Uppdragen startas på riktigt men godkänns direkt, de spelas inte.
//   python3 ../bygg.py --prov && node uppdrag.mjs
import {öppna} from './prov.mjs';
const{b,pg,fel}=await öppna({w:1000,h:600});let nej=0;const kolla=(s,ok,x='')=>{if(!ok)nej++;console.log(ok?'  ok  ':'  FEL ',s,x)};
const E=(f,a)=>pg.evaluate(f,a),tryckE=async(n=1)=>{for(let i=0;i<n;i++)await E(()=>{S.tryck('E');S.film(1);S.släpp('E');S.film(5)})};
const ställVid=k=>E(k=>{const f=S.folk[k].f,r=f.rikt;S.ställ(f.x+Math.sin(r)*1.5,f.z+Math.cos(r)*1.5,r+Math.PI);S.jag.y=S.golv(S.jag.x,S.jag.z,f.y+.3,.5);S.film(12);return document.getElementById('prompt').innerText},k);
await E(()=>{S.stopp();S.spela()});await pg.waitForFunction(()=>S.läge==='gå',null,{polling:50,timeout:20000});await pg.waitForTimeout(300);
kolla('man kan prata med Maj-Lis',(await ställVid('majlis')).includes('Maj-Lis'));await tryckE(4);kolla('hon ger första målet',await E(()=>!S.meny&&S.spara_.mål>0));
for(const k of['gunvor','kent','algot','siv','ronja','ingvar']){await ställVid(k);await tryckE(3);const id=await pg.waitForFunction(()=>S.jobb?.def.id,null,{polling:50,timeout:8000}).then(h=>h.jsonValue(),()=>null);await pg.waitForTimeout(200);await E(()=>S.film(30));if(!id){kolla(k+' har ett uppdrag som går att klara',false,'inget uppdrag startade');continue}await E(()=>{S.slutJobb(true,50,2,'Prov.')});await pg.waitForTimeout(1050);await tryckE();
  kolla(k+' har ett uppdrag som går att klara',await E(id=>!!id&&!!S.spara_.klart[id]&&!S.meny,id),id);await E(()=>{if(S.åker)S.klivUr(true)})}
await ställVid('majlis');await tryckE(3);await pg.waitForFunction(()=>S.läge==='film',null,{polling:50,timeout:8000}).catch(()=>{});await pg.waitForTimeout(200);await E(()=>S.film(1160));kolla('midsommarstången reses',await E(()=>S.spara_.fest===true&&S.läge==='gå'));
kolla('inga fel i webbläsaren',!fel.length,fel.join(' | ').slice(0,400));await b.close();console.log(nej?nej+' saker att rätta':'allt gick bra');process.exit(nej?1:0);
