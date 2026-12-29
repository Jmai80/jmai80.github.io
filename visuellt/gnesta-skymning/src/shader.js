export const GEM = /*glsl*/`
precision highp float; precision highp sampler2DArray; precision highp samplerCube;
uniform sampler2DArray tFarg,tNorm; uniform sampler2D tSkylt,tSpegel,tMark,tLmS,tLmL; uniform samplerCube tP0,tP1; uniform float uPb,uSky,uLamp,uTid,uVat,uProv,uExpo,uNattF; uniform vec2 uUpp; uniform vec3 uKam;
uniform vec3 uLP[4],uLD[4],uLC[4];
#define PI 3.14159265
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+7.1;a*=.5;}return s;}
vec3 lin(vec3 c){return pow(c,vec3(2.2));}
vec3 miljo(vec3 d,float r){float l=r*6.;vec3 a=mix(textureLod(tP0,d,l).rgb,textureLod(tP1,d,l).rgb,uPb);return a;}
float schlick(float c,float f0,float r){return f0+(max(1.-r,f0)-f0)*pow(clamp(1.-c,0.,1.),5.);}
const float SK[16]=float[16](1.,.5,.5,.962,.833,.42,.952,.833,.7,.6,.9,.55,.5,.8,1.,.9);
// strålkastare (egna och mötande): xyz riktning, halvljusmönster
void stralar(vec3 P,vec3 N,vec3 V,float ro,inout vec3 dif,inout vec3 spe){
 for(int i=0;i<4;i++){ if(uLC[i].r<=0.)continue; vec3 L=uLP[i]-P;float d2=dot(L,L);L/=sqrt(d2);float nl=clamp(dot(N,L)*.94+.06,0.,1.);vec3 D=uLD[i];float c=dot(-L,D);
  vec3 q=-L-D*c;float el=q.y;vec2 sd=normalize(D.xz+1e-5);float az=dot(q.xz,vec2(-sd.y,sd.x));float m=exp(-az*az*7.)*smoothstep(.035,-.02,el)*smoothstep(-.55,-.03,el)*step(0.,c);m+=.012*step(0.,c)*exp(-az*az*4.);
  vec3 e=uLC[i]*m/(d2+2.);dif+=e*nl;vec3 H=normalize(L+V);float a=ro*ro+.002;float nh=max(dot(N,H),0.);float t=nh*nh*(a*a-1.)+1.;spe+=e*nl*a*a/(PI*t*t)*.25*schlick(max(dot(V,H),0.),.04,ro);}}
`
export const VS_S = /*glsl*/`
in vec4 position;in vec4 aN;in vec2 aU;in vec4 aC;in vec4 aS;in vec4 aL;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;uniform vec3 uLo,uSt;uniform float uDyn;
out vec3 vP,vN,vC,vSky,vLa;out vec2 vU;flat out float vLay,vE;out float vD;
void main(){float w=position.w;vLay=floor(w/256.);vE=w-vLay*256.;vec4 p=modelMatrix*vec4(uLo+position.xyz/65535.*uSt,1.);vP=p.xyz;vN=mat3(modelMatrix)*aN.xyz;vU=(vLay==14.||vLay==16.||vLay==17.)?aU/32767.:aU/256.;vC=aC.rgb;
vec3 s=aS.rgb*aS.a,l=aL.rgb*aL.a;vSky=s*s;vLa=l*l*8.;vec4 v=viewMatrix*p;vD=-v.z;gl_Position=projectionMatrix*v;
}`
// smått, väggar, bilar, kupé
export const FS_S = /*glsl*/`
in vec3 vP,vN,vC,vSky,vLa;in vec2 vU;flat in float vLay,vE;in float vD;uniform float uDyn,uKlY,uKupe;uniform vec3 uKL,uKLd,uGlod;
#ifdef VAGG
in vec2 vLm;
#endif
layout(location=0) out vec4 ut;
vec3 rum(vec2 uv,vec3 rd,vec3 seed,float em){ // låtsasrum bakom fönsterglas
 float w=max(.5,seed.b*255./50.),h=1.4;vec2 p=uv*vec2(w,h);float r1=h1(seed.rg*7.3),r2=h1(seed.gr*3.1+.2);vec3 d=vec3(rd.x,rd.y,max(.05,rd.z));
 vec3 lo=vec3(-.7,-.9,0.),hi=vec3(w+.7,h+.35,3.2);vec3 o=vec3(p,0.);vec3 t=(mix(lo,hi,step(0.,d))-o)/d;float tm=min(t.x,min(t.y,t.z));vec3 q=o+d*tm;
 vec3 vk=mix(vec3(.55,.47,.36),mix(vec3(.38,.45,.42),vec3(.6,.42,.33),r2),r1);vec3 c=vk;if(tm==t.y)c=d.y>0.?vec3(.75,.72,.66):vec3(.25,.16,.09);
 if(tm==t.z){vec2 g=abs((q.xy-vec2(w*(.3+.4*r1),.75))/vec2(.45,.32));if(max(g.x,g.y)<1.)c=max(g.x,g.y)>.88?vec3(.05):mix(vec3(.2,.3,.35),vec3(.6,.4,.2),vn(q.xy*5.+r1*9.));if(q.y<-.05+.35*r2)c=mix(vec3(.18,.12,.09),vec3(.2,.24,.28),r1);}
 vec3 lp=vec3(w*(.25+.5*r2),h*(.72-.3*r1),1.8);float dl=length(q-lp);vec3 li=vec3(1.,.66,.36)*(1./(1.+dl*dl*1.1))*2.6;vec3 a=lp-o;float hh=length(cross(a,d))/length(d);li*=.75;c=c*li+vec3(1.,.72,.42)*smoothstep(.2,.13,hh)*3.;
 float g=.10+.16*r1;float gx=min(p.x,w-p.x)/w;float fold=.72+.28*sin(p.x*46.+r2*9.+sin(p.x*13.)*1.4);float gm=smoothstep(g+.012,g-.012,gx);vec3 gc=mix(vec3(.75,.68,.56),mix(vec3(.45,.5,.46),vec3(.7,.45,.33),r1),step(.6,r2));c=mix(c,gc*fold*vec3(1.,.72,.45)*.85,gm);
 if(r2>.80)c=vec3(.95,.72,.46)*(.62+.07*sin(p.y*90.))*(.7+.3*p.y); if(r1>.3&&r1<.62){float bl=smoothstep(.3,.24,p.y+.05*sin(p.x*17.+r1*40.)*vn(p*9.))*step(.25,vn(vec2(p.x*7.+r2*30.,2.)));c=mix(c,vec3(.03,.06,.02),bl);}
 float s=em/255.;vec3 mork=vec3(.018,.02,.026)+mix(vec3(0.),gc*fold*.05,gm);return mix(mork,c*s*s*3.2,step(.01,em));}
void main(){
 if(vP.y<uKlY)discard;
 int L=int(vLay+.5);vec3 Ng=normalize(vN);vec3 V=normalize(uKam-vP);if(L==14&&dot(Ng,V)<0.)Ng=mix(Ng,-Ng,.0);
#ifdef VAGG
 vec3 sky=texture(tLmS,vLm).rgb,la=texture(tLmL,vLm).rgb;sky=pow(sky,vec3(2.2))*.55;la=pow(la,vec3(2.2))*3.;
#else
 vec3 sky=vSky,la=vLa;
#endif
 vec3 tint=lin(vC),alb=tint,em=vec3(0.);float ro=.6,ao=1.,f0=.04;vec3 N=Ng;float alfa=1.;
 if(L==16){vec4 s=texture(tSkylt,vU);if(s.a<.35)discard;alb=lin(s.rgb)*tint;ro=.35;float e=vE/255.;em=alb*e*e*3.4*uLamp;}
 else if(L==17){vec3 up=vec3(0,1,0),T=normalize(cross(up,Ng));vec3 I=-V;vec3 rd=vec3(dot(I,T),I.y,-dot(I,Ng));float f=schlick(max(dot(Ng,V),0.),.05,.0);float vag=(vn(vP.xz*1.3+vP.y*1.7)-.5)*.012;vec3 R=reflect(I,normalize(Ng+T*vag+up*vag*.7));
   ut=vec4(rum(vU,rd,vC,vE)*mix(.25,1.,uLamp)*(1.-f)+miljo(R,.05)*f*1.15,1.);return;}
 else{ vec2 uv=vU*(L==14?1.:SK[L]);float k=min(vLay,18.);if(L>=18)k=0.;
  vec4 a=texture(tFarg,vec3(uv,k));vec3 nm=texture(tNorm,vec3(uv,k)).rgb;
  if(L==14){float al=a.a;float mip=max(0.,log2(length(fwidth(uv))*720.));al*=1.+mip*.28;al=(al-.5)/max(fwidth(al),1e-4)+.5;if(al<.02)discard;alfa=clamp(al,0.,1.);alb=tint*a.rgb*2.1;ro=.5;}
  else{alb=tint*a.rgb*1.32;ro=a.a;}
  if(L!=18){vec3 dx=dFdx(vP),dy=dFdy(vP);vec2 ux=dFdx(uv),uy=dFdy(uv);vec3 T=normalize(dx*uy.y-dy*ux.y+1e-7),B=normalize(dy*ux.x-dx*uy.x+1e-7);T*=sign(ux.x*uy.y-ux.y*uy.x+1e-12);B*=sign(ux.x*uy.y-ux.y*uy.x+1e-12);vec2 n=nm.xy*2.-1.;float nst=(L==14?.5:1.)*clamp(1.4-vD*.012,.25,1.);N=normalize(Ng*sqrt(max(.05,1.-dot(n,n)))+(T*n.x+B*n.y)*nst);ao=nm.b;}
  if(L==1||L==2||L==6||L==3||L==12||L==7||L==11){ // väder och smuts på fasader
   float st=vn(vec2(dot(vP.xz,vec2(.7,.72))*3.,vP.y*.22))*.6+vn(vP.xz*.35+vP.y*.2)*.6;alb*=.80+.30*st;alb*=mix(1.,.72+.28*smoothstep(0.,.9,vU.y+.3*vn(vP.xz*2.)),step(-.5,vU.y)*step(abs(Ng.y),.3)*step(vU.y,2.));}
  if(L==4||L==15||L==9){alb*=.7+.55*fb(vP.xz*.8);}
  if(Ng.y>.25&&L!=14&&uKupe<.5){ro=mix(ro,L==4||L==15||L==12||L==11?.55:.28,uVat*.8);alb*=mix(1.,.62,uVat*.8);}else if(L!=14&&uKupe<.5)ro=mix(ro,ro*.72,uVat);
 }
 if(L==18){ro=.06;f0=.045;}if(L==12){f0=.09;ro=min(ro,.42);}if(L==7){f0=.05;ro*=.7;}
 vec3 E;vec3 spec=vec3(0.),dif=vec3(0.);
 if(uKupe>.5){if(L==0)ro=max(ro,.62);float hem=.5+.5*N.y;E=textureLod(tP0,N,5.).rgb*mix(.05,.55,hem)*1.0;float k=max(0.,dot(N,uKLd));E+=uKL*(k*.75+.10*hem);E+=uGlod*max(0.,dot(N,normalize(vec3(-.3,.1,1.)*1.)))*.0+uGlod*.25*smoothstep(1.2,.7,vP.y-uKam.y+1.2);f0=.035;if(L==18&&tint.r>.85){vec3 q=miljo(reflect(-V,Ng),.10)*.8;ut=vec4(q,1.);return;}}
 else if(uDyn>.5){E=mix(textureLod(tP0,N,5.).rgb,textureLod(tP1,N,5.).rgb,uPb)*mix(.35,1.,smoothstep(-1.,1.,N.y));}
 else{float r=clamp(1.+.75*dot(N-Ng,normalize(vec3(.12,1.,.08))),.35,1.7);float r2=clamp(1.+1.3*dot(N-Ng,normalize(vec3(-.35,.8,.45))),.3,1.9);E=sky*uSky*r+la*uLamp*r2;}
 if(L==14&&uKupe<.5){float tr=.5+.5*dot(-V,normalize(vec3(-.97,.05,-.22)));E*=1.+.5*tr;}
 stralar(vP,N,V,max(ro,.12),dif,spec);
 float nv=max(dot(N,V),.001);vec3 R=reflect(-V,N);float F=schlick(nv,f0,ro);float occ=1.;if(uKupe<.5&&uDyn<.5&&L!=18){float el=dot(E,vec3(.33));occ=clamp(el*5.,.04,1.);}
 vec3 sp=miljo(R,ro)*F*occ*(L==14?.35:1.);if(uKupe>.5)sp*=.55;
 float e=vE/255.;if(L!=16&&vE>0.){em=tint*(vE>249.?46.:15.*e*e)*(uKupe>.5?1.:mix(.45,1.,uLamp));if(vE>249.)alb*=0.;}
 if(uKupe>.5&&L==16)em=alb*vE/255.*1.3;
 vec3 c=alb*(E+dif)*ao+(sp+spec)*ao+em;
#ifdef DIS
 float dm=1.-exp(-max(0.,vD-20.)*.0011);c=mix(c,textureLod(tP0,vec3(-V.x,.06,-V.z),5.).rgb*.9,dm);
#endif
 ut=vec4(c,alfa);}`
