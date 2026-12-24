/* ---------- Torn, bryggor, bro, träd och allt smått ---------- */
const TORNY=17.2,BALKONG=TORNY+13.2;
function byggTorn(){const{x,z}=torn,b=B(x,z),y=TORNY,a0=-2.8,da=.3,n=26,r=5.1;
  b.svarv(x,y-1.4,z,[[3.9,0],[3.8,1.2],[3.1,2.6],[2.95,14]],'#d9b48a',{p:5,seg:20});b.svarv(x,y+12.6,z,[[2.95,0],[3.1,.6],[4.9,3.2],[5,3.4],[5,7.6],[4.8,7.9]],['#d9b48a','#c23b2c','#c23b2c','#f3eee2','#c23b2c'],{seg:20,p:1});b.svarv(x,y+20.4,z,[[5.7,0],[5.7,.3],[1.1,3.6],[.9,3.7],[.9,4.8],[1.2,4.9],[0,6]],'#50545b',{seg:20,p:2});b.cyl(x,y+26,z,.07,2.6,MÖRK,{p:10,seg:6});
  for(let i=0;i<8;i++){const a=i/8*TAU+.2;b.push(x+sin(a)*5,y+16.9,z+cos(a)*5,a);b.box(0,0,0,.9,1.7,.14,VIT);b.box(0,.12,.05,.66,1.45,.12,GLAS,{p:7,f:0});b.pop()}
  stolpe(x,z,3.15,8,y+13);stolpe(x,z,3.2,y+12,y+16);stolpe(x,z,5,y+15.7,y+20.8);
  for(let i=0;i<n;i++){const a=a0+i*da,h=y+.5*(i+1),sx=x+sin(a)*r,sz=z+cos(a)*r;b.push(sx,h-.2,sz,a);b.box(0,0,0,1.8,.2,2.1,'#d9b27c',{p:3,f:.03});b.box(0,-.9,-.9,.14,.9,.14,'#8a5f3c',{f:0});b.box(0,0,1.02,.09,1.1,.09,VIT,{f:0});b.pop();kloss(sx,sz,a,.9,1.05,h-.3,h,{tunn:true})}
  const m=14;for(let i=0;i<m;i++){const a=(i+.5)/m*TAU-PI,rel=((a-(a0+20.2*da))%TAU+TAU)%TAU;if(rel<5.6*da)continue;const sx=x+sin(a)*5.1,sz=z+cos(a)*5.1;b.push(sx,BALKONG-.22,sz,a);b.box(0,0,0,3.05,.22,4,'#d9b27c',{p:3,f:.03});
    const lin=abs(wrap(a-2.76))<.24;if(!lin)for(const k of[-1,0,1])b.box(k*1.35,.2,1.85,.1,1,.1,VIT,{f:0});if(!lin)b.box(0,1.15,1.85,3.1,.1,.12,VIT,{f:0});b.pop();kloss(sx,sz,a,1.5,2,BALKONG-.3,BALKONG);if(!lin)kloss(x+sin(a)*6.95,z+cos(a)*6.95,a,1.5,.06,BALKONG,BALKONG+1,{tunn:true})}
  // linbanan
  const[ax,ay,az]=linbana.a,[bx,by,bz]=linbana.b;b.cyl(ax,BALKONG,az+.2,.13,3,'#8a5f3c',{p:3});b.box(ax,ay-.3,az-.1,1.6,.18,.18,'#8a5f3c',{p:3});
  const q=B(bx,bz);q.cyl(bx,-1,bz-1.4,.2,7,'#8a5f3c',{p:3});q.box(bx,by-.25,bz-.8,.3,.3,1.6,'#8a5f3c',{p:3});stolpe(bx,bz-1.4,.2,0,6,{tunn:true});
  const l=hypot(bx-ax,by-ay,bz-az),w=b;w.push(ax,ay,az,atan2(bx-ax,bz-az),PI/2+atan2(ay-by,hypot(bx-ax,bz-az)));w.cyl(0,0,0,.045,l,MÖRK,{seg:5,p:10,f:0});w.pop()}

