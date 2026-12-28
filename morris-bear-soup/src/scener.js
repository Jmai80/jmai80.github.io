// Startskärmen, sagan, korten mellan banorna och slutet.
import { VB, VH } from './rutor.js';
import { PAL, duk } from './pixlar.js';
import { Yta, hash } from './yta.js';
import { text, textbredd, rader, logobokstav } from './typsnitt.js';
import { Rum } from './byggare.js';
import { forbered, ritaBakgrund, ritaBoss, cirkel, SP, BJ, grotkropp } from './rita.js';

export const VARLDAR = { 1: ['Blåbärsskogen', '#9cc447', '#7a5cd0'], 2: ['Kräftviken', '#5fc3d8', '#f0912f'], 3: ['Snöfjället', '#a5e2f8', '#f3b03a'], 4: ['Grötslottet', '#c08af0', '#d8372f'] };

/* ---------- gläntan där allt börjar ---------- */
let glanta = null;
function gl() { if (glanta) return glanta; const r = new Rum('glanta', 26, 14, 'skog'); r.mark(0, 26); for (const [t, x] of [['gran', -.4], ['gran', 2.3], ['bjork', 5], ['buske', 7.5], ['gran', 18.2], ['buske', 16], ['bjork', 21.4], ['gran', 23.8], ['sten', 14.6]]) r.dek(t, x, 12); return glanta = r; }
let grytbild = null;
export function storGryta(g, x, y, f, { eld = true, soppa = true } = {}) { // x = mitten, y = marken
  if (!grytbild) { const Y = new Yta(56, 34); Y.ell(28, 16, 23, 16, 'k'); Y.r(4, 2, 48, 9, 'k'); Y.ell(28, 16, 22, 15, 's'); Y.r(5, 3, 46, 7, 's'); for (let j = 0; j < 34; j++) for (let i = 0; i < 56; i++) if (Y.las(i, j) === Y.las(28, 20)) { const u = (i - 28) / 22, v = (j - 14) / 16; const l = -u * .7 - v * .5; if (l > .52) Y.p(i, j, 'S'); else if (l < -.42) Y.p(i, j, 'q'); } Y.r(4, 1, 48, 5, 'k'); Y.r(5, 2, 46, 3, 'S'); Y.r(5, 4, 46, 1, 's'); for (const s of [0, 1]) { const a = s ? 50 : 0; Y.r(a, 8, 6, 11, 'k'); Y.r(a + 1, 9, 4, 9, 'q'); Y.r(a + (s ? 0 : 3), 11, 3, 5, 'k'); } Y.r(12, 12, 4, 11, '#ffd9a3'); Y.r(13, 25, 3, 2, '#ffd9a3'); grytbild = Y.duk(); }
  x = Math.round(x); y = Math.round(y);
  if (eld) { g.fillStyle = PAL.k; g.fillRect(x - 24, y - 5, 48, 5); g.fillStyle = PAL.G; for (let i = 0; i < 6; i++) g.fillRect(x - 23 + i * 8, y - 4, 6, 3); for (let i = 0; i < 11; i++) { const h = 8 + ((f >> 2) * (i * 3 + 5) + i * 7) % 9; g.fillStyle = '#d8372f'; g.fillRect(x - 19 + i * 3.5, y - 4 - h, 4, h); } for (let i = 0; i < 9; i++) { const h = 5 + ((f >> 2) * (i * 5 + 3) + i * 3) % 8; g.fillStyle = '#ef8b2c'; g.fillRect(x - 15 + i * 3.6, y - 4 - h, 3, h); } for (let i = 0; i < 6; i++) { const h = 3 + ((f >> 2) * (i * 3 + 7)) % 6; g.fillStyle = '#fff0a0'; g.fillRect(x - 10 + i * 3.6, y - 4 - h, 2, h); } }
  const gy = y - (eld ? 44 : 34); if (soppa) { g.fillStyle = PAL.k; g.fillRect(x - 21, gy - 2, 42, 4); g.fillStyle = '#7a3f9e'; g.fillRect(x - 20, gy - 1, 40, 3); g.fillStyle = '#b26fd0'; for (let i = 0; i < 40; i += 3) g.fillRect(x - 20 + i, gy - 1 + Math.round(Math.sin(i * .6 + f * .12)), 2, 1); for (let i = 0; i < 4; i++) { const u = (f + i * 23) % 70; if (u < 26) { const r = 1 + (u >> 3); g.fillStyle = '#d9a5ee'; g.fillRect(x - 14 + ((i * 11 + ((f + i * 23) / 70 | 0) * 7) % 28), gy - r, r + 1, r); } } }
  g.drawImage(grytbild, x - 28, gy);
}
function anga(g, x, y, f, n = 5) { for (let i = 0; i < n; i++) { const u = ((f * .5 + i * 90 / n) % 90) / 90, r = Math.round(3 + u * 6); g.globalAlpha = (1 - u) * .6; cirkel(g, x + Math.sin(f * .03 + i * 2 + u * 4) * 7, y - u * 44, r, '#ffffff'); } g.globalAlpha = 1; }
function morris(g, x, y, bild, v, doris, slev = true, liten) { const m = BJ[(doris ? 'doris' : 'morris') + (slev && !liten ? 'slev' : '')], c = (liten ? m.L : m.S)[bild][v ? 1 : 0]; g.drawImage(c, Math.round(x - c.width / 2), Math.round(y - c.height)); }
function slev(g, x, y, v) { g.save(); g.translate(Math.round(x), Math.round(y)); g.rotate(v); g.fillStyle = PAL.k; g.fillRect(-2, -3, 5, 34); g.fillStyle = PAL.a; g.fillRect(-1, -2, 3, 32); g.restore(); }
const greve = (g, x, y, f, r = -1, extra = {}) => ritaBoss(g, { t: 'greve', w: 40, h: 40, n2: 1, tid: f, rikt: r, skydd: 0, lage: 'flyg', mark: false, vy: 0, tt: 0, ...extra }, x - 20, y - 20, null, f);
function bubbla(g, s, x, y, bredd = 170, sida) { const r = rader(s, bredd), w = Math.max(...r.map(q => textbredd(q))) + 16, h = r.length * 12 + 9; x = Math.max(w / 2 + 6, Math.min(VB - w / 2 - 6, x)); g.fillStyle = PAL.k; g.fillRect(x - w / 2 - 1, y - h - 1, w + 2, h + 2); g.fillStyle = '#fff6dc'; g.fillRect(x - w / 2, y - h, w, h); if (sida) for (let i = 0; i < 6; i++) { g.fillStyle = PAL.k; g.fillRect(x - w / 2 - 1 - i, y - h / 2 - 6 + i, 1, 13 - i * 2); g.fillStyle = '#fff6dc'; g.fillRect(x - w / 2 - i, y - h / 2 - 5 + i, 1, Math.max(0, 11 - i * 2)); } else for (let i = 0; i < 6; i++) { g.fillStyle = PAL.k; g.fillRect(x - 6 + i, y + i, 13 - i * 2, 1); g.fillStyle = '#fff6dc'; g.fillRect(x - 5 + i, y + i, Math.max(0, 11 - i * 2), 1); } r.forEach((q, i) => text(g, q, x, y - h + 7 + i * 12, PAL.k, { kant: '', lage: 'm' })); }
function textrad(g, s, f, langd = 999) { const n = Math.min(s.length, Math.floor(f * .8)); if (n <= 0) return; g.fillStyle = 'rgba(26,18,32,.86)'; g.fillRect(0, VH - 36, VB, 36); const r = rader(s, 370); let k = n; r.forEach((q, i) => { const w = textbredd(q); text(g, q.slice(0, Math.max(0, k)), VB / 2 - w / 2, VH - 28 + i * 13 + (r.length === 1 ? 6 : 0), '#fff6dc'); k -= q.length + 1; }); }
function scenbotten(g, f, glid = 0) { const d = gl(), G = forbered(d); ritaBakgrund(g, G.bg, 300 + glid, 0, f); for (const b of G.bak) g.drawImage(b.c, b.x, b.y); for (const b of G.fram) g.drawImage(b.c, b.x, b.y); }