export const VS_W = /*glsl*/`
in vec3 position;in vec3 normal;in vec2 aU;in float aLay;in vec3 aC;in vec2 aLm;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;
out vec3 vP,vN,vC,vSky,vLa;out vec2 vU,vLm;flat out float vLay,vE;out float vD;
void main(){vP=position;vN=normal;vU=aU;vLay=aLay;vE=0.;vC=aC;vLm=vec2(aLm.x,1.-aLm.y);vSky=vLa=vec3(0.);vec4 v=viewMatrix*vec4(position,1.);vD=-v.z;gl_Position=projectionMatrix*v;}`
export const VS_M = /*glsl*/`
in vec3 position;in float aF;uniform mat4 viewMatrix,projectionMatrix;out vec3 vP;out float vF,vD;void main(){vP=position;vF=aF;vec4 v=viewMatrix*vec4(position,1.);vD=-v.z;gl_Position=projectionMatrix*v;}`
export const FS_M = /*glsl*/`
in vec3 vP;in float vF,vD;uniform vec4 uReg;uniform float uSpegel,uPlan,uKlY;uniform mat4 uSpM;layout(location=0) out vec4 ut;
vec4 lag(float l,vec2 p){return texture(tFarg,vec3(p,l));}
void main(){
 vec2 p=vP.xz;vec2 uv=vec2((p.x-uReg.x)/(uReg.y-uReg.x),1.-(p.y-uReg.z)/(uReg.w-uReg.z));vec3 V=normalize(uKam-vP);float yt=step(1.5,vF)*step(vF,3.5);
 vec3 w=texture(tMark,vec2(uv.x,1.-uv.y)).rgb;w=smoothstep(.32,.68,w);if(yt>.5){w=vF>2.5?vec3(1,0,0):vec3(0,0,1);}if(vF>3.5)w=vec3(0,1,0);
 vec3 sky=pow(texture(tLmS,uv).rgb,vec3(2.2))*.55,la=pow(texture(tLmL,uv).rgb,vec3(2.2))*3.;if(yt>.5){sky=vec3(.17,.17,.2);la=vec3(.01,.006,.003);}
 float g1=fb(p*.21),g2=fb(p*.9+3.),g3=vn(p*.047+9.);
 vec2 qr=mat2(.981,-.195,.195,.981)*p;vec4 a=lag(5.,qr*.5),b=lag(5.,qr*.187+.3);float lapp=smoothstep(.52,.53,vn(floor(qr*vec2(.16,.45))*7.7)*step(.72,h1(floor(qr*vec2(.16,.45)))));
 vec3 asf=mix(a.rgb,b.rgb,.3)*vec3(.185,.183,.186)*(.72+.6*g1)*(.85+.3*g2);asf=mix(asf,asf*.62,lapp);
 float spr=abs(fb(p*.55+20.)-.47);spr=smoothstep(.006,.0,spr)*smoothstep(.45,.6,g3);asf*=1.-.65*spr;
 vec4 pl=lag(6.,qr*.952);vec3 pla=pl.rgb*vec3(.40,.38,.355)*(.62+.72*g1)*(.85+.3*g2);vec4 gr=lag(9.,p*.6),gr2=lag(9.,p*.23);vec3 gra=mix(gr.rgb,gr2.rgb,.4)*vec3(.115,.145,.045)*(.5+1.*g2);
 float lov=step(.965,h1(floor(p*7.)))*smoothstep(.09,.05,length(fract(p*7.)-.5-.25*(h1(floor(p*7.)+3.)-.5))/7.*3.)*smoothstep(.35,.7,vn(p*.13+4.));
 vec4 pa=lag(5.,qr*.43+.5);vec3 par=pa.rgb*vec3(.27,.262,.25)*(.65+.6*g1)*(.85+.3*g2);float s=clamp(1.-w.r-w.g-w.b,0.,1.);
 vec3 alb=asf*w.r+pla*w.g+gra*w.b+par*s;vec2 n=((lag(5.,qr*.5).rg*0.)+(texture(tNorm,vec3(qr*.5,5.)).rg*2.-1.)*(w.r+s)+(texture(tNorm,vec3(qr*.952,6.)).rg*2.-1.)*w.g+(texture(tNorm,vec3(p*.6,9.)).rg*2.-1.)*w.b);
 float blad_=lov*(1.-w.b*.5);alb=mix(alb,mix(vec3(.30,.17,.04),vec3(.22,.20,.05),h1(floor(p*7.)+1.)),blad_);
 float hard=1.-w.b;float mk=step(.5,vF)*step(vF,1.5);if(mk>.5){float sl=smoothstep(.30,.52,fb(p*3.1)*.6+a.r*.5);alb=mix(asf,vec3(.60,.60,.58)*(.75+.3*g2),sl*.92);}
 // vatten: hinna överallt, pölar i sänkor
 float lag_=fb(p*.33+11.)*.72+fb(p*1.35)*.28;float pol=smoothstep(.565,.62,lag_+(w.r*.0)-w.g*.045+s*.02)*hard*uVat;float vat=uVat*mix(.80,1.,hard)*mix(1.,.55,w.b);
 alb*=mix(1.,mix(.52,.36,pol),vat*hard);alb=mix(alb,alb*.8,vat*w.b);float dst=clamp(vD/60.,0.,1.);
 n*=mix(1.,.06,pol)*mix(1.,.55,vat)*(1.-.6*dst);
 // regnringar i pölarna
 if(uUpp.x>0.&&vD<22.){for(int i=0;i<2;i++){vec2 q=p*(i==0?3.1:4.3)+float(i)*3.7;vec2 c=floor(q);float t=fract(uTid*.9+h1(c+float(i)));vec2 o=vec2(h1(c+1.3),h1(c+2.7))*.6+.2;vec2 d=fract(q)-o;float r=length(d);float v=sin((r-t*.42)*70.)*smoothstep(.07,0.,abs(r-t*.42))*(1.-t);n+=d/max(r,.01)*v*.42*uUpp.x*(.25+.75*pol)*(1.-dst);}}
 vec3 N=normalize(vec3(n.x,1.,-n.y));float ro=mix(.82,mix(.31,.05,pol),vat*hard);ro=mix(ro,.6,w.b*.7);if(mk>.5)ro+=.06;
 float r1=clamp(1.+1.1*(n.x*.4+n.y*.4),.4,1.6);float ao=mix(1.,texture(tNorm,vec3(qr*.952,6.)).b,w.g);vec3 E=(sky*uSky+la*uLamp*r1)*ao;vec3 dif=vec3(0.),spe=vec3(0.);stralar(vP,N,V,max(ro,.16),dif,spe);
 float nv=max(V.y*.999,.001);float F=schlick(max(dot(N,V),.001),mix(.035,.021,vat),ro*.6);vec3 R=reflect(-V,N);vec3 rf;
 if(uSpegel>.5){ // planspegling, utdragen på höjden som på riktig våt asfalt
  vec4 q=uSpM*vec4(vP.x,uPlan,vP.z,1.);vec2 su=q.xy/q.w*.5+.5;float bl=ro*ro*9.;vec2 off=vec2(n.x,-n.y)*vec2(.05,.12)*(1.-.5*dst);su+=off;float lod=clamp(log2(1.+bl*9.),0.,5.);vec3 sm=vec3(0.);float ws=0.;float jit=h1(gl_FragCoord.xy+fract(uTid)*0.)-.5;
  for(int i=-4;i<=4;i++){float x=(float(i)+jit)/4.;float k=exp(-x*x*2.2);vec2 u=su+vec2(x*.004*bl,x*.085*bl);sm+=min(textureLod(tSpegel,u,lod).rgb,vec3(9.))*k;ws+=k;}rf=sm/ws;}
 else rf=miljo(R,ro)*clamp(dot(sky,vec3(3.))+.1,0.,1.);
 float oc=mix(1.,clamp(dot(sky*uSky+la*uLamp,vec3(4.)),.15,1.),.4);
 {float dy=abs(vP.y-uPlan);rf=mix(rf,miljo(R,.6)*.45,smoothstep(.7,1.8,dy));}rf*=1.-.88*w.b;
 vec3 c=alb*(E+dif)+rf*F*mix(.5,1.,vat)*mix(.72,1.,pol)*oc+spe*mix(.4,1.6,vat);
#ifdef DIS
 float dm=1.-exp(-max(0.,vD-20.)*.0011);c=mix(c,textureLod(tP0,vec3(-V.x,.06,-V.z),5.).rgb*.9,dm);
#endif
 ut=vec4(c,1.);}`
