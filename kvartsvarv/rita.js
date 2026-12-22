'use strict';
/* Tornet ritas med WebGL. Himmel, hav, figur, eldflugor och ljus ritas på två vanliga ritytor bakom och framför. */
const FARG = [ // himmel upp/ner, dis, sten, hylla, kant, hav
  ['#101a3d', '#2f4a80', '#35528a', '#8d9ccb', '#b98d6b', '#59c08f', '#16325f'], ['#17204a', '#46508f', '#4c5a98', '#9b9fd0', '#c08f6c', '#5cc48c', '#1c3a6b'], ['#201f52', '#64539a', '#6a5ca0', '#a99fce', '#c58f70', '#68c886', '#263f74'], ['#2a2159', '#8a559b', '#8a62a5', '#b8a0c9', '#c98d70', '#79ca80', '#33437d'],
  ['#35275f', '#b45f91', '#aa6c9f', '#c7a3c2', '#cb8a6f', '#8ccb7a', '#434787'], ['#43336f', '#dc7681', '#cc8093', '#d3a9b5', '#cd876c', '#9fcb74', '#544d8c'], ['#54508c', '#f39a78', '#e2a08c', '#dcb4ab', '#c98468', '#aecb70', '#5e6499'], ['#5f8fc4', '#ffd092', '#f3cba6', '#ecd3b8', '#c67f62', '#a5c95f', '#4f8fb0'] ];
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
const VS = `attribute vec3 p;attribute vec4 a;attribute vec2 u;attribute float o;uniform vec4 k;uniform vec4 w;varying vec2 U;varying vec4 A;varying float O;varying float D;varying float L;
void main(){float s=k.x*p.x-k.y*p.z,d=k.y*p.x+k.x*p.z;U=u;A=a;O=o;D=d;
vec3 n=a.x<.5?vec3(1,0,0):a.x<1.5?vec3(-1,0,0):a.x<2.5?vec3(0,0,1):a.x<3.5?vec3(0,0,-1):vec3(0,1,0);L=a.x>3.5?1.1:.5+.5*max(0.,k.y*n.x+k.x*n.z)+.1*(k.x*n.x-k.y*n.z);
gl_Position=vec4((s-w.x)*w.z,(p.y-w.y)*w.w,-d/40.,1);}`;
const FS = `precision mediump float;varying vec2 U;varying vec4 A;varying float O;varying float D;varying float L;uniform vec3 c[5];uniform float glod;
float h(vec2 q){return fract(sin(dot(q,vec2(12.98,78.23)))*43758.5);}
void main(){float m=floor(A.y+.5),t=A.z,r=A.w;vec3 q=c[1];
if(m<.5||(m>1.5&&m<2.5)){vec2 b=vec2(U.x*2.+(U.y>.5?.5:0.),U.y*2.);vec2 f=fract(b);float e=min(min(f.x,1.-f.x)*.5,min(f.y,1.-f.y)*.5);q=c[1]*(m>1.?1.12:.93+.12*h(floor(b)+r*31.));q*=e<.035?.84:1.;
 if(m<.5&&r>.93&&U.x>.3&&U.x<.7&&U.y>.18&&U.y<.8-.6*abs(U.x-.5)){q=mix(vec3(.13,.13,.27),vec3(1.,.8,.4),step(.965,r)*.95+glod);}}
else if(m<1.5){float f=fract(U.y*3.);q=c[2]*(f<.1?.75:.93+.1*h(vec2(floor(U.y*3.),r)));}
else if(m<3.5){q=mix(c[2],vec3(.93,.86,.72),.62);vec2 z=U-.5;float cr=abs(z.x+.16*sin(U.y*9.+r*6.));q*=cr<.04||abs(z.y-.3*z.x)<.03?.6:1.;}
else if(m<4.5){q=mix(c[2],c[1],.35)*(.85+.15*h(floor(U*4.)+r*9.));}
else{q=c[1]*.8;}
if(A.x<3.5){if(t>.5&&(m!=3.)){float k=.2+.05*sin(U.x*12.566+r*6.)+(m>3.5&&m<4.5?.08:0.);if(U.y>1.-k)q=c[3]*(U.y>.93?1.12:.95);else if(U.y>1.-k-.05)q*=.72;}
 if(m>4.5||t<-.5){float l=.5+.2*sin(U.y*6.283+r);float dx=abs(U.x-l);vec2 g=fract(vec2(U.x*3.+floor(U.y*4.)*.5,U.y*4.))-.5;if(dot(g,g)<.13&&U.x>.06&&U.x<.94)q=c[3]*vec3(.62,.86,.72)*(.85+.4*g.y);else if(dx<.06)q=c[3]*.45;}}
else if(m!=3.&&m!=2.)q=c[3];
q*=mix(.62,1.,O)*L;q=mix(q,c[0],clamp((5.-D)/16.,0.,.5));gl_FragColor=vec4(q,1);}`;
let gl, prog, buf, antalV = 0, platser;
function startaGl(cv) {
  gl = cv.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: false }); if (!gl) return false;
  prog = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(x)); gl.attachShader(prog, x); }
  gl.linkProgram(prog); gl.useProgram(prog); buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); [['p', 3, 0], ['a', 4, 12], ['u', 2, 28], ['o', 1, 36]].forEach(([n, s, o]) => { const l = gl.getAttribLocation(prog, n); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, s, gl.FLOAT, false, 40, o); });
  platser = Object.fromEntries(['k', 'w', 'c', 'glod'].map(n => [n, gl.getUniformLocation(prog, n)])); gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE); gl.clearColor(0, 0, 0, 0); return true;
}
const SIDOR = [[[1, 0, 0], [0, 0, -1]], [[-1, 0, 0], [0, 0, 1]], [[0, 0, 1], [1, 0, 0]], [[0, 0, -1], [-1, 0, 0]], [[0, 1, 0], [1, 0, 0]]];
function byggMesh(S) {
  const v = [], F = (x, y, z) => S.fast(x, y, z); const vyAv = [1, 3, 0, 2];
  for (const c of S.b.k.values()) { if (!F(c.x, c.y, c.z)) continue; const r = Math.abs(Math.sin(c.x * 12.9 + c.y * 78.2 + c.z * 37.7) * 43758.5) % 1;
    SIDOR.forEach(([n, h], i) => { if (F(c.x + n[0], c.y + n[1], c.z + n[2])) return; const u = i === 4 ? [0, 0, -1] : [0, 1, 0], P = [];
      for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const q = j => c[['x', 'y', 'z'][j]] + n[j], p = [0, 1, 2].map(j => [c.x, c.y + .5, c.z][j] + n[j] * .5 + h[j] * a * .5 + u[j] * b * .5);
        const s1 = F(q(0) + h[0] * a, q(1) + h[1] * a, q(2) + h[2] * a), s2 = F(q(0) + u[0] * b, q(1) + u[1] * b, q(2) + u[2] * b), s3 = F(q(0) + h[0] * a + u[0] * b, q(1) + h[1] * a + u[1] * b, q(2) + h[2] * a + u[2] * b);
        const lov = i < 4 && S.b.rankor.has(nyckel(c.x, c.y, c.z) * 4 + vyAv[i]), luft = !F(c.x, c.y + 1, c.z); P.push([...p, i, lov ? 5 : c.m === 5 ? 0 : c.m, luft ? 1 : 0, r, (a + 1) / 2, (b + 1) / 2, s1 && s2 ? 0 : 1 - (s1 + s2 + s3) / 3]); }
      for (const j of [0, 1, 2, 0, 2, 3]) v.push(...P[j]); }); }
  antalV = v.length / 10; gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW);
}
function ritaTorn(vink, K, farg, glod) { const a = vink * Math.PI / 2; gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.uniform4f(platser.k, Math.cos(a), Math.sin(a), 0, 0); gl.uniform4f(platser.w, K.x, K.my, 2 * K.u / K.W, 2 * K.u / K.H); gl.uniform3fv(platser.c, [farg[2], farg[3], farg[4], farg[5], farg[6]].flatMap(rgb)); gl.uniform1f(platser.glod, glod); gl.drawArrays(gl.TRIANGLES, 0, antalV); }

