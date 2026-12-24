/* ---------- Hus och byggnader ---------- */
const bitar=new Map();
const B=(x,z)=>{const k=clamp(floor((x+W)/84),0,4)*10+clamp(floor((z+D)/72),0,4);let b=bitar.get(k);if(!b)bitar.set(k,b=new Bygg());return b};
const VIT='#f3eee2',STEN='#9d978a',GLAS='#2f4a5e',MÖRK='#3d3a3a';
const PAL={röd:'#9c3626',gul:'#e8b84c',vit:'#efe8d8',grå:'#a3aaa5',grön:'#6c9a78',rosa:'#df9d87',blå:'#6a94b0',ockra:'#cd8f3c'};
const TAK=['#a5533b','#8d4533','#50545b','#63503f'];

/* Skyltar: all text ligger i en gemensam bild */
const skyltar={c:document.createElement('canvas'),y:0,x:0,rad:0,p:[],n:[],u:[],i:[]};skyltar.c.width=1024;skyltar.c.height=1024;
const sg=skyltar.c.getContext('2d');
// Ritar en textskylt i läget (x,y,z) med vridning ry. h = höjd i meter
function skylt(x,y,z,ry,h,text,o={}){const px=o.px||64;sg.font=`800 ${px*.62}px Skylt,sans-serif`;let tw=sg.measureText(text).width;const w=min(1020,ceil(o.bred?o.bred*px/h:tw+px*.7));
  if(skyltar.x+w>1024){skyltar.x=0;skyltar.y+=skyltar.rad+2;skyltar.rad=0}const X=skyltar.x,Y=skyltar.y;skyltar.x+=w+2;skyltar.rad=max(skyltar.rad,px);
  sg.fillStyle=o.bg||'#1b5aa6';sg.fillRect(X,Y,w,px);if(o.ram!==0){sg.strokeStyle=o.fg||'#fff';sg.lineWidth=px*.05;sg.strokeRect(X+px*.07,Y+px*.07,w-px*.14,px-px*.14)}
  sg.fillStyle=o.fg||'#fff';sg.textAlign='center';sg.textBaseline='alphabetic';if(o.rita)o.rita(sg,X,Y,w,px);else sg.fillText(text,X+w/2,Y+px*.71,w-px*.3);
  const W2=w/px*h/2,s=sin(ry),c=cos(ry),k=skyltar.p.length/3,v=(a,b,u,t)=>{skyltar.p.push(x+c*a,y+b,z-s*a);skyltar.n.push(s,0,c);skyltar.u.push((X+u*w)/1024,1-(Y+t*px)/1024)};
  v(-W2,-h/2,0,1);v(W2,-h/2,1,1);v(W2,h/2,1,0);v(-W2,h/2,0,0);skyltar.i.push(k,k+1,k+2,k,k+2,k+3);return W2*2}
// Skylt på bräda, lagd på en vägg. b är byggsatsen i husets eget läge
function väggskylt(b,o,lx,ly,lz,lry,h,text,s={}){const c=cos(o.r),q=sin(o.r),wx=o.x+lx*c+lz*q,wz=o.z-lx*q+lz*c,ry=o.r+lry,d=.13;const w=skylt(wx+sin(ry)*d,ly+h/2,wz+cos(ry)*d,ry,h,text,s);b.push(lx,ly,lz,lry);b.box(0,-.08,0,w+.16,h+.16,.2,s.bg||'#1b5aa6');b.pop();return w}

const fönster=(b,x,y,z,ry,w=1.05,h=1.35,o={})=>{b.push(x,y,z,ry);b.box(0,-.16,0,w+.34,h+.32,.16,o.t||VIT,{f:.03});b.box(0,0,.06,w,h,.06,GLAS,{p:7,f:0});b.box(0,0,.09,.09,h,.05,o.t||VIT,{f:0});b.box(0,h*.62,.09,w,.08,.05,o.t||VIT,{f:0});
  if(o.blom){b.box(0,-.38,.2,w+.1,.26,.3,'#7a4a2c',{p:3,f:.02});for(let i=0;i<4;i++)b.boll((i-1.5)*w*.25,-.02,.2,.15,i%2?'#d2422f':'#e58fa0',{seg:6,ring:3})}b.pop()};
const dörr=(b,x,y,z,ry,col='#40606e',w=1.1,h=2.1)=>{b.push(x,y,z,ry);b.box(0,0,0,w+.36,h+.2,.18,VIT,{f:.03});b.box(0,0,.05,w,h,.14,col,{p:1,f:.02});b.boll(w*.36,h*.48,.17,.07,'#d9b65a',{seg:6,ring:3,p:10});b.box(0,-.5,.55,w+.7,.45,1,STEN,{f:.05});b.pop()};

