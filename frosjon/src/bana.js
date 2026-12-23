// Frösjön: riktig strandlinje (samma karta som EPA-Gnesta), ett varv runt södra sjön. x = öster, z = söder, y = upp.
export const klamp = (v, a, b) => v < a ? a : v > b ? b : v;
export const mjuk = (a, b, v) => { v = klamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const lerp = (a, b, t) => a + (b - a) * t;
export function slump(f){ return () => { f |= 0; f = f + 1831565813 | 0; let e = Math.imul(f ^ f >>> 15, 1 | f); e = e + Math.imul(e ^ e >>> 7, 61 | e) ^ e; return ((e ^ e >>> 14) >>> 0) / 4294967296; }; }
const hs = (x, y) => { let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; };
export function brus(x, y){ const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return lerp(lerp(hs(i, j), hs(i + 1, j), a), lerp(hs(i, j + 1), hs(i + 1, j + 1), a), b); }
export const fbm = (x, y) => brus(x, y) * .5 + brus(x * 2.1 + 5, y * 2.1) * .27 + brus(x * 4.3, y * 4.3 + 9) * .15 + brus(x * 8.9, y * 8.9) * .08;

/* ---------- avstånd till stranden: negativt ute på isen ---------- */
export const GR = { x0:-1500, z0:-3300, st:8, nx:451, nz:476 }; let SD = null;
export const lasSjo = b => { SD = new Uint8Array(b); };
export function strand(x, z){ const u = klamp((x - GR.x0) / GR.st, 0, GR.nx - 1.001), v = klamp((z - GR.z0) / GR.st, 0, GR.nz - 1.001), i = u | 0, j = v | 0, a = u - i, b = v - j, q = j * GR.nx + i; return ((SD[q] * (1-a) + SD[q+1] * a) * (1-b) + (SD[q+GR.nx] * (1-a) + SD[q+GR.nx+1] * a) * b - 127) * 2; }
export function landhojd(x, z){ const d = strand(x, z); if (d < -4) return -.6; const k = mjuk(10, 200, d); return -.6 + 1.5 * mjuk(-4, 9, d) + d * .012 + k * (4 + 30 * Math.pow(fbm(x * .0021 + 3, z * .0021), 1.6)) + (fbm(x * .03, z * .03) - .45) * 2.2 * mjuk(4, 40, d); }

/* ---------- mittlinjen ---------- */
const KP = [[212,-128],[250,-122],[330,-176],[452,-212],[572,-300],[622,-432],[676,-545],[770,-622],[874,-640],[935,-720],[868,-812],[735,-812],[585,-762],[435,-742],[285,-782],[120,-775],[-8,-690],[-52,-575],[-66,-478],[-74,-385],[-14,-290],[92,-212],[196,-138],[250,-84],[290,-50]];
const P = []; { const cr = (a, b, c, d, t) => .5 * (2*b + (c-a)*t + (2*a-5*b+4*c-d)*t*t + (3*b-a-3*c+d)*t*t*t), tat = []; for (let i = 0; i < KP.length - 1; i++) for (let k = 0; k < 80; k++){ const q = [KP[Math.max(0,i-1)], KP[i], KP[i+1], KP[Math.min(KP.length-1,i+2)]]; tat.push([0,1].map(c => cr(q[0][c],q[1][c],q[2][c],q[3][c],k/80))); } let kvar = 0; P.push({ x:tat[0][0], z:tat[0][1] }); for (let i = 1; i < tat.length; i++){ const a = tat[i-1], b = tat[i], l = Math.hypot(b[0]-a[0], b[1]-a[1]); let u = 1 - kvar; while (u <= l){ P.push({ x:lerp(a[0],b[0],u/l), z:lerp(a[1],b[1],u/l) }); u += 1; } kvar = l - (u - 1); } }
export const S0 = 30, N = P.length, MAL = N - S0 - 112;
for (let i = 0; i < N; i++){ const a = P[Math.max(0,i-4)], b = P[Math.min(N-1,i+4)], l = Math.hypot(b.x-a.x, b.z-a.z); P[i].tx = (b.x-a.x)/l; P[i].tz = (b.z-a.z)/l; }
export function mitt(s){ const u = klamp(s + S0, 0, N - 1.001), i = u | 0, t = u - i, a = P[i], b = P[i+1]; return { x:lerp(a.x,b.x,t), z:lerp(a.z,b.z,t), tx:lerp(a.tx,b.tx,t), tz:lerp(a.tz,b.tz,t) }; }
export function varld(s, d){ const m = mitt(s); return { x:m.x - m.tz * d, z:m.z + m.tx * d, m }; }     // d = meter åt höger
export function projicera(x, z, tips){ let bi = 0, bd = 1e9; const prova = i => { const p = P[i], q = (p.x-x)**2 + (p.z-z)**2; if (q < bd){ bd = q; bi = i; } }; if (tips != null){ const c = Math.round(tips + S0); for (let i = Math.max(0,c-14); i <= Math.min(N-1,c+14); i++) prova(i); } else { for (let i = 0; i < N; i += 6) prova(i); for (let i = Math.max(0,bi-6), e = Math.min(N-1,bi+6); i <= e; i++) prova(i); } const p = P[bi], dx = x - p.x, dz = z - p.z; return { s:bi - S0 + klamp(dx*p.tx + dz*p.tz, -1, 1), d:-dx*p.tz + dz*p.tx }; }

/* ---------- isen ---------- */
// Råkar (öppna sprickor) och vallar (uppskruvad is) korsar banan. b = bredd mitt på, lucka = läge i sidled där man kan åka igenom
export const TVARS = [ [150,'rak',1.0,9], [262,'rak',1.3,-10], [380,'vall',1.0,8], [505,'rak',1.7,-12], [640,'rak',1.3,11], [742,'vall',1.1,-9], [860,'rak',2.0,12], [905,'rak',1.4,-8], [1060,'vall',1.2,11], [1185,'rak',2.1,-13], [1300,'rak',1.5,10], [1352,'rak',1.7,-10], [1480,'vall',1.2,-11], [1610,'rak',2.2,12], [1740,'rak',1.8,-9], [1792,'vall',1.1,10], [1925,'rak',2.3,-13], [2040,'rak',1.7,9], [2088,'rak',1.7,-10], [2210,'vall',1.3,12], [2330,'rak',2.4,-12] ].filter(q => q[0] < MAL - 60).map(([s, typ, b, lucka], i) => ({ s, typ, b, lucka, i }));
export const tvarsS = (t, d) => t.s + (brus(d * .11 + t.i * 7.3, t.i) - .5) * 9 + (brus(d * .55, t.i * 3.1) - .5) * 1.8 + d * .12 * (t.i % 2 ? 1 : -1);
export function tvarsB(t, d){ const u = Math.abs(d - t.lucka), l = t.typ === 'rak' ? mjuk(1.2, 4.2, u) : mjuk(1.7, 2.7, u); return t.b * (.7 + .6 * brus(d * .4 + 3, t.i * 5)) * l * mjuk(48, 36, Math.abs(d)); }
export const TUNN = [], r0 = slump(77); { let sida = 1; for (let s = 205; s < MAL - 90; s += 78 + r0() * 60){ sida = r0() < .7 ? -sida : sida; const d = sida * (3.2 + r0() * 7), p = varld(s, d); if (TVARS.some(t => Math.abs(t.s - s) < 15)) continue; TUNN.push({ s, d, x:p.x, z:p.z, r:4.2 + r0() * 3.4 }); } }
export function tunn(x, z){ let m = 0; for (const t of TUNN){ const dx = x - t.x, dz = z - t.z; if (Math.abs(dx) > 14 || Math.abs(dz) > 14) continue; const v = Math.atan2(dz, dx), q = t.r * (.72 + .55 * brus(Math.cos(v) * 1.6 + t.s, Math.sin(v) * 1.6 + 9)); m = Math.max(m, mjuk(q + 1.1, q - .8, Math.hypot(dx, dz))); } return m; }
export function sno(x, z){ const f = fbm(x * .021 + 11, z * .034 + 4), g = fbm(x * .11, z * .16 + 7); return klamp(mjuk(.565, .64, f + (g - .5) * .16) + mjuk(-9, -2, strand(x, z)) , 0, 1); }

export function placera(){
  const r = slump(311), hinder = [], pimplare = [], stenar = [], ruskor = [], fri = (s, m) => TVARS.every(t => Math.abs(t.s - s) > m) && TUNN.every(t => Math.abs(t.s - s) > 9);
  for (let s = 8, i = 0; s < MAL - 10; s += 32, i++) for (const q of [-1, 1]){ const d = q * 14.5, p = varld(s, d); ruskor.push({ ...p, s, d, rot:r() * 6, sk:.85 + r() * .4 }); }
  for (let s = 115; s < MAL - 70; s += 66 + r() * 70){ if (!fri(s, 9)) continue; const d = (r() < .5 ? -1 : 1) * (1 + r() * 8.5), p = varld(s, d); pimplare.push({ ...p, s, d, v:r() * 6.28, i:pimplare.length }); hinder.push({ typ:'pimplare', x:p.x, z:p.z, r:.75, s, d }); }
  for (let i = 0; i < 900; i++){ const x = -300 + r() * 1400, z = -950 + r() * 950, d = strand(x, z); if (d < -14 || d > 3) continue; stenar.push({ x, z, r:.3 + r() * r() * 1.5, v:r() * 6 }); }
  return { hinder, pimplare, stenar, ruskor };
}