export const VS_G = /*glsl*/`in vec3 position;in vec3 normal;uniform mat4 viewMatrix,projectionMatrix;out vec3 vP,vN;void main(){vP=position;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`
export const FS_G = /*glsl*/`in vec3 vP,vN;uniform float uKlY;layout(location=0) out vec4 ut;void main(){
 if(vP.y<uKlY)discard;
 vec3 N=normalize(vN),V=normalize(uKam-vP);if(dot(N,V)<0.)N=-N;vec3 T=normalize(cross(vec3(0,1,0),N));float a=(vn(vP.xz*.9+vP.y*1.1)-.5)*.014;vec3 R=reflect(-V,normalize(N+T*a+vec3(0,a*.6,0)));float F=schlick(max(dot(N,V),0.),.075,0.);vec3 c=miljo(R,.03)*F*1.1;float sm=smoothstep(.5,.8,fb(vP.xz*2.+vP.y*3.))*.02;ut=vec4(c+sm*vec3(.3,.28,.25)*uLamp*.4,F*.8+.03+sm);}`
export const FS_H = /*glsl*/`in vec3 vR;uniform sampler2D tHim;layout(location=0) out vec4 ut;void main(){vec3 d=normalize(vR);float u=atan(d.z,d.x)/(2.*PI)+.5;float e=asin(clamp(d.y,-1.,1.));float v=(PI*.5-e)/PI*2048./1100.;vec2 dx=vec2(length(fwidth(d))/(2.*PI),0.);
 vec3 c=pow(textureLod(tHim,vec2(u,min(v,.999)),0.).rgb,vec3(2.2))*4.;if(d.y<-.02)c=mix(c,vec3(.03),smoothstep(-.02,-.1,d.y));c*=uSky;c=mix(c*mix(vec3(1.),vec3(.55,.75,1.25),uNattF),c,1.-uNattF);
 vec2 g=d.xz/(abs(d.y)+.12)*90.;vec2 i=floor(g);float s=step(.994,h1(i))*smoothstep(.32,.0,length(fract(g)-.5))*smoothstep(.12,.4,d.y);c+=s*uNattF*vec3(.5,.55,.7)*h1(i+4.)*smoothstep(.5,.2,fb(d.xz/(d.y+.12)*2.5));
 c+=vec3(.05,.033,.018)*uLamp*uNattF*exp(-max(d.y,0.)*7.);ut=vec4(c,1.);}`