/* ---------- logotypen ---------- */
const FARG = [['#e6c8ff', '#a978ea', '#7a4fc6', '#4c2f94'], ['#ffd0c8', '#f07a68', '#d8372f', '#8f1f2c'], ['#fff3b8', '#ffd045', '#f0a02a', '#b0661c']]; let bokst = null;
export function logotyp(g, f, y0 = 16) {
  if (!bokst) bokst = { rad: [['MORRIS', 0, 1], ['BEAR', 2, 1], ['SOUP', 1, 1]].map(([s, c]) => [...s].map(t => logobokstav(t, FARG[c], 2))) };
  const rad = (l, x, y, i0) => { for (let i = 0; i < l.length; i++) { const c = l[i], t = f - (i0 + i) * 5, hopp = t < 0 ? null : t < 22 ? -Math.round(Math.abs(Math.cos(t / 22 * Math.PI * 1.5)) * 60 * (1 - t / 22)) : Math.round(Math.sin(f * .045 + (i0 + i) * .55) * 1.5); if (hopp !== null) g.drawImage(c, x, y + hopp); x += c.width - 5; } return x; }, bredd = l => l.reduce((a, c) => a + c.width - 5, 5);
  const [m, b, s] = bokst.rad, w1 = bredd(m), w2 = bredd(b) + bredd(s) + 9; rad(m, Math.round(VB / 2 - w1 / 2), y0, 0); const x = rad(b, Math.round(VB / 2 - w2 / 2), y0 + 32, 6); rad(s, x + 9, y0 + 32, 10);
  if (f > 90) for (let i = 0; i < 4; i++) { const u = ((f * .6 + i * 23) % 92) / 92; g.globalAlpha = (1 - u) * .7; cirkel(g, Math.round(VB / 2 - w2 / 2) + w2 - 66 + Math.sin(f * .04 + i * 2) * 4 + (i - 1.5) * 5, y0 + 34 - u * 24, Math.round(2 + u * 3), '#ffffff'); } g.globalAlpha = 1;
}