const sudd = (c, x, y, r, f) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, f); g.addColorStop(1, f.replace(/[\d.]+\)$/, '0)')); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };
const STJ = Array.from({ length: 90 }, (_, i) => { const r = slump(i + 5); return [r(), r(), r(), r()]; });
/** Himlen glider åt sidan när världen vrids: ett helt varv är ett helt panorama */
function ritaHimmel(c, W, H, vink, farg, nr, t, hav) {
  const g = c.createLinearGradient(0, 0, 0, hav); g.addColorStop(0, farg[0]); g.addColorStop(1, farg[1]); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const B = Math.max(W * 2.4, 1500), dra = (x, k = 1) => { let q = (x * B - vink * B / 4 * k) % B; if (q < -B * .2) q += B; return q - B * .1; };
  const natt = Math.max(0, 1 - nr / 6); for (const [x, y, s, f] of STJ) { c.globalAlpha = natt * (.35 + .5 * Math.abs(Math.sin(t * (.4 + f) + f * 9))); c.fillStyle = '#fff'; const q = 1 + s * 1.6; c.fillRect(dra(x), y * hav * .8, q, q); } c.globalAlpha = 1;
  const sol = nr >= 5, mx = dra(.42), my = sol ? hav - 40 + (7 - nr) * 34 : hav * .2 + nr * 26; sudd(c, mx, my, sol ? 260 : 120, sol ? 'rgba(255,214,140,0.65)' : 'rgba(220,230,255,0.28)'); c.fillStyle = sol ? '#ffe7b0' : '#eef1ff'; c.beginPath(); c.arc(mx, my, sol ? 46 : 26, 0, 7); c.fill();
  if (!sol) { c.save(); c.clip(); c.fillStyle = farg[0]; c.globalAlpha = .62; c.beginPath(); c.arc(mx + 10, my - 6, 22, 0, 7); c.fill(); c.restore(); }
  c.fillStyle = 'rgba(255,255,255,.07)'; for (const [x, y, b] of [[.1, .3, 170], [.35, .5, 220], [.62, .24, 190], [.85, .44, 240]]) for (let i = 0; i < 3; i++) { const X = dra((x + t * .0012) % 1) + i * b * .22, w = b * (1 - i * .18); c.beginPath(); c.roundRect(X, hav * y - i * 13, w, 15, 8); c.fill(); }
  // öarna längs horisonten: de fyrar som redan är tända lyser
  for (let i = 0; i < 8; i++) { const x = dra((i * .127 + .06) % 1), s = .7 + (i * 37 % 10) / 14; c.fillStyle = farg[2]; c.beginPath(); c.moveTo(x - 90 * s, hav + 2); c.quadraticCurveTo(x - 30 * s, hav - 34 * s, x, hav - 30 * s); c.quadraticCurveTo(x + 40 * s, hav - 24 * s, x + 95 * s, hav + 2); c.fill(); c.fillRect(x - 5 * s, hav - 78 * s, 10 * s, 52 * s); if (klarade[i]) { sudd(c, x, hav - 82 * s, 44, 'rgba(255,220,130,0.8)'); c.fillStyle = '#fff3c9'; c.beginPath(); c.arc(x, hav - 82 * s, 4, 0, 7); c.fill(); } }
  const h = c.createLinearGradient(0, hav, 0, H); h.addColorStop(0, farg[2]); h.addColorStop(.35, farg[6]); h.addColorStop(1, farg[0]); c.fillStyle = h; c.fillRect(0, hav, W, H - hav + 1);
}
function ritaHav(c, W, H, y, u, farg, t) { for (let l = 0; l < 3; l++) { c.fillStyle = farg[6]; c.globalAlpha = [.45, .55, .8][l]; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W + 12; x += 12) c.lineTo(x, y + l * u * .55 + Math.sin(x * .021 + t * (1.1 + l * .3) + l * 2) * u * .1 + Math.sin(x * .05 - t + l) * u * .05); c.lineTo(W, H); c.fill(); } c.globalAlpha = 1; }