function byggVatten(){ // bryggor, hopptorn, båtbrygga och bron
  let b=B(80,-70);const TR='#d3a873',dk=(x,z,w,d,y,r=0)=>{b.push(x,y-.22,z,r);b.box(0,0,0,w,.22,d,TR,{p:4});b.pop();kloss(x,z,r,w/2,d/2,y-.35,y)},ben=(x,z,y,h=4)=>b.cyl(x,y-h,z,.16,h,'#8a5f3c',{p:3,seg:8});
  const J=.6; // bryggans höjd: lågt nog att kliva upp på från stranden
  dk(80,-66,2.8,28,J);dk(80,-82,12.4,4.4,J);for(let z=-55;z>-80;z-=5)for(const s of[-1.2,1.2])ben(80+s,z,J-.1);for(const x of[74.4,85.6])for(const z of[-80.4,-83.6])ben(x,z,J-.1);
  for(const x of[78,82])for(const z of[-85,-89]){b.cyl(x,-4,z,.17,x<80?J+9.8:J+6.8,'#c23b2c',{seg:8});stolpe(x,z,.17,-4,x<80?J+5.8:J+2.8,{tunn:true})}
  dk(80,-87,4.6,4.6,J+3);for(let i=0;i<6;i++)dk(83.4,-82.9-i*.62,2.2,.66,J+.5+i*.5);for(let i=0;i<6;i++)dk(76.7,-88.8+i*.62,2.2,.66,J+3.5+i*.5);dk(79.2,-86.4,3.4,3.6,J+6);dk(81,-90.6,1,3,J+3);dk(79.6,-89.4,1,3.4,J+6);
  for(const[x,z,l,y,r]of[[80.95,-86.4,3.6,J+6,PI/2],[79.2,-84.6,3.4,J+6,0]]){b.push(x,y,z,r);b.box(0,.9,0,l,.1,.1,VIT,{f:0});for(const k of[-.5,0,.5])b.box(k*l,0,0,.1,.95,.1,VIT,{f:0});b.pop();kloss(x,z,r,l/2,.06,y,y+.95,{tunn:true})}
  b=B(28,-50);dk(28,-52,2.2,14,J);for(const z of[-48,-53,-58])for(const s of[-1,1])ben(28+s,z,J-.1);
  // Fikaholmen: liten brygga
  b=B(Ö.x,Ö.z);dk(Ö.x+10.4,Ö.z+1,5,2,.6);
  // bron
  b=B(bro.x,bro.z);const n=16,f=u=>bro.y+bro.h*(1-u*u);for(let i=0;i<n;i++){const u0=i/n*2-1,u1=(i+1)/n*2-1,z0=bro.z+u0*bro.hd,z1=bro.z+u1*bro.hd,y0=f(u0),y1=f(u1),w=bro.hw+.3,A=[bro.x-w,y0,z0],C=[bro.x+w,y0,z0],E=[bro.x+w,y1,z1],F=[bro.x-w,y1,z1],dn=p=>[p[0],p[1]-.5,p[2]];
    b.yta([A,F,E,C],TR,4,[[0,z0],[0,z1],[8,z1],[8,z0]]);b.yta([C,E,dn(E),dn(C)],'#a87b48',3);b.yta([F,A,dn(A),dn(F)],'#a87b48',3);b.yta([dn(C),dn(E),dn(F),dn(A)],'#a87b48',3);
    for(const s of[-1,1]){b.box(bro.x+s*bro.hw,y0-.1,z0,.2,1.25,.2,'#c23b2c',{f:.02});b.push(bro.x+s*bro.hw,(y0+y1)/2+.95,(z0+z1)/2,0,-atan2(y1-y0,z1-z0));b.box(0,0,0,.16,.16,hypot(z1-z0,y1-y0)+.05,VIT,{f:0});b.pop()}
    if(i%4===0&&i)for(const s of[-1,1])b.cyl(bro.x+s*2.8,-4,z0,.28,4+y0-.4,'#8a5f3c',{p:3,seg:8})}
  båge(bro.x,bro.z,0,bro.hw+.3,bro.hd,bro.y,bro.h);for(const s of[-1,1])kloss(bro.x+s*bro.hw,bro.z,0,.1,bro.hd,-9,9,{tunn:true,topp:(a,c)=>bro.y+bro.h*(1-(c/bro.hd)**2)+1})}

/* Lyktor, skyltar, bänkar och staket går att köra omkull. De ligger kvar i den gemensamma
   geometrin, men deras hörn flyttas av en egen kropp tills någon har ställt upp dem igen. */
const lossbara=[];
function lossbar(b,x,y,z,r,he,m,k,fn){const i0=b.p.length/3,s0=skyltar.p.length/3;fn();const o={b,i0,i1:b.p.length/3,s0,s1:skyltar.p.length/3,x,y:y+he[1],z,r,he,m,k,kropp:null,t:0};for(const q of k)q.loss=o;lossbara.push(o);return o}
function lossa(o,vx,vy,vz){if(o.t)return;for(const k of o.k)k.av=true;o.t=.001;let k=o.kropp;if(!k){k=o.kropp=new Kropp({m:o.m,he:o.he,pts:lådpts(...o.he),fr:.5,st:.2});k.loss=o;kroppar.push(k);
    // hörnen sett från kroppens mitt
    const c=cos(o.r),s=sin(o.r),ta=(A,i0,i1)=>{const L=new Float32Array((i1-i0)*3);for(let i=0;i<i1-i0;i++){const X=A[(i0+i)*3]-o.x,Y=A[(i0+i)*3+1]-o.y,Z=A[(i0+i)*3+2]-o.z;L[i*3]=X*c-Z*s;L[i*3+1]=Y;L[i*3+2]=X*s+Z*c}return L};o.P=ta(o.b.mesh.geometry.attributes.position.array,o.i0,o.i1);o.N=(()=>{const A=o.b.mesh.geometry.attributes.normal.array,L=new Float32Array((o.i1-o.i0)*3);for(let i=0;i<o.i1-o.i0;i++){const X=A[(o.i0+i)*3],Z=A[(o.i0+i)*3+2];L[i*3]=X*c-Z*s;L[i*3+1]=A[(o.i0+i)*3+1];L[i*3+2]=X*s+Z*c}return L})();if(o.s1>o.s0)o.S=ta(skyltar.mesh.geometry.attributes.position.array,o.s0,o.s1)}
  k.av=false;k.x=o.x;k.y=o.y+.05;k.z=o.z;k.gir(o.r);k.vx=vx;k.vy=vy;k.vz=vz;k.wx=vz*.5;k.wz=-vx*.5;k.wy=R(-2,2);k.väck();ljud('krock',o.x,o.y,o.z,.7);statistik.påkört=(statistik.påkört||0)+1}
function flyttaHörn(o){const k=o.kropp,r=k.r,skriv=(at,L,i0,p)=>{const A=at.array;for(let i=0;i<L.length;i+=3){const a=L[i],b=L[i+1],c=L[i+2],j=i0*3+i;A[j]=r[0]*a+r[1]*b+r[2]*c+(p?k.x:0);A[j+1]=r[3]*a+r[4]*b+r[5]*c+(p?k.y:0);A[j+2]=r[6]*a+r[7]*b+r[8]*c+(p?k.z:0)}at.addUpdateRange(i0*3,L.length);at.needsUpdate=true};
  const g=o.b.mesh.geometry.attributes;skriv(g.position,o.P,o.i0,1);skriv(g.normal,o.N,o.i0,0);if(o.S)skriv(skyltar.mesh.geometry.attributes.position,o.S,o.s0,1)}
function uppdateraLossbara(dt){for(const o of lossbara){if(!o.t)continue;const k=o.kropp;o.t+=dt;if(!k.sover||!o.vilar){flyttaHörn(o);o.vilar=k.sover}
    if(o.t>35&&dist(o.x,o.z,jag.x,jag.z)>45&&dist(k.x,k.z,jag.x,jag.z)>45){k.x=o.x;k.y=o.y;k.z=o.z;k.gir(o.r);flyttaHörn(o);k.av=true;o.t=0;o.vilar=false;for(const q of o.k)q.av=false}}}