/* ---------- scenerna ---------- */
export function ritaTitel(g, f, M) { // M = {rader:[{text, val}], vald, rekord}
  scenbotten(g, f, f * .12); storGryta(g, 292, 192, f); anga(g, 292, 146, f); const v = Math.sin(f * .07) * .22; slev(g, 280 + Math.sin(f * .07) * 6, 122, v); morris(g, 262, 193, 'kast', false);
  const kx = ((f * .4) % 620) - 60; g.drawImage(SP[(f >> 3) & 1 ? 'klump1' : 'klump2'].h, Math.round(kx), 177); g.drawImage(SP[(f >> 3) & 1 ? 'sugga1' : 'sugga2'].h, Math.round(kx - 34), 179); logotyp(g, f);
  if (f < 100) return []; if (M.dold) return []; const hit = []; const y0 = M.pek ? 98 : 104, h = M.pek ? 19 : 15; let w = 0; M.rader.forEach(r => w = Math.max(w, textbredd(r.text))); w += 40; const x0 = 24; g.fillStyle = 'rgba(26,18,32,.8)'; g.fillRect(x0, y0 - 9, w, M.rader.length * h + 11); g.fillStyle = '#f9cb3c'; g.fillRect(x0, y0 - 9, w, 1); g.fillRect(x0, y0 + M.rader.length * h + 1, w, 1);
  M.rader.forEach((r, i) => { const y = y0 + i * h, s = i === M.vald; if (s) { g.drawImage(SP.bar1, x0 + 7, y - 4 + Math.round(Math.sin(f * .15))); } text(g, r.text, x0 + 25, y, s ? '#fff0a0' : PAL.w); hit.push({ x: x0, y: y - 6, w, h, i, r }); }); if (M.rekord) text(g, 'Rekord ' + String(M.rekord).padStart(6, '0'), VB - 10, VH - 12, '#fff6dc', { lage: 'h' }); return hit;
}
export const SAGA = 760;
export function ritaSaga(g, f, doris) { // ger ljudhändelser tillbaka
  const l = []; scenbotten(g, f); const kom = 210, ta = 390, bort = 470; let gx = 200, gy = 0;
  if (f < ta) { storGryta(g, 200, 192, f); anga(g, 200, 146, f); }
  else { storGryta(g, 200, 192, f, { eld: true, soppa: false }); g.fillStyle = 'rgba(0,0,0,0)'; }
  if (f >= ta) { /* bara elden kvar */ scenbotten(g, f); g.fillStyle = PAL.k; g.fillRect(176, 187, 48, 5); g.fillStyle = PAL.G; for (let i = 0; i < 6; i++) g.fillRect(177 + i * 8, 188, 6, 3); anga(g, 200, 188, f, 3); }
  const forv = f > kom; if (f < ta) { slev(g, 188 + Math.sin(f * .07) * 6, 122, Math.sin(f * .07) * .22); } morris(g, 170, 193 - (f > bort && f < 640 ? Math.abs(Math.sin((f - bort) * .16)) * 14 : 0), f > bort ? 'hopp' : f > ta ? 'sta' : 'kast', false, doris);
  const djur = [[60, 'igel1'], [92, 'ekorre1'], [330, 'lammel2']]; for (const [x, n] of djur) { const c = SP[n][x < 200 ? 'h' : 'v'], h = f < kom && ((f >> 4) + x) % 3 === 0 ? 3 : 0, bx = n === 'ekorre1' ? 0 : -3; g.drawImage(c, x, Math.round(192 - c.height - h - bx)); }
  if (f > kom) { const u = Math.min(1, (f - kom) / 120), e = 1 - (1 - u) ** 3, ut = Math.max(0, f - bort); gx = 460 - e * 260 + ut * ut * .012 + ut * .6; gy = 60 + Math.sin(f * .05) * 4 + (f > 345 && f < ta + 20 ? Math.sin(Math.min(1, (f - 345) / 65) * Math.PI) * 44 : 0) - ut * .16; if (f >= ta) { g.strokeStyle = PAL.k; g.lineWidth = 2; g.beginPath(); g.moveTo(gx - 14, gy + 20); g.lineTo(gx - 22, gy + 42); g.moveTo(gx + 14, gy + 20); g.lineTo(gx + 22, gy + 42); g.stroke(); storGryta(g, gx, gy + 72, f, { eld: false }); } greve(g, gx, gy, f, f > bort ? 1 : -1); }
  if (f === kom + 20) l.push('vral'); if (f === ta) l.push('klong'); if (f === bort) l.push('rusa');
  if (f > 330 && f < bort) bubbla(g, 'Soppa? Usch! Från och med nu äter alla gröt!', gx + 116, 64, 140, 1);
  if (f < kom) textrad(g, 'Varje höst kokar björnen Morris bärsoppa åt hela skogen.', f - 10); else if (f < 330) textrad(g, 'Men Greve Gröt tål inte soppa.', f - kom - 20); else if (f > bort + 40) textrad(g, 'Greven tog Stora Grytan! Hämta hem den, Morris!', f - bort - 50);
  return l;
}
function ram(g, fa, f) { // kurbitsranka runt korten
  const bl = (x, y, r, c, c2) => { cirkel(g, x, y, r, c); cirkel(g, x, y, Math.max(1, r - 2), c2); }; for (const [sx, sy] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) { const X = a => sx > 0 ? a : VB - a, Y = a => sy > 0 ? a : VH - a; g.fillStyle = fa[1]; for (let i = 0; i < 74; i++) { const a = 14 + i, b = 16 + Math.sin(i * .11) * 5; g.fillRect(Math.round(X(a)), Math.round(Y(b)), 2, 2); if (i < 54) g.fillRect(Math.round(X(16 + Math.sin(i * .12) * 5)), Math.round(Y(14 + i)), 2, 2); }
    [[30, 24], [52, 12], [72, 24], [24, 36], [12, 52]].forEach(([a, b], i) => { g.fillStyle = i & 1 ? fa[1] : fa[2]; const x = Math.round(X(a)), y = Math.round(Y(b)); g.fillRect(x - 3, y - 1, 7, 3); g.fillRect(x - 1, y - 3, 3, 7); }); bl(X(18), Y(18), 9, fa[2], '#fff6dc'); cirkel(g, X(18), Y(18), 3, fa[1]); bl(X(90), Y(15), 5, fa[1], fa[2]); bl(X(17), Y(70), 5, fa[1], fa[2]); }
}
export function ritaKort(g, f, K) { // K = {id, namn, liv, doris, namnS, nyVarld}
  const v = VARLDAR[+K.id[0]]; g.fillStyle = '#1a1220'; g.fillRect(0, 0, VB, VH); ram(g, v, f); let y = 62;
  if (K.spelare) { text(g, K.spelare, VB / 2, 40, '#fff6dc', { lage: 'm' }); }
  if (K.nyVarld) { text(g, 'Värld ' + K.id[0], VB / 2, y - 6, '#fff6dc', { lage: 'm' }); text(g, v[0], VB / 2, y + 12, v[1], { lage: 'm', sk: 2 }); y += 46; } else y += 14;
  text(g, 'Bana ' + K.id, VB / 2, y, '#fff0a0', { lage: 'm', sk: K.nyVarld ? 1 : 2 }); text(g, K.namn, VB / 2, y + (K.nyVarld ? 14 : 24), '#fff6dc', { lage: 'm' }); y = 150; morris(g, VB / 2 - 22, y + 18, ['ga1', 'ga2', 'ga3', 'ga2'][(f >> 3) % 4], false, K.doris, K.stor === 2, !K.stor); text(g, '* ' + K.liv, VB / 2 - 4, y + 4, PAL.w);
}
export function ritaSlutkort(g, f, S) { g.fillStyle = '#1a1220'; g.fillRect(0, 0, VB, VH); ram(g, ['', '#5a4880', '#8f1f2c'], f); storGryta(g, VB / 2, 128, f, { eld: false, soppa: false }); if (f > 20) morris(g, VB / 2 + 48, 129, 'sta', true, S.doris, false, true); text(g, 'Soppan är slut', VB / 2, 34, '#f07a68', { lage: 'm', sk: 2 }); if (S.spelare) text(g, S.spelare, VB / 2, 58, '#fff6dc', { lage: 'm' }); text(g, 'Poäng ' + S.poang, VB / 2, 142, '#fff6dc', { lage: 'm' }); if (S.nytt) text(g, 'Nytt rekord!', VB / 2, 156, (f >> 4) & 1 ? '#f9cb3c' : '#fff0a0', { lage: 'm' }); return S.meny ? menyrader(g, S.meny, S.vald, f, 176) : []; }
export function menyrader(g, l, vald, f, y0, sp = 15) { const hit = []; l.forEach((r, i) => { const y = y0 + i * sp, w = textbredd(r.text); if (i === vald) { g.drawImage(SP.bar4, Math.round(VB / 2 - w / 2 - 19), y - 4 + Math.round(Math.sin(f * .15))); } text(g, r.text, VB / 2, y, i === vald ? '#fff0a0' : PAL.w, { lage: 'm' }); hit.push({ x: VB / 2 - Math.max(70, w / 2 + 20), y: y - 6, w: Math.max(140, w + 40), h: sp, i, r }); }); return hit; }
export function ritaPaus(g, f, M) { g.fillStyle = 'rgba(26,18,32,.72)'; g.fillRect(0, 0, VB, VH); g.fillStyle = '#1a1220'; g.fillRect(110, 54, 180, 116); g.fillStyle = '#f9cb3c'; g.fillRect(110, 54, 180, 1); g.fillRect(110, 169, 180, 1); text(g, 'Kaffepaus', VB / 2, 68, '#fff0a0', { lage: 'm', sk: 2 }); return menyrader(g, M.rader, M.vald, f, 100, 16); }

