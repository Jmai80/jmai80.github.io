'use strict';
/* Camino de la Sombra: allt som ritas. Bordet ses snett uppifrån, så höga saker sträcker sig lite uppåt på skärmen. */
const LUT = .4, TAU = Math.PI * 2;
const KAPITEL = [{ k: '#2347a5', a: '#7f9bdc', b: '#e9b44c' }, { k: '#b8471f', a: '#e59a72', b: '#6fa08a' }, { k: '#1f7a63', a: '#83bda6', b: '#e6a13a' }, { k: '#7b2f77', a: '#bb8cc0', b: '#e8b14a' }];
const kapitel = nr => KAPITEL[Math.floor(nr / 6) % 4];
const slump = n => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
function form(c, p) { c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); }
const cirkel = (c, x, y, r, f) => { c.beginPath(); c.arc(x, y, r, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } };
const ton_ = (hex, k) => { const n = parseInt(hex.slice(1), 16), f = v => Math.max(0, Math.min(255, Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k))); return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})`; };

/** Kaklet, brädorna och kaffet: ritas en gång per bana */
function ritaGolv(c, b, nr) {
  const f = kapitel(nr), m = 40, typ = Math.floor(nr / 6) % 4; c.fillStyle = '#f7e9cc'; c.fillRect(0, 0, BB, BH);
  for (let j = 0; j < BH / m; j++) for (let i = 0; i < BB / m; i++) {
    c.save(); c.translate(i * m + m / 2, j * m + m / 2); c.fillStyle = ['#f9edd3', '#f6e7c8', '#f8ead0'][Math.floor(slump(i + j * 17 + nr) * 3)]; c.fillRect(-m / 2 + .7, -m / 2 + .7, m - 1.4, m - 1.4); c.beginPath(); c.rect(-m / 2 + .7, -m / 2 + .7, m - 1.4, m - 1.4); c.clip(); c.globalAlpha = .55;
    if (typ === 0) { for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { c.lineWidth = 3; c.strokeStyle = f.a; cirkel(c, x * 20, y * 20, 13); c.stroke(); cirkel(c, x * 20, y * 20, 6, f.b); } }
    else if (typ === 1) { c.rotate((i + j) % 2 * Math.PI / 2); c.fillStyle = f.a; form(c, [[-20, -20], [20, -20], [-20, 20]]); c.globalAlpha = .28; c.fill(); c.globalAlpha = .55; c.strokeStyle = f.a; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-20, 20); c.lineTo(20, -20); c.stroke(); }
    else if (typ === 2) { c.fillStyle = f.a; for (let k = 0; k < 4; k++) { c.rotate(Math.PI / 2); c.beginPath(); c.ellipse(0, -11, 4.5, 9, 0, 0, TAU); c.fill(); } cirkel(c, 0, 0, 3.5, f.b); }
    else { c.fillStyle = f.a; const s = []; for (let k = 0; k < 16; k++) { const r = k % 2 ? 7 : 14, a = k * TAU / 16; s.push([Math.cos(a) * r, Math.sin(a) * r]); } form(c, s); c.fill(); cirkel(c, 0, 0, 4, f.b); for (const [x, y] of [[-20, -20], [20, -20], [20, 20], [-20, 20]]) cirkel(c, x, y, 5, f.a); }
    c.restore();
  }
  c.strokeStyle = '#d9c398'; c.lineWidth = 1.4; c.beginPath(); for (let i = 1; i < BB / m; i++) { c.moveTo(i * m, 0); c.lineTo(i * m, BH); } for (let j = 1; j < BH / m; j++) { c.moveTo(0, j * m); c.lineTo(BB, j * m); } c.stroke();
  for (const [x, y, w, h] of b.brador || []) {
    c.fillStyle = 'rgba(70,40,20,.35)'; rr(c, x + 2, y + 5, w - 4, h - 4, 14); c.fill(); const g = c.createLinearGradient(x, y, x + w, y + h); g.addColorStop(0, '#c98d54'); g.addColorStop(1, '#b0713c'); c.fillStyle = g; rr(c, x + 3, y + 3, w - 6, h - 6, 14); c.fill(); c.save(); c.clip(); c.strokeStyle = 'rgba(110,60,25,.32)'; c.lineWidth = 1.6; const l = h > w;
    for (let i = 0; i < (l ? w : h); i += 9) { c.beginPath(); for (let t = 0; t <= (l ? h : w); t += 14) { const d = i + Math.sin(t * .021 + i * .13) * 4 + Math.sin(t * .05 + i) * 1.2; l ? c.lineTo(x + d, y + t) : c.lineTo(x + t, y + d); } c.stroke(); } c.restore(); c.strokeStyle = '#e4b27c'; c.lineWidth = 2; rr(c, x + 4, y + 4, w - 8, h - 8, 13); c.stroke();
  }
  (b.kaffe || []).forEach(([x, y, r], n) => { const p = Array.from({ length: 40 }, (_, i) => { const a = i / 40 * TAU, q = r * (1 + .05 * Math.sin(a * 3 + n * 2) + .03 * Math.sin(a * 5 + n)); return [x + Math.cos(a) * q, y + Math.sin(a) * q]; }); form(c, p); c.fillStyle = '#6b3516'; c.fill(); c.strokeStyle = '#8f5124'; c.lineWidth = 3; c.stroke(); c.strokeStyle = 'rgba(255,240,215,.75)'; c.lineWidth = 3.5; c.lineCap = 'round'; c.beginPath(); c.arc(x, y, r * .68, Math.PI * 1.08, Math.PI * 1.42); c.stroke(); cirkel(c, x + r * .3, y + r * .25, 2.6, 'rgba(255,240,215,.4)'); cirkel(c, x + r * .1, y + r * .45, 1.8, 'rgba(255,240,215,.4)'); });
}
function rr(c, x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r); }

/** Skuggorna läggs ihop på en egen yta, så att de blir lika mörka där de går över varandra */
function ritaSkuggor(k, l, b, u, sk) {
  const c = k.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, k.width, k.height); c.setTransform(sk, 0, 0, sk, 0, 0); c.fillStyle = '#20265c';
  for (const s of u.saker) for (const p of skuggor(s, u.lampa.x, u.lampa.y, LAMPH)) { form(c, p); c.fill(); }
  for (const [x, y] of b.ljus || []) {
    const d = l.getContext('2d'); d.setTransform(1, 0, 0, 1, 0, 0); d.globalCompositeOperation = 'source-over'; d.clearRect(0, 0, l.width, l.height); d.setTransform(sk, 0, 0, sk, 0, 0); cirkel(d, x, y, LJUSR, '#000'); d.globalCompositeOperation = 'destination-out'; for (const s of u.saker) for (const p of skuggor(s, x, y, LJUSH)) { form(d, p); d.fill(); }
    c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'destination-out'; c.drawImage(l, 0, 0); c.restore();
  }
}

/* ---------- saker ---------- */
/** En pelare med lodräta sidor. sida(c, bredd, höjd, i) får rita på varje synlig sida. */
function pelare(c, p, z0, z1, farg, topp, sida) {
  const n = p.length; for (let i = 0; i < n; i++) {
    const [x1, y1] = p[i], [x2, y2] = p[(i + 1) % n], nx = y2 - y1, ny = x1 - x2, L = Math.hypot(nx, ny); if (ny / L < -.02) continue; const w = L, ljus = -nx / L * .22 - .1;
    form(c, [[x1, y1 - z0 * LUT], [x2, y2 - z0 * LUT], [x2, y2 - z1 * LUT], [x1, y1 - z1 * LUT]]); c.fillStyle = c.strokeStyle = ton_(farg, ljus); c.fill(); c.lineWidth = .8; c.stroke();
    if (sida) { c.save(); const h = (z1 - z0) * LUT; c.transform((x1 - x2) / w, (y1 - y2) / w, 0, 1, x2, y2 - z1 * LUT); c.beginPath(); c.rect(0, 0, w, h); c.clip(); sida(c, w, h, i); c.restore(); }
  }
  if (topp) { form(c, p.map(([x, y]) => [x, y - z1 * LUT])); c.fillStyle = topp; c.fill(); }
}
const pa = (s, r, n = 26) => rund(r, n).map(([x, y]) => [s.x + x, s.y + y]);
/** Ritar i sakens egen riktning på höjden z */
function platt(c, s, z, rita) { c.save(); c.translate(s.x, s.y - z * LUT); c.rotate(s.r * Math.PI / 4); rita(c); c.restore(); }
const BOKF = ['#b5362c', '#2c6e5b', '#d08a1d', '#3a4fa3'];
const RITA = {
  kopp(c, s) {
    c.strokeStyle = '#e8edf5'; c.lineWidth = 5; c.beginPath(); c.ellipse(s.x + 20, s.y - 8, 8, 7, 0, 0, TAU); c.stroke(); pelare(c, pa(s, 19), 0, 36, '#ffffff', '#fff', (c, w, h) => { c.fillStyle = '#2f5cc0'; c.fillRect(-1, h * .34, w + 2, h * .16); c.fillRect(-1, h * .6, w + 2, h * .07); }); cirkel(c, s.x, s.y - 36 * LUT, 15.5, '#5a2b12'); c.strokeStyle = '#a4683a'; c.lineWidth = 2; cirkel(c, s.x, s.y - 36 * LUT, 13.5); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.arc(s.x, s.y - 14.4, 10, 3.5, 4.6); c.stroke();
  },
  citron(c, s) { const y = s.y - 6, g = c.createRadialGradient(s.x - 6, y - 8, 2, s.x, y, 20); g.addColorStop(0, '#fff3a0'); g.addColorStop(.5, '#f6cc2a'); g.addColorStop(1, '#cf9508'); c.fillStyle = g; c.beginPath(); c.ellipse(s.x, y, 19, 16.5, -.35, 0, TAU); c.fill(); c.beginPath(); c.ellipse(s.x + 18, y - 6.5, 4.5, 3.4, -.35, 0, TAU); c.fill(); c.fillStyle = '#4d8a3a'; c.beginPath(); c.ellipse(s.x - 21, y + 1, 8, 3.6, -.9, 0, TAU); c.fill(); },
  kvarn(c, s) { pelare(c, pa(s, 13), 0, 30, '#9a5628', '#a8622f'); pelare(c, pa(s, 9.5), 30, 58, '#8a4a20', '#a8622f'); pelare(c, pa(s, 13), 58, 78, '#9a5628', '#b9713a'); pelare(c, pa(s, 11), 78, 81, '#d9dde6', '#eef1f6'); cirkel(c, s.x, s.y - 88 * LUT, 6.5, '#c3c9d6'); cirkel(c, s.x - 2, s.y - 92 * LUT, 2.2, '#fff'); },
  bok(c, s) {
    const f = BOKF[s.n % 4], p = vrid(rekt(70, 16), s); pelare(c, p, 0, 64, f, '#f3ead6', (c, w, h, i) => { if (w > 30) { c.strokeStyle = '#f2d08a'; c.lineWidth = 1.6; c.strokeRect(4, 3.5, w - 8, h - 7); c.fillStyle = '#f2d08a'; c.fillRect(w * .28, h * .4, w * .44, 2.4); c.fillRect(w * .36, h * .58, w * .28, 1.8); } else if (i === 1) { c.fillStyle = '#f3ead6'; c.fillRect(2.5, 1, w - 5, h - 2); } });
    platt(c, s, 64, c => { c.strokeStyle = ton_(f, .05); c.lineWidth = 3; c.strokeRect(-33.5, -6.5, 67, 13); c.strokeStyle = '#d8caa8'; c.lineWidth = 1; for (const y of [-2.5, 0, 2.5]) { c.beginPath(); c.moveTo(-31, y); c.lineTo(31, y); c.stroke(); } });
  },
  bibel(c, s) { const f = BOKF[(s.n + 1) % 4], p = vrid(rekt(72, 50), s); pelare(c, p, 0, 4, f); pelare(c, vrid(rekt(68, 46), s), 4, 18, '#efe4cb'); pelare(c, p, 18, 22, f, f); platt(c, s, 22, c => { c.strokeStyle = '#f2d08a'; c.lineWidth = 1.8; c.strokeRect(-31, -20, 62, 40); c.fillStyle = '#f2d08a'; c.font = "800 13px Alegreya,Georgia,serif"; c.textAlign = 'center'; c.fillText(['DON', 'SOL', 'LUNA', 'MAR'][s.n % 4], 0, -1); c.fillRect(-14, 6, 28, 1.8); }); },
  domino(c, s) { pelare(c, vrid(rekt(34, 13), s), 0, 58, '#2b2b35', '#45454f', (c, w, h, i) => { if (w < 20) return; c.fillStyle = '#fff'; c.fillRect(4, h / 2 - .6, w - 8, 1.4); const q = (n, y) => ({ 1: [[.5, .5]], 2: [[.25, .25], [.75, .75]], 3: [[.25, .2], [.5, .5], [.75, .8]], 4: [[.28, .25], [.72, .25], [.28, .75], [.72, .75]], 5: [[.25, .2], [.75, .2], [.5, .5], [.25, .8], [.75, .8]] })[n].forEach(([a, b]) => { c.beginPath(); c.ellipse(4 + a * (w - 8), y + b * h / 2, 2.5, 1.5, 0, 0, TAU); c.fill(); }); q(1 + (s.n * 3 + 2) % 5, 0); q(1 + (s.n + 3) % 5, h / 2); }); },
  ask(c, s) { pelare(c, vrid(rekt(50, 30), s), 0, 17, '#c9a06a', '#d9382c', (c, w, h) => { c.fillStyle = '#7a3b2a'; c.fillRect(2, h * .2, w - 4, h * .6); }); platt(c, s, 17, c => { c.strokeStyle = '#fff3d6'; c.lineWidth = 1.6; c.strokeRect(-22, -12, 44, 24); c.fillStyle = '#ffd34d'; const p = []; for (let i = 0; i < 16; i++) { const r = i % 2 ? 4.5 : 9, a = i * TAU / 16; p.push([Math.cos(a) * r, Math.sin(a) * r]); } form(c, p); c.fill(); }); },
  gaffel(c, s) {
    pelare(c, pa(s, 11), 0, 17, '#cf9f68', '#e0b57f'); const v = c => 0; const stal = '#b9c2d3'; pelare(c, vrid(rekt(6, 4), s), 14, 58, stal); pelare(c, vrid(rekt(32, 5), s), 56, 92, stal, '#e6ebf4', (c, w, h) => { if (w < 14) return; c.globalCompositeOperation = 'source-over'; c.fillStyle = 'rgba(38,44,99,.82)'; for (let i = 0; i < 3; i++) c.fillRect(w * (.19 + i * .245), 0, w * .11, h * .7); });
  },
  glas(c, s) {
    pelare(c, pa(s, 15), 0, 3, '#c9dcea', 'rgba(222,238,248,.9)'); pelare(c, pa(s, 2.6, 10), 3, 38, '#d5e6f2'); c.globalAlpha = .94; const y0 = s.y - 38 * LUT, y1 = s.y - 78 * LUT; c.beginPath(); c.moveTo(s.x - 19, y1); c.bezierCurveTo(s.x - 21, y0 + 6, s.x - 8, y0 + 9, s.x, y0 + 9); c.bezierCurveTo(s.x + 8, y0 + 9, s.x + 21, y0 + 6, s.x + 19, y1); c.fillStyle = '#8c1734'; c.fill(); cirkel(c, s.x, y1, 19, '#dcebf5'); cirkel(c, s.x, y1 + .5, 16.6, '#a51d40'); c.globalAlpha = 1; c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 2.4; c.beginPath(); c.arc(s.x, y1, 12.5, 3.4, 4.6); c.stroke();
  },
};
function nal(c, s) { const h = SAKER[s.typ].delar.at(-1)[2] * LUT, y = s.y + (SAKER[s.typ].rund ? 14 : 12); c.strokeStyle = '#7c8398'; c.lineWidth = 2; cirkel(c, s.x, y, 6.5, '#e8ebf2'); c.stroke(); c.strokeStyle = '#4d5368'; c.beginPath(); c.moveTo(s.x - 3.4, y - 3.4); c.lineTo(s.x + 3.4, y + 3.4); c.stroke(); }

/* ---------- ljus och lampa ---------- */
function ljusstake(c, x, y, T) { const s = { x, y, r: 0 }; pelare(c, pa(s, 11), 0, 4, '#c98f2a', '#e7b24b'); pelare(c, pa(s, 6), 4, 34, '#f6eddc', '#fffaf0'); const h = 11 + Math.sin(T * 11 + x) * 1.2 + Math.sin(T * 17) * .8, fy = y - 34 * LUT; for (const [k, f] of [[1, '#ff9d1e'], [.58, '#fff0a8']]) { c.fillStyle = f; c.beginPath(); c.moveTo(x, fy - h * 1.5 * k); c.bezierCurveTo(x + 7 * k, fy - 5, x + 4 * k, fy + 1, x, fy + 1); c.bezierCurveTo(x - 4 * k, fy + 1, x - 7 * k, fy - 5, x, fy - h * 1.5 * k); c.fill(); } }
function lampa(c, l, b, T, tagen) {
  const fast = b.lampa.length < 4 && !b.fri; if (b.lampa.length > 4) { const [a, d, e, f] = b.lampa.slice(-4); c.lineCap = 'round'; c.strokeStyle = 'rgba(60,40,20,.4)'; c.lineWidth = 9; c.beginPath(); c.moveTo(a, d + 2); c.lineTo(e, f + 2); c.stroke(); c.strokeStyle = '#d6a344'; c.lineWidth = 5.5; c.beginPath(); c.moveTo(a, d); c.lineTo(e, f); c.stroke(); cirkel(c, a, d, 6, '#9a6a18'); cirkel(c, e, f, 6, '#9a6a18'); }
  const r = tagen ? 27 : 25, g = c.createRadialGradient(l.x, l.y, 10, l.x, l.y, 62); g.addColorStop(0, 'rgba(255,214,110,.85)'); g.addColorStop(1, 'rgba(255,214,110,0)'); cirkel(c, l.x, l.y, 62, g);
  const m = c.createRadialGradient(l.x - 8, l.y - 9, 2, l.x, l.y, r); m.addColorStop(0, '#ffe39a'); m.addColorStop(.45, '#e2a02c'); m.addColorStop(1, '#a5660c'); cirkel(c, l.x, l.y, r, m); c.strokeStyle = '#fff0bd'; c.lineWidth = 2.5; cirkel(c, l.x, l.y, r - 1); c.stroke(); c.strokeStyle = 'rgba(110,62,0,.4)'; c.lineWidth = 1.5; for (const q of [.72, .45]) { cirkel(c, l.x, l.y, r * q); c.stroke(); } cirkel(c, l.x, l.y, 5, '#7d4a06');
  if (!fast) { c.strokeStyle = '#5d3300'; c.lineWidth = 2.6; c.lineCap = c.lineJoin = 'round'; const l4 = b.lampa.slice(-4), dir = b.fri ? [0, 1, 2, 3] : l4[0] === l4[2] ? [1, 3] : [0, 2]; for (const d of dir) { c.save(); c.translate(l.x, l.y); c.rotate(d * Math.PI / 2); c.beginPath(); c.moveTo(11, -4); c.lineTo(15.5, 0); c.lineTo(11, 4); c.stroke(); c.restore(); } }
}

/* ---------- start, hem, fjäril och Lola ---------- */
function blad(c, x, y) { c.save(); c.translate(x, y); c.rotate(-.5); c.fillStyle = '#4f7f35'; c.beginPath(); c.moveTo(0, -30); c.bezierCurveTo(27, -20, 27, 14, 0, 27); c.bezierCurveTo(-27, 14, -27, -20, 0, -30); c.fill(); c.strokeStyle = '#86b25a'; c.lineWidth = 1.8; c.beginPath(); c.moveTo(0, -26); c.lineTo(0, 34); for (const t of [-14, -3, 8]) { c.moveTo(0, t + 6); c.lineTo(14, t - 4); c.moveTo(0, t + 6); c.lineTo(-14, t - 4); } c.stroke(); c.restore(); }
function kruka(c, x, y) { cirkel(c, x + 2, y + 4, 26, 'rgba(40,20,20,.35)'); const g = c.createRadialGradient(x - 8, y - 10, 4, x, y, 27); g.addColorStop(0, '#ea9464'); g.addColorStop(1, '#b14f26'); cirkel(c, x, y, 26, g); c.strokeStyle = '#f3b085'; c.lineWidth = 2; cirkel(c, x, y, 24.5); c.stroke(); cirkel(c, x, y, 18.5, '#3a1612'); c.fillStyle = '#ffd98a'; c.beginPath(); c.moveTo(x, y + 3); c.bezierCurveTo(x - 17, y - 9, x - 6, y - 15, x, y - 7); c.bezierCurveTo(x + 6, y - 15, x + 17, y - 9, x, y + 3); c.save(); c.translate(0, 4); c.fill(); c.restore(); }
function fjaril(c, x, y, T) { const f = .55 + .45 * Math.abs(Math.sin(T * 3.1)); c.save(); c.translate(x, y); c.rotate(.3); for (const d of [-1, 1]) { c.save(); c.scale(d * f, 1); c.fillStyle = '#fffdf4'; c.strokeStyle = '#8f7a4d'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(1, -2); c.bezierCurveTo(8, -15, 19, -12, 15, -1); c.bezierCurveTo(14, 4, 6, 4, 1, 1); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.ellipse(7, 6, 6, 5, .5, 0, TAU); c.fill(); c.stroke(); cirkel(c, 11, -5, 2.4, '#e58f1c'); c.restore(); } c.fillStyle = '#6a5530'; c.beginPath(); c.ellipse(0, 0, 2.3, 8, 0, 0, TAU); c.fill(); c.restore(); }
/** Lola följer sin egen väg: p(i) ger punkten i pixlar bakom nosen */
function lola(c, p, T, { gar = 0, skala = 1, svans = 0, blink = false } = {}) {
  const N = 15, r = Array.from({ length: N }, (_, i) => p(i * 4.1 * skala)), W = [4.6, 6.6, 6, 4.8, 5.8, 6.8, 7, 6.3, 5, 4.2, 3.6, 3, 2.3, 1.5, .7].map(v => v * skala);
  const nor = r.map((_, i) => { const a = r[Math.max(0, i - 1)], b = r[Math.min(N - 1, i + 1)], x = a[0] - b[0], y = a[1] - b[1], L = Math.hypot(x, y) || 1; return [-y / L, x / L]; }); for (let i = 9; i < N; i++) { const k = Math.sin(T * (gar ? 9 : 2.2) - i * .7) * (i - 8) * (gar ? .55 : .8) * skala + svans * (i - 8); r[i] = [r[i][0] + nor[i][0] * k, r[i][1] + nor[i][1] * k]; }
  const kontur = ut => { const v = [], h = []; for (let i = 0; i < N; i++) { v.push([r[i][0] + nor[i][0] * (W[i] + ut), r[i][1] + nor[i][1] * (W[i] + ut)]); h.push([r[i][0] - nor[i][0] * (W[i] + ut), r[i][1] - nor[i][1] * (W[i] + ut)]); } const f = [nor[0][1], -nor[0][0]], nos = [r[0][0] + f[0] * (4.5 * skala + ut), r[0][1] + f[1] * (4.5 * skala + ut)], q = [nos, ...v, ...h.reverse()]; c.beginPath(); const mi = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; let m = mi(q.at(-1), q[0]); c.moveTo(...m); q.forEach((a, i) => { m = mi(a, q[(i + 1) % q.length]); c.quadraticCurveTo(...a, ...m); }); c.closePath(); };
  const ben = (f, b) => { c.strokeStyle = c.fillStyle = f; c.lineWidth = b; c.lineCap = c.lineJoin = 'round'; for (const [i, d, fas] of [[4, 1, 0], [4, -1, Math.PI], [8, 1, Math.PI], [8, -1, 0]]) { const fr = [nor[i][1], -nor[i][0]], sv = (gar ? Math.sin(gar * .28 + fas) * 6 : i === 4 ? 3 : -2) * skala, a = [r[i][0] + nor[i][0] * d * 4 * skala, r[i][1] + nor[i][1] * d * 4 * skala], e = [a[0] + nor[i][0] * d * 6.5 * skala + fr[0] * sv * .3, a[1] + nor[i][1] * d * 6.5 * skala + fr[1] * sv * .3], t = [e[0] + nor[i][0] * d * 3 * skala + fr[0] * (sv + 3 * skala), e[1] + nor[i][1] * d * 3 * skala + fr[1] * (sv + 3 * skala)]; c.beginPath(); c.moveTo(...a); c.lineTo(...e); c.lineTo(...t); c.stroke(); for (const o of [-1, 0, 1]) { c.beginPath(); c.arc(t[0] + fr[0] * 2.6 * skala + nor[i][0] * o * 2.8 * skala, t[1] + fr[1] * 2.6 * skala + nor[i][1] * o * 2.8 * skala, b * .5, 0, TAU); c.fill(); } } };
  ben('#17301f', 6 * skala); kontur(1.7); c.fillStyle = '#17301f'; c.fill(); ben('#8fd14a', 3 * skala); kontur(0); c.fillStyle = '#9adb4f'; c.fill();
  for (let i = 3; i < 13; i++) { const s = (13 - i) / 10; cirkel(c, r[i][0] + nor[i][0] * W[i] * .42, r[i][1] + nor[i][1] * W[i] * .42, 1.7 * skala * (.5 + s * .5), i % 2 ? '#e8662c' : '#3f8a34'); cirkel(c, r[i][0] - nor[i][0] * W[i] * .42, r[i][1] - nor[i][1] * W[i] * .42, 1.7 * skala * (.5 + s * .5), i % 2 ? '#3f8a34' : '#e8662c'); }
  for (const d of [-1, 1]) { const x = r[1][0] + nor[1][0] * d * 4.9 * skala, y = r[1][1] + nor[1][1] * d * 4.9 * skala; cirkel(c, x, y, 3.5 * skala, '#17301f'); if (!blink) { cirkel(c, x, y, 2.8 * skala, '#ffd84a'); c.save(); c.translate(x, y); c.rotate(Math.atan2(nor[1][1], nor[1][0])); c.fillStyle = '#17301f'; c.beginPath(); c.ellipse(0, 0, .8 * skala, 2.4 * skala, 0, 0, TAU); c.fill(); c.restore(); } }
}