const lampor=[],studsmattor=[[-71,14],[84,31],[-101,-147.3],[-38,79]];
const staket=(x0,z0,x1,z1,col=VIT)=>{const l=dist(x0,z0,x1,z1),m=max(1,round(l/3.4)),r=atan2(x1-x0,z1-z0);
  for(let j=0;j<m;j++){const ax=lerp(x0,x1,j/m),az=lerp(z0,z1,j/m),bx=lerp(x0,x1,(j+1)/m),bz=lerp(z0,z1,(j+1)/m),mx=(ax+bx)/2,mz=(az+bz)/2,ya=markH(ax,az),yb=markH(bx,bz),y=min(ya,yb),b=B(mx,mz),q=l/m,n=round(q/.42);
    const k=kloss(mx,mz,r,.08,q/2,y-.5,max(ya,yb)+.9,{tunn:true});
    lossbar(b,mx,y,mz,r,[.07,.52,q/2-.02],14,[k],()=>{for(let i=0;i<n;i++){const t=(i+.5)/n,x=lerp(ax,bx,t),z=lerp(az,bz,t);b.push(x,markH(x,z)-.06,z,r+PI/2);b.box(0,0,0,.2,i===0?1.15:.95,.07,col,{f:0});b.pop()}for(const h of[.3,.68]){b.push(mx,(ya+yb)/2+h,mz,r,-atan2(yb-ya,q));b.box(-.07,0,0,.07,.09,hypot(q,yb-ya),col,{f:0});b.pop()}})}};