const FYND = { 1: ['En stekpanna!', 'Fel gryta. Baron Havre erkänner: Greven har redan seglat till Kräftviken.'], 2: ['En kaffepanna!', 'God att ha, men inte rätt. Fröken Manna pekar upp mot Snöfjället.'], 3: ['Ett våffeljärn?!', 'Herr Råg svettas och skvallrar: Stora Grytan står i Grötslottet.'] };
export function ritaFynd(g, f, v, doris) { g.fillStyle = '#1a1220'; g.fillRect(0, 0, VB, VH); ram(g, VARLDAR[v], f); const [a, b] = FYND[v]; g.save(); g.translate(200, 84); g.rotate(f * .008); g.fillStyle = 'rgba(255,240,170,.13)'; for (let i = 0; i < 10; i++) { g.rotate(Math.PI / 5); g.beginPath(); g.moveTo(0, 0); g.lineTo(110, -17); g.lineTo(110, 17); g.fill(); } g.restore(); cirkel(g, 200, 82, 34, '#4a3440'); cirkel(g, 200, 82, 32, '#fff0c8'); cirkel(g, 200, 82, 26, '#ffe08a'); const c = SP['by' + v], h = Math.min(1, f / 24); g.drawImage(c, Math.round(200 - c.width), Math.round(84 - c.height * h + Math.sin(f * .05) * 2), c.width * 2, c.height * 2); morris(g, 200, 142, f > 24 ? 'hopp' : 'sta', false, doris, false); if (f > 30) text(g, a, 200, 152, '#fff0a0', { lage: 'm', sk: 2 }); if (f > 60) rader(b, 300).forEach((r, i) => text(g, r.slice(0, Math.max(0, Math.floor((f - 60) * .8) - (i ? 40 : 0))), 200 - textbredd(r) / 2, 178 + i * 13, '#fff6dc')); if (f > 170 && (f >> 5) & 1) text(g, '>', 380, 206, '#f9cb3c'); }

