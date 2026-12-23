// Frösjön en ljus sommarnatt. Från båtbryggorna runt bojen och hem till dansen på andra sidan. x = öster, z = söder, y = upp.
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
const KP = [[196,-92],[222,-118],[318,-196],[430,-214],[540,-286],[596,-376],[566,-468],[462,-486],[350,-436],[262,-352],[160,-318],[72,-360],[8,-416],[-40,-398],[-66,-346],[-100,-314],[-142,-305]];
const P = []; { const cr = (a, b, c, d, t) => .5 * (2*b + (c-a)*t + (2*a-5*b+4*c-d)*t*t + (3*b-a-3*c+d)*t*t*t), tat = []; for (let i = 0; i < KP.length - 1; i++) for (let k = 0; k < 80; k++){ const q = [KP[Math.max(0,i-1)], KP[i], KP[i+1], KP[Math.min(KP.length-1,i+2)]]; tat.push([0,1].map(c => cr(q[0][c],q[1][c],q[2][c],q[3][c],k/80))); } let kvar = 0; P.push({ x:tat[0][0], z:tat[0][1] }); for (let i = 1; i < tat.length; i++){ const a = tat[i-1], b = tat[i], l = Math.hypot(b[0]-a[0], b[1]-a[1]); let u = 1 - kvar; while (u <= l){ P.push({ x:lerp(a[0],b[0],u/l), z:lerp(a[1],b[1],u/l) }); u += 1; } kvar = l - (u - 1); } }
export const S0 = 34, N = P.length, MAL = N - S0 - 30;
export const FEST = { x:-162, z:-312 };
for (let i = 0; i < N; i++){ const a = P[Math.max(0,i-4)], b = P[Math.min(N-1,i+4)], l = Math.hypot(b.x-a.x, b.z-a.z); P[i].tx = (b.x-a.x)/l; P[i].tz = (b.z-a.z)/l; }
export function mitt(s){ const u = klamp(s + S0, 0, N - 1.001), i = u | 0, t = u - i, a = P[i], b = P[i+1]; return { x:lerp(a.x,b.x,t), z:lerp(a.z,b.z,t), tx:lerp(a.tx,b.tx,t), tz:lerp(a.tz,b.tz,t) }; }
export function varld(s, d){ const m = mitt(s); return { x:m.x - m.tz * d, z:m.z + m.tx * d, m }; }     // d = meter åt höger
export function projicera(x, z, tips){ let bi = 0, bd = 1e9; const prova = i => { const p = P[i], q = (p.x-x)**2 + (p.z-z)**2; if (q < bd){ bd = q; bi = i; } }; if (tips != null){ const c = Math.round(tips + S0); for (let i = Math.max(0,c-14); i <= Math.min(N-1,c+14); i++) prova(i); } else { for (let i = 0; i < N; i += 6) prova(i); for (let i = Math.max(0,bi-6), e = Math.min(N-1,bi+6); i <= e; i++) prova(i); } const p = P[bi], dx = x - p.x, dz = z - p.z; return { s:bi - S0 + klamp(dx*p.tx + dz*p.tz, -1, 1), d:-dx*p.tz + dz*p.tx }; }


export const BOJ = varld(505, -9);
/* ---------- det som finns på vattnet ---------- */
export const BLOMMOR = ['prästkrage','blåklint','vallmo','smörblomma','midsommarblomster','rödklöver','hundkex'];
export function placera(){
  const r = slump(622), hinder = [], blad = [], falt = [], stenar = [], marken = [], blom = [], batar = [], svanar = [];
  // näckrosfält: s, d, radie
  for (const [s, d, R] of [[128,-9,9],[205,10,10],[262,-12,11],[352,12,9],[418,-10,10],[590,-11,11],[655,10,9],[742,-9,11],[815,11,10],[905,-10,10],[985,9,11],[1052,-11,9]]){ if (s > MAL - 40) continue; const p = varld(s, d); falt.push({ s, d, x:p.x, z:p.z, r:R }); for (let i = 0; i < R * R * 1.5; i++){ const a = r() * 6.283, q = Math.sqrt(r()) * R * (.75 + .35 * brus(Math.cos(a) * 2 + s, Math.sin(a) * 2)); blad.push([p.x + Math.cos(a) * q, p.z + Math.sin(a) * q, .2 + r() * .24, r() * 6.283, r() < .10 ? (r() < .7 ? 1 : 2) : 0]); } }
  for (let i = 0, n = 0; i < 60000 && n < 2600; i++){ const x = -260 + r() * 980, z = -620 + r() * 560, d = strand(x, z); if (d < -26 || d > -3 || fbm(x * .02 + 9, z * .02 + 3) < .52) continue; blad.push([x, z, .2 + r() * .26, r() * 6.283, r() < .07 ? 1 : 0]); n++; }
  // sju sorters blommor flyter längs banan, lite vid sidan av raka vägen
  [[92,4.5],[238,-5],[385,5.5],[548,-5.5],[700,5],[895,-5],[1010,4.5]].forEach(([s, d], i) => { s *= MAL / 1130; blom.push({ ...varld(s, d), s, d, i }); });
  for (let s = 24, i = 0; s < MAL - 8; s += 40, i++) for (const q of [-1, 1]){ const d = q * 15.5; marken.push({ ...varld(s, d), s, d, i }); }
  for (const [s, d, q] of [[170,1,.9],[318,-3,1.1],[470,-6,1],[628,2,1.0],[780,-1,1.1],[945,1,1]]){ const p = varld(s, d); stenar.push({ x:p.x, z:p.z, r:q, v:r() * 6, s }); hinder.push({ typ:'sten', x:p.x, z:p.z, r:q * .95, s, d }); }
  for (let i = 0; i < 500; i++){ const x = -300 + r() * 1100, z = -700 + r() * 660, d = strand(x, z); if (d < -9 || d > 3) continue; stenar.push({ x, z, r:.3 + r() * r() * 1.3, v:r() * 6 }); }
  for (const [s, d, v] of [[60,-12.5,.4],[72,-14,.9],[84,12.5,-.5],[MAL - 66,13,.5],[MAL - 52,14,.2]]) batar.push({ ...varld(s, d), s, d, v });
  for (const b of batar) hinder.push({ typ:'bat', x:b.x, z:b.z, r:1.3, s:b.s, d:b.d }); hinder.push({ typ:'boj', x:BOJ.x, z:BOJ.z, r:1.1, s:505, d:-9 });
  for (const [s, i] of [[290, 0],[MAL - 260, 1]]) svanar.push({ s, i });
  return { hinder, blad, falt, stenar, marken, blom, batar, svanar };
}
