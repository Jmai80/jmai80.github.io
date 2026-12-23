// Himlen, diset och ljuset. dag = 0 är blå timme, dag = 1 är när solen är uppe. Allt räknas ur det talet.
import * as T from 'three';
export const AZ = new T.Vector2(.68, .733).normalize();
export const solhojd = t => -.085 + .185 * t;
export const solrikt = (t, ut = new T.Vector3()) => ut.set(AZ.x, solhojd(t), AZ.y).normalize();
export const DIS = `
vec3 solr(float t){return normalize(vec3(${AZ.x.toFixed(4)},-.085+.185*t,${AZ.y.toFixed(4)}));}
vec3 disfarg(vec3 r,float t){vec2 h=normalize(r.xz+1e-5);float a=max(dot(h,vec2(${AZ.x.toFixed(4)},${AZ.y.toFixed(4)})),0.),up=smoothstep(.40,.72,t);
  vec3 c=mix(vec3(.030,.055,.135),vec3(.20,.29,.47),t),v=mix(vec3(.52,.155,.075),vec3(1.20,.60,.27),smoothstep(.1,.85,t));c=mix(c,v,pow(a,mix(3.2,4.5,t))*mix(.62,.86,t));
  float b=max(-dot(h,vec2(${AZ.x.toFixed(4)},${AZ.y.toFixed(4)})),0.);c+=vec3(.16,.055,.085)*pow(b,1.5)*smoothstep(.15,.6,t);c+=vec3(1.5,.80,.36)*pow(a,26.)*(.10+.75*up);return c;}
float dismangd(float d){return 1.-exp(-pow(d*.00075,1.3));}
float dimma(vec3 k,vec3 v){float l=length(v),b=.42,y0=max(k.y,0.),dy=v.y;float e=exp(-b*y0),q=abs(dy)>.02?(1.-exp(-b*max(dy,-y0)))/(b*dy):1.;return 1.-exp(-l*.0042*e*max(q,0.));}
vec3 disa(vec3 c,vec3 v,float t){float l=length(v);vec3 r=v/l,f=disfarg(r,t);c=mix(c,f,dismangd(l));return mix(c,f*1.05+vec3(.012,.018,.03),dimma(cameraPosition,v)*.8);}`;
T.ShaderChunk.fog_pars_vertex = '#ifdef USE_FOG\nvarying vec3 vDis;\n#endif';
T.ShaderChunk.fog_vertex = '#ifdef USE_FOG\nvDis=(vec4(mvPosition.xyz,0.)*viewMatrix).xyz;\n#endif';
T.ShaderChunk.fog_pars_fragment = '#ifdef USE_FOG\nvarying vec3 vDis;uniform vec3 fogColor;uniform float fogNear;uniform float fogFar;\n' + DIS + '\n#endif';
T.ShaderChunk.fog_fragment = '#ifdef USE_FOG\ngl_FragColor.rgb=disa(gl_FragColor.rgb,vDis,fogNear);\n#endif';
export const DAG = { value:0 };