export function ritaFinal(g, f, S) { // kalaset
  scenbotten(g, f); storGryta(g, 200, 192, f); anga(g, 200, 146, f, 7); slev(g, 188 + Math.sin(f * .07) * 6, 122, Math.sin(f * .07) * .22); morris(g, 170, 193, 'kast', false, S.doris); if (S.tva) morris(g, 232, 193, 'sta', true, !S.doris, false);
  [[22, 'igel1'], [46, 'klump1'], [70, 'ekorre1'], [96, 'sugga1'], [120, 'lammel1'], [262, 'krafta1'], [292, 'klump2'], [352, 'igel2'], [376, 'ekorre2']].forEach(([x, n], i) => { const c = SP[n][x < 200 ? 'h' : 'v'], h = Math.round(Math.abs(Math.sin(f * .09 + i * 1.3)) * 5); g.drawImage(c, x - 8, 192 - c.height - h + (n.startsWith('sugga') || n.startsWith('igel') ? 3 : 0)); g.fillStyle = PAL.k; g.fillRect(x - 6, 189, 11, 4); g.fillStyle = '#7a3f9e'; g.fillRect(x - 5, 189, 9, 1); g.fillStyle = PAL.w; g.fillRect(x - 5, 190, 9, 2); });
  ritaBoss(g, { t: 'greve', w: 40, h: 40, n2: 2, tid: f, rikt: -1, skydd: 0, lage: '', mark: true, vy: 0, tt: 99 }, 306, 152, null, f); if (f > 150 && f < 420) bubbla(g, f < 280 ? 'Hrmpf ... jag smakar väl lite då.' : 'Inte så dumt! Finns det mer?', 316, 128, 150);
  if (f < 420) textrad(g, f < 150 ? 'Stora Grytan är hemma igen, och hela skogen är bjuden.' : f < 280 ? 'Till och med Greve Gröt fick en skål.' : 'Så blev det soppa på onsdagar och gröt på torsdagar.', f < 150 ? f - 10 : f < 280 ? f - 155 : f - 285);
  else { const u = Math.min(1, (f - 420) / 40); g.fillStyle = `rgba(26,18,32,${.62 * u})`; g.fillRect(0, 0, VB, VH); if (f > 450) { text(g, 'Tack för maten!', 200, 40, '#fff0a0', { lage: 'm', sk: 2 }); text(g, 'Poäng ' + S.poang, 200, 74, '#fff6dc', { lage: 'm' }); if (S.nytt) text(g, 'Nytt rekord!', 200, 88, (f >> 4) & 1 ? '#f9cb3c' : '#fff0a0', { lage: 'm' }); if (f > 520) { text(g, 'Ny rätt på menyn: extra stark soppa', 200, 112, '#f07a68', { lage: 'm' }); text(g, 'Snabbare fiender, fler korkar. Vågar du?', 200, 126, '#fff6dc', { lage: 'm' }); } if (f > 600 && (f >> 5) & 1) text(g, 'Tryck för att gå vidare', 200, 206, '#f9cb3c', { lage: 'm' }); } }
}
/* ---------- kortet som ber om ett svep uppåt på iPhone ---------- */
let minibild = null;
function tass(g, x, y) { // Morris tass med tårna uppåt
  const tar = [[-10, -5, 4], [-4, -11, 4], [4, -11, 4], [10, -5, 4]]; x = Math.round(x); y = Math.round(y);
  for (const [d, c] of [[1, PAL.k], [0, PAL.b]]) { g.fillStyle = c; g.fillRect(x - 8 - d, y + 4, 16 + d * 2, 60); cirkel(g, x, y, 10 + d, c); for (const [a, b, r] of tar) cirkel(g, x + a, y + b, r + d, c); }
  g.fillStyle = PAL.B; g.fillRect(x - 7, y + 10, 3, 54); cirkel(g, x, y + 2, 5, PAL.S); for (const [a, b] of tar) cirkel(g, x + a, y + b, 1, PAL.S);
}
export function ritaSvep(g, f) {
  if (!minibild) { minibild = duk(128, 72); const m = duk(VB, VH), q = m.getContext('2d'); q.imageSmoothingEnabled = false; scenbotten(q, 40); storGryta(q, 292, 192, 40); anga(q, 292, 146, 40); slev(q, 282, 122, .1); morris(q, 262, 193, 'kast', false); minibild.getContext('2d').drawImage(m, -240, -130); }
  const u = f % 170, mjuk = (a, b) => { const t = Math.max(0, Math.min(1, (u - a) / (b - a))); return t * t * (3 - 2 * t); }, x = 136, y = 56, lyft = mjuk(26, 62), bort = Math.round(mjuk(36, 62) * 21) - (u > 158 ? Math.round((u - 158) * 1.8) : 0);
  g.fillStyle = '#1a1220'; g.fillRect(0, 0, VB, VH); ram(g, VARLDAR[1], f); text(g, 'Svep uppåt!', VB / 2, 24, '#fff0a0', { lage: 'm', sk: 2 });
  // telefonen: spelet, och ovanpå det webbläsarens rad med adress och flikar
  g.fillStyle = PAL.k; g.fillRect(x - 9, y - 4, 146, 80); g.fillRect(x - 7, y - 6, 142, 84); g.fillStyle = PAL.G; g.fillRect(x - 7, y - 4, 142, 80); g.fillStyle = PAL.f; g.fillRect(x - 5, y - 3, 138, 78);
  g.save(); g.beginPath(); g.rect(x, y, 128, 72); g.clip(); g.drawImage(minibild, x, y); const o = y - bort;
  g.fillStyle = '#d9d5e0'; g.fillRect(x, o, 128, 20); g.fillStyle = '#ffffff'; g.fillRect(x + 26, o + 2, 76, 7); g.fillStyle = '#9a94a8'; g.fillRect(x + 46, o + 5, 36, 1); g.fillRect(x + 5, o + 5, 6, 1); g.fillRect(x + 14, o + 5, 6, 1); g.fillRect(x + 113, o + 5, 6, 1); for (let i = 0; i < 3; i++) { g.fillStyle = i ? '#c3bdcd' : '#f3f1f6'; g.fillRect(x + 1 + i * 43, o + 11, 41, 8); g.fillStyle = '#9a94a8'; g.fillRect(x + 12 + i * 43, o + 15, 18, 1); } g.fillStyle = '#a49db2'; g.fillRect(x, o + 20, 128, 1); g.restore();
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { g.globalAlpha = .25 + .75 * Math.max(0, Math.sin(f * .1 + i * .9)); g.fillStyle = '#f9cb3c'; for (let j = 0; j < 8; j++) g.fillRect(200 + s * 96 - 8 + j, 104 - (i * 13) - j + 6, 2, 3), g.fillRect(200 + s * 96 + 7 - j, 104 - (i * 13) - j + 6, 2, 3); }
  g.globalAlpha = u < 12 ? u / 12 : u > 78 ? Math.max(0, 1 - (u - 78) / 14) : 1; if (g.globalAlpha > 0) { g.save(); g.beginPath(); g.rect(0, 0, VB, 146); g.clip(); tass(g, 236, 128 - lyft * 44); g.restore(); } g.globalAlpha = 1;
  text(g, 'Då försvinner webbläsarens menyer', VB / 2, 148, '#fff6dc', { lage: 'm' }); text(g, 'och spelet får hela skärmen.', VB / 2, 161, '#fff6dc', { lage: 'm' });
  text(g, 'Tips: lägg spelet på hemskärmen,', VB / 2, 185, '#b9a9bd', { lage: 'm' }); text(g, 'så slipper du dem helt.', VB / 2, 198, '#b9a9bd', { lage: 'm' });
}