/** Lo: gul regnjacka, sydväst och en lykta som lyser starkare för varje eldfluga */
function ritaLo(c, x, y, u, { vand, lage, fas, t, ljus, skugga }) {
  c.save(); c.translate(x, y); const s = u / 40 * 1.12; const st = lage === 'gar' ? Math.sin(fas * 5.2) : 0, luft = lage === 'luft'; c.scale(s * (lage === 'klattrar' ? 1 : vand), s); const f = (q, h) => skugga ? 'rgba(255,240,190,.5)' : q;
  const ben = (x, k) => { c.strokeStyle = f('#2b3560'); c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, -12); const a = lage === 'klattrar' ? [x * 1.5, -4 - Math.max(0, Math.sin(fas * 6) * k) * 7] : luft ? [x + k * 4, -4] : [x + st * k * 8, -2 - Math.max(0, st * k) * 4]; c.lineTo(...a); c.stroke(); c.strokeStyle = f('#d8503f'); c.lineWidth = 7; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(a[0] + (lage === 'klattrar' ? 0 : 3.5), a[1]); c.stroke(); };
  ben(-4, -1); ben(4, 1); c.translate(0, -Math.abs(st) * 2 + (lage === 'star' ? Math.sin(t * 2.4) * .6 : 0));
  c.fillStyle = f('#f3bd2e'); c.beginPath(); c.moveTo(-7, -31); c.lineTo(7, -31); c.quadraticCurveTo(13, -20, 13 + (luft ? 2 : 0), -9); c.quadraticCurveTo(0, -5, -13 - (luft ? 2 : 0), -9); c.quadraticCurveTo(-13, -20, -7, -31); c.fill();
  if (!skugga) { c.strokeStyle = '#c98f14'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(lage === 'klattrar' ? 0 : 3, -29); c.lineTo(lage === 'klattrar' ? 0 : 4, -8); c.stroke(); }
  if (lage === 'klattrar') { c.strokeStyle = f('#f3bd2e'); c.lineWidth = 6; for (const k of [-1, 1]) { c.beginPath(); c.moveTo(k * 7, -26); c.lineTo(k * 12, -38 + Math.sin(fas * 6) * k * 5); c.stroke(); } }
  // huvud
  c.fillStyle = f('#f7d5b5'); c.beginPath(); c.arc(1, -37, 9, 0, 7); c.fill();
  if (!skugga && lage !== 'klattrar') { c.fillStyle = '#2b2f4d'; const bl = t % 3.4 < .1 ? .4 : 1.9; for (const q of [2, 7]) { c.beginPath(); c.ellipse(q, -36, 1.4, bl, 0, 0, 7); c.fill(); } c.fillStyle = 'rgba(230,110,90,.5)'; c.beginPath(); c.arc(4.5, -32.5, 2, 0, 7); c.fill(); }
  c.fillStyle = f('#f3bd2e'); c.beginPath(); c.arc(0, -40, 10, Math.PI, 0); if (lage === 'klattrar') c.arc(0, -38, 10, 0, Math.PI); c.fill(); c.fillStyle = f('#dda21d'); c.beginPath(); c.moveTo(-17, -36); c.quadraticCurveTo(-9, -42, 0, -42); c.quadraticCurveTo(10, -42, 13, -39); c.quadraticCurveTo(0, -38, -17, -36); c.fill();
  if (lage !== 'klattrar') { const lx = 15, ly = -17 - (luft ? 5 : 0) + st * 1.5; c.strokeStyle = f('#f3bd2e'); c.lineWidth = 5.5; c.beginPath(); c.moveTo(5, -27); c.lineTo(lx - 1, ly - 5); c.stroke(); if (!skugga) { sudd(c, lx, ly + 4, 18 + ljus * 34, `rgba(255,226,130,${.35 + ljus * .4})`); c.fillStyle = '#39406b'; c.fillRect(lx - 4.5, ly - 3, 9, 13); c.fillStyle = '#ffeeb0'; c.fillRect(lx - 3, ly, 6, 8); } }
  c.restore();
}
function ritaFluga(c, x, y, u, t, i, a = 1) { const q = x + Math.sin(t * 1.7 + i * 2) * u * .13, w = y + Math.cos(t * 2.3 + i) * u * .12; c.globalAlpha = a; sudd(c, q, w, u * (.75 + .12 * Math.sin(t * 5 + i)), 'rgba(255,232,120,0.75)'); c.fillStyle = 'rgba(255,255,255,.7)'; const v = Math.abs(Math.sin(t * 24)) * .13 + .06; for (const k of [-1, 1]) { c.beginPath(); c.ellipse(q + k * u * .12, w - u * .1, u * v, u * .07, k * .5, 0, 7); c.fill(); } c.fillStyle = '#fffbe0'; c.beginPath(); c.arc(q, w, u * .13, 0, 7); c.fill(); c.globalAlpha = 1; }
function ritaLykta(c, x, y, u, tand, t, vink, W) {
  if (tand > 0) { c.save(); c.globalCompositeOperation = 'lighter'; for (const k of [0, 1]) { const a = vink * Math.PI / 2 + t * .9 + k * Math.PI, dx = Math.cos(a), L = W * 1.2 * dx, br = u * (1.2 + 3 * Math.abs(dx)); const g = c.createLinearGradient(x, 0, x + L, 0); g.addColorStop(0, `rgba(255,232,160,${.55 * tand})`); g.addColorStop(1, 'rgba(255,232,160,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(x, y - u * 1.25); c.lineTo(x + L, y - u * 1.2 - br); c.lineTo(x + L, y - u * 1.2 + br); c.fill(); } c.restore(); sudd(c, x, y - u * 1.2, u * (3 + 2 * tand), `rgba(255,236,170,${.9 * tand})`); }
  c.fillStyle = '#2d3563'; c.fillRect(x - u * .6, y - u * .3, u * 1.2, u * .3); c.fillRect(x - u * .1, y - u * .7, u * .2, u * .5); c.fillStyle = tand > 0 ? '#fff6cf' : 'rgba(170,190,235,.55)'; c.fillRect(x - u * .42, y - u * 1.75, u * .84, u * 1.1); c.fillStyle = '#2d3563'; for (const k of [-.47, -.05, .37]) c.fillRect(x + u * k, y - u * 1.75, u * .1, u * 1.1); c.fillRect(x - u * .55, y - u * .72, u * 1.1, u * .12); c.fillStyle = '#d8503f'; c.beginPath(); c.moveTo(x - u * .65, y - u * 1.72); c.lineTo(x, y - u * 2.35); c.lineTo(x + u * .65, y - u * 1.72); c.fill();
}