export function himmel(R, scen){
  // Molnen räknas en gång till en bild, färgen läggs på varje bildruta
  const rt = new T.WebGLRenderTarget(2048, 1024, { type:T.HalfFloatType, depthBuffer:false, wrapS:T.RepeatWrapping });
  const q = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader:`varying vec2 u;float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
    float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<7;i++){s+=a*n2(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
    void main(){float a=u.x*6.2831853,e=(u.y-.5)*3.14159265;vec3 r=vec3(sin(a)*cos(e),sin(e),cos(a)*cos(e));float d=0.,t=0.,c=0.;if(r.y>.004){vec2 q=r.xz/(r.y+.085);q=mat2(.733,.68,-.68,.733)*q;vec2 k=q*vec2(1.05,.34)+vec2(2.3,5.1);float w=fb(k*.62+1.7*fb(k*.45));d=smoothstep(.47,.74,w);t=smoothstep(.45,.95,fb(k*1.7+w*2.)+w*.35);c=pow(fb(vec2(q.x*2.4+q.y*.25,q.y*.30)),2.6)*1.7;float s=smoothstep(.0,.07,r.y);d*=s;c*=s;}gl_FragColor=vec4(d,t,c,1.);}` , depthTest:false }));
  const s2 = new T.Scene(); s2.add(q); R.setRenderTarget(rt); R.render(s2, new T.OrthographicCamera(-1, 1, 1, -1, 0, 1)); R.setRenderTarget(null);
  const fs = `varying vec3 r;uniform sampler2D t;uniform float dag,disk;${DIS}float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
    void main(){vec3 d=normalize(r),S=solr(dag);float y=max(d.y,0.),up=smoothstep(.40,.72,dag);vec2 u=vec2(fract(atan(d.x,d.z)/6.2831853),asin(clamp(d.y,-1.,1.))/3.14159265+.5);vec4 m=textureLod(t,u,0.);
    vec2 h=normalize(d.xz+1e-5);float a=max(dot(h,normalize(S.xz)),0.),n=max(dot(d,S),0.);vec3 z=mix(vec3(.0045,.012,.042),vec3(.040,.105,.29),dag),c=mix(disfarg(d,dag),z,1.-exp(-y*mix(5.2,4.2,dag)));
    c+=mix(vec3(.10,.035,.05),vec3(.30,.13,.10),dag)*exp(-pow((y-.16)*7.,2.))*(.35+.65*a)*smoothstep(.05,.45,dag);
    if(d.y>0.){vec3 g=floor(d*170.);float s=step(.9962,h3(g))*smoothstep(.5,.15,length(fract(d*170.)-.5));c+=vec3(.9,.95,1.1)*s*pow(max(0.,1.-dag*1.9),2.)*smoothstep(.03,.3,y)*(.3+h3(g+4.)*1.2)*(1.-m.x);
      float k=smoothstep(.985,.99999,dot(d,normalize(vec3(.42,.36,.83))));c+=vec3(1.,.95,.8)*pow(k,40.)*3.*max(0.,1.-dag*1.4);}
    float eld=pow(a,1.8)*exp(-y*1.9),v=smoothstep(.08,.55,dag);vec3 kant=mix(mix(vec3(.035,.045,.085),vec3(.38,.38,.48),dag),mix(vec3(.60,.13,.10),vec3(2.3,1.02,.42),up),eld*v),sk=mix(mix(vec3(.012,.018,.042),vec3(.15,.20,.33),dag),mix(vec3(.20,.045,.06),vec3(.62,.27,.20),up),eld*v);
    c=mix(c,mix(kant,sk,smoothstep(.2,1.,m.x*m.y*1.3)),m.x*.86);c=mix(c,mix(vec3(.05,.06,.12)+vec3(.30,.33,.42)*dag,mix(vec3(.75,.20,.16),vec3(2.2,1.15,.60),up),pow(a,1.2)*v),clamp(m.z,0.,.6)*(1.-m.x)*(.25+.75*v));
    c+=disk*up*(vec3(40.,23.,10.)*smoothstep(.99985,.99993,dot(d,S))*smoothstep(-.004,.004,d.y)+vec3(2.6,1.35,.55)*pow(n,800.)+vec3(.75,.36,.14)*pow(n,120.));gl_FragColor=vec4(c,1.);}`;
  const mat = new T.ShaderMaterial({ vertexShader:'varying vec3 r;void main(){r=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}', fragmentShader:fs, uniforms:{ t:{ value:rt.texture }, dag:DAG, disk:{ value:1 } }, side:T.BackSide, depthWrite:false });
  const klot = new T.Mesh(new T.SphereGeometry(10, 32, 20), mat); klot.frustumCulled = false; klot.renderOrder = -10; scen.add(klot);
  const e = new T.Scene(), em = mat.clone(); em.uniforms = { t:{ value:rt.texture }, dag:{ value:.6 }, disk:{ value:0 } }; em.vertexShader = 'varying vec3 r;void main(){r=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}'; e.add(new T.Mesh(new T.SphereGeometry(10, 32, 20), em)); const env = new T.PMREMGenerator(R).fromScene(e, .03).texture; return { env, klot };
}

