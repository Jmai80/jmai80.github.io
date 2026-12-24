// Provbänk: startar spelet i en riktig webbläsare och låter ett litet skript styra det.
//   python3 ../bygg.py --prov && node start.mjs
// Playwright hämtas från PLAYWRIGHT och webbläsaren från CHROME om de ligger på annan plats.
import {createRequire} from 'module';import {fileURLToPath} from 'url';import fs from 'fs';import path from 'path';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT||'playwright');
const ROT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..');
const TYP={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.webmanifest':'application/manifest+json'};
export async function öppna({w=960,h=600,pek=false,dpr=1,fil='spankoping/test/prov.html',vänta=true,hak=null}={}){
  const b=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-background-networking','--disable-component-update','--no-first-run','--autoplay-policy=no-user-gesture-required']});
  const cx=await b.newContext({viewport:{width:w,height:h},hasTouch:pek,isMobile:pek,deviceScaleFactor:dpr}),pg=await cx.newPage(),fel=[],hämtat=[];
  pg.on('pageerror',e=>{fel.push(e.message);console.log('FEL',e.stack?.slice(0,900))});
  pg.on('console',m=>{if(['error','warning'].includes(m.type())&&!/GPU stall|useProgram|sigmaRadians|ERR_FAILED/.test(m.text())){fel.push(m.text());console.log('['+m.type()+']',m.text().slice(0,600))}});
  await pg.route('**/*',r=>{const u=new URL(r.request().url());if(['data:','blob:'].includes(u.protocol))return r.continue();
    if(!['spel.test','jmai80.github.io'].includes(u.hostname))return r.abort();
    let f=path.join(ROT,decodeURIComponent(u.pathname));if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,'index.html');hämtat.push(u.pathname);
    return fs.existsSync(f)?r.fulfill({path:f,contentType:TYP[path.extname(f)]||'application/octet-stream',headers:{'access-control-allow-origin':'*'}}):r.fulfill({status:404,body:''})});
  if(hak){const c=await cx.newCDPSession(pg);await c.send('Emulation.setSafeAreaInsetsOverride',{insets:hak})}
  const t=Date.now();await pg.goto('https://spel.test/'+fil);
  if(vänta){await pg.waitForFunction(()=>document.body.classList.contains('redo')||document.getElementById('laddtext').textContent.includes('snett'),null,{timeout:180000});console.log('laddat på',Date.now()-t,'ms')}
  return{b,cx,pg,fel,hämtat}}
