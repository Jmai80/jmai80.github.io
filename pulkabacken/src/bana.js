// Backen: från korsningen vid Tallgatan, nerför gångvägen, över Ringvägen och pulkabacken till Torggatan.
// Platsen är den riktiga, men backen är utsträckt till drygt en kilometer. x = öster, z = söder, y = upp.
export const klamp = (v, a, b) => v < a ? a : v > b ? b : v;
export const mjuk = (a, b, v) => { v = klamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const lerp = (a, b, t) => a + (b - a) * t;
export function slump(f){ return () => { f |= 0; f = f + 1831565813 | 0; let e = Math.imul(f ^ f >>> 15, 1 | f); e = e + Math.imul(e ^ e >>> 7, 61 | e) ^ e; return ((e ^ e >>> 14) >>> 0) / 4294967296; }; }
const hs = (x, y) => { let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; };
export function brus(x, y){ const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return lerp(lerp(hs(i, j), hs(i + 1, j), a), lerp(hs(i, j + 1), hs(i + 1, j + 1), a), b); }

const KP = [[0,-46],[0,0],[0,62],[-13,130],[-38,200],[-46,275],[-20,348],[6,410],[14,480],[-6,560],[-46,645],[-58,735],[-22,825],[28,905],[44,985],[24,1065],[2,1140],[0,1240],[0,1300]];
const LUT = [[0,.02],[14,.05],[32,.15],[90,.17],[170,.13],[250,.18],[330,.15],[372,.10],[392,.02],[412,.03],[428,.17],[480,.25],[560,.19],[620,.24],[700,.16],[770,.17],[850,.24],[930,.2],[1010,.17],[1070,.08],[1115,.015],[1300,.0]];
const BRED = [[0,10],[22,8.5],[44,4.6],[180,4.4],[300,5.2],[370,7.5],[415,9],[470,15],[600,17],[760,14],[900,18],[1080,17],[1300,18]];
const kurva = (t, s) => { if (s <= t[0][0]) return t[0][1]; for (let i = 1; i < t.length; i++) if (s < t[i][0]) return lerp(t[i-1][1], t[i][1], mjuk(t[i-1][0], t[i][0], s)); return t[t.length-1][1]; };
export const bredd = s => kurva(BRED, s);

/* ---------- mittlinjen, en punkt per meter ---------- */
const P = [];
{
  const cr = (a, b, c, d, t) => .5 * (2*b + (c-a)*t + (2*a-5*b+4*c-d)*t*t + (3*b-a-3*c+d)*t*t*t), tat = [];
  for (let i = 0; i < KP.length - 1; i++) for (let k = 0; k < 60; k++){ const q = [KP[Math.max(0,i-1)], KP[i], KP[i+1], KP[Math.min(KP.length-1,i+2)]]; tat.push([cr(q[0][0],q[1][0],q[2][0],q[3][0],k/60), cr(q[0][1],q[1][1],q[2][1],q[3][1],k/60)]); }
  let kvar = 0; P.push({ x:tat[0][0], z:tat[0][1] });
  for (let i = 1; i < tat.length; i++){ const a = tat[i-1], b = tat[i], l = Math.hypot(b[0]-a[0], b[1]-a[1]); let u = 1 - kvar; while (u <= l){ P.push({ x:lerp(a[0],b[0],u/l), z:lerp(a[1],b[1],u/l) }); u += 1; } kvar = l - (u - 1); }
}
export const S0 = 46, N = P.length;           // s = 0 ligger på index 46, där man startar
{ let h = 0; for (let i = 0; i < N; i++){ const a = P[Math.max(0,i-3)], b = P[Math.min(N-1,i+3)], l = Math.hypot(b.x-a.x, b.z-a.z); P[i].tx = (b.x-a.x)/l; P[i].tz = (b.z-a.z)/l; h -= kurva(LUT, i - S0) * .86; P[i].h = h; }
  const h0 = P[S0].h, slut = P[N-1].h; for (const p of P) p.h -= slut; void h0;
  for (let i = 0; i < N; i++){ const a = P[Math.max(0,i-8)], b = P[Math.min(N-1,i+8)]; P[i].k = (Math.atan2(b.tx*a.tz - b.tz*a.tx, a.tx*b.tx + a.tz*b.tz)) / -16; } }
export const LANGD = N - S0, MAL = 1092, VAG = 402;
export function mitt(s){ const u = klamp(s + S0, 0, N - 1.001), i = u | 0, t = u - i, a = P[i], b = P[i+1]; return { x:lerp(a.x,b.x,t), z:lerp(a.z,b.z,t), h:lerp(a.h,b.h,t), tx:lerp(a.tx,b.tx,t), tz:lerp(a.tz,b.tz,t), k:lerp(a.k,b.k,t) }; }
// (s, d) -> värld. d är meter åt höger om mittlinjen.
export function varld(s, d){ const m = mitt(s); return { x:m.x - m.tz * d, z:m.z + m.tx * d, m }; }
export function projicera(x, z, tips){
  let bi = 0, bd = 1e9; const prova = i => { const p = P[i], q = (p.x-x)**2 + (p.z-z)**2; if (q < bd){ bd = q; bi = i; } };
  if (tips != null){ const c = Math.round(tips + S0); for (let i = Math.max(0,c-12); i <= Math.min(N-1,c+12); i++) prova(i); } else { for (let i = 0; i < N; i += 8) prova(i); for (let i = Math.max(0,bi-8), e = Math.min(N-1,bi+8); i <= e; i++) prova(i); }
  const p = P[bi], dx = x - p.x, dz = z - p.z; return { s:bi - S0 + klamp(dx*p.tx + dz*p.tz, -1, 1), d:-dx*p.tz + dz*p.tx };
}

/* ---------- hopp och gupp ---------- */
// s = läppen, d = mitt i sidled, b = halva bredden, l = längd, h = höjd
export const HOPP = [
  { s:236, d:0, b:2.6, l:9, h:.8 }, { s:392, d:0, b:12, l:13, h:1.75, vag:1 }, { s:508, d:-5, b:3, l:9, h:1.25 }, { s:566, d:6, b:3, l:9, h:1.3 },
  { s:706, d:0, b:3.4, l:10, h:1.5 }, { s:858, d:-7, b:3, l:9, h:1.4 }, { s:884, d:6, b:3, l:9, h:1.4 }, { s:986, d:0, b:4.2, l:12, h:1.9 },
];
export function hoppH(s, d){ let h = 0; for (const k of HOPP){ const u = s - k.s + k.l; if (u < 0 || u > k.l + 1) continue; const t = u < k.l ? (u / k.l) ** 1.9 : 1 - (u - k.l), v = mjuk(k.b + .9, k.b - .3, Math.abs(d - k.d)); h = Math.max(h, k.h * t * v); } return h; }

const GR = []; for (let i = 0; i < N; i += 6) GR.push(P[i]);
export function grund(x, z){   // den stora, mjuka formen
  let a = 0, b = 0; for (const p of GR){ const q = (p.x-x)**2 + (p.z-z)**2 + 60, w = 1 / (q * q * Math.sqrt(q)); a += w * p.h; b += w; }
  let h = a / b; const ut = Math.max(0, z - 1330); h += 150 * mjuk(120, 1050, ut) * (.75 + .5 * brus(x * .0022 + 7, 3)); return h;
}
// Höjden vid (x,z) när man vet var på banan man är
export function hojd(x, z, s, d){
  const m = mitt(s), a = Math.abs(d), w = bredd(s), ut = mjuk(w + 3, w + 30, a); let h = m.h;
  const vag = mjuk(9, 5.5, Math.abs(s - VAG));
  if (ut > 0) h = lerp(h, grund(x, z), ut);
  const inne = mjuk(w + 6, w, a);
  h += klamp(-m.k * d * 26, -1.6, 1.6) * inne * (1 - vag);                                    // doserade kurvor
  h += (brus(x * .045, z * .045) - .5) * 3.4 * mjuk(w + 2, w + 26, a) * (1 - vag);
  h += (brus(x * .33 + 9, z * .33) - .5) * (.10 + .32 * mjuk(w - 1, w + 5, a)) * (1 - vag);
  const vall = s < 385 ? .75 : s < 425 ? .35 : .3 * mjuk(440, 470, s); h += vall * Math.exp(-(((a - w - .5) / .8) ** 2)) * (1 - vag) * (.75 + .5 * brus(s * .25, d > 0 ? 3 : 8));
  h += vag * .12 + .75 * Math.exp(-(((s - VAG - 6.6) / 1.1) ** 2)) * mjuk(10, 14, a) + .9 * Math.exp(-(((s - VAG + 6.6) / 1.1) ** 2)) * mjuk(13, 16, a);  // plogkanter
  if (s > 610 && s < 690 && a < w) h += .2 * Math.sin((s - 610) * .62) * Math.cos(d * .75) * mjuk(610, 622, s) * mjuk(690, 678, s);   // gupp
  return h + hoppH(s, d);
}
export function hojdXZ(x, z, tips){ const q = projicera(x, z, tips); return hojd(x, z, q.s, q.d); }

/* ---------- allt som står längs banan ---------- */
export function placera(){
  const r = slump(1224), trad = [], hinder = [], hus = [], lyktor = [], snogubbar = [], barn = [];
  const satt = (s, d) => { const p = varld(s, d); return { x:p.x, z:p.z, y:hojd(p.x, p.z, s, d), s, d, v:Math.atan2(p.m.tx, p.m.tz) }; };
  // Husen. l = landmärke från bilderna
  const H = (typ, s, d, v, o = {}) => { const p = satt(s, d); hus.push({ typ, ...p, v:p.v + v, ...o }); };
  H('gul', 30, -25, .25, { l:'gulahuset' }); H('villa', 6, 26, -.2, { f:'#8f2f22' }); H('villa', 74, 30, .1, { f:'#b9ad8d' }); H('villa', 104, -34, .1, { f:'#d9b95c' }); H('villa', 168, 31, .2, { f:'#8f2f22' }); H('villa', 214, -33, -.2, { f:'#9fb0ba' }); H('villa', 286, 33, 0, { f:'#e2d3a4' }); H('villa', 338, -34, .1, { f:'#8f2f22' });
  H('villa', 372, 40, .1, { f:'#c9b48a' }); H('rodavillan', 452, -29, .2, { l:'rodavillan' }); H('morkt', 520, 48, .1, { f:'#34383a' }); H('villa', 640, 52, -.1, { f:'#a9b9a0' }); H('terrass', 640, -50, .06, { l:'terrasshuset' }); H('villa', 800, 50, .2, { f:'#8f2f22' }); H('terrass', 800, -66, .05); H('villa', 930, -52, 0, { f:'#d9b95c' });
  for (const x of [-150, -84, -20, 46, 112, 178]) H2(x, 1200 + Math.abs(x) * .04);
  function H2(x, z){ hus.push({ typ:'tegel', x, z, y:hojdXZ(x, z) - .2, v:0 }); }
  for (const [x, z, f] of [[-110,1262,'#8f2f22'],[-40,1270,'#d9b95c'],[30,1274,'#c8c4bc'],[96,1266,'#9fb0ba'],[160,1330,'#8f2f22'],[-190,1290,'#e2d3a4']]) hus.push({ typ:'villa', x, z, y:hojdXZ(x, z), v:r() * .6, f });
  const fritt = (x, z, m) => hus.every(h => Math.hypot(h.x - x, h.z - z) > m + (h.typ === 'terrass' ? 22 : h.typ === 'tegel' ? 24 : 9));
  const T = (typ, s, d, sk) => { const p = satt(s, d); if (!fritt(p.x, p.z, 2) || Math.abs(s - VAG) < 8 || !sk && d < -bredd(s) - 1 && (s > 408 && s < 470 || s > 540 && s < 700) && r() < .85) return; const t = { typ, ...p, sk:sk || .8 + r() * .5, rot:r() * 6.28, id:trad.length }; trad.push(t); if (Math.abs(d) < bredd(s) + 14) hinder.push({ typ:'trad', x:p.x, z:p.z, r:typ === 'gran' ? .75 : .42, s, d }); };
  // Bild ett: björkarna till vänster, de stora tallarna till höger
  for (const [s, d, k] of [[34,-8.4,1.25],[41,-10.5,1.1],[47,-7.6,1.3],[52,-9.4,1.15],[59,-7.2,1.2],[66,-9.8,1.05]]) T('bjork', s, d, k);
  for (const [s, d, k] of [[33,15,1.3],[40,19,1.4],[47,14.5,1.2],[28,20,1.3]]) T('tall', s, d, k);
  for (let s = 72; s < 372; s += 3.4) for (const sida of [-1, 1]){ const b = bredd(s), q = r(); if (q < .82) T(s < 250 ? (r() < .6 ? 'bjork' : r() < .5 ? 'gran' : 'tall') : (r() < .55 ? 'gran' : r() < .5 ? 'bjork' : 'tall'), s + r() * 2, sida * (b + 2.6 + r() * r() * 14)); if (r() < .5) T(r() < .7 ? 'gran' : 'tall', s + r() * 3, sida * (b + 16 + r() * 34)); }
  for (let s = 418; s < 1090; s += 5) for (const sida of [-1, 1]){ const b = bredd(s); if (r() < .5) T(r() < .45 ? 'gran' : r() < .6 ? 'bjork' : 'tall', s + r() * 4, sida * (b + 4 + r() * 16)); if (r() < .75) T(r() < .65 ? 'gran' : 'tall', s + r() * 4, sida * (b + 20 + r() * 50)); }
  // Några träd mitt i pulkabacken
  for (const [s, d, t] of [[474,3,'bjork'],[540,-9,'gran'],[592,-2,'bjork'],[738,-6,'bjork'],[752,7,'gran'],[828,1,'tall'],[930,-3,'bjork'],[944,9,'gran']]) T(t, s, d, 1);
  // Skogen på åsen bortom Torggatan och runt omkring
  for (let i = 0; i < 5200; i++){ const x = (r() - .5) * 2300 - 60, z = 1350 + Math.pow(r(), .8) * 1050; if (z < 1390 && r() < .8) continue; trad.push({ typ:r() < .72 ? 'gran' : 'tall', x, z, y:hojdXZ(x, z, 1200), sk:1 + r() * .7, rot:0, fjarr:1, id:trad.length }); }
  for (let i = 0; i < 1500; i++){ const s = -40 + r() * 1200, sida = r() < .5 ? -1 : 1, d = sida * (72 + r() * 210), p = varld(s, d), q = projicera(p.x, p.z); if (Math.abs(q.d) < 66 || !fritt(p.x, p.z, 4)) continue; trad.push({ typ:r() < .6 ? 'gran' : r() < .6 ? 'tall' : 'bjork', x:p.x, z:p.z, y:hojd(p.x, p.z, q.s, q.d), sk:.9 + r() * .6, rot:r() * 6, fjarr:1, id:trad.length }); }
  // Lyktstolpar, längs gångvägen och nere vid Torggatan
  const Ly = (typ, s, d) => { const p = satt(s, d); lyktor.push({ typ, ...p, sida:Math.sign(d) }); hinder.push({ typ:'stolpe', x:p.x, z:p.z, r:.16, s, d }); };
  Ly('arm', 45, -5.9); for (const s of [104, 164, 222, 280, 338]) Ly('arm', s, (s % 3 ? 1 : -1) * (bredd(s) + 1.1)); for (const s of [470, 560, 650, 740, 830, 920, 1010]) Ly('bage', s, bredd(s) + 2.2); for (const d of [-26, -12, 12, 26]) Ly('bage', 1128, d);
  // Snögubbar
  for (const [s, d] of [[128,1.8],[206,-2.2],[312,2.6],[452,-6],[532,8],[604,10],[668,-10],[722,8],[800,-8],[842,9],[914,11],[960,-10],[1030,8],[1044,-9]]){ const p = satt(s, d); snogubbar.push({ ...p, r:.55 }); }
  // Barn på väg uppför backen med pulkan efter sig, och publik i målet
  for (const [s, d] of [[486,10],[584,-11],[630,9],[690,-9],[776,10],[812,-10],[872,13],[948,-13],[1000,12]]) barn.push({ s, d, d0:d, gar:1, fas:r() * 6 });
  for (const [s, d] of [[1098,-9],[1100,-7.4],[1097,8.4],[1101,10],[1099,12],[18,-6.4],[1064,-13]]) barn.push({ s, d, d0:d, gar:0, fas:r() * 6 });
  return { trad, hinder, hus, lyktor, snogubbar, barn, satt };
}