/* ---------- brus som bild: höjd, lutning och korn ---------- */
export function brusbild(n = 512){
  const h = new Float32Array(n * n), perm = new Float32Array(65536); let f = 7; for (let i = 0; i < 65536; i++){ f = Math.imul(f, 1664525) + 1013904223 | 0; perm[i] = (f >>> 8 & 65535) / 65535; }
  let a = .5; for (let o = 4; o <= 256; o *= 2){ const c = n / o; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++){ const u = x / c, v = y / c, i = u | 0, j = v | 0, p = u - i, q = v - j, s = p*p*(3-2*p), t = q*q*(3-2*q), g = (i, j) => perm[((i % o) + (j % o) * 257 + o * 91) & 65535]; h[y*n+x] += a * ((g(i,j)*(1-s) + g(i+1,j)*s)*(1-t) + (g(i,j+1)*(1-s) + g(i+1,j+1)*s)*t); } a *= .55; }
  const d = new Uint8Array(n * n * 4); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++){ const i = y*n+x, dx = h[y*n+(x+1)%n] - h[y*n+(x+n-1)%n], dy = h[((y+1)%n)*n+x] - h[((y+n-1)%n)*n+x]; d[i*4] = Math.max(0, Math.min(255, 128 + dx * 900)); d[i*4+1] = Math.max(0, Math.min(255, 128 + dy * 900)); d[i*4+2] = Math.min(255, h[i] * 230); d[i*4+3] = perm[(x * 7919 + y * 104729) & 65535] * 255; }
  const t = new T.DataTexture(d, n, n); t.wrapS = t.wrapT = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; return t;
}