function byggSmått(){
  let b;
  // gatlyktor
  const lampa=(x,z,r)=>{const y=markH(x,z);b=B(x,z);lossbar(b,x,y,z,r,[.2,2.15,.3],34,[stolpe(x,z,.13,y,y+4.4,{tunn:true})],()=>{b.push(x,y,z,r);b.cyl(0,0,0,.16,.5,'#2f4a44',{seg:8});b.cyl(0,.4,0,.075,3.9,'#2f4a44',{seg:6,f:0});b.push(0,4.2,.35,0,PI/2);b.cyl(0,-.4,0,.05,.8,'#2f4a44',{seg:5,f:0});b.pop();b.svarv(0,3.95,.72,[[.1,.32],[.42,.1],[.44,.05]],'#2f4a44',{seg:10});b.boll(0,3.95,.72,.25,'#fff3cf',{seg:10,ring:5,p:13});b.pop()});lampor.push([x+sin(r)*.72,y+3.9,z+cos(r)*.72])};
  for(let x=-112;x<=118;x+=23)if(abs(x-62)>4&&abs(x+70)>4)lampa(x,-14.6,0);for(const x of[-80,-54,-31.5,31.6,53,76])lampa(x+1.5,-5.2,PI);for(const x of[-78,-50,-20,20,50,76])lampa(x,51.6,0);for(const[x,z,r]of[[-19,-3,PI/2],[19,-3,-PI/2],[-19,32.6,PI/2],[19,32.6,-PI/2],[64,-36.4,0],[78.4,-54,PI/2],[-99.5,20,-PI/2],[99,30,PI/2],[-118,-131.4,0],[-98,-131.4,0],[58,64,PI/2],[55,96,PI/2]])lampa(x,z,r);
  // bänkar
  const bänk=(x,z,r)=>{const y=golv(x,z,markH(x,z)+1.2,.6);b=B(x,z);lossbar(b,x,y,z,r,[1,.46,.34],26,[kloss(x,z,r,1,.32,y-.2,y+.5,{tunn:true})],()=>{b.push(x,y,z,r);for(const s of[-.8,.8]){b.box(s,0,0,.12,.45,.5,MÖRK,{f:0,p:10});b.push(s,.42,-.24,0,-.2);b.box(0,0,0,.12,.6,.08,MÖRK,{f:0,p:10});b.pop()}for(const k of[-.17,0,.17])b.box(0,.44,k,2,.07,.15,'#c98f55',{p:3,f:.015});b.push(0,.5,-.27,0,-.2);for(const k of[.12,.36])b.box(0,k,0,2,.16,.06,'#c98f55',{p:3,f:.015});b.pop().pop()})};
  for(const[x,z,r]of[[-10,-3.6,0],[10,-3.6,0],[-17.6,20,PI/2],[17.6,14,-PI/2],[-24,-24.4,PI],[-6,-24.4,PI],[70,-47,PI],[100,-47,PI],[-112,28,0],[-90,-133,PI],[-126,-133,PI],[72,-120,PI]])bänk(x,z,r);
  // fontän på slottsgräset och en brunn på torget
  b=B(slottsgräs.x,slottsgräs.z);b.svarv(slottsgräs.x,1.2,slottsgräs.z,[[3.2,0],[3.3,.2],[3.3,1.1],[2.9,1.1],[2.9,.8],[0,.8]],[STEN,STEN,STEN,STEN,'#4f9fc4'],{seg:20,p:10});b.svarv(slottsgräs.x,1.9,slottsgräs.z,[[.5,0],[.3,.4],[.25,1.4],[1.3,1.9],[1.35,2.1],[0,1.95]],STEN,{seg:14});stolpe(slottsgräs.x,slottsgräs.z,3.3,0,2.3);
  // midsommarstångens plats
  b=B(0,18);b.svarv(0,MARK-.1,18,[[2.6,0],[2.6,.25],[2.2,.3],[.35,.3],[.3,.02],[0,.02]],['#b3aa9a','#b3aa9a','#b3aa9a',MÖRK,MÖRK],{seg:22,p:0});
  // dansbanan
  {const[x,z]=[-128,36],y=1.4;b=B(x,z);b.svarv(x,y-.8,z,[[7,0],[7,1.25],[0,1.25]],['#9c3626','#d9b27c'],{seg:8,vrid:PI/8,p:4});stolpe(x,z,6.7,0,y+.45);for(let i=0;i<8;i++){const a=(i+.5)/8*TAU;const u=x+sin(a)*6.3,v=z+cos(a)*6.3;b.box(u,y+.4,v,.22,3.4,.22,VIT);stolpe(u,v,.15,y,y+3.8,{tunn:true});for(let k=1;k<6;k++){const a2=a+k/6*TAU/8,rr=6.3-.42*sin(k/6*PI);b.boll(x+sin(a2)*rr,y+3.45-.45*sin(k/6*PI),z+cos(a2)*rr,.12,['#e8b84c','#e5705a','#7fc3dd','#f3eee2'][k%4],{seg:6,ring:4,p:13})}}b.svarv(x,y+3.7,z,[[7.4,0],[7.4,.25],[1.2,3],[1.2,3.6],[0,4.4]],['#f3eee2','#3f6b5a','#f3eee2','#c23b2c'],{seg:8,vrid:PI/8,p:2});b.svarv(x,y+3.65,z,[[0,0],[7.3,0]],'#c9a06c',{seg:8,vrid:PI/8,p:4})}
  skylt(-101.2,2.6,24.2,PI/2,.7,'Folkparken');b=B(-101,24);b.box(-101.3,2.2,24.2,.1,.8,3,'#1b5aa6');for(const s of[-1,1])b.cyl(-101.35,1,24.2+s,.07,2,MÖRK,{seg:6,p:10});
  // vattenhästen vid spåret: en riktig häst, förstås
  {const x=26,z=-25.6,y=MARK;b=B(x,z);b.push(x,y,z,-.5);b.box(0,0,0,2.4,.3,1.1,'#8a5f3c',{p:3});for(const u of[-.75,.75])for(const v of[-.32,.32])b.cyl(u,.3,v,.13,1,'#2f7fb5',{seg:8});b.push(0,1.55,0,0,0,PI/2);b.svarv(0,-1,0,[[0,0],[.42,.12],[.5,.6],[.46,1.5],[.38,1.95],[0,2]],'#2f7fb5',{seg:12,mjuk:true});b.pop();b.push(.85,1.75,0,0,0,-.5);b.cyl(0,0,0,.27,1.15,'#2f7fb5',{seg:10,r2:.2});b.pop();b.push(1.5,2.6,0,0,0,-1.75);b.cyl(0,0,0,.24,.75,'#2f7fb5',{seg:10,r2:.17});b.pop();b.box(1.05,2.1,0,.16,1.1,.12,VIT);b.box(-1.15,1.1,0,.14,.9,.14,VIT);b.boll(1.62,2.68,.17,.06,MÖRK,{seg:6,ring:4});b.boll(1.62,2.68,-.17,.06,MÖRK,{seg:6,ring:4});b.pop();kloss(x,z,-.5,1.2,.55,0,y+2.1);skylt(x-.1,y+.55,z+.95,-.0,.42,'Vattenhästen',{px:44});b.box(x-.1,y+.3,z+.88,2.1,.5,.08,'#1b5aa6');}
  // studsmattor
  for(const[x,z]of studsmattor){const y=markH(x,z);b=B(x,z);b.svarv(x,y+.78,z,[[2.25,0],[2.25,.12],[1.85,.14],[1.85,.1],[0,.1]],['#2f7fb5','#2f7fb5','#2b2b2e','#2b2b2e'],{seg:18,p:10});b.svarv(x,y+.76,z,[[0,0],[2.2,0]],'#2b2b2e',{seg:18,p:10});for(let i=0;i<6;i++){const a=i/6*TAU;b.cyl(x+sin(a)*2,y-.2,z+cos(a)*2,.06,1,'#c9cfd1',{seg:5,f:0,p:10})}stolpe(x,z,2.2,y+.6,y+.88,{studs:1,tunn:true})}
  // fotbollsmål och linjer
  b=B(plan.x,plan.z);const li=(x,z,w,d)=>b.box(plan.x+x,1.5,plan.z+z,w,.05,d,VIT,{f:0,p:10});li(0,-13,40,.22);li(0,13,40,.22);li(-20,0,.22,26);li(20,0,.22,26);li(0,0,.22,26);for(const s of[-1,1]){li(s*14.5,0,.22,13);li(s*17.2,-6.5,5.5,.22);li(s*17.2,6.5,5.5,.22);for(const z of[-3,3]){b.cyl(plan.x+s*20,1.4,plan.z+z,.09,2.5,VIT,{seg:8,p:10});stolpe(plan.x+s*20,plan.z+z,.1,0,3.9,{tunn:true})}b.box(plan.x+s*20,3.85,plan.z,.17,.17,6.2,VIT,{f:0,p:10});for(let i=0;i<=6;i++)b.box(plan.x+s*21.4,1.4,plan.z-3+i,.05,2,.05,'#dfe3e4',{f:0,p:10});for(let i=0;i<4;i++)b.box(plan.x+s*21.4,1.6+i*.55,plan.z,.05,.05,6,'#dfe3e4',{f:0,p:10});kloss(plan.x+s*21.4,plan.z,0,.06,3,0,3.4,{tunn:true})}
  for(let i=0;i<24;i++){const a=i/24*TAU,q=(i+1)/24*TAU;b.push(plan.x+sin(a)*4,1.5,plan.z+cos(a)*4,a+TAU/48);b.box(.52,0,0,1.06,.05,.2,VIT,{f:0,p:10});b.pop()}
  // kolonistugor
  kolonier.forEach(([x,z],i)=>{const y=markH(x,z),c=['#e8b84c','#6a94b0','#9c3626','#6c9a78','#df9d87','#efe8d8'][i];b=B(x,z);const r=i<3?0:PI;b.push(x,y,z,r);b.box(0,-.3,0,3.5,.5,2.9,STEN);b.box(0,.2,0,3.4,2,2.8,c,{p:1,ao:.8});for(const u of[-1.7,1.7])for(const v of[-1.4,1.4])b.box(u,.2,v,.2,2,.2,VIT);b.push(0,2.2,0);tak(b,3.4,2.8,1.25,TAK[i%4],{vägg:c,ov:.3,og:.2});b.pop();dörr(b,-.7,.2,1.4,0,'#3f6b5a',.8,1.7);fönster(b,.85,.9,1.4,0,.75,.8);b.pop();kloss(x,z,r,1.75,1.45,0,y+2.2);sadeltak(x,z,r,1.9,1.7,y+1.9,y+2.3,1.25);
    for(let k=0;k<3;k++){const u=x-2.6+k*2.6,v=z+(i<3?3.4:-3.4);b.box(u,markH(u,v)-.1,v,1.9,.35,.9,'#7a4f2c',{p:3});for(let j=0;j<5;j++)b.boll(u-.7+j*.35,markH(u,v)+.32,v,.17,['#6fa34a','#d2422f','#e8903c'][(k+i)%3],{seg:6,ring:3})}});
  // staket
  staket(70,69.5,70,99);staket(102.4,69.5,102.4,80.5);staket(102.4,87,102.4,99);staket(70,99,102.4,99);staket(-92,-133.5,-131,-133.5);
  for(const[x,z,w]of[[-108,9.5,12],[-122,9.5,11],[108,8,9],[122,9,11]])staket(x-w/2,z,x+w/2,z);staket(-124,82,-124,68);staket(-124,68,-140,68);
  // hagen
  staket(-116,60,-116,82,'#b98d55');staket(-116,60,-134,58,'#b98d55');
  // åkrarnas jord
  for(const[x,z,w,d]of åkrar){b=B(x,z);b.box(x,1.35,z,w*2,.24,d*2,'#a5753f',{p:4,f:.1});kloss(x,z,0,w,d,0,1.59,{tunn:true})}
  // hopp i grustaget
  const hopp=(x,z,r,w,l,h,c)=>{const y=markH(x,z);b=B(x,z);b.push(x,y,z,r);const u=l/2,v=w/2;b.yta([[-v,0,-u],[-v,h,u],[v,h,u],[v,0,-u]],c,4,[[0,0],[0,l],[w,l],[w,0]]);b.yta([[-v,h,u],[-v,0,u],[v,0,u],[v,h,u]],'#a87b48',3);b.yta([[v,0,-u],[v,h,u],[v,0,u]],'#a87b48',3);b.yta([[-v,0,-u],[-v,0,u],[-v,h,u]],'#a87b48',3);b.pop();lutning(x,z,r,v,u,y-1,y,y+h)};
  hopp(134,146,PI/2,6,8,2.2,'#d99a2b');hopp(157,146,-PI/2,6,8,2.2,'#d99a2b');hopp(160,158,PI,5,9,3.2,'#c23b2c');hopp(48,157,PI/2,5.6,7,1.5,'#d99a2b');hopp(-24,-150.6,-PI/2,5.6,7,1.4,'#d99a2b');
  hopp(ramp.x+0,D-6,0,0.01,.01,.01,'#d99a2b');
  for(const[x,z,r,h]of[[172,134,5,3.2],[177,152,6,4],[128,160,4,2.4]]){b=B(x,z);b.svarv(x,markH(x,z)-.2,z,[[r,0],[r*.5,h*.62],[.5,h],[0,h]],'#a9947a',{seg:12,p:0,mjuk:true});stolpe(x,z,r*.6,0,markH(x,z)+h*.55)}
  // jättesaker på bänken går att gå på
  kloss(-60,D+62,.12,150,7,BÄNK,BÄNK+14);stolpe(-W-26,-83,25,BÄNK,BÄNK+3);stolpe(-W-74,-142,34,BÄNK,50);stolpe(120,-D-86,36,BÄNK,47);stolpe(-150,-D-70,24,BÄNK,60);
  lutning(ramp.x,ramp.z,0,7,ramp.L/2,BÄNK,BÄNK+ramp.h+.5,BÄNK+.3);
  // vägvisare i korsningarna
  for(const[x,z,r,t]of[[58,-14.8,0,'Badet'],[-66,-14.8,0,'Bryggeriet'],[91,-14.8,0,'Verkstan'],[-91,-14.8,0,'Folkparken'],[4,52,PI,'Höjden'],[99.6,52,PI,'Koloniområdet'],[-101,60,PI/2,'Bondgården'],[-150,-14,PI/2,'Slottet'],[147,-15,-PI/2,'Kyrkan'],[108,124,-PI/2,'Grustaget']]){const y=markH(x,z);b=B(x,z);lossbar(b,x,y,z,r,[.7,1.42,.09],16,[stolpe(x,z,.1,y,y+2.8,{tunn:true})],()=>{b.cyl(x,y,z,.07,2.9,'#c9cfd1',{seg:6,p:10});const s=sin(r),c=cos(r),w=skylt(x+s*.12,y+2.45,z+c*.12,r,.62,t);skylt(x-s*.12,y+2.45,z-c*.12,r+PI,.62,t);b.push(x,y+2.1,z,r);b.box(0,0,0,w+.1,.7,.12,'#1b5aa6',{f:0,p:10});b.pop()})}
  // plankorsningarnas varningsskyltar
  for(const[x,z]of[[65.6,-24.4],[58.4,-35.6],[-66.4,-24.4],[-73.6,-35.6]]){const y=markH(x,z),r=z>-30?0:PI;b=B(x,z);lossbar(b,x,y,z,r,[.7,1.5,.1],16,[stolpe(x,z,.1,y,y+3,{tunn:true})],()=>{b.cyl(x,y,z,.08,3,'#c9cfd1',{seg:6,p:10});for(const k of[.62,-.62]){b.push(x,y+2.7,z+(r?-.1:.1),r,0,k);b.box(0,-.13,0,1.9,.26,.08,'#c8102e',{f:0,p:10});b.box(0,-.07,.02,1.75,.14,.08,'#ffcd00',{f:0,p:10});b.pop()}})}
  // flaggstänger
  for(const[x,z,h]of[[-84,-133,9],[-141,79,7.5],[19,140,6.5],[17,-2,8],[-102,6,6]]){const y=markH(x,z);b=B(x,z);b.cyl(x,y,z,.09,h,VIT,{seg:8,r2:.05});b.boll(x,y+h+.1,z,.16,'#d9b65a',{seg:8,ring:5});stolpe(x,z,.12,y,y+h,{tunn:true});flaggor.push([x,y+h-1.3,z])}
}
const flaggor=[];
function byggFlaggor(scen){const g=new THREE.BufferGeometry(),P=[],C=[],T=[],I=[],K=[];const bl=färg('#1f62a8'),gu=färg('#f7c62f');
  flaggor.forEach(([x,y,z],f)=>{const kol=[0,.28,.31,.44,.47,.75,1],rad=[0,.38,.42,.58,.62,1];// blå duk med gult kors
    const w=2.6,h=1.6,xs=[0,.3125,.4375,1],ys=[0,.4,.6,1];for(let i=0;i<3;i++)for(let j=0;j<3;j++){const c=i===1||j===1?gu:bl,n=i===2?6:2;for(let k=0;k<n;k++){const a=lerp(xs[i],xs[i+1],k/n),q=lerp(xs[i],xs[i+1],(k+1)/n),o=P.length/3;for(const[u,v]of[[a,ys[j]],[q,ys[j]],[q,ys[j+1]],[a,ys[j+1]]]){P.push(x+.08+u*w,y+(v-.5)*h,z);C.push(...c);T.push(0,0,10);K.push(u,f*2.1)}I.push(o,o+1,o+2,o,o+2,o+3)}}});
  g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setAttribute('tex',new THREE.Float32BufferAttribute(T,3));g.setAttribute('flagga',new THREE.Float32BufferAttribute(K,2));g.setIndex(I);g.computeVertexNormals();
  const m=träMaterial({side:THREE.DoubleSide},{key:'flagga',vert:'transformed.z+=sin(flagga.x*7.-uTid*4.+flagga.y)*.28*flagga.x;transformed.y+=sin(flagga.x*5.-uTid*3.+flagga.y)*.07*flagga.x-flagga.x*.12;'});const o=m.onBeforeCompile;m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 flagga;');o(s)};scen.add(new THREE.Mesh(g,m))}

/* Träd: svarvade granar, björkar med näver, lövträd och äppelträd */
const träd=[],trädK=new Map();
const TRÄD={
  gran:()=>{const b=new Bygg();b.cyl(0,-.4,0,.17,1.2,'#8a5f3c',{seg:7,p:3});const c=['#3f7350','#47805a','#528d63','#5f9a6d'];[[1.55,.6,1.7],[1.25,1.6,1.55],[.95,2.55,1.4],[.62,3.4,1.35]].forEach(([r,y,h],i)=>b.svarv(0,y,0,[[0,.12],[r*.92,0],[r,.1],[r*.2,h]],c[i],{seg:10,p:3}));b.boll(0,4.8,0,.12,'#d9b27c',{seg:6,ring:4});return b.geo()},
  björk:()=>{const b=new Bygg();b.svarv(0,-.4,0,[[.2,0],[.16,2],[.11,4.6]],'#efe9dd',{seg:8,p:9});const c=['#8dbb5a','#9cc766','#7fae50'];b.boll(0,4.7,0,1.25,c[0],{seg:10,ring:6,sy:1.15,p:3});b.boll(.55,3.75,.3,.85,c[1],{seg:9,ring:5,p:3});b.boll(-.5,3.95,-.35,.8,c[2],{seg:9,ring:5,p:3});return b.geo()},
  löv:()=>{const b=new Bygg();b.svarv(0,-.4,0,[[.34,0],[.22,.9],[.2,2.4]],'#8a5f3c',{seg:8,p:3});b.boll(0,3.5,0,1.75,'#6fa04c',{seg:12,ring:7,p:3});b.boll(.95,2.9,.5,1.05,'#7cae56',{seg:10,ring:5,p:3});b.boll(-.9,3,-.5,1.1,'#659545',{seg:10,ring:5,p:3});return b.geo()},
  äpple:()=>{const b=new Bygg();b.svarv(0,-.4,0,[[.24,0],[.16,.8],[.15,1.7]],'#8a5f3c',{seg:7,p:3});b.boll(0,2.5,0,1.25,'#77a552',{seg:11,ring:6,sy:.88,p:3});for(let i=0;i<11;i++){const a=i*2.4,h=-.5+i/11*1.2,r=sqrt(max(.05,1-h*h*.8))*1.24;b.boll(sin(a)*r,2.5+h*.88,cos(a)*r,.15,'#d2422f',{seg:6,ring:4})}return b.geo()},
  buske:()=>{const b=new Bygg();b.boll(0,.45,0,.75,'#5f8f4b',{seg:9,ring:5,sy:.85,p:3});b.boll(.55,.35,.2,.5,'#6c9d55',{seg:8,ring:4,p:3});b.boll(-.5,.34,-.1,.52,'#578645',{seg:8,ring:4,p:3});return b.geo()}};
const förbjudet=[[slottsgräs.x,slottsgräs.z,26,18],[plan.x,plan.z,25,17],[kubbplan.x,kubbplan.z,6,10],[-142,90,18,16],[14,86,33,9],[-125,71,10,13],[148,146,22,16],...åkrar.map(a=>[a[0],a[1],a[2]+2,a[3]+2]),[-128,36,10,10],[86,84,17,16],[0,14,22,22],[Ö.x,Ö.z,12,12]];
function planteraTräd(scen){
  const rutn=new Map(),nk=(x,z)=>floor(x/3)*1000+floor(z/3);
  const fritt=(x,z,r,hårt)=>{if(abs(x)>W-3||abs(z)>D-3)return false;if(fältV(0,x,z)<r+.7||fältV(1,x,z)<r||fältV(2,x,z)<1.5||fältV(3,x,z)<r+.6)return false;if(sjöD(x,z)<2.2||markH(x,z)<.55)return false;if(lineDist(x,z,spårP,true)<4.2)return false;if(!hårt)for(const[a,b,w,d]of förbjudet)if(abs(x-a)<w&&abs(z-b)<d)return false;
    if(abs(z+26)<4&&x>-54&&x<30)return false;for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(const t of rutn.get(nk(x+i*3,z+j*3))||[])if(dist(x,z,t[0],t[1])<r+t[2])return false;return true};
  const sätt=(typ,x,z,s,r)=>{const k=nk(x,z);(rutn.get(k)||rutn.set(k,[]).get(k)).push([x,z,r]);const y=markH(x,z);träd.push({typ,x,z,y,s,v:rnd()*TAU,ton:.86+rnd()*.28,lx:0,lz:0,vx:0,vz:0});skugga(x,z,typ==='buske'?.55:.8*s);if(typ!=='buske')stolpe(x,z,.3*s+.08,y-1,y+4*s,{tunn:true,träd:träd.length-1})};
  // Fikaholmen och trädgårdar först
  sätt('björk',Ö.x-3,Ö.z-2,1.1,1);sätt('björk',Ö.x+2.5,Ö.z-4,.95,1);sätt('gran',Ö.x-5,Ö.z+2.5,.9,1);sätt('buske',Ö.x+4,Ö.z+3,.9,.8);
  for(const[x,z]of[[73,79],[81,79],[92,79.5],[99.5,78],[74,90],[83,90],[92.6,90],[99.6,90]])sätt('äpple',x,z,.95+rnd()*.2,1);
  for(const[x,z]of[[-17,-1.4],[17,29.6],[-17,29.6],[17,3]])sätt('löv',x,z,.8,1);
  for(const[x,z]of[[-84,-128],[-132,-128],[-84,-106],[-132,-106]])sätt('löv',x,z,1.2,1.4);
  for(let i=0;i<5200&&träd.length<560;i++){const x=rr(-W+4,W-4),z=rr(-D+4,D-4),p=skog(x,z);if(rnd()>p*p*1.2)continue;const s=rr(.85,1.55);if(fritt(x,z,1.15,false))sätt(rnd()<.84?'gran':'björk',x,z,s,1.15)}
  for(let i=0;i<900;i++){const x=rr(-W+4,W-4),z=rr(-D+4,D-4);if(noise(x*.03+40,z*.03)<.12)continue;if(fritt(x,z,2.4,false))sätt(rnd()<.45?'björk':rnd()<.5?'löv':'gran',x,z,rr(.8,1.25),2.2)}
  for(const h of hus){for(let k=0;k<7;k++){const a=rnd()*TAU,x=h.x+sin(a)*(h.w/2+rr(1.6,6)),z=h.z+cos(a)*(h.d/2+rr(1.6,6));const t=rnd();if(fritt(x,z,t<.4?1.4:.9,true))sätt(t<.18?'äpple':t<.34?'löv':'buske',x,z,t<.34?rr(.7,.95):rr(.7,1.2),t<.34?1.4:.8)}}
  // rita: en grupp per sort och område
  const grupper=new Map();träd.forEach((t,i)=>{const k=t.typ+clamp(floor((t.x+W)/140),0,2)+clamp(floor((t.z+D)/120),0,2);(grupper.get(k)||grupper.set(k,[]).get(k)).push(i)});
  const geo={},M=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),v=new THREE.Vector3(),s=new THREE.Vector3(),c=new THREE.Color();
  for(const[k,L]of grupper){const typ=träd[L[0]].typ,m=new THREE.InstancedMesh(geo[typ]||(geo[typ]=TRÄD[typ]()),träG,L.length);m.castShadow=true;m.receiveShadow=true;L.forEach((i,j)=>{const t=träd[i];t.m=m;t.j=j;M.compose(v.set(t.x,t.y,t.z),q.setFromEuler(e.set(0,t.v,0)),s.setScalar(t.s));m.setMatrixAt(j,M);m.setColorAt(j,c.setScalar(t.ton))});m.computeBoundingSphere();scen.add(m)}
}
// Ett träd som får en smäll gungar till
const gungar=new Set(),_M=new THREE.Matrix4(),_q=new THREE.Quaternion(),_e=new THREE.Euler(0,0,0,'YXZ'),_v=new THREE.Vector3(),_s=new THREE.Vector3(),_c=new THREE.Color();
function smällTräd(i,dx,dz,k){const t=träd[i];if(!t)return;t.vx+=dx*k;t.vz+=dz*k;gungar.add(t)}
function uppdateraTräd(dt){for(const t of gungar){t.vx+=(-t.lx*140-t.vx*5)*dt;t.vz+=(-t.lz*140-t.vz*5)*dt;t.lx+=t.vx*dt;t.lz+=t.vz*dt;const l=clamp(hypot(t.lx,t.lz),0,.4),a=atan2(t.lx,t.lz);_q.setFromAxisAngle(_v.set(cos(a),0,-sin(a)),l);const q2=new THREE.Quaternion().setFromAxisAngle(_s.set(0,1,0),t.v);_q.multiply(q2);_M.compose(_v.set(t.x,t.y,t.z),_q,_s.setScalar(t.s));t.m.setMatrixAt(t.j,_M);t.m.instanceMatrix.needsUpdate=true;if(abs(t.lx)+abs(t.lz)+abs(t.vx)+abs(t.vz)<.004)gungar.delete(t)}}