// Sadeltak med vindskivor. Längs x, mitt i origo, vägglivet på y=0
function tak(b,w,d,rh,col,o={}){const ov=o.ov??.5,og=o.og??.42,t=.24,k=rh/(d/2),e=d/2+ov;b.push(0,0,0,PI/2);
  if(o.vägg)b.prisma([[-d/2,0],[d/2,0],[0,rh]],-w/2,w/2,o.vägg,{p:1,hoppa:[0,1,2]});
  for(const s of[1,-1]){const P=[[0,rh],[e,-ov*k],[e,-ov*k+t],[0,rh+t]].map(p=>s>0?p:[-p[0],p[1]]);const z=w/2+og,Q=s>0?P:P.slice().reverse();
    const[a,q,c,g]=P;const yt=(m,n,cl,pt)=>b.yta(s>0?[[m[0],m[1],z],[m[0],m[1],-z],[n[0],n[1],-z],[n[0],n[1],z]]:[[m[0],m[1],-z],[m[0],m[1],z],[n[0],n[1],z],[n[0],n[1],-z]],cl,pt);
    yt(c,g,col,o.p??2);yt(q,c,o.t||VIT,0);yt(a,q,'#8d6d4c',4);
    for(const u of[1,-1]){const z0=u*z,z1=u*(z+.12),V=[[0,rh-.1],[e+.05,-ov*k-.12],[e+.05,-ov*k+t+.07],[0,rh+t+.07]].map(p=>s>0?p:[-p[0],p[1]]);b.prisma(s>0?V:V.reverse(),min(z0,z1),max(z0,z1),o.t||VIT)}}
  b.pop()}
const skorsten=(b,x,y,z,h=1.7)=>{b.box(x,y,z,.95,h,.95,'#a4553c',{p:5,f:.03});b.box(x,y+h,z,1.15,.2,1.15,MÖRK,{f:.04})};
function grund(o,ut=.1){const c=cos(o.r),s=sin(o.r);let a=1e9,b=-1e9;for(const i of[-1,0,1])for(const j of[-1,0,1]){const lx=i*o.w/2,lz=j*o.d/2,h=markH(o.x+lx*c+lz*s,o.z-lx*s+lz*c);a=min(a,h);b=max(b,h)}return[a-.5,b+ut]}

function byggHus(o,i){const b=B(o.x,o.z),[lo,hi]=grund(o),col=PAL[o.färg],t=o.färg==='vit'?'#7d95a0':VIT,yb=hi+.35,{w,d,h}=o,rh=o.rh||d*.4,tk=TAK[o.färg==='röd'?0:(i*7+1)%4];
  o.y=yb;b.push(o.x,0,o.z,o.r);
  b.box(0,lo,0,w+.2,yb-lo,d+.2,STEN,{p:5,ao:.7});b.box(0,yb,0,w,h,d,col,{p:1,ao:.8,f:.02,öppen:true});
  for(const x of[-1,1])for(const z of[-1,1])b.box(x*w/2,yb,z*d/2,.34,h,.34,t,{ao:.85,f:.04});
  b.push(0,yb+h,0);tak(b,w,d,rh,tk,{vägg:col,t});b.pop();
  if(!o.butik||i%2)skorsten(b,w*(i%2?.24:-.24),yb+h+rh*.62,0);
  const vån=h>7?3:h>5?2:1,vh=h/vån,n=max(2,round(w/3.1));
  const rad=(z,ry,y,skip,bl)=>{for(let k=0;k<n;k++){if(k===skip)continue;fönster(b,(k-(n-1)/2)*(w-1.4)/n*(ry?-1:1),y,z,ry,1.05,1.35,{t,blom:bl&&(k+i)%2===0})}};
  const dp=n%2?(n-1)/2:(i%2?0:n-1);
  for(let v=0;v<vån;v++){const y=yb+v*vh+vh*.36;
    if(v===0){if(!o.butik){rad(d/2,0,y,dp,true);dörr(b,(dp-(n-1)/2)*(w-1.4)/n,yb+.05,d/2,0,['#3f6b5a','#7a3b2e','#36566e','#c9963c'][i%4])}
      else{const sw=(w-3.6)/2;for(const s of[-1,1]){b.box(s*(1.1+sw/2),yb+.55,d/2,sw+.3,2.15,.18,t);b.box(s*(1.1+sw/2),yb+.7,d/2+.07,sw,1.85,.1,GLAS,{p:7,f:0});b.box(s*(1.1+sw/2),yb+.7,d/2+.1,.09,1.85,.08,t,{f:0})}
        dörr(b,0,yb+.05,d/2,0,'#3f6b5a',1.2,2.2);
        // markis och skylt
        const mc=['#c23b2c','#2f7fb5','#3f7d5a','#d99a2b'][i%4];b.yta([[-w/2+.3,yb+2.55,d/2+1.35],[w/2-.3,yb+2.55,d/2+1.35],[w/2-.3,yb+3.1,d/2+.08],[-w/2+.3,yb+3.1,d/2+.08]],mc,8);b.yta([[-w/2+.3,yb+2.52,d/2+.08],[w/2-.3,yb+2.52,d/2+.08],[w/2-.3,yb+2.52,d/2+1.33],[-w/2+.3,yb+2.52,d/2+1.33]],mc,10);b.box(0,yb+2.33,d/2+1.33,w-.6,.24,.05,mc,{p:8,f:0});
        väggskylt(b,o,0,yb+3.2,d/2+.02,0,.78,o.butik,{bg:o.färg==='röd'?'#f3eee2':'#5a2c20',fg:o.färg==='röd'?'#5a2c20':'#f7edd8'})}}
    else rad(d/2,0,y,-1,o.butik);
    rad(-d/2,PI,y,-1);
    for(const s of[-1,1])fönster(b,s*w/2,y,i%3?0:-d*.2,s*PI/2,1.05,1.35,{t})}
  if(rh>2.9)for(const s of[-1,1])fönster(b,s*w/2,yb+h+.55,0,s*PI/2,.8,.95,{t});
  // veranda på en del villor
  if(!o.butik&&i%3===1&&h<5){const x=(dp-(n-1)/2)*(w-1.4)/n;for(const s of[-1,1])b.box(x+s*1.35,yb-.4,d/2+1.5,.2,3,.2,t,{f:.03});b.box(x,yb+2.55,d/2+.85,3.3,.16,2,t);b.push(x,yb+2.7,d/2+.85,PI/2);tak(b,1.9,3,.85,tk,{ov:.2,og:.15,vägg:t,t});b.pop()}
  b.pop();kloss(o.x,o.z,o.r,w/2+.1,d/2+.1,lo,yb+h);sadeltak(o.x,o.z,o.r,w/2+.4,d/2+.45,yb+h-.5,yb+h+.2,rh)}