/* ---------- bakom topplistan, och så spelar du ---------- */
export function ritaToppkort(g, f, rubrik) { g.fillStyle = '#1a1220'; g.fillRect(0, 0, VB, VH); ram(g, VARLDAR[1], f); text(g, rubrik, VB / 2, 40, '#fff0a0', { lage: 'm', sk: 2 }); storGryta(g, VB / 2 + 18, 182, f); anga(g, VB / 2 + 18, 136, f); slev(g, VB / 2 + 6 + Math.sin(f * .07) * 6, 112, Math.sin(f * .07) * .22); morris(g, VB / 2 - 12, 183, 'kast', false); }
export function ritaHjalp(g, f, pek) {
  g.fillStyle = '#1a1220'; g.fillRect(0, 0, VB, VH); ram(g, VARLDAR[1], f); text(g, 'Så spelar du', 200, 22, '#fff0a0', { lage: 'm', sk: 2 });
  const k = pek ? [['Vänster tumme', 'gå, håll kvar för att springa'], ['Hopp', 'håll längre för högre hopp'], ['Bulle', 'kasta köttbullar när du har sleven'], ['Pil ner', 'ducka och kryp ner i rör']] : [['Piltangenter', 'gå, pil ner för att ducka och åka rör'], ['Z eller mellanslag', 'hoppa, håll inne för högre hopp'], ['X eller skift', 'spring och kasta köttbullar'], ['P paus   M ljud', 'handkontroll funkar också']];
  k.forEach(([a, b], i) => { text(g, a, 154, 48 + i * 13, '#f9cb3c', { lage: 'h' }); text(g, b, 164, 48 + i * 13, PAL.w); });
  [['honung', 'Honung', 'Morris blir stor'], ['slev', 'Slev', 'kasta köttbullar'], ['stjarna1', 'Stjärnanis', 'inget biter på dig'], ['liv', 'Pepparkaka', 'ett extra liv'], ['bar1', 'Bär', '100 ger ett liv'], ['knacke', 'Knäckebröd', 'går sönder om du är stor']].forEach(([s, a, b], i) => { const x = i % 2 ? 214 : 40, y = 110 + Math.floor(i / 2) * 25; g.drawImage(SP[s], x + 8 - SP[s].width / 2, y + 7 - SP[s].height / 2); text(g, a, x + 24, y, '#fff0a0'); text(g, b, x + 24, y + 11, PAL.w); });
  text(g, 'Lägerelden sparar din plats och dina poäng.', 200, 186, '#ffd9a0', { lage: 'm' });
  if ((f >> 5) & 1) text(g, pek ? 'Tryck för att gå tillbaka' : 'Enter för att gå tillbaka', 200, 203, '#f9cb3c', { lage: 'm' });
}