/* Gräs, blommor och säd i små bitar */
class Tuvor{ // rutnät av strån som kan klippas eller köras ner
  constructor(scen,o){const{x,z,hw,hd,steg,geo,col}=o;this.o=o;this.nx=floor(hw*2/steg);this.nz=floor(hd*2/steg);this.steg=steg;this.x0=x-hw+steg/2;this.z0=z-hd+steg/2;this.st=new Uint8Array(this.nx*this.nz);this.kvar=0;
    this.m=new THREE.InstancedMesh(geo,trä,this.nx*this.nz);this.bas=[];const c=new THREE.Color();for(let j=0;j<this.nz;j++)for(let i=0;i<this.nx;i++){const k=j*this.nx+i,px=this.x0+i*steg+rr(-.2,.2)*steg,pz=this.z0+j*steg+rr(-.2,.2)*steg;const u=o.utan&&o.utan(px,pz);if(u)this.st[k]=2;else this.kvar++;this.bas.push([px,markH(px,pz)+(o.dy||0),pz,rnd()*TAU,u?0:rr(.8,1.2)]);this.m.setColorAt(k,c.setScalar(rr(.86,1.1)));this.sätt(k,1)}
    this.tot=this.kvar;this.m.receiveShadow=true;this.m.computeBoundingSphere();scen.add(this.m)}
  sätt(k,h){const[x,y,z,r,s]=this.bas[k];_M.compose(_v.set(x,y,z),_q.setFromEuler(_e.set(0,r,0)),_s.set(s,s*h,s));this.m.setMatrixAt(k,_M);this.m.instanceMatrix.needsUpdate=true}
  klipp(x,z,r,h=.12){let n=0;const i0=max(0,floor((x-r-this.x0)/this.steg)),i1=min(this.nx-1,ceil((x+r-this.x0)/this.steg)),j0=max(0,floor((z-r-this.z0)/this.steg)),j1=min(this.nz-1,ceil((z+r-this.z0)/this.steg));for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const k=j*this.nx+i;if(this.st[k])continue;const b=this.bas[k];if((b[0]-x)**2+(b[2]-z)**2<r*r){this.st[k]=1;this.kvar--;n++;this.sätt(k,h)}}return n}
  väx(){for(let k=0;k<this.st.length;k++)if(this.st[k]===1){this.st[k]=0;this.kvar++;this.sätt(k,1)}}}
