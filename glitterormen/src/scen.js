// Allt man ser: rummet, granen, ormen, katten och kulorna.
import * as T from 'three';
import { D, radie, slump, Y0 } from './sim.js';

export const FARG = ['#e3182d','#ffbe1a','#2476ff','#f7f3ea','#9a3cf0','#12d6b4'];
const V = (x, y, z) => new T.Vector3(x, y, z), TAU = Math.PI * 2, MAX = 220;

export function skapaScen(duk){
  const R = new T.WebGLRenderer({ canvas:duk, antialias:true, powerPreference:'high-performance' });
  R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.12;
  const S = new T.Scene(); S.background = new T.Color('#0d2a33');
  const kam = new T.PerspectiveCamera(33, 1, .1, 90);
  const rnd = slump(24);

  /* ---------- hjälpare ---------- */
  const rita = (b, h, f, o = {}) => { const c = document.createElement('canvas'); c.width = b; c.height = h; f(c.getContext('2d'), b, h, c); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; if (o.rep){ t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(...o.rep); } return t; };
  const mat = (color, o = {}) => new T.MeshStandardMaterial({ color, roughness:.75, envMapIntensity:.35, ...o });
  const mesh = (geo, m, x = 0, y = 0, z = 0, mor = S) => { const q = new T.Mesh(geo, typeof m === 'string' ? mat(m) : m); q.position.set(x, y, z); mor.add(q); return q; };
  const lada = (b, h, d) => new T.BoxGeometry(b, h, d), klot = (r, n = 24) => new T.SphereGeometry(r, n, Math.round(n * .7)), ror = (a, b, h, n = 16) => new T.CylinderGeometry(a, b, h, n);
  const glodTex = rita(64, 64, (c) => { const g = c.createRadialGradient(32,32,0,32,32,32); g.addColorStop(0,'#fff'); g.addColorStop(.18,'rgba(255,255,255,.75)'); g.addColorStop(.45,'rgba(255,255,255,.18)'); g.addColorStop(1,'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0,0,64,64); });
  const glod = (farg, st, x, y, z, mor = S, op = 1) => { const s = new T.Sprite(new T.SpriteMaterial({ map:glodTex, color:farg, blending:T.AdditiveBlending, depthWrite:false, transparent:true, opacity:op })); s.scale.setScalar(st); s.position.set(x, y, z); mor.add(s); return s; };

  /* ---------- ljus och speglingar ---------- */
  {
    const e = new T.Scene(); e.background = new T.Color('#1a1512'); const p = (c, i, x, y, z, b, h) => { const m = new T.Mesh(new T.PlaneGeometry(b, h), new T.MeshBasicMaterial({ color:new T.Color(c).multiplyScalar(i), side:T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0,0,0); e.add(m); };
    p('#ffd9a0', 9, -4, 5, 5, 3, 3); p('#ffb060', 4, 6, 1, 2, 2, 4); p('#8fc7ff', 4, -6, 2, -2, 2, 4); p('#ffffff', 5, 3, 6, 3, 1, 1); p('#7a3020', 1, 0, -6, 0, 12, 12); p('#234b52', 1.2, 0, 0, -8, 16, 10);
    const pm = new T.PMREMGenerator(R); S.environment = pm.fromScene(e, .03).texture;
  }
  S.add(new T.HemisphereLight('#b8d4e4', '#5a2c1a', .68));
  const sol = new T.DirectionalLight('#ffe0b4', 2.3); sol.position.set(-5, 9, 11); S.add(sol);
  const kant = new T.DirectionalLight('#7fb8ff', .9); kant.position.set(7, 6, -6); S.add(kant);
  const brasljus = new T.PointLight('#ff8a3c', 60, 16, 1.8); brasljus.position.set(8, 2.4, -4); S.add(brasljus);

  /* ---------- rummet ---------- */
  const tapet = rita(256, 256, (c) => {
    c.fillStyle = '#154650'; c.fillRect(0,0,256,256);
    const blom = (x, y, s) => { c.save(); c.translate(x, y); c.fillStyle = '#1e5a62'; for (let i = 0; i < 8; i++){ c.rotate(TAU / 8); c.beginPath(); c.ellipse(0, -s, s * .3, s * .72, 0, 0, TAU); c.fill(); } c.fillStyle = '#c98a3c'; c.globalAlpha = .55; c.beginPath(); c.arc(0,0,s*.22,0,TAU); c.fill(); for (let i = 0; i < 8; i++){ c.rotate(TAU / 8); c.beginPath(); c.arc(0, -s*1.95, s*.09, 0, TAU); c.fill(); } c.restore(); };
    for (const [x, y] of [[64,64],[192,192],[64,320],[320,64],[-64,192],[192,-64]]) blom(x, y, 30);
    for (const [x, y] of [[192,64],[64,192]]) blom(x, y, 15);
  }, { rep:[13, 6] });
  mesh(new T.PlaneGeometry(52, 24), new T.MeshStandardMaterial({ map:tapet, roughness:.95, envMapIntensity:.2 }), 0, 12, -7);
  const vit = mat('#e9dcc2');
  mesh(lada(52, 2.6, .25), mat('#dccba9'), 0, 1.3, -6.9); mesh(lada(52, .22, .5), vit, 0, 2.65, -6.8); mesh(lada(52, .45, .45), vit, 0, .22, -6.8);
  for (let x = -25; x < 26; x += 1.7) mesh(lada(1.3, 1.5, .08), vit, x, 1.45, -6.75);
  const golv = rita(512, 512, (c) => { for (let i = 0; i < 8; i++){ for (let j = 0; j < 2; j++){ const l = 30 + rnd() * 9; c.fillStyle = `hsl(${22 + rnd()*6} 48% ${l}%)`; c.fillRect(i*64, j*256 + (i%2)*128 - 128, 64, 256); c.fillRect(i*64, j*256 + (i%2)*128 + 128, 64, 256); } for (let q = 0; q < 26; q++){ c.fillStyle = 'rgba(50,18,5,.13)'; c.fillRect(i*64 + rnd()*62, rnd()*512, 1.5, 60 + rnd()*160); } c.fillStyle = 'rgba(30,10,4,.6)'; c.fillRect(i*64, 0, 2, 512); } }, { rep:[7, 4] });
  const g = mesh(new T.PlaneGeometry(52, 30), new T.MeshStandardMaterial({ map:golv, roughness:.5, envMapIntensity:.5 }), 0, 0, 7); g.rotation.x = -Math.PI / 2;
  const matta = rita(512, 512, (c) => { const ring = (r, f) => { c.fillStyle = f; c.beginPath(); c.arc(256,256,r,0,TAU); c.fill(); }; ring(254,'#f1e2c0'); ring(240,'#a81d2c'); ring(200,'#f1e2c0'); ring(192,'#7d1322'); c.fillStyle = '#f1e2c0'; for (let i = 0; i < 28; i++){ c.save(); c.translate(256,256); c.rotate(i*TAU/28); c.beginPath(); c.moveTo(0,-234); c.lineTo(13,-220); c.lineTo(0,-206); c.lineTo(-13,-220); c.fill(); c.restore(); } });
  const mt = mesh(new T.CircleGeometry(5.7, 64), new T.MeshStandardMaterial({ map:matta, roughness:1, envMapIntensity:.1 }), 0, .02, .6); mt.rotation.x = -Math.PI / 2;
  const skugga = (x, z, b, d, o = .55) => { const m = mesh(new T.PlaneGeometry(b, d), new T.MeshBasicMaterial({ map:skuggTex, transparent:true, opacity:o, depthWrite:false }), x, .035 + rnd() * .01, z); m.rotation.x = -Math.PI / 2; return m; };
  const skuggTex = rita(64, 64, (c) => { const q = c.createRadialGradient(32,32,4,32,32,32); q.addColorStop(0,'rgba(20,4,4,1)'); q.addColorStop(1,'rgba(20,4,4,0)'); c.fillStyle = q; c.fillRect(0,0,64,64); });
  skugga(0, .3, 9.5, 8.5, .8);

  // Fönstret med snöfall, adventsljusstake och stjärna
  const FX = -8.6, FY = 7.2; const fonster = new T.Group(); fonster.position.set(FX, FY, -6.85); S.add(fonster);
  const snoDuk = document.createElement('canvas'); snoDuk.width = 200; snoDuk.height = 240; const snoC = snoDuk.getContext('2d'), snoTex = new T.CanvasTexture(snoDuk); snoTex.colorSpace = T.SRGBColorSpace;
  const flingor = Array.from({ length:70 }, () => [rnd()*200, rnd()*240, .6 + rnd()*1.8]);
  function snoa(dt){
    const c = snoC, q = c.createLinearGradient(0,0,0,240); q.addColorStop(0,'#0b1c46'); q.addColorStop(.7,'#33508c'); q.addColorStop(1,'#6d86b8'); c.fillStyle = q; c.fillRect(0,0,200,240);
    c.fillStyle = '#f5edcf'; c.beginPath(); c.arc(150,46,15,0,TAU); c.fill();
    c.fillStyle = '#1b2c55'; for (let i = 0; i < 9; i++){ const x = i*26 - 4, h = 48 + (i*37 % 34); c.beginPath(); c.moveTo(x-15,200); c.lineTo(x,200-h); c.lineTo(x+15,200); c.fill(); }
    c.fillStyle = '#8e1f2a'; c.fillRect(70,166,50,32); c.fillStyle = '#ffd37a'; c.fillRect(79,176,9,10); c.fillRect(101,176,9,10); c.fillStyle = '#e9f1ff'; c.beginPath(); c.moveTo(62,168); c.lineTo(95,144); c.lineTo(128,168); c.fill();
    c.beginPath(); c.moveTo(0,200); c.quadraticCurveTo(60,186,110,198); c.quadraticCurveTo(160,206,200,192); c.lineTo(200,240); c.lineTo(0,240); c.fill();
    c.fillStyle = '#fff'; for (const f of flingor){ f[1] += f[2] * 18 * dt; f[0] += Math.sin(f[1] * .05 + f[2] * 9) * 9 * dt; if (f[1] > 242){ f[1] = -3; f[0] = rnd()*200; } c.beginPath(); c.arc(f[0], f[1], f[2], 0, TAU); c.fill(); }
    snoTex.needsUpdate = true;
  }
  snoa(0);
  mesh(new T.PlaneGeometry(5, 6), new T.MeshBasicMaterial({ map:snoTex }), 0, 0, .05, fonster);
  for (const [b, h, x, y] of [[5.7,.4,0,3.1],[6.2,.35,0,-3.15],[.4,6.4,-2.65,0],[.4,6.4,2.65,0],[.16,6,0,0],[5,.16,0,.9]]) mesh(lada(b, h, .35), vit, x, y, .12, fonster);
  mesh(lada(6.4, .18, 1.1), vit, 0, -3.3, .5, fonster);
  for (const s of [-1, 1]){ const f = new T.PlaneGeometry(1.7, 7.4, 16, 1), a = f.attributes.position; for (let i = 0; i < a.count; i++) a.setZ(i, Math.sin(a.getX(i) * 11) * .13); f.computeVertexNormals(); mesh(f, mat('#a3202f', { side:T.DoubleSide, roughness:.95 }), s * 3.1, .1, .5, fonster); }
  const stake = new T.Group(); stake.position.set(0, -3.2, .65); fonster.add(stake); const tra = mat('#b3192a', { roughness:.4 });
  for (const s of [-1, 1]){ const b = mesh(lada(2.3, .15, .24), tra, s * .92, .62, 0, stake); b.rotation.z = -s * .52; }
  mesh(lada(3.6, .13, .4), tra, 0, .1, 0, stake); const lagor = [];
  for (let i = -3; i <= 3; i++){ const y = 1.18 - Math.abs(i) * .29; mesh(ror(.06,.07,.5,10), mat('#fff6e0', { emissive:'#ffcf80', emissiveIntensity:.25 }), i * .53, y + .3, 0, stake); mesh(klot(.075, 10), new T.MeshBasicMaterial({ color:'#fff0c0' }), i * .53, y + .62, 0, stake).scale.y = 1.6; lagor.push(glod('#ffab4a', 1.25, i * .53, y + .64, .1, stake, .8)); }
  const stjarnform = (n, a, b) => { const s = new T.Shape(); for (let i = 0; i < n * 2; i++){ const r = i % 2 ? b : a, v = i * Math.PI / n; s[i ? 'lineTo' : 'moveTo'](Math.sin(v) * r, Math.cos(v) * r); } s.closePath(); return s; };
  // Pappersstjärnan
  { const q = mesh(new T.ExtrudeGeometry(stjarnform(7, 1.0, .46), { depth:.1, bevelEnabled:true, bevelSize:.12, bevelThickness:.25, bevelSegments:1 }), new T.MeshStandardMaterial({ color:'#ff6a2a', emissive:'#ff4a14', emissiveIntensity:.9, flatShading:true }), 0, 1.6, .75, fonster); q.scale.setScalar(.85); glod('#ff7a30', 5.4, 0, 1.6, 1.0, fonster, .55); mesh(ror(.015,.015,2,5), '#3a2010', 0, 3.2, .8, fonster); }

  // Öppna spisen
  const spis = new T.Group(); spis.position.set(8.7, 0, -5.9); S.add(spis);
  const tegel = rita(256, 256, (c) => { c.fillStyle = '#c9b79c'; c.fillRect(0,0,256,256); for (let y = 0; y < 8; y++) for (let x = -1; x < 5; x++){ c.fillStyle = `hsl(${8 + rnd()*8} ${45 + rnd()*10}% ${32 + rnd()*9}%)`; c.fillRect(x*64 + (y%2)*32 + 2, y*32 + 2, 60, 28); } }, { rep:[2, 2] });
  const tm = new T.MeshStandardMaterial({ map:tegel, roughness:.95, envMapIntensity:.2 });
  mesh(lada(1.3, 4.3, 1.8), tm, -2.1, 2.15, 0, spis); mesh(lada(1.3, 4.3, 1.8), tm, 2.1, 2.15, 0, spis); mesh(lada(5.5, 1.2, 1.8), tm, 0, 4.0, 0, spis); { const t2 = tegel.clone(); t2.repeat.set(3, 12); mesh(lada(3.9, 16, 1.5), new T.MeshStandardMaterial({ map:t2, roughness:.95, envMapIntensity:.2 }), 0, 12, -.2, spis); }
  mesh(lada(6.3, .32, 2.3), mat('#5c3118', { roughness:.5 }), 0, 4.75, .1, spis); mesh(lada(2.9, 3.4, .1), new T.MeshBasicMaterial({ color:'#160805' }), 0, 1.7, -.4, spis);
  for (const [x, v] of [[-.4,.1],[.4,-.12]]){ const s = mesh(ror(.2,.2,1.7,10), '#5a3420', x, .3, .3, spis); s.rotation.z = Math.PI/2 + v; }
  const eldar = [0,1,2,3,4].map(i => { const m = mesh(new T.ConeGeometry(.32, 1.5, 9), new T.MeshBasicMaterial({ color:['#ff5a14','#ff8420','#ffd050','#ff8420','#ff5a14'][i], transparent:true, opacity:.9 }), (i-2)*.4, .95, .3 + (i%2)*.15, spis); return m; });
  const eldglod = glod('#ff7a28', 6, 0, 1.4, 1, spis, .6);
  [['#c01f2e',-1.7],['#1f6b46',0],['#c01f2e',1.7]].forEach(([f, x]) => { mesh(ror(.27,.25,1,14), mat(f, { roughness:1 }), x, 3.95, 1.2, spis); const t = mesh(klot(.27, 14), mat(f, { roughness:1 }), x + .15, 3.42, 1.25, spis); t.scale.set(1.5,.9,1); mesh(ror(.32,.32,.28,14), mat('#fff4e2', { roughness:1 }), x, 4.45, 1.2, spis); });
  for (const x of [-2.4, 2.4]){ mesh(ror(.13,.13,.9,12), '#fff3dc', x, 5.35, .3, spis); lagor.push(glod('#ffab4a', 1.6, x, 5.95, .4, spis, .8)); mesh(klot(.08,8), new T.MeshBasicMaterial({ color:'#fff0c0' }), x, 5.92, .3, spis).scale.y = 1.7; }

  // Julbocken
  { const b = new T.Group(); b.position.set(-6.4, 0, -2.2); b.rotation.y = .75; b.scale.setScalar(1.15); S.add(b); const halm = mat('#e0b04c', { roughness:1 }), rod = mat('#c41c2c', { roughness:.9 });
    const st = (x1,y1,z1,x2,y2,z2,r) => { const a = V(x1,y1,z1), c = V(x2,y2,z2), m = mesh(ror(r, r*1.06, a.distanceTo(c), 12), halm, 0,0,0, b); m.position.copy(a).lerp(c,.5); m.quaternion.setFromUnitVectors(V(0,1,0), c.clone().sub(a).normalize()); for (const t of [.2,.8]){ const q = mesh(ror(r*1.12, r*1.12, .09, 12), rod, 0,0,0, b); q.position.copy(a).lerp(c,t); q.quaternion.copy(m.quaternion); } };
    st(-1,1.5,0, 1,1.6,0,.36); for (const [x,z] of [[-.85,.22],[-.85,-.22],[.85,.22],[.85,-.22]]) st(x,1.5,z, x*1.08,0,z*1.3,.13); st(.9,1.7,0, 1.45,2.6,0,.24); st(1.35,2.65,0, 2.1,2.35,0,.18); st(-1,1.7,0,-1.4,2.0,0,.09);
    for (const z of [-.14,.14]){ const h = mesh(new T.TorusGeometry(.62,.07,8,20,Math.PI*1.25), halm, .85,3.05,z*1.6, b); h.rotation.set(z*1.4, 0, .1); } skugga(-6.4,-2.2,4,3,.6); }

  // Paketen under granen
  const paket = (b, h, d, f, band, mor = S) => { const q = new T.Group(); mesh(lada(b,h,d), mat(f, { roughness:.55 }), 0,h/2,0,q); mesh(lada(b*1.02,h*1.01,d*.16), mat(band, { roughness:.35 }), 0,h/2,0,q); mesh(lada(b*.16,h*1.01,d*1.02), mat(band, { roughness:.35 }), 0,h/2,0,q); for (const s of [-1,1]){ const t = mesh(new T.TorusGeometry(b*.14,b*.045,8,14), mat(band, { roughness:.35 }), s*b*.14,h+b*.08,0,q); t.rotation.y = s*.5; } mor.add(q); return q; };
  [[-3.6,1.5,1.5,1.1,1.3,'#f1e2c0','#c41c2c',.3],[3.7,.9,1.7,.8,1.3,'#c41c2c','#ffcb45',-.4],[3.0,-1.6,1.4,1.7,1.4,'#245f8c','#f1e2c0',.2],[-3.2,-1.2,1.8,1.4,1.5,'#7a2f8c','#ffcb45',-.2],[4.6,2.2,1,.8,1,'#1f6b46','#f1e2c0',.6]].forEach(([x,z,b,h,d,f,s,v]) => { const q = paket(b,h,d,f,s); q.position.set(x,0,z); q.rotation.y = v; skugga(x,z,b*1.9,d*1.9,.6); });

  /* ---------- granen ---------- */
  const gran = new T.Group(); S.add(gran);
  mesh(ror(.32,.45,1.6,12), '#4a2a18', 0, .6, 0, gran); mesh(ror(.95,.7,.7,20), mat('#b0202e', { roughness:.35 }), 0, .35, 0, gran); mesh(ror(1.02,1.02,.14,20), mat('#ffcb45', { metalness:.7, roughness:.3 }), 0, .7, 0, gran);
  mesh(new T.ConeGeometry(3.05, 10.4, 40, 1), mat('#0b2a1c', { roughness:1 }), 0, 6.0, 0, gran);
  {
    const p = [], f = [], n = [], rot = new T.Color('#0f4a2c'), topp = new T.Color('#4c9a52'), c = new T.Color();
    const tri = (a, b, d, t) => { p.push(...a, ...b, ...d); for (const u of [t, t, Math.min(1, t + .35)]){ c.lerpColors(rot, topp, u); f.push(c.r, c.g, c.b); } const nx = (a[0] + d[0]) * .5; for (let i = 0; i < 3; i++) n.push(nx, .8, .35); };
    for (let i = 0; i < 13; i++){ const z = .12 + i * .068, l = .3 * (1 - i / 17), t = i / 14; for (const [s, y] of [[-1,.02],[1,.02],[-.55,.14],[.55,.14],[-.6,-.1],[.6,-.1]]) tri([0,0,z-.028],[0,.01,z+.04],[s*l, y, z + l*.75], t); }
    tri([-.03,0,.9],[.03,0,.9],[0,.03,1.2],1);
    const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(p,3)); geo.setAttribute('normal', new T.Float32BufferAttribute(n,3)); geo.setAttribute('color', new T.Float32BufferAttribute(f,3));
    const plats = []; for (let y = .75; y < 11.1; y += .2){ const r = radie(y), m = Math.max(5, Math.round(r * 9)); for (let i = 0; i < m; i++) plats.push([y + rnd()*.18, (i + rnd()*.7) / m * TAU + y * 2.4, r]); }
    const I = new T.InstancedMesh(geo, new T.MeshStandardMaterial({ vertexColors:true, side:T.DoubleSide, roughness:.85, envMapIntensity:.3 }), plats.length), o = new T.Object3D();
    plats.forEach(([y, v, r], i) => { const l = Math.min(1.35, .45 + r * .3) * (.85 + rnd()*.25), ut = r + .02 - l * .93, dy = -.28 - rnd()*.22; o.position.set(Math.sin(v)*ut, y + .22, Math.cos(v)*ut); o.lookAt(Math.sin(v)*(ut+1), y + .22 + dy, Math.cos(v)*(ut+1)); o.rotateZ((rnd()-.5)*.5); o.scale.set(l*1.35, l*1.2, l); o.updateMatrix(); I.setMatrixAt(i, o.matrix); I.setColorAt(i, c.setHSL(.36 + rnd()*.05, .12, .62 + rnd()*.38)); });
    I.frustumCulled = false; gran.add(I);
  }

  // Stjärnan, med ansikte
  const stjarna = new T.Group(); stjarna.position.set(0, 11.75, 0); S.add(stjarna);
  mesh(new T.ExtrudeGeometry(stjarnform(5, 1.0, .5), { depth:.12, bevelEnabled:true, bevelSize:.1, bevelThickness:.16, bevelSegments:2 }), new T.MeshStandardMaterial({ color:'#ffc62e', emissive:'#ff9a00', emissiveIntensity:.45, metalness:.35, roughness:.28 }), 0, 0, -.06, stjarna);
  const svart = new T.MeshBasicMaterial({ color:'#2a1206' }), vitB = new T.MeshBasicMaterial({ color:'#fff' }), sOgon = [];
  for (const s of [-1,1]){ const e = mesh(klot(.11,14), svart, s*.2, .08, .24, stjarna); e.scale.set(1,1.3,.5); mesh(klot(.035,8), vitB, s*.2+.03, .14, .3, stjarna); sOgon.push(e); }
  const smun = mesh(new T.TorusGeometry(.11,.028,6,14,Math.PI), svart, 0, -.12, .27, stjarna);
  const sGlod = glod('#ffc65a', 5.5, 0, 0, -.5, stjarna, .7);

  // Lampor som tänds när kulor smäller
  const lampor = []; for (let i = 0; i < 130; i++){ const y = 1.0 + 9.6 * Math.pow(i / 130, 1.25), v = i * 2.39996, r = radie(y) + .03; lampor.push({ p:V(Math.sin(v)*r, y, Math.cos(v)*r), f:i % 5, pa:0, mal:0 }); }
  const LF = ['#ffb03a','#ff4040','#ffd36a','#54a8ff','#6fe08a'].map(f => new T.Color(f));
  const lampG = new T.BufferGeometry().setFromPoints(lampor.map(l => l.p.clone().multiplyScalar(1).setY(l.p.y))); lampG.setAttribute('color', new T.Float32BufferAttribute(new Float32Array(390), 3));
  const lampP = new T.Points(lampG, new T.PointsMaterial({ map:glodTex, size:1.9, vertexColors:true, blending:T.AdditiveBlending, depthWrite:false, transparent:true })); gran.add(lampP);
  const lampM = new T.InstancedMesh(klot(.1, 10), new T.MeshBasicMaterial(), 130); lampor.forEach((l, i) => { lampM.setMatrixAt(i, new T.Matrix4().makeTranslation(l.p)); lampM.setColorAt(i, new T.Color('#31463a')); }); gran.add(lampM);

  /* ---------- kulorna ---------- */
  const monster = [
    (c) => { c.fillStyle = '#fff1d0'; for (let x = 0; x < 256; x += 32){ c.beginPath(); c.moveTo(x,74); c.lineTo(x+16,54); c.lineTo(x+32,74); c.lineTo(x+16,64); c.fill(); } c.fillRect(0,80,256,5); },
    (c) => { c.fillStyle = '#a65a00'; for (let x = 0; x < 256; x += 32) c.fillRect(x,0,6,128); },
    (c) => { c.strokeStyle = '#fff'; c.lineWidth = 4; for (const [x,y] of [[32,64],[96,40],[96,92],[160,64],[224,40],[224,92]]) for (let i = 0; i < 3; i++){ const v = i*Math.PI/3; c.beginPath(); c.moveTo(x-Math.cos(v)*15,y-Math.sin(v)*15); c.lineTo(x+Math.cos(v)*15,y+Math.sin(v)*15); c.stroke(); } },
    (c) => { c.fillStyle = '#d2182c'; for (let x = -128; x < 256; x += 43){ c.beginPath(); c.moveTo(x,0); c.lineTo(x+18,0); c.lineTo(x+146,128); c.lineTo(x+128,128); c.fill(); } },
    (c) => { c.fillStyle = '#ffd45a'; c.fillRect(0,40,256,9); c.fillRect(0,79,256,9); for (let x = 16; x < 256; x += 32){ c.beginPath(); c.arc(x,64,6,0,TAU); c.fill(); } },
    (c) => { c.fillStyle = '#064a4a'; for (let y = 24, j = 0; y < 120; y += 27, j++) for (let x = (j%2)*21; x < 256; x += 42.67){ c.beginPath(); c.arc(x,y,9,0,TAU); c.fill(); } },
  ];
  const kulG = klot(1, 28);
  const kulM = FARG.map((f, i) => new T.MeshStandardMaterial({ map:rita(256,128,(c) => { c.fillStyle = f; c.fillRect(0,0,256,128); monster[i](c); }), roughness:.16, metalness:.22, envMapIntensity:1.15, emissive:f, emissiveIntensity:.13 }));
  const kulI = kulM.map(m => { const I = new T.InstancedMesh(kulG, m, MAX); I.frustumCulled = false; I.count = 0; gran.add(I); return I; });
  const isI = new T.InstancedMesh(new T.IcosahedronGeometry(1, 1), new T.MeshStandardMaterial({ color:'#cdeeff', transparent:true, opacity:.66, roughness:.08, metalness:.1, flatShading:true, envMapIntensity:1.6, emissive:'#5fb8ff', emissiveIntensity:.25 }), MAX); isI.frustumCulled = false; isI.count = 0; gran.add(isI);
  const jokerM = new T.MeshStandardMaterial({ map:rita(256,128,(c) => { FARG.forEach((f,i) => { c.fillStyle = f; c.fillRect(i*42.7,0,43,128); }); }), roughness:.15, metalness:.2 });
  const bombM = new T.MeshStandardMaterial({ map:rita(256,128,(c) => { c.fillStyle = '#23130c'; c.fillRect(0,0,256,128); c.fillStyle = '#ff9a1f'; for (let i = 0; i < 8; i++){ c.save(); c.translate(i*32+16,64); for (let j = 0; j < 8; j++){ c.rotate(TAU/8); c.fillRect(-2,-13,4,10); } c.restore(); } }), roughness:.3, metalness:.3, emissive:'#ff4a00', emissiveIntensity:.2 });
  const kulmat = k => k.sort === 'joker' ? jokerM : k.sort === 'bomb' ? bombM : kulM[k.f];

  /* ---------- ormhuvudet: glitter, ögon och luva ---------- */
  function ormhuvud(farg, farg2){
    const h = new T.Group(), gl = mat(farg, { metalness:.6, roughness:.3, envMapIntensity:1.4, side:T.DoubleSide });
    const kr = mesh(klot(.5, 24), mat(farg2, { roughness:.4, metalness:.3 }), 0,0,0,h); kr.scale.set(1.02,.78,1.15);
    const p = []; for (let i = 0; i < 520; i++){ const u = rnd()*2-1, v = rnd()*TAU, q = Math.sqrt(1-u*u), d = V(q*Math.cos(v)*.5, u*.39, q*Math.sin(v)*.57), a = V(rnd()-.5,rnd()-.5,rnd()-.5).normalize().multiplyScalar(.045), y = d.clone().multiplyScalar(1.24 + rnd()*.16); if (d.y > .16 && d.z > .02) continue; p.push(...d.clone().add(a).toArray(), ...d.clone().sub(a).toArray(), ...y.toArray()); }
    const gg = new T.BufferGeometry(); gg.setAttribute('position', new T.Float32BufferAttribute(p,3)); gg.computeVertexNormals(); mesh(gg, gl, 0,0,0,h);
    const og = []; for (const s of [-1,1]){ const e = new T.Group(); e.position.set(s*.23,.4,.2); h.add(e); mesh(klot(.22,18), mat('#ffffff', { roughness:.15, emissive:'#fff', emissiveIntensity:.25 }), 0,0,0,e); const pu = mesh(klot(.115,14), new T.MeshBasicMaterial({ color:'#160a10' }), 0,.13,.07,e); mesh(klot(.035,8), vitB, .04,.24,.08,e); const lock = mesh(new T.SphereGeometry(.235,18,10,0,TAU,0,Math.PI*.5), mat(farg2, { roughness:.4 }), 0,0,0,e); lock.rotation.x = -1.15; og.push({ e, pu, lock }); }
    for (const s of [-1,1]) mesh(klot(.035,8), svart, s*.09,.2,.55,h);
    const tunga = new T.Group(); tunga.position.set(0,-.02,.55); h.add(tunga); const tM = mat('#ff4d7a', { emissive:'#c01040', emissiveIntensity:.4 }); mesh(lada(.09,.03,.4), tM, 0,0,.18,tunga); for (const s of [-1,1]){ const q = mesh(lada(.06,.03,.2), tM, s*.06,0,.43,tunga); q.rotation.y = s*.5; }
    const luva = new T.Group(); luva.position.set(0,.33,-.24); luva.rotation.x = -.5; h.add(luva); mesh(new T.TorusGeometry(.27,.095,10,22), mat('#fff6e6', { roughness:1 }), 0,0,0,luva).rotation.x = Math.PI/2; const kon = mesh(new T.ConeGeometry(.27,.62,18), mat('#d01a2c', { roughness:.9 }), 0,.3,-.03,luva); kon.rotation.x = -.15; mesh(klot(.12,12), mat('#fff6e6', { roughness:1 }), 0,.63,-.1,luva);
    h.userData = { og, tunga, luva }; gran.add(h); h.visible = false; return h;
  }
  const huvuden = [ormhuvud('#ff5fc0','#c2188a'), ormhuvud('#ffd23c','#d8780a')];
  const svansar = ['#ff5fc0','#ffd23c'].map(f => { const s = new T.Group(); for (let i = 0; i < 3; i++){ const k = mesh(new T.ConeGeometry(.3 - i*.07,.4,9), mat(f, { metalness:.6, roughness:.3, flatShading:true }), 0,0,-.1 - i*.24,s); k.rotation.x = Math.PI/2; } gran.add(s); s.visible = false; return s; });
  // Paketen ormarna kryper ur
  const bon = [0,1].map(() => { const q = paket(1.35,1.1,1.35,'#c2188a','#ffcb45', gran); q.visible = false; return q; });

  const m4 = new T.Matrix4(), q4 = new T.Quaternion(), q5 = new T.Quaternion(), X = V(1,0,0), a3 = V(), n3 = V(), t3 = V(), s3 = V();
  function bas(stig, s){   // läge och riktning på spiralen
    const p = stig.punkt(s), f = stig.punkt(s + .12), b = stig.punkt(s - .12); a3.set(p.x,p.y,p.z); t3.set(f.x-b.x,f.y-b.y,f.z-b.z).normalize(); n3.set(Math.sin(p.v),.33,Math.cos(p.v)); n3.addScaledVector(t3,-n3.dot(t3)).normalize(); s3.crossVectors(n3,t3); m4.makeBasis(s3,n3,t3); q4.setFromRotationMatrix(m4); return p;
  }
  const skala = V();
  function ritaOrmar(sim, tid){
    const antal = FARG.map(() => 0); let is = 0;
    sim.ormar.forEach((o, k) => {
      const H = huvuden[k], K = o.kulor;
      for (let i = 1; i < K.length; i++){ const q = K[i]; if (q.s < 0 || antal[q.f] >= MAX) continue; bas(o.stig, q.s); q5.setFromAxisAngle(X, q.s / (D/2)); q4.multiply(q5); const r = q.d / 2 * Math.min(1, q.s / .5 + .2) * (1 + .03 * Math.sin(tid * 5 - q.s * 1.5) + (lyser.get(q.id) || 0) * (.05 + .06 * Math.sin(tid * 6.5))); skala.setScalar(r); m4.compose(a3, q4, skala); kulI[q.f].setMatrixAt(antal[q.f]++, m4); if (q.is){ skala.setScalar(r * 1.2); m4.compose(a3, q4, skala); isI.setMatrixAt(is++, m4); } }
      if (!o.besegrad){
        H.visible = true; const p = bas(o.stig, K[0].s); H.position.copy(a3).addScaledVector(n3, .12); H.quaternion.copy(q4); H.scale.setScalar(1.12 * (1 + .04 * Math.sin(tid * 5)));
        const ensam = !K[1] || K[0].s - K[1].s > 1.1, u = H.userData, nara = K[0].s / o.stig.L; u.og.forEach((e, i) => { const v = ensam ? tid * 7 * (i ? 1 : -1) : 0; e.pu.position.set(ensam ? Math.cos(v)*.07 : Math.sin(tid*.9)*.05, .13, ensam ? Math.sin(v)*.07 : .08); e.lock.rotation.x = (tid + k) % 3.1 < .13 ? .55 : ensam ? -1.3 : nara > .7 ? -.45 : -.95; });
        u.tunga.scale.z = Math.max(.02, Math.sin(tid * 2.3) > .55 || nara > .85 ? .8 + .3 * Math.sin(tid * 26) : .02);
        u.luva.rotation.z = Math.sin(tid * 3) * .12;
      }
      const sv = K[K.length-1]; svansar[k].visible = !o.ko.length && !sv.huvud && sv.s > .3; if (svansar[k].visible){ bas(o.stig, Math.max(0, sv.s - .36)); svansar[k].position.copy(a3); svansar[k].quaternion.copy(q4); }
    });
    if (sim.ormar.length < 2){ huvuden[1].visible = svansar[1].visible = false; }
    kulI.forEach((I, i) => { I.count = antal[i]; I.instanceMatrix.needsUpdate = true; }); isI.count = is; isI.instanceMatrix.needsUpdate = true;
  }

  /* ---------- katten ---------- */
  const katt = new T.Group(); S.add(katt); katt.visible = false; const kp = new T.Group(); katt.add(kp);
  const pals = mat('#e8862e', { roughness:1 }), ljus = mat('#fff0dc', { roughness:1 }), rand = mat('#a84f12', { roughness:1 });
  const kropp = mesh(klot(.62,22), pals, 0,.85,-.35,kp); kropp.scale.set(.85,.85,1.35); for (let i = 0; i < 3; i++){ const r = mesh(new T.TorusGeometry(.5 - Math.abs(i-1)*.06,.055,6,20,Math.PI), rand, 0,.9,-.75 + i*.36,kp); }
  const kh = new T.Group(); kh.position.set(0,1.42,.55); kp.add(kh); mesh(klot(.5,22), pals, 0,0,0,kh).scale.set(1.08,.92,.92); for (const s of [-1,1]){ const o = mesh(new T.ConeGeometry(.2,.4,4), pals, s*.3,.47,0,kh); o.rotation.z = -s*.25; const e = mesh(klot(.1,12), new T.MeshBasicMaterial({ color:'#e8ff5a' }), s*.2,.07,.4,kh); e.scale.set(1,1.15,.5); mesh(klot(.055,10), svart, s*.2,.07,.45,kh).scale.set(.7,1.5,.5); const m = mesh(klot(.13,12), ljus, s*.09,-.14,.42,kh); m.scale.set(1,.75,.7); for (const y of [-.02,.05]){ const l = mesh(ror(.007,.007,.5,4), vitB, s*.36,-.12+y,.42,kh); l.rotation.z = Math.PI/2 + s*y*4; } }
  mesh(klot(.055,8), '#ff7a90', 0,-.05,.53,kh); const ben = []; for (const [x,z] of [[-.3,.2],[.3,.2],[-.3,-.9],[.3,-.9]]){ const b = new T.Group(); b.position.set(x,.6,z); kp.add(b); mesh(ror(.13,.12,.55,10), pals, 0,-.28,0,b); mesh(klot(.15,10), ljus, 0,-.5,.06,b); ben.push(b); }
  const kSvans = []; { let mor = kp; for (let i = 0; i < 6; i++){ const s = new T.Group(); s.position.set(0, i ? .26 : 1.0, i ? 0 : -1.1); mor.add(s); mesh(ror(.09,.1,.32,8), i % 2 ? rand : pals, 0,.14,0,s); kSvans.push(s); mor = s; } }
  const kSkugga = skugga(0,0,2.6,2.6,.7), varn = new T.Sprite(new T.SpriteMaterial({ map:rita(64,64,(c) => { c.fillStyle = '#fff'; c.beginPath(); c.arc(32,32,30,0,TAU); c.fill(); c.fillStyle = '#d0142a'; c.fillRect(27,11,10,28); c.beginPath(); c.arc(32,49,6,0,TAU); c.fill(); }), depthTest:false })); varn.scale.setScalar(.9); S.add(varn); varn.visible = false;
  const kattP = V();
  function ritaKatt(k, tid){
    katt.visible = kSkugga.visible = k.l !== 'borta'; varn.visible = k.l === 'laddar' && tid * 5 % 1 < .7; if (!katt.visible) return;
    let y = 0, z = 4.3, v = -k.sida * Math.PI / 2, gang = 0, hopp = 0, vick = 0, x = k.x; const inat = Math.max(0, 3.75 - halv);
    if (k.l === 'smyger') gang = 7; if (k.l === 'laddar'){ v = -k.sida * 2.35; vick = 1; } if (k.l === 'hoppar'){ const u = 1 - k.t / .5; v = -k.sida * 2.35; hopp = 1; x = 3 - u * 1.4; y = 1.6 * u + Math.sin(u * Math.PI) * 1.3; z = 4.3 - u * 1; }
    if (k.l === 'springer' || k.l === 'leker'){ v = k.sida * Math.PI / 2; gang = 18; if (k.l === 'leker' && k.t > 1.4){ gang = 0; vick = 1.5; } }
    x -= inat; katt.position.set(k.sida * x, y, z); katt.rotation.y = v; katt.scale.setScalar(.95); kp.position.y = gang ? Math.abs(Math.sin(tid * gang)) * .08 : vick ? -.14 : 0; kp.rotation.x = hopp ? -.6 : vick ? .1 : 0;
    ben.forEach((b, i) => b.rotation.x = gang ? Math.sin(tid * gang + (i % 3 ? Math.PI : 0)) * .7 : hopp ? (i < 2 ? -1.2 : 1) : 0); kropp.rotation.z = vick * Math.sin(tid * 22) * .08; kSvans.forEach((s, i) => { s.rotation.x = i ? .16 : -.7; s.rotation.z = Math.sin(tid * (vick ? 10 : 3) - i * .6) * .2; });
    kSkugga.position.set(k.sida * x, .06, z - .2); kattP.set(k.sida * x, y + 1.1, z); varn.position.set(k.sida * x, 3, z);
  }

  /* ---------- fallskärmspaketet ---------- */
  const fall = new T.Group(); S.add(fall); fall.visible = false; paket(.85,.75,.85,'#fff3d8','#e3182d', fall); { const d = mesh(new T.SphereGeometry(1,8,5,0,TAU,0,Math.PI*.42), new T.MeshStandardMaterial({ map:rita(256,32,(c) => { for (let i = 0; i < 8; i++){ c.fillStyle = i % 2 ? '#fff3d8' : '#e3182d'; c.fillRect(i*32,0,32,32); } }), side:T.DoubleSide, roughness:.8, flatShading:true, emissive:'#40100a' }), 0,1.35,0,fall); for (let i = 0; i < 4; i++){ const v = i*TAU/4 + .4, a = V(Math.sin(v)*.9,1.65,Math.cos(v)*.9), b = V(0,.8,0), l = mesh(ror(.012,.012,a.distanceTo(b),4), '#f1e2c0', 0,0,0,fall); l.position.copy(a).lerp(b,.5); l.quaternion.setFromUnitVectors(V(0,1,0), a.sub(b).normalize()); } }
  const fGlod = glod('#ffd76a', 3.4, 0, .5, -.6, fall, .5);

  /* ---------- kulor i handen och i luften ---------- */
  const hand = mesh(kulG, kulM[0]), nasta = mesh(kulG, kulM[0]); const flyg = [];
  const kapsel = (m) => { const c = mesh(ror(.24,.26,.24,12), mat('#ffd15a', { metalness:.8, roughness:.25 }), 0,1.05,0,m); const o = mesh(new T.TorusGeometry(.14,.035,8,14), c.material, 0,1.27,0,m); return o; }; kapsel(hand); kapsel(nasta);
  const ring = mesh(new T.TorusGeometry(.46,.05,10,32), new T.MeshBasicMaterial({ color:'#ffffff', transparent:true, opacity:.95, depthTest:false }), 0,0,0,gran); ring.visible = false; ring.renderOrder = 9;

  /* ---------- glöd runt ställen där kulan passar ---------- */
  const glansTex = rita(128, 128, (c) => { const g = c.createRadialGradient(64,64,0,64,64,64); g.addColorStop(.53,'rgba(255,255,255,0)'); g.addColorStop(.60,'rgba(255,255,255,1)'); g.addColorStop(.67,'rgba(255,255,255,1)'); g.addColorStop(.74,'rgba(255,255,255,.34)'); g.addColorStop(1,'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0,0,128,128); });
  const glans = Array.from({ length:30 }, () => { const s = new T.Sprite(new T.SpriteMaterial({ map:glansTex, color:'#ffe9a0', blending:T.AdditiveBlending, depthTest:false, depthWrite:false, transparent:true, opacity:0 })); s.renderOrder = 8; s.visible = false; S.add(s); return s; }), lyser = new Map();
  // 1 = rakt fram, 0 = i kanten, negativt = bakom granen
  const gv = V(), gn = V(), synlig = (o, s) => { const p = o.stig.punkt(s); gran.localToWorld(gv.set(p.x, p.y, p.z)); gn.set(Math.sin(p.v + gran.rotation.y), .33, Math.cos(p.v + gran.rotation.y)); return gn.dot(w2.copy(kam.position).sub(gv).normalize()) / 1.053; };
  const vinkel = (o, s) => { const v = o.stig.punkt(s).v + gran.rotation.y; return Math.atan2(Math.sin(v), Math.cos(v)); };
  function visaPar(par, styrka, tid){
    let i = 0; lyser.clear(); if (styrka > .01) for (const g of par) for (const k of g.kulor){ const f = synlig(g.orm, k.s); if (f < .12 || i >= glans.length) continue; const s = glans[i++], l = styrka * Math.min(1, (f - .12) / .25); lyser.set(k.id, l); s.position.copy(gv).addScaledVector(w2, .35); s.scale.setScalar(1.24 + .10 * Math.sin(tid * 6.5)); s.material.opacity = l * (.80 + .20 * Math.sin(tid * 6.5)); s.visible = true; }
    for (; i < glans.length; i++) glans[i].visible = false;
  }

  /* ---------- skärvor och gnistor ---------- */
  const N = 500, bitar = Array.from({ length:N }, () => ({ l:0 })); let bi = 0;
  const skarv = new T.InstancedMesh(new T.TetrahedronGeometry(.1), new T.MeshStandardMaterial({ roughness:.25, metalness:.4, envMapIntensity:1.3 }), N); skarv.frustumCulled = false; for (let i = 0; i < N; i++) skarv.setColorAt(i, new T.Color('#fff')); S.add(skarv);
  const vag = [], vagP = Array.from({ length:14 }, () => glod('#fff', 1, 0,0,0, S, 0));
  const tc = new T.Color();
  function smack(p, farg, n = 10, kraft = 4, st = 1){ tc.set(farg); for (let i = 0; i < n; i++){ const b = bitar[bi]; b.p = p.clone(); b.v = V(rnd()-.5, rnd()-.2, rnd()*.7).multiplyScalar(kraft * 1.7); b.r = rnd()*9; b.l = b.m = .6 + rnd()*.6; b.s = (.6 + rnd()) * st; skarv.setColorAt(bi, tc); bi = (bi + 1) % N; } skarv.instanceColor.needsUpdate = true; }
  function blixt(p, farg, st = 2.5){ const s = vagP[vag.length % 14]; vag.push(0); s.position.copy(p); s.material.color.set(farg); s.userData = { l:.35, st }; }
  const noll = new T.Matrix4().makeScale(0,0,0), eu = new T.Euler();
  function rorBitar(dt){
    bitar.forEach((b, i) => { if (b.l <= 0){ skarv.setMatrixAt(i, noll); return; } b.l -= dt; b.v.y -= 9 * dt; b.p.addScaledVector(b.v, dt); if (b.p.y < .1){ b.p.y = .1; b.v.multiplyScalar(.5); b.v.y = Math.abs(b.v.y); } q4.setFromEuler(eu.set(b.r + b.l*9, b.r*2 + b.l*7, 0)); skala.setScalar(Math.max(0, b.l / b.m) * b.s); m4.compose(b.p, q4, skala); skarv.setMatrixAt(i, m4); }); skarv.instanceMatrix.needsUpdate = true;
    for (const s of vagP){ const u = s.userData; if (!(u.l > 0)){ s.material.opacity = 0; continue; } u.l -= dt; const t = 1 - u.l / .35; s.scale.setScalar(u.st * (.5 + t)); s.material.opacity = 1 - t; }
  }

  /* ---------- kamera ---------- */
  let B = 1, H = 1, skak = 0, kd = 30, ph = 1, nara = 0, dNu = 30, halv = 4.5, nD = 0, nY = 5.35; const mjuk = u => (u = Math.max(0, Math.min(1, u)), u * u * (3 - 2 * u));
  function storlek(meny){
    B = innerWidth; H = innerHeight; ph = Math.min(devicePixelRatio || 1, 2) * kvalitet; R.setPixelRatio(ph); R.setSize(B, H, false); kam.aspect = B / H;
    const hv = Math.tan(kam.fov * Math.PI / 360); kd = Math.max(7.75 / hv, 4.55 / (hv * kam.aspect)) + 1.5;
    // I menyn flyttas granen åt höger så att den syns bredvid kalendern
    if (meny && B > H) kam.setViewOffset(B, H, -B * .25, 0, B, H); else kam.clearViewOffset(); kam.updateProjectionMatrix();
  }
  // Närbild för telefoner: så nära att kulorna går att träffa, men så att hela ormen får plats mellan rubriken och handen
  const liten = () => matchMedia('(pointer:coarse)').matches || Math.min(B, H) < 520;
  const nc = V(), nf = V(), nu_ = V(), np = V();
  function narbild(sim){
    let lo = 99, hi = 0; for (const o of sim.ormar){ if (o.besegrad) continue; const K = o.kulor, u = K[0].s / o.stig.L, h = o.stig.punkt(K[0].s).y; hi = Math.max(hi, h + 1.1 + (12.9 - h - 1.1) * mjuk((u - .6) / .22)); let s = 0; for (let i = K.length - 1; i >= 0; i--) if (K[i].s > .15){ s = K[i].s; break; } lo = Math.min(lo, o.ko.length ? Y0 : o.stig.punkt(s).y); }
    if (lo > 90) return null; lo -= .7; if (['smyger','laddar'].includes(sim.katt.l)) lo = Math.min(lo, .1); hi = Math.max(hi, lo + 5.4);
    const f = H / (2 * Math.tan(kam.fov * Math.PI / 360)), ovan = B > H ? 16 : 74, under = H * .20, k0 = f / (kd - 3.3), k = Math.max(k0, Math.min((H - ovan - under) / (hi - lo), B / 5.6, 76)), t = Math.max(0, Math.min(1, (k - k0) / (k0 * .15))), d = f / k + 3.3; let y = (lo + hi) / 2;
    for (let i = 0; i < 5; i++){ nc.set(0, y + 1.5, d); nf.set(0, y, 0).sub(nc).normalize(); nu_.set(0, 1, 0).addScaledVector(nf, -nf.y).normalize(); np.set(0, lo, radie(Math.max(.9, lo)) + .14).sub(nc); y -= (H / 2 - f * np.dot(nu_) / np.dot(nf) - (H - under)) / k; }
    return { d:kd + (d - kd) * t, y:5.35 + (y - 5.35) * t };
  }
  let kvalitet = 1; const satKvalitet = (q, meny) => { kvalitet = q; storlek(meny); };
  const mitt = V(0, 5.7, 0);
  function kamera(tid, dt, zoom = 0, mal = null){
    if (nara < .01){ nD = kd; nY = 5.35; } nara += ((mal ? 1 : 0) - nara) * (1 - Math.exp(-dt * 3)); if (mal){ const q = 1 - Math.exp(-dt * 1.9); nD += (mal.d - nD) * q; nY += (mal.y - nY) * q; } const n = mjuk(nara * 1.02);
    skak = Math.max(0, skak - dt * 1.6); const s = skak * skak * .5, d = (kd + (nD - kd) * n) * (1 - zoom * .45), y = 5.35 + (nY - 5.35) * n + zoom * 5.4; dNu = d; halv = (d - 4.3) * Math.tan(kam.fov * Math.PI / 360) * kam.aspect;
    kam.position.set(Math.sin(tid * .17) * .25 + (Math.random()-.5)*s, y + 1.5 + (Math.random()-.5)*s, d); kam.lookAt(0, y, 0); kam.updateMatrixWorld();
  }
  const ndc = V(); function plats(x, y, d, ut){ ndc.set(x, y, .5).unproject(kam).sub(kam.position).normalize(); return ut.copy(kam.position).addScaledVector(ndc, d); }
  const handP = V(); let handLyft = 0;
  function ritaHand(sim, tid, dt, syns, utanNasta){
    hand.visible = syns; nasta.visible = syns && !utanNasta; if (!syns) return; handLyft = Math.max(0, handLyft - dt * 5); const d = dNu * .5, m = Math.tan(kam.fov * Math.PI / 360) * d;
    plats(0, -.79 - handLyft * .25, d, handP); hand.position.copy(handP); hand.scale.setScalar(m * .092 * (1 - handLyft * .6)); hand.material = kulmat(sim.nu); hand.rotation.set(.25, tid * .8, Math.sin(tid * 2) * .08);
    plats(.15 / Math.max(.75, kam.aspect) * 1.25, -.87, d, nasta.position); nasta.scale.setScalar(m * .05); nasta.material = kulmat(sim.nasta); nasta.rotation.set(.25, tid * .8, 0);
  }
  const mal3 = V();
  function kasta(k){ const m = mesh(kulG, kulmat(k)); m.position.copy(handP); flyg.push({ k, m, a:handP.clone() }); handLyft = 1; }
  function ritaKast(sim, dt){
    for (let i = flyg.length - 1; i >= 0; i--){ const f = flyg[i], k = f.k, u = Math.min(1, k.t / k.tid);
      if (f.fall){ f.v.y -= 16 * dt; f.m.position.addScaledVector(f.v, dt); f.m.rotation.x += 5 * dt; if (f.m.position.y < .3 && f.v.y < 0){ f.v.y *= -.5; f.m.position.y = .3; } if ((f.liv -= dt) < 0){ S.remove(f.m); flyg.splice(i, 1); } continue; }
      malPunkt(sim, k.mal, mal3); f.m.position.lerpVectors(f.a, mal3, u); f.m.position.y += Math.sin(u * Math.PI) * 1.1; f.m.scale.setScalar(D / 2 * (1.25 - .25 * u)); f.m.rotation.x -= 14 * dt;
      if (u >= 1){ if (f.studs || k.mal.katt || k.mal.punkt){ f.fall = 1; f.liv = 1.3; f.v = k.mal.katt ? V((sim.katt.sida || 1) * 6, 4, 1) : V((rnd()-.5)*3, 3.5, 5); } else { S.remove(f.m); flyg.splice(i, 1); } } }
  }
  function malPunkt(sim, m, ut){
    if (m.paket) return ut.copy(fall.position).setY(fall.position.y + .4); if (m.katt) return ut.copy(kattP).setY(.6); if (m.punkt) return ut.copy(m.punkt);
    const q = m.orm && m.orm.kulor.find(k => k.id === m.id), s = q ? q.s + (m.fram ? .33 : -.33) : m.s, p = m.orm.stig.punkt(s); m.s = s; return gran.localToWorld(ut.set(p.x, p.y, p.z));
  }
  // Letar upp det på ormen, katten eller paketet som ligger närmast fingret
  const w = V(), nv = V(), w2 = V();
  const px = p => { ndc.copy(p).project(kam); return [(ndc.x + 1) / 2 * B, (1 - ndc.y) / 2 * H]; };
  function sikta(sim, x, y, tum, par){
    const skal = H / (2 * Math.tan(kam.fov * Math.PI / 360) * (dNu - 2));  // bildpunkter per meter
    if (sim.paket){ const [a, b] = px(w.copy(fall.position).setY(fall.position.y + .9)); if (Math.hypot(a - x, (b - y) * .8) < skal * 1.25 + (tum ? 8 : 0)) return { paket:1, id:sim.paket.id }; }
    if (['smyger','laddar'].includes(sim.katt.l)){ const [a, b] = px(kattP); if (Math.hypot(a - x, b - y) < skal * 1.35 + (tum ? 8 : 0)) return { katt:1 }; }
    // Fingret skymmer, så kastet söker sig till närmaste grupp som passar
    if (tum && par){ let g = null, gd = Math.max(skal * 1.15, 58); for (const q of par) for (const k of q.kulor){ if (synlig(q.orm, k.s) < .1) continue; const [a, c] = px(gv), d = Math.hypot(a - x, c - y); if (d < gd){ gd = d; g = { orm:q.orm, id:k.id, s:k.s, fram:false, passar:1 }; } } if (g) return g; }
    let b = null, bd = Math.max(skal * .95, tum ? 52 : 26);
    for (const o of sim.ormar) if (!o.besegrad) for (const k of o.kulor){ if (k.s < .15) continue; const p = o.stig.punkt(k.s); gran.localToWorld(w.set(p.x, p.y, p.z)); nv.set(Math.sin(p.v + gran.rotation.y), .33, Math.cos(p.v + gran.rotation.y)); if (nv.dot(w2.copy(kam.position).sub(w).normalize()) < .12) continue;
      const [a, c] = px(w), d = Math.hypot(a - x, c - y); if (d < bd){ bd = d; const f = o.stig.punkt(k.s + .2); gran.localToWorld(w.set(f.x, f.y, f.z)); const [e, g] = px(w); b = { orm:o, id:k.id, s:k.s, fram:!k.huvud && (x - a) * (e - a) + (y - c) * (g - c) > 0 }; } }
    if (b) return b;
    ndc.set(x / B * 2 - 1, 1 - y / H * 2, .5).unproject(kam).sub(kam.position).normalize(); const t = (2.2 - kam.position.z) / ndc.z; return { punkt:kam.position.clone().addScaledVector(ndc, t) };
  }
  function visaRing(sim, m, tid){ ring.visible = !!(m && m.orm); if (!ring.visible) return; const q = m.orm.kulor.find(k => k.id === m.id); if (!q){ ring.visible = false; return; } bas(m.orm.stig, q.s + (m.fram ? 1 : -1) * q.d / 2); ring.position.copy(a3).addScaledVector(n3, .1); ring.quaternion.copy(q4); ring.scale.setScalar((m.tum ? 1.55 : 1) + .06 * Math.sin(tid * 9)); }

  function tandLampor(n){ const s = lampor.filter(l => !l.mal); for (let i = 0; i < n && s.length; i++) s.splice(rnd() * s.length | 0, 1)[0].mal = 1; }
  let snot = 0;
  return {
    R, S, kam, gran, stjarna, huvuden, storlek, satKvalitet, sikta, kasta, visaRing, visaPar, synlig, vinkel, get perMeter(){ return H / (2 * Math.tan(kam.fov * Math.PI / 360) * (dNu - 3.3)); }, get lage(){ return { d:dNu, y:nY, nara, kd, halv }; }, smack, blixt, tandLampor, FARG,
    skaka:v => skak = Math.min(1.1, skak + v), px,
    varld:(o, s) => { const p = o.stig.punkt(s); return gran.localToWorld(V(p.x, p.y, p.z)); },
    lokal:p => gran.localToWorld(V(p.x, p.y, p.z)), fall, kattP, hand,
    studsa(k){ const f = flyg.find(f => f.k === k); if (f) f.studs = 1; },
    ny(sim){ nara = 0; lyser.clear(); glans.forEach(s => { s.visible = false; }); for (const f of flyg.splice(0)) S.remove(f.m); lampor.forEach(l => { l.mal = 0; }); huvuden.forEach(h => { h.visible = false; h.userData.fall = null; }); stjarna.visible = true; stjarna.scale.setScalar(1);
      bon.forEach((b, k) => { const o = sim && sim.ormar[k]; b.visible = !!o; if (o){ const p = o.stig.punkt(0); b.position.set(p.x * 1.03, 0, p.z * 1.03); b.rotation.y = p.v; b.scale.set(1, 1.15, 1); } }); },
    fallHuvud(k){ const h = huvuden[k]; h.userData.fall = V((rnd()-.5)*2, 5, 0); },
    rita(sim, tid, dt, o = {}){
      if (sim){ ritaOrmar(sim, tid); ritaKatt(sim.katt, tid); fall.visible = !!sim.paket && !sim.slut; if (sim.paket){ { const g = Math.max(.6, halv - .95); fall.position.set(Math.max(-g, Math.min(g, sim.paket.x + Math.sin(tid * 1.4) * .5)), sim.paket.y, 4.4); } fall.rotation.set(0, tid * .5, Math.sin(tid * 1.4) * .16); fGlod.material.opacity = .4 + .2 * Math.sin(tid * 6); } }
      else { kulI.forEach(I => I.count = 0); isI.count = 0; katt.visible = kSkugga.visible = varn.visible = fall.visible = ring.visible = false; svansar.forEach(s => s.visible = false); }
      for (const h of huvuden) if (h.userData.fall){ const v = h.userData.fall; v.y -= 12 * dt; h.position.addScaledVector(v, dt); const r = 3 * dt; h.position.x *= 1 + r * .25; h.position.z *= 1 + r * .25; h.rotateX(5 * dt); if (h.position.y < .5){ h.position.y = .5; v.y = Math.abs(v.y) * .5; } }
      kamera(tid, dt, o.zoom, o.nara && sim && liten() ? narbild(sim) : null); if (sim) { ritaKast(sim, dt); } ritaHand(sim || { nu:{ f:0 }, nasta:{ f:0 } }, tid, dt, !!o.hand, o.utanNasta); rorBitar(dt);
      const radd = o.fara || 0; stjarna.rotation.y = Math.sin(tid * (1 + radd * 14)) * (radd > .5 ? .12 : .25); stjarna.position.x = radd > .6 ? (Math.random() - .5) * .07 * radd : 0; smun.rotation.z = radd > .45 ? 0 : Math.PI; smun.position.y = radd > .45 ? -.2 : -.12; sOgon.forEach(e => e.scale.y = tid % 4 < .12 ? .2 : 1.3 + radd * .35); sGlod.material.opacity = .6 + .12 * Math.sin(tid * 2);
      const cf = lampG.attributes.color; lampor.forEach((l, i) => { l.pa += (l.mal - l.pa) * Math.min(1, dt * 5); const b = l.pa * (.75 + .25 * Math.sin(tid * 2.2 + i * 1.7)), c = LF[l.f]; cf.setXYZ(i, c.r*b, c.g*b, c.b*b); tc.set('#31463a').lerp(c, l.pa); if (l.pa > .5) tc.lerp(vitC, .12); lampM.setColorAt(i, tc); }); cf.needsUpdate = true; lampM.instanceColor.needsUpdate = true;
      const fl = .85 + .15 * Math.sin(tid * 11) * Math.sin(tid * 7.3); brasljus.intensity = 60 * fl; eldglod.material.opacity = .6 * fl; eldar.forEach((e, i) => { e.scale.set(1, .75 + .35 * Math.sin(tid * (8 + i) + i * 2), 1); e.rotation.z = Math.sin(tid * 5 + i) * .12; }); lagor.forEach((l, i) => l.material.opacity = .7 + .12 * Math.sin(tid * 9 + i * 2));
      if ((snot += dt) > .07){ snoa(snot); snot = 0; }
      R.render(S, kam);
    },
  };
}
const vitC = new T.Color('#ffffff');