/* ---------- efterbehandling: sken, solstrålar, rörelseoskärpa och färg ---------- */
export class Efter {
  constructor(R, msaa){
    this.R = R; this.msaa = msaa; this.kam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.scen = new T.Scene(); this.q = new T.Mesh(new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0], 3)), null); this.q.frustumCulled = false; this.scen.add(this.q);
    const vs = 'varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}', m = (fs, un) => new T.ShaderMaterial({ vertexShader:vs, fragmentShader:'varying vec2 u;uniform sampler2D t;uniform vec2 px;' + fs, uniforms:{ t:{ value:null }, px:{ value:new T.Vector2() }, ...un }, depthTest:false, depthWrite:false });
    this.ljus = m('void main(){vec3 c=vec3(0.);for(int i=-1;i<=1;i+=2)for(int j=-1;j<=1;j+=2)c+=min(texture2D(t,u+px*vec2(i,j)).rgb,vec3(24.));c*=.25;float l=dot(c,vec3(.3,.6,.1));gl_FragColor=vec4(c*smoothstep(.9,2.6,l),smoothstep(1.7,4.5,l));}');
    this.ner = m('void main(){vec4 c=texture2D(t,u)*4.;c+=texture2D(t,u+px*vec2(1,1))+texture2D(t,u+px*vec2(-1,1))+texture2D(t,u+px*vec2(1,-1))+texture2D(t,u+px*vec2(-1,-1));gl_FragColor=c/8.;}');
    this.upp = m('uniform sampler2D b;void main(){vec4 c=vec4(0.);c+=texture2D(t,u+px*vec2(-1,0))*2.+texture2D(t,u+px*vec2(1,0))*2.+texture2D(t,u+px*vec2(0,1))*2.+texture2D(t,u+px*vec2(0,-1))*2.+texture2D(t,u+px)+texture2D(t,u-px)+texture2D(t,u+px*vec2(1,-1))+texture2D(t,u+px*vec2(-1,1));gl_FragColor=texture2D(b,u)+c/12.*.85;}', { b:{ value:null } });
    this.stral = m('uniform vec2 sol;uniform float langd;void main(){vec2 d=(sol-u)*langd/16.;vec2 p=u;float s=0.,w=1.,g=0.;for(int i=0;i<16;i++){float a=clamp(texture2D(t,p).a,0.,1.);s+=a*w;g+=w;w*=.955;p+=d;}gl_FragColor=vec4(vec3(s/g),s/g);}', { sol:{ value:new T.Vector2() }, langd:{ value:.8 } });
    this.slut = m(`uniform sampler2D b,g;uniform vec2 sol,mitt;uniform float synlig,fart,tid,asp,vit,morka,expo;
      float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      vec3 agx(vec3 c){c=mat3(.842479,.0423282,.0423756,.0784336,.878468,.0784336,.0792237,.0791661,.879142)*c;c=clamp((log2(max(c,1e-6))+12.47393)/16.5,0.,1.);vec3 x2=c*c,x4=x2*x2;c=15.5*x4*x2-40.14*x4*c+31.96*x4-6.868*x2*c+.4298*x2+.1191*c-.00232;
        float l=dot(c,vec3(.2126,.7152,.0722));c=pow(max(c*vec3(1.04,1.0,.985),0.),vec3(1.42));c=l+(c-l)*1.42;c=mat3(1.19687,-.0528968,-.0529716,-.0980208,1.1519,-.0980434,-.0990297,-.0989611,1.15107)*c;return pow(max(c,0.),vec3(2.2));}
      void main(){vec2 v=(u-mitt)*vec2(asp,1.);float r=length(v),k=fart*smoothstep(.3,1.05,r)*.026;vec2 ak=(u-vec2(.5,.30))*vec2(asp,1.);k*=smoothstep(.13,.30,length(ak*vec2(1.,.72)));vec3 c=vec3(0.);float j=hs(gl_FragCoord.xy+fract(tid)*61.);
        if(k>.0008){for(int i=0;i<9;i++){float f=(float(i)+j)/9.-.5;c+=min(texture2D(t,u-(u-mitt)*f*k*2.).rgb,vec3(30.));}c/=9.;}else c=texture2D(t,u).rgb;
        c+=texture2D(b,u).rgb*.055;float sr=texture2D(g,u).r;c+=vec3(1.25,.74,.40)*sr*.36*synlig;
        vec2 ds=(u-sol)*vec2(asp,1.);c+=vec3(1.,.55,.25)*synlig*.06*exp(-dot(ds,ds)*5.);
        c*=1.-.42*pow(length((u-.5)*vec2(1.,.92))*1.25,2.6);c=mix(c,vec3(dot(c,vec3(.33))),morka*.6)*(1.-morka*.35);
        c=agx(c*expo);c=mix(c,vec3(1.),vit);c=pow(c,vec3(1./2.2));c+=(j-.5)*.022*(1.-c*.5);gl_FragColor=vec4(c,1.);}`, { b:{ value:null }, g:{ value:null }, sol:{ value:new T.Vector2() }, mitt:{ value:new T.Vector2(.5,.55) }, synlig:{ value:0 }, fart:{ value:0 }, tid:{ value:0 }, asp:{ value:1 }, vit:{ value:0 }, morka:{ value:0 }, expo:{ value:1.6 } });
  }
  storlek(b, h){
    for (const r of this.alla || []) r.dispose(); const n = (b, h, o = {}) => new T.WebGLRenderTarget(Math.max(1, b | 0), Math.max(1, h | 0), { type:T.HalfFloatType, depthBuffer:false, ...o });
    this.rt = n(b, h, { depthBuffer:true, samples:this.msaa }); this.kedja = []; for (let i = 0; i < 6; i++) this.kedja.push([n(b >> i + 1, h >> i + 1), n(b >> i + 1, h >> i + 1)]); this.s1 = n(b >> 2, h >> 2); this.s2 = n(b >> 2, h >> 2); this.alla = [this.rt, this.s1, this.s2, ...this.kedja.flat()]; this.slut.uniforms.asp.value = b / h;
  }
  pass(m, fran, till){ m.uniforms.t.value = fran; const i = fran.image; m.uniforms.px.value.set(1 / i.width, 1 / i.height); this.q.material = m; this.R.setRenderTarget(till); this.R.render(this.scen, this.kam); }
  rita(scen, kam, o){
    const R = this.R, K = this.kedja; R.setRenderTarget(this.rt); R.render(scen, kam);
    this.pass(this.ljus, this.rt.texture, K[0][0]); for (let i = 1; i < 6; i++) this.pass(this.ner, K[i-1][0].texture, K[i][0]);
    let f = K[5][0]; for (let i = 4; i >= 0; i--){ this.upp.uniforms.b.value = K[i][0].texture; this.pass(this.upp, f.texture, K[i][1]); f = K[i][1]; }
    const p = solrikt(DAG.value).multiplyScalar(1000).add(kam.position).project(kam), syn = p.z < 1 ? Math.min(1, Math.max(0, (DAG.value - .42) * 4)) * Math.max(0, 1 - Math.max(0, Math.max(Math.abs(p.x), Math.abs(p.y)) - 1) * 1.6) : 0, U = this.slut.uniforms; this.stral.uniforms.sol.value.set(p.x * .5 + .5, p.y * .5 + .5);
    this.stral.uniforms.langd.value = .85; this.pass(this.stral, K[1][0].texture, this.s1); this.stral.uniforms.langd.value = .16; this.pass(this.stral, this.s1.texture, this.s2);
    U.b.value = f.texture; U.g.value = this.s2.texture; U.sol.value.copy(this.stral.uniforms.sol.value); U.synlig.value = syn; U.fart.value = o.fart || 0; U.tid.value = o.tid; U.vit.value = o.vit || 0; U.morka.value = o.morka || 0; U.expo.value = o.expo; if (o.mitt) U.mitt.value.lerp(o.mitt, .2);
    this.pass(this.slut, this.rt.texture, null);
  }
}