let gräset,säden,säd2;
const strå=(cols,h,n=5,sp=.32,w=.13)=>{const b=new Bygg();for(let i=0;i<n;i++){const a=i/n*TAU+.4,r=i?sp:0,l=h*(i?.8+.25*((i*7)%3)/2:1.1);b.push(sin(a)*r,-.08,cos(a)*r,a,.22);const c=cols[i%cols.length];b.yta([[-w,0,0],[w,0,0],[0,l,.03]],c,3);b.yta([[w,0,0],[-w,0,0],[0,l,.03]],c,3);b.pop()}return b.geo()};
function byggGräs(scen){
  gräset=new Tuvor(scen,{x:slottsgräs.x,z:slottsgräs.z,hw:slottsgräs.hw,hd:slottsgräs.hd,steg:.82,geo:strå(['#6f9c45','#7fae50','#8bb95a'],.85,6,.34,.15),utan:(x,z)=>dist(x,z,slottsgräs.x,slottsgräs.z)<3.7||rabatter.some(r=>dist(x,z,r[0],r[1])<1.9)});
  const korn=strå(['#e3b64a','#d9a63c','#eec868'],1.35,5,.3,.11);säden=new Tuvor(scen,{x:åkrar[0][0],z:åkrar[0][1],hw:åkrar[0][2]-.8,hd:åkrar[0][3]-.8,steg:1.05,geo:korn,dy:.25});
  säd2=new Tuvor(scen,{x:åkrar[1][0],z:åkrar[1][1],hw:åkrar[1][2]-.8,hd:åkrar[1][3]-.8,steg:1.25,geo:(()=>{const b=new Bygg();b.boll(0,.2,0,.42,'#6fa34a',{seg:7,ring:4,sy:.8});b.boll(0,.36,0,.24,'#a9c96a',{seg:6,ring:3});return b.geo()})(),dy:.25});
  // spridda tuvor och blommor
  const sort=[strå(['#7ba24c','#8cb457'],.42,4,.16,.07),...[['#f6f3ea','#f0c53a'],['#f0c53a','#e39a2b'],['#5c86c9','#dfe7f3'],['#e58fa0','#f0c53a']].map(([a,c])=>{const b=new Bygg();for(let i=0;i<3;i++){const u=i*2.1,x=sin(u)*.22,z=cos(u)*.22,h=.34+i*.08;b.cyl(x,-.1,z,.018,h+.08,'#6b9a45',{seg:4,f:0});b.svarv(x,h,z,[[0,0],[.12,.03],[0,.05]],a,{seg:7});b.boll(x,h+.045,z,.045,c,{seg:5,ring:3})}return b.geo()})];
  const L=sort.map(()=>[]);for(let i=0;i<9000;i++){const x=rr(-W+2,W-2),z=rr(-D+2,D-2);if(fältV(0,x,z)<.5||fältV(1,x,z)<.3||fältV(2,x,z)<.3||fältV(3,x,z)<.4||markH(x,z)<.6||abs(z+30)<2.6&&abs(x)<150)continue;if(förbjudet.some(([a,b,w,d],k)=>k<4&&k!==3&&abs(x-a)<w-3&&abs(z-b)<d-3)||åkrar.some(a=>abs(x-a[0])<a[2]&&abs(z-a[1])<a[3]))continue;const äng=noise(x*.05+20,z*.05);if(lineDist(x,z,spårP,true)<2.4)continue;const t=äng>.1&&rnd()<.55?1+floor(rnd()*4*.999):0;L[t].push([x,z])}
  L.forEach((p,t)=>{const gr=new Map();p.forEach(q=>{const k=clamp(floor((q[0]+W)/105),0,3)*10+clamp(floor((q[1]+D)/90),0,3);(gr.get(k)||gr.set(k,[]).get(k)).push(q)});for(const g of gr.values()){const m=new THREE.InstancedMesh(sort[t],trä,g.length);g.forEach(([x,z],i)=>{_M.compose(_v.set(x,markH(x,z),z),_q.setFromEuler(_e.set(0,rnd()*TAU,0)),_s.setScalar(rr(.8,1.5)));m.setMatrixAt(i,_M)});m.computeBoundingSphere();m.receiveShadow=true;scen.add(m);småplock.push(m)}});
}
const småplock=[];       // döljs på långt håll
const rabatter=[[-119,-122],[-97,-122],[-119,-111],[-97,-111]];