export const VS_R = /*glsl*/`in vec3 position;in vec3 aO;uniform mat4 viewMatrix,projectionMatrix;uniform vec3 uKam;uniform float uTid;uniform vec4 uLy[6];uniform vec3 uFart;out float vA;out vec3 vC;void main(){vec3 b=vec3(16.,9.,16.);vec3 o=aO*b;o.y-=uTid*7.5;o.x+=uTid*.7;vec3 c=uKam+mod(o-uKam,b)-b*.5;vec3 d=normalize(vec3(.09,-1.,0.)-uFart*.13);vec3 s=normalize(cross(d,uKam-c));float dist=length(uKam-c);vec3 p=c+s*position.x*.0016*(1.+dist*.12)+d*position.y*.17;vC=vec3(.05,.055,.07);for(int i=0;i<6;i++){vec3 q=uLy[i].xyz-c;float r=dot(q,q);vC+=vec3(1.,.66,.36)*uLy[i].w*1.5/(r+.8)*smoothstep(-.2,.6,q.y/sqrt(r));}vA=(1.-abs(position.y))*smoothstep(.8,2.5,dist)*smoothstep(8.5,5.,dist);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`
export const FS_R = /*glsl*/`in float vA;in vec3 vC;uniform float uRegn;layout(location=0) out vec4 ut;void main(){ut=vec4(vC*vA*.55*uRegn,0.);}`
export const FS_KOMP = /*glsl*/`in vec2 vUv;uniform sampler2D tS,tD;uniform mat4 uInv,uFVP,uBil;uniform vec3 uBK;uniform float uTid,uRegn,uTork,uTorkT,uRut,uOsk,uAsp;uniform vec2 uUt;layout(location=0) out vec4 ut;
#define PI 3.14159265
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}vec2 h2(vec2 p){float n=h1(p);return vec2(n,h1(p+n+3.1));}
float sedan(vec2 p){float s=30.;float T=1.5;for(int i=0;i<2;i++){vec2 q=p-(i==0?vec2(-.60,-.05):vec2(.02,-.05));float R=i==0?.66:.60;float r=length(q);if(r>.10&&r<R){float a=atan(q.y,q.x);float f=(a-.07)/(1.92-.07);if(f>0.&&f<1.){float t1=T/(2.*PI)*acos(1.-2.*f),t2=T-t1;float x=uTorkT>t2?uTorkT-t2:uTorkT>t1?uTorkT-t1:uTorkT+uTork-t2;s=min(s,x);}}}return min(s,14.);}
vec3 droppar(vec2 p,float al){vec2 n=vec2(0.);float m=0.;for(int i=0;i<4;i++){float s=i==0?34.:i==1?62.:i==2?120.:210.;vec2 q=p*s+float(i)*17.3;vec2 c=floor(q);vec2 r=h2(c);float liv=h1(c+9.1);float tk=al*(i==0?.020:i==1?.040:i==2?.075:.10)*(.15+uRegn);if(liv<min(tk,i==0?.20:i==1?.26:.36)){vec2 d=fract(q)-.5-(r-.5)*.5;d.y*=.86;float rad=(.17+.24*r.x)*min(1.,.45+.25*(tk-liv)*9.);d+=.03*vec2(sin(d.y*19.+r.x*9.),cos(d.x*17.+r.y*9.));float l=length(d);if(l<rad){float k=l/rad;n=d/rad*k*(1.+.4*k);m=smoothstep(1.,.86,k);}}}
 for(int i=0;i<2;i++){float w=i==0?.085:.13;float c=floor(p.x/w);float r=h1(vec2(c,float(i)+5.));float sp=.05+.09*r;float yy=p.y+uTid*sp*uRegn+r*7.;float cy=floor(yy/.7);float r2=h1(vec2(c,cy));if(r2<.32*min(1.,al*.12)){float x=(fract(p.x/w)-.5)*w-.018*sin(yy*13.+r*6.)-.006*sin(yy*41.);float fy=fract(yy/.7)*.7-.12;float rad=.0052;vec2 d=vec2(x,fy*.75);float l=length(d);if(l<rad){n=d/rad;m=1.;}else if(fy>0.&&fy<.45&&abs(x)<.0026*(1.-fy*1.6)){float k=x/.0026;n=vec2(k*.6,0.);m=.55*(1.-fy*2.);}}}
 return vec3(n,m);}
void main(){float z=texture(tD,vUv).r;vec4 w=uInv*vec4(vec3(vUv,z)*2.-1.,1.);w/=w.w;vec4 f=uFVP*w;vec2 v=(vUv-(f.xy/f.w*.5+.5))*uOsk;float l=length(v);v*=min(1.,.045/max(l,1e-5));
 vec2 uv=vUv;float m=0.,al=0.;vec2 o=vec2(0.);float lod=0.,sm=0.;
 if(uRut>.5){vec4 q=uInv*vec4(vUv*2.-1.,1.,1.);vec3 rd=normalize((uBil*vec4(normalize(q.xyz/q.w-uBK),0.)).xyz);vec3 ro=(uBil*vec4(uBK,1.)).xyz;vec3 a=vec3(0.,.93,-1.12),t=normalize(vec3(0.,.49,.70)),n=vec3(0.,-t.z,t.y);n=normalize(cross(vec3(1,0,0),t));float dn=dot(rd,n);float h=dot(a-ro,n)/dn;if(h>0.&&rd.z<-.05){vec3 hp=ro+rd*h;vec2 p=vec2(hp.x,dot(hp-a,t));if(abs(p.x)<.85&&p.y>-.05&&p.y<.92){al=sedan(p);vec3 d=droppar(p,al);float fw=length(fwidth(p))*uUt.y;o=-d.xy*d.z;m=d.z;sm=smoothstep(.35,0.,al)*uRegn;lod=.35*smoothstep(4.,28.,al)*uRegn;}}
  else if(abs(rd.x)>.3){float hx=((rd.x>0.?.79:-.79)-ro.x)/rd.x;vec3 hp=ro+rd*hx;vec2 p=hp.zy*vec2(1.,1.);vec3 d=droppar(p+3.,26.);o=-d.xy*d.z;m=d.z;lod=.4*uRegn;}}
 vec3 c=vec3(0.);float ws=0.;float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 if(m>.02){vec2 u=clamp(uv+o*vec2(.16/uAsp*1.3,.20),vec2(.002),vec2(.998));c=textureLod(tS,u,2.2).rgb;c=mix(textureLod(tS,uv,1.).rgb,c*(.86+.35*max(0.,-o.y*-1.)),m);}
 else{for(int i=0;i<9;i++){float t=(float(i)+j)/9.-.5;vec2 u=uv+v*t+vec2(0.,sm*(t)*.012);c+=min(textureLod(tS,u,lod*2.+sm*1.2).rgb,vec3(30.));ws+=1.;}c/=ws;}
 ut=vec4(c,1.);}`