/* Byggnaderna man känner igen */
const rör=[];     // saker som rör sig av sig själva: {m:Mesh, f:(m,t,dt)=>…}
function byggSpecial(scen){
  const S=special;let o,b;
  // Stationen
  o=S.station;b=B(o.x,o.z);let y=MARK+.35;b.push(o.x,0,o.z,o.r);b.box(0,.6,0,22.3,y-.6,7.3,STEN,{p:5});b.box(0,y,0,22,4.9,7,'#ecc25e',{p:1,ao:.82});b.box(0,y,0,8,7.4,7.7,'#ecc25e',{p:1,ao:.82});
  for(const x of[-11,11])for(const z of[-3.5,3.5])b.box(x,y,z,.36,4.9,.36,VIT);for(const x of[-4,4])for(const z of[-3.85,3.85])b.box(x,y,z,.36,7.4,.36,VIT);b.box(0,y+4.75,0,22.3,.24,7.3,VIT);
  b.push(0,y+4.95,0);tak(b,22,7,2.7,'#50545b',{vägg:'#ecc25e'});b.pop();b.push(0,y+7.4,0,PI/2);tak(b,7.7,8,3,'#50545b',{vägg:'#ecc25e'});b.pop();
  for(const s of[1,-1]){const z=s*3.5,r=s>0?0:PI;for(const x of[-8.8,-6,6,8.8]){fönster(b,x,y+1.2,z,r,1.3,1.9);}for(const x of[-2.4,2.4])fönster(b,x,y+4.7,s*3.85,r,1.2,1.6);dörr(b,0,y+.05,s*3.85,r,'#7a3b2e',1.9,2.6);fönster(b,-2.6,y+1.2,s*3.85,r,1,1.9);fönster(b,2.6,y+1.2,s*3.85,r,1,1.9);
    b.push(0,y+8.6,s*3.95,r);b.svarv(0,0,0,[[0,0],[.95,0],[.95,.12],[0,.12]],VIT,{seg:20,vrid:0});b.pop();väggskylt(b,o,0,y+3.35,s*3.9,r,.85,'Spånköping C')}
  b.pop();
  for(const s of[1,-1]){b.push(o.x,y+8.75,o.z+s*4,s>0?0:PI,PI/2);b.svarv(0,0,0,[[0,-.12],[.98,-.12],[.98,.1],[.84,.1],[.84,.06],[0,.06]],[MÖRK,MÖRK,MÖRK,MÖRK,VIT],{seg:22,p:10});for(let i=0;i<12;i++){b.push(sin(i/12*TAU)*.7,.06,cos(i/12*TAU)*.7,i/12*TAU);b.box(0,0,0,.07,.03,.17,MÖRK,{f:0,p:10});b.pop()}b.pop();
    for(const[l,br]of[[.42,.1],[.66,.07]]){const q=new Bygg();q.box(0,-.06,0,br,l+.06,.04,MÖRK,{f:0,p:10});const m=new THREE.Mesh(q.geo(),trä);m.position.set(o.x,y+8.75,o.z+s*(4.1+(l>.5?.03:0)));m.rotation.order='YXZ';m.rotation.y=s>0?0:PI;scen.add(m);rör.push({m,f:m=>{const d=new Date(),mi=d.getMinutes()+d.getSeconds()/60;m.rotation.z=-(l>.5?mi/60:(d.getHours()%12+mi/60)/12)*TAU}})}}
  kloss(o.x,o.z,0,11.1,3.6,0,y+4.9);sadeltak(o.x,o.z,0,11.4,4,y+4.5,y+5.1,2.7);kloss(o.x,o.z,0,4.1,3.95,0,y+7.4);sadeltak(o.x,o.z,0,4.4,4.2,y+7,y+7.6,3,false);
  // perrong med tak
  b=B(-15,-26);b.box(-15,.4,-26.2,74,1.4,3.8,'#c9bda6',{p:4,top:'#cdb68e',tp:4});b.box(-15,1.78,-27.95,74,.05,.3,VIT,{f:0,p:10});kloss(-15,-26.2,0,37,1.9,-2,1.8);
  for(let x=-34;x<=4;x+=6.3){b.cyl(x,1.8,-24.6,.11,4.4,'#3f6b5a',{seg:8});b.push(x,5.95,-24.6,0,0,0);b.box(0,0,-.5,.12,.12,2.4,'#3f6b5a',{f:0});b.pop();stolpe(x,-24.6,.13,1.8,6.2,{tunn:true})}b.box(-15,6.26,-24.9,40,.2,4.3,'#50545b',{p:2,top:'#50545b',tp:2});b.box(-15,6.08,-24.9,40.2,.2,4.5,VIT);kloss(-15,-24.9,0,20,2.15,6.05,6.46);
  for(const x of[-44,14])skylt(x,3.55,-25.9,0,.8,'Spånköping C');for(const x of[-44,14]){for(const s of[-1.6,1.6])b.cyl(x+s,1.8,-26,.07,2.1,MÖRK,{seg:6,p:10});b.box(x,3.1,-26,4.3,.9,.1,'#1b5aa6');skylt(x,3.55,-26.1,PI,.8,'Spånköping C')}
  // små perronger runt sjön
  for(const[x,n]of[[60,'Kyrkan'],[-100,'Slottet']]){b=B(x,-161);b.box(x,.4,-161.3,34,1.4,3.4,'#c9bda6',{p:4,top:'#cdb68e',tp:4});kloss(x,-161.3,0,17,1.7,-2,1.8);for(const s of[-1.6,1.6])b.cyl(x+10+s,1.8,-160.4,.07,2.1,MÖRK,{seg:6,p:10});b.box(x+10,3.1,-160.4,3.4,.9,.1,'#1b5aa6');skylt(x+10,3.55,-160.33,0,.8,n);skylt(x+10,3.55,-160.47,PI,.8,n);
    b.box(x-8,1.8,-160.4,4,2.4,1.6,'#9c3626',{p:1});b.push(x-8,4.2,-160.4);tak(b,4,1.6,.7,'#50545b',{ov:.25,og:.2,vägg:'#9c3626'});b.pop();kloss(x-8,-160.4,0,2,.8,1.8,5)}
  // Godsmagasinet
  o=S.magasin;b=B(o.x,o.z);y=MARK+.8;b.push(o.x,0,o.z);b.box(0,.6,0,20.4,y-.6,8.6,'#8a6f50',{p:4});b.box(0,y,0,20,4.2,6.6,'#9c3626',{p:1,ao:.8});for(const x of[-10,10])for(const z of[-3.3,3.3])b.box(x,y,z,.34,4.2,.34,VIT);b.push(0,y+4.2,0);tak(b,20,6.6,2.4,'#50545b',{ov:1.3,vägg:'#9c3626'});b.pop();
  for(const s of[1,-1])for(const x of[-6,0,6]){b.push(x,y+.05,s*3.32,s>0?0:PI);b.box(0,0,0,3,3,.18,VIT);b.box(0,.15,.05,2.7,2.7,.16,'#7d2a1d',{p:1});b.push(0,1.5,.15,0,0,.78);b.box(0,-1.75,0,.2,3.5,.06,VIT,{f:0});b.pop();b.pop()}väggskylt(b,o,0,y+3.3,3.3,0,.8,'Godsmagasin',{bg:'#f3eee2',fg:'#5a2c20'});b.pop();kloss(o.x,o.z,0,10.2,4.3,0,y);kloss(o.x,o.z,0,10,3.3,0,y+4.2);sadeltak(o.x,o.z,0,10.4,4.4,y+3.5,y+3.75,2.9);
  // Lokstallet
  o=S.lokstall;b=B(o.x,o.z);y=MARK+.1;b.push(o.x,0,o.z);b.box(0,.6,0,18,6.6,9,'#a4553c',{p:5,ao:.8});b.box(0,6.8,0,18.5,.5,9.5,'#50545b',{top:'#50545b',tp:2});for(const x of[-5.2,0,5.2]){b.push(x,y,4.52);b.box(0,0,0,4,4.6,.2,VIT);b.box(0,0,.05,3.6,4.3,.2,'#3f6b5a',{p:1});b.box(0,2.9,.13,3,.9,.12,GLAS,{p:7,f:0});b.pop();b.box(x,7.2,-1,1.4,1.2,1.4,MÖRK)}väggskylt(b,o,0,5.55,4.5,0,.9,'Lokstallet',{bg:'#5a2c20',fg:'#f7edd8'});b.pop();kloss(o.x,o.z,0,9.1,4.6,0,7.3);
  // Elektron: kommunhuset från 1960-talet, med en atom på taket
  o=S.elektron;b=B(o.x,o.z);y=MARK+.2;b.push(o.x,0,o.z,o.r);b.box(0,.6,0,15.4,.9,11.4,STEN);b.box(0,1.5,0,15,2.8,11,'#d8cdb4',{p:5,ao:.85});b.box(0,4.3,0,15.8,3.6,11.8,'#4f8f95',{p:1});b.box(0,7.9,0,16.2,.4,12.2,VIT);
  for(const[z,r,n,l]of[[5.9,0,6,15],[-5.9,PI,6,15],[7.9,PI/2,4,11],[-7.9,-PI/2,4,11]])for(let k=0;k<n;k++){const u=(k-(n-1)/2)*l/n;if(abs(z)<6)fönster(b,r?-u:u,5.2,z,r,1.6,1.7);else fönster(b,z,5.2,u,r,1.6,1.7)}
  b.box(0,1.6,5.55,9,2.4,.12,GLAS,{p:7,f:0});for(let k=-3;k<=3;k++)b.box(k*1.5,1.6,5.62,.12,2.4,.12,VIT,{f:0});b.box(0,3.95,6.7,6,.22,2.6,'#e8b84c');for(const s of[-2.6,2.6])b.cyl(s,1.4,7.7,.1,2.6,VIT,{seg:8});väggskylt(b,o,0,4.35,5.95,0,.75,'Elektron',{bg:'#f3eee2',fg:'#2c5b60'});b.pop();
  kloss(o.x,o.z,o.r,7.9,5.9,0,8.3);{const cx=o.x,cz=o.z,cy=11.6;b.cyl(cx,8.3,cz,.3,2.2,VIT);b.boll(cx,cy,cz,.85,'#c23b2c',{seg:14,ring:8});for(let i=0;i<3;i++){const g=new THREE.Group();g.position.set(cx,cy,cz);g.rotation.set(0,i*TAU/6,0);const q=new Bygg();const n=36,r=2.9;for(let k=0;k<n;k++){const a=k/n*TAU;q.push(sin(a)*r,cos(a)*r*.98,0,0,0,-a);q.box(0,-.05,0,TAU*r/n+.03,.1,.1,VIT,{f:0});q.pop()}g.add(new THREE.Mesh(q.geo(),trä));const e=new Bygg();e.boll(0,0,0,.42,['#e8b84c','#2f7fb5','#3f7d5a'][i],{seg:12,ring:7});const m=new THREE.Mesh(e.geo(),trä);m.castShadow=true;g.add(m);g.rotation.z=.5;scen.add(g);rör.push({m,f:(m,t)=>{const a=t*(1.1+i*.35)+i*2;m.position.set(sin(a)*r,cos(a)*r*.98,0)}})}}
  // Skolan
  o=S.skola;b=B(o.x,o.z);{const[lo,hi]=grund(o);y=hi+.4;b.push(o.x,0,o.z,o.r);b.box(0,lo,0,24.3,y-lo,10.3,STEN,{p:5});b.box(0,y,0,24,6.6,10,'#e8b84c',{p:1,ao:.82});for(const x of[-12,12])for(const z of[-5,5])b.box(x,y,z,.4,6.6,.4,VIT);b.box(0,y+3.2,0,24.2,.25,10.2,VIT);b.push(0,y+6.6,0);tak(b,24,10,3.6,'#a5533b',{vägg:'#e8b84c'});b.pop();
    for(const z of[5,-5])for(const v of[0,1])for(let k=-4;k<=4;k++){if(z>0&&!v&&!k)continue;fönster(b,k*2.55,y+1.1+v*3.3,z,z>0?0:PI,1.2,1.7)}dörr(b,0,y+.05,5,0,'#7a3b2e',2,2.7);b.box(0,y+9.8,0,2.2,2,2.2,VIT);b.svarv(0,y+11.8,0,[[1.9,0],[0,2.2]],'#50545b',{seg:4,vrid:PI/4});b.svarv(0,y+10.2,0,[[0,1.2],[.3,1.1],[.55,.3],[.6,0]],'#c9963c',{seg:10,p:10});väggskylt(b,o,0,y+3.05,5.05,0,.8,'Skolan',{bg:'#f3eee2',fg:'#5a2c20'});b.pop();kloss(o.x,o.z,o.r,12.1,5.1,0,y+6.6);sadeltak(o.x,o.z,o.r,12.4,5.4,y+6,y+6.8,3.6)}
  // Verkstan
  o=S.verkstad;b=B(o.x,o.z);y=MARK+.1;b.push(o.x,0,o.z,o.r);b.box(0,.6,0,14,5.4,10,'#5f8f93',{p:1,ao:.82});b.box(0,5.9,0,14.6,.45,10.6,MÖRK,{top:'#50545b',tp:2});b.box(0,5.1,5.02,14.1,.9,.2,'#e8b84c');for(const x of[-3.3,3.3]){b.push(x,y,5.02);b.box(0,0,0,5,3.6,.2,VIT);b.box(0,0,.03,4.5,3.35,.2,'#2b2b2e',{p:10,f:0});b.box(0,2.7,.1,4.5,.65,.16,'#c9cfd1',{p:4,f:0});b.pop()}väggskylt(b,o,0,5.15,5.1,0,.8,'Verkstan',{bg:'#e8b84c',fg:'#2b2b2e',ram:0});b.pop();kloss(o.x,o.z,o.r,7.1,5.1,0,6.35);
  b.box(100.2,1.3,8.4,1,.3,1.6,STEN);b.box(100.2,1.6,8.4,.8,1.9,.6,'#c23b2c');b.box(99.78,2.7,8.4,.06,.5,.44,VIT,{f:0});b.boll(100.2,3.7,8.4,.34,VIT,{seg:10});kloss(100.2,8.4,0,.5,.8,1,3.6);
  // Bryggeriet
  o=S.bryggeri;b=B(o.x,o.z);{const[lo,hi]=grund(o);y=hi+.2;b.push(o.x,0,o.z,o.r);b.box(0,lo,0,22.3,y-lo,11.3,STEN,{p:5});b.box(0,y,0,22,7.6,11,'#b5633f',{p:5,ao:.8});b.box(0,y+3.7,0,22.2,.25,11.2,'#e0c9a0');b.push(0,y+7.6,0);tak(b,22,11,3.4,'#50545b',{vägg:'#b5633f',ov:.35,og:.1,t:'#e0c9a0'});b.pop();for(const z of[5.5,-5.5])for(const v of[0,1])for(let k=-3;k<=3;k++){if(z>0&&!v&&abs(k)<1)continue;fönster(b,k*3,y+1+v*3.8,z,z>0?0:PI,1.3,1.9,{t:'#e0c9a0'})}
    b.push(0,y,5.52);b.box(0,0,0,3.2,3.3,.2,'#e0c9a0');b.box(0,0,.05,2.8,3,.2,'#3f6b5a',{p:1});b.pop();väggskylt(b,o,0,y+4.05,5.5,0,1,'Bryggeriet',{bg:'#3f6b5a',fg:'#f7edd8'});
    b.svarv(8,y+6,-2,[[1.5,0],[1.05,15],[1.25,15.2],[1.25,16],[.8,16],[.8,15]],'#b5633f',{p:5,seg:14});b.pop();kloss(o.x,o.z,0,11.1,5.6,lo,y+7.6);sadeltak(o.x,o.z,0,11.2,5.8,y+7,y+7.8,3.4);stolpe(o.x+8,o.z-2,1.5,y+6,y+22)}
  // Kyrkan
  o=S.kyrka;b=B(o.x,o.z);y=2.9;b.push(o.x,0,o.z,o.r);b.box(0,1.6,0,9.3,1.4,20.3,STEN,{p:5});b.box(0,y,0,9,6,20,'#f1ece0',{ao:.86});b.push(0,y+6,0,PI/2);tak(b,20,9,5.2,'#50545b',{vägg:'#f1ece0',ov:.4,og:.2});b.pop();for(const s of[-1,1])for(const z of[-6,-1.5,3])fönster(b,s*4.5,y+1.4,z,s*PI/2,1.2,3,{t:'#d8cfbd'});
  b.box(0,1.6,11.5,6.4,14.4,6.4,'#f1ece0',{ao:.86});b.box(0,15.8,11.5,7,.5,7,'#50545b');b.svarv(0,16.3,11.5,[[4.8,0],[2.6,2.4],[.35,10.5],[0,10.7]],'#50545b',{seg:4,vrid:PI/4,p:2});b.cyl(0,26.8,11.5,.08,2,'#d9b65a',{p:10,seg:6});b.boll(0,27.6,11.5,.35,'#d9b65a',{p:10,seg:10});dörr(b,0,y,14.72,0,'#4a2f22',1.9,3);for(const[x,z,r]of[[0,14.72,0],[3.22,11.5,PI/2],[-3.22,11.5,-PI/2]]){b.push(x,11.4,z,r);b.box(0,0,0,2,3,.1,'#2b2b2e',{f:0,p:10});b.box(0,0,.05,2,.18,.12,VIT,{f:0});b.pop()}b.pop();
  kloss(o.x,o.z,o.r,4.6,10.1,0,y+6);sadeltak(o.x,o.z,o.r,4.8,10.2,y+5.6,y+6.2,5.2,false);{const c=cos(o.r),s=sin(o.r);kloss(o.x+11.5*s,o.z+11.5*c,o.r,3.3,3.3,0,16.3);
    // kyrkogårdsmur
    for(const[x,z,l,r]of[[-15,0,30,PI/2],[15,-10,10,PI/2],[15,10,10,PI/2],[0,-15,30,0],[0,15,30,0]]){const wx=o.x+x,wz=o.z+z;b.push(wx,0,wz,r);b.box(0,1.4,0,l,2.1,.7,'#b3aa9a',{p:5});b.pop();if(abs(z)===15&&z<0){continue}kloss(wx,wz,r,l/2,.35,0,3.5)}}
  // Slottet
  o=S.slott;b=B(o.x,o.z);y=2;b.push(o.x,0,o.z);b.box(0,1,0,38.4,1,10,STEN,{p:5});const G1='#efcf7c';b.box(0,y,0,20,8.6,9.5,G1,{ao:.86});for(const s of[-1,1]){b.box(s*14.5,y,0,9.2,5.6,8.6,G1,{ao:.86});for(const u of[-4.6,4.6])b.box(s*14.5+u,y,4.3,.5,5.6,.3,VIT);b.push(s*14.5,y+5.6,0);tak(b,9.2,8.6,2.6,'#50545b',{vägg:G1});b.pop();for(const v of[0,1])for(const u of[-2.6,0,2.6]){fönster(b,s*14.5+u,y+.9+v*2.6,4.3,0,1.1,1.6);fönster(b,s*14.5+u,y+.9+v*2.6,-4.3,PI,1.1,1.6)}}
  for(const x of[-10,-3.6,3.6,10])for(const z of[-4.75,4.75])b.box(x,y,z,.55,8.6,.3,VIT);b.box(0,y+8.5,0,20.8,.4,10.3,VIT);b.svarv(0,0,0,[[0,0],[0,0]],VIT);
  // valmat tak
  {const Y=y+8.9,X=10.3,Z=5.1,h=3.4,e=5.4,c='#50545b';b.yta([[-X,Y,Z],[X,Y,Z],[e,Y+h,0],[-e,Y+h,0]],c,2);b.yta([[X,Y,-Z],[-X,Y,-Z],[-e,Y+h,0],[e,Y+h,0]],c,2);b.yta([[X,Y,Z],[X,Y,-Z],[e,Y+h,0]],c,2);b.yta([[-X,Y,-Z],[-X,Y,Z],[-e,Y+h,0]],c,2);skorsten(b,-3.4,Y+2.4,0,2.2);skorsten(b,3.4,Y+2.4,0,2.2)}
  for(const z of[4.75,-4.75])for(const v of[0,1,2])for(const u of[-8,-5.6,-1.8,0,1.8,5.6,8]){if(!v&&!u)continue;fönster(b,u,y+.9+v*2.75,z,z>0?0:PI,1.1,v>1?1.2:1.7)}dörr(b,0,y,4.75,0,'#4a2f22',1.8,2.7);b.push(0,y+8.6,4.7,0);b.prisma([[-4,0],[4,0],[0,2.2]],0,.5,VIT);b.pop();b.box(0,.9,6.4,6,1.1,3,STEN,{f:.1});b.box(0,.9,8.2,7,.6,1.4,STEN,{f:.1});b.pop();
  kloss(o.x,o.z,0,10.1,4.8,0,y+8.9);kloss(o.x,o.z,0,10.3,5.1,y+8,y+12.3,{topp:(a,c)=>y+8.9+3.4*min(1,(10.3-abs(a))/4.9,(5.1-abs(c))/5.1)});for(const s of[-1,1]){kloss(o.x+s*14.5,o.z,0,4.7,4.4,0,y+5.6);sadeltak(o.x+s*14.5,o.z,0,5,4.8,y+5,y+5.8,2.6)}kloss(o.x,o.z+6.4,0,3,1.5,0,2);kloss(o.x,o.z+8.2,0,3.5,.7,0,1.5);
  // Ladugården med brutet tak
  o=S.ladugård;b=B(o.x,o.z);y=MARK+.35;b.push(o.x,0,o.z,o.r);b.box(0,.6,0,22.3,y-.4,12.3,STEN,{p:5});b.box(0,y,0,22,4.6,12,'#9c3626',{p:1,ao:.8});for(const x of[-11,11])for(const z of[-6,6])b.box(x,y,z,.4,4.6,.4,VIT);b.push(0,y+4.6,0,PI/2);{const P=[[-6,0],[6,0],[4.4,3],[0,4.7],[-4.4,3]];b.prisma(P,-11,11,'#9c3626',{p:1,hoppa:[0,1,2,3,4]});const tkk=(a,c,ut)=>{const z=11.5,q=.22;b.yta([[a[0],a[1],z],[a[0],a[1],-z],[c[0],c[1],-z],[c[0],c[1],z]],'#50545b',2);b.yta([[c[0],c[1]-q,z],[c[0],c[1]-q,-z],[a[0],a[1]-q,-z],[a[0],a[1]-q,z]],'#8d6d4c',4);for(const s of[1,-1]){const f=[[a[0],a[1]-q-.1],[a[0],a[1]+.06],[c[0],c[1]+.06],[c[0],c[1]-q-.1]];b.prisma(f,s>0?z-.02:-z-.12,s>0?z+.12:-z+.02,VIT)}};tkk([6.6,-.8],[4.5,3.1]);tkk([4.5,3.1],[0,4.95]);tkk([0,4.95],[-4.5,3.1]);tkk([-4.5,3.1],[-6.6,-.8])}b.pop();
  for(const x of[-5.5,5.5]){b.push(x,y,6.02);b.box(0,0,0,4.6,3.9,.18,VIT);b.box(0,.12,.05,4.2,3.6,.16,'#7d2a1d',{p:1});for(const s of[-1,1])for(const q of[-1,1]){b.push(s*1.05,1.92,.15,0,0,q*.55);b.box(0,-2,0,.18,4,.05,VIT,{f:0});b.pop()}b.box(0,.12,.15,.2,3.6,.08,VIT,{f:0});b.pop()}fönster(b,0,y+1.4,6,0,1.2,1.4);b.pop();kloss(o.x,o.z,o.r,11.1,6.1,0,y+4.6);kloss(o.x,o.z,o.r,11.5,6.5,y+3.5,y+9.6,{topp:(a,c)=>{c=abs(c);return y+4.6+(c>4.5?3.1*(6.5-c)/2:3.1+1.85*(1-c/4.5))}});
  // Korvkiosken
  o=S.kiosk;b=B(o.x,o.z);y=MARK+.1;b.push(o.x,0,o.z,o.r);b.box(0,1,0,4.6,3,3.4,'#f1ece0',{p:1});b.box(0,3.9,.25,5.3,.25,4.4,'#c23b2c');b.box(0,2.15,1.75,3.6,1.5,.1,'#2b2b2e',{f:0,p:10});b.box(0,2,2,3.8,.14,.7,'#d9b27c',{p:3});väggskylt(b,o,0,1.15,1.72,0,.75,'Korv & Bröd',{bg:'#c23b2c',fg:'#f7edd8'});
  b.push(0,4.5,.2,PI/2,PI/2);b.svarv(-.42,-1.7,0,[[0,0],[.4,.1],[.46,.5],[.46,2.9],[.4,3.3],[0,3.4]],'#e3b26d',{mjuk:true,seg:12});b.svarv(.42,-1.7,0,[[0,0],[.4,.1],[.46,.5],[.46,2.9],[.4,3.3],[0,3.4]],'#e3b26d',{mjuk:true,seg:12});b.svarv(0,-2.1,-.35,[[0,0],[.26,.05],[.36,.3],[.36,3.9],[.26,4.15],[0,4.2]],'#b8442f',{mjuk:true,seg:12,p:10});b.pop();b.pop();kloss(o.x,o.z,o.r,2.3,1.7,0,4.1);
}