export const FS_NED = /*glsl*/`in vec2 vUv;uniform sampler2D tS;uniform vec2 uPx;uniform float uF;layout(location=0) out vec4 ut;void main(){vec3 c=texture(tS,vUv).rgb*4.;for(int i=0;i<4;i++){vec2 d=vec2(i%2==0?-1.:1.,i<2?-1.:1.);c+=texture(tS,vUv+d*uPx).rgb*2.;c+=texture(tS,vUv+(i<2?vec2(d.x*2.,0.):vec2(0.,d.x*2.))*uPx).rgb;}c/=16.;if(uF>.5)c=min(c,vec3(24.));ut=vec4(max(c,0.),1.);}`
export const FS_UPP = /*glsl*/`in vec2 vUv;uniform sampler2D tS,tB;uniform vec2 uPx;uniform float uK;layout(location=0) out vec4 ut;void main(){vec3 c=vec3(0.);for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)c+=texture(tS,vUv+vec2(x,y)*uPx).rgb*(x==0?2.:1.)*(y==0?2.:1.);ut=vec4(texture(tB,vUv).rgb+c/16.*uK,1.);}`
export const FS_SLUT = /*glsl*/`in vec2 vUv;uniform sampler2D tS,tB;uniform float uExpo,uTid,uBl,uSvart,uAsp;layout(location=0) out vec4 ut;
vec3 agx(vec3 v){const mat3 A=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);v=A*v;v=clamp(log2(max(v,1e-10)),-12.47393,4.026069);v=(v+12.47393)/(4.026069+12.47393);vec3 x=v*v,y=x*x;v=15.5*y*x-40.14*y*v+31.96*y-6.868*x*v+.4298*x+.1191*v-.00232;
 float l=dot(v,vec3(.2126,.7152,.0722));v=pow(max(v,0.),vec3(1.30))*1.04;v=l+1.16*(v-l);const mat3 B=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);return B*v;}
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+uTid*3.7)*43758.5453);}
void main(){vec2 d=vUv-.5;float r2=dot(d*vec2(uAsp/1.6,1.),d*vec2(uAsp/1.6,1.));vec2 k=d*r2*.0028;vec3 c=vec3(texture(tS,vUv-k).r,texture(tS,vUv).g,texture(tS,vUv+k).b);c=mix(c,texture(tB,vUv).rgb,uBl);c*=uExpo*(1.-.55*smoothstep(.12,.75,r2*1.6));c=agx(c);float l=dot(c,vec3(.33));float g=(h(gl_FragCoord.xy)+h(gl_FragCoord.xy+7.)-1.);c+=g*.022*(1.-l*.7);ut=vec4(clamp(c,0.,1.)*uSvart,1.);}`
export const VS_F = /*glsl*/`in vec3 position;out vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`
