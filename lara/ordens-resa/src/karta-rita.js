// Ritar kartan: landytor, bokstäver (på grafikkortet) och resvägar.
import {X0, Y1, STEG, RAD, SKRIFTER, RADER, LAND} from './karta.js';
import {TECKEN} from './tecken.js';

const rad = Math.PI / 180, klamp = (x, a, b) => Math.min(b, Math.max(a, x));
export const my = lat => 1.25 * Math.log(Math.tan(Math.PI / 4 + .4 * lat * rad)) / rad;     // Millers projektion
export const FARG = {lat: '#2f62b8', nord: '#c98500', kyr: '#7a4aa8', gre: '#0d8a9c', ara: '#22824a', ind: '#dc5a1c', ben: '#c2461e', sin: '#b8860b', han: '#cc2f3a', jap: '#c23a86', kor: '#a83c9a', tha: '#8a7a12', mya: '#5f8a1c', khm: '#b0622a', lao: '#3c8a70', eti: '#7c5530', geo: '#a0522d', arm: '#b0406a', heb: '#2a74c8', ame: '#c8407a', usa: '#4a72b8', oce: '#1a8f86', afr: '#5a8f3a'};
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
const slump = n => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };

export async function skapaKarta(){
  const [land, bok, lin] = ['land', 'bokstaver', 'linjer'].map(i => document.getElementById(i)), L = land.getContext('2d'), T = lin.getContext('2d');
  const kam = {x: 15, y: my(30), z: 4}; let B = 1, H = 1, dpr = 1;
  const px = (lon, lat) => [B / 2 + (lon - kam.x) * kam.z, H / 2 - (my(lat) - kam.y) * kam.z];

  const yta = new Path2D(); for (const d of LAND){ let x = d[0], y = d[1]; yta.moveTo(x / 20, -y / 20); for (let i = 2; i < d.length; i += 2){ x += d[i]; y += d[i + 1]; yta.lineTo(x / 20, -y / 20); } yta.closePath(); }

  /* Bokstäverna */
  await Promise.all([document.fonts.load('800 40px Alegreya', 'aåж'), document.fonts.load('700 40px Skrift', Object.values(TECKEN).join('')), document.fonts.load('400 19px "Alegreya Sans"'), document.fonts.load('700 19px "Alegreya Sans"')]).catch(() => {});
  const gl = bok.getContext('webgl2', {alpha: true, premultipliedAlpha: true, antialias: false, preserveDrawingBuffer: true}); let rita = () => {}, antal = 0;
  if (gl){
    const KOL = 32, CELL = 64, alla = [], var_ = {}; for (const k of SKRIFTER) var_[k] = [...new Set(TECKEN[k])].map(t => { alla.push([t, k]); return alla.length - 1; });
    const rader = Math.ceil(alla.length / KOL), a = document.createElement('canvas'); a.width = KOL * CELL; a.height = 1024; const x = a.getContext('2d'); x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.fillStyle = '#fff';
    alla.forEach(([t], i) => { x.font = '800 54px Alegreya, Skrift, sans-serif'; const m = x.measureText(t), h = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent, s = Math.min(1, 54 / Math.max(h, m.width)); x.save(); x.translate((i % KOL + .5) * CELL, ((i / KOL | 0) + .5) * CELL); x.scale(s, s); x.fillText(t, 0, (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2); x.restore(); });
    const data = []; RADER.forEach((r, j) => { for (let i = 0; i < r.length; i++){ const c = r.charCodeAt(i) - 65; if (r[i] === '.') continue; const n = i * 977 + j * 13, v = var_[SKRIFTER[c]]; data.push(X0 + (i + j % 2 / 2) * STEG, Y1 - j * RAD, v[slump(n) * v.length | 0], c, slump(n + 5)); } }); antal = data.length / 5;
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); return o; }, p = gl.createProgram();
    gl.attachShader(p, sh(gl.VERTEX_SHADER, `#version 300 es
      layout(location=0) in vec2 h; layout(location=1) in vec2 plats; layout(location=2) in vec3 info;
      uniform vec3 kam, res; uniform vec2 skarm; uniform float tid, ring; uniform vec3 farg[${SKRIFTER.length}]; uniform float tand[${SKRIFTER.length}]; out vec2 u; out vec4 f;
      void main(){ int k = int(info.y + .5); float d = distance(plats, res.xy), n = exp(-d * d / 26.) * res.z, r = ring > 0. ? exp(-pow(d - ring * 34., 2.) / 14.) * (1. - ring) : 0., t = tand[k];
        float s = ${(STEG * .60).toFixed(3)} * (.92 + .30 * info.z + .75 * n + .7 * r); vec2 w = plats + vec2(0., .5 * n + .5 * r) + h * s;
        vec2 q = (w - kam.xy) * kam.z / skarm * 2.; gl_Position = vec4(q, 0., 1.);
        float i = info.x; u = (vec2(mod(i, ${KOL}.), floor(i / ${KOL}.)) + vec2(h.x, -h.y) * .5 + .5) * ${CELL}. / vec2(${a.width}., ${a.height}.);
        float m = clamp(max(t, max(n * 1.3, r * 1.4)), 0., 1.); f = vec4(mix(mix(farg[k], vec3(.80, .86, .89), .52), farg[k], m), mix(.80, 1., m)); }`));
    gl.attachShader(p, sh(gl.FRAGMENT_SHADER, `#version 300 es
      precision mediump float; in vec2 u; in vec4 f; uniform sampler2D t; out vec4 o; void main(){ float a = texture(t, u).a * f.a; if (a < .02) discard; o = vec4(f.rgb * a, a); }`));
    gl.linkProgram(p); gl.useProgram(p); const U = n => gl.getUniformLocation(p, n);
    const buf = (d, k) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STATIC_DRAW); }; buf([-1, -1, 1, -1, -1, 1, 1, 1]); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    buf(data); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 20, 0); gl.vertexAttribDivisor(1, 1); gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 3, gl.FLOAT, false, 20, 8); gl.vertexAttribDivisor(2, 1);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, a); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.uniform3fv(U('farg[0]'), SKRIFTER.flatMap(k => hex(FARG[k])));
    const uk = U('kam'), ur = U('res'), us = U('skarm'), ut = U('tand[0]'), ug = U('ring');
    rita = (s) => { gl.viewport(0, 0, bok.width, bok.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform3f(uk, kam.x, kam.y, kam.z); gl.uniform3f(ur, s.x, s.y, s.k); gl.uniform2f(us, B, H); gl.uniform1fv(ut, SKRIFTER.map(k => s.tand[k] || 0)); gl.uniform1f(ug, s.ring); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, antal); };
  }
  return {
    kam, px, lin, tillGrad: (x, y) => [kam.x + (x - B / 2) / kam.z, kam.y - (y - H / 2) / kam.z],
    get B(){ return B; }, get H(){ return H; },
    storlek(){ B = innerWidth; H = innerHeight; dpr = Math.min(2, devicePixelRatio || 1); for (const c of [land, bok, lin]){ c.width = B * dpr; c.height = H * dpr; } },
    skriftVid(lon, lat){ const j = Math.round((Y1 - my(lat)) / RAD); let b = null, bd = 1e9; for (let r = j - 4; r <= j + 4; r++) for (let i = -4; i <= 4; i++){ const k = Math.round((lon - X0) / STEG - ((r & 1) / 2)) + i, t = RADER[r]?.[k]; if (t && t !== '.'){ const d = i * i + (r - j) ** 2; if (d < bd){ bd = d; b = SKRIFTER[t.charCodeAt(0) - 65]; } } } return b; },
    rita(s, vagar, prickar){
      L.setTransform(1, 0, 0, 1, 0, 0); L.fillStyle = '#cde4ec'; L.fillRect(0, 0, land.width, land.height); const z = kam.z * dpr; L.setTransform(z, 0, 0, z, (B / 2 - kam.x * kam.z) * dpr, (H / 2 + kam.y * kam.z) * dpr); L.lineJoin = 'round'; L.strokeStyle = '#b4d5e1'; L.lineWidth = 10 / kam.z; L.stroke(yta); L.fillStyle = '#f7fafa'; L.fill(yta, 'evenodd');
      rita(s);
      T.setTransform(dpr, 0, 0, dpr, 0, 0); T.clearRect(0, 0, B, H); T.lineCap = T.lineJoin = 'round';
      for (const v of vagar){ if (v.p.length < 2) continue; const n = v.del == null ? v.p.length - 1 : v.del * (v.p.length - 1), P = []; for (let i = 0; i <= n; i++) P.push(v.p[i]); if (n % 1 && n < v.p.length - 1){ const a = v.p[Math.floor(n)], b = v.p[Math.floor(n) + 1], f = n % 1; P.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]); }
        T.beginPath(); P.forEach(([x, y], i) => T[i ? 'lineTo' : 'moveTo'](B / 2 + (x - kam.x) * kam.z, H / 2 - (y - kam.y) * kam.z)); if (v.vit !== 0){ T.strokeStyle = '#fff'; T.lineWidth = (v.b || 4) + 4; T.globalAlpha = v.a ?? 1; T.stroke(); } T.strokeStyle = v.f || '#14213d'; T.lineWidth = v.b || 4; T.stroke(); T.globalAlpha = 1; }
      for (const q of prickar){ const [x, y] = px(q.lon, q.lat); T.beginPath(); T.arc(x, y, q.r || 6, 0, 7); T.fillStyle = q.f || '#fff'; T.fill(); T.lineWidth = 2.5; T.strokeStyle = '#14213d'; T.stroke(); }
    },
  };
}

// En mjuk linje genom punkterna. Raka resor får en liten båge.
export function vag(fran, till, via = []){
  let P = [fran, ...via, till].map(([a, b]) => [a, my(b)]);
  if (!via.length){ const [a, b] = P, dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); if (l < .01) return [a, b]; const s = dx < 0 ? 1 : -1; P = [a, [(a[0] + b[0]) / 2 + dy * .16 * s, (a[1] + b[1]) / 2 - dx * .16 * s], b]; }
  const ut = [], n = P.length; for (let i = 0; i < n - 1; i++){ const [p0, p1, p2, p3] = [P[Math.max(0, i - 1)], P[i], P[i + 1], P[Math.min(n - 1, i + 2)]]; for (let k = 0; k < 24; k++){ const t = k / 24, t2 = t * t, t3 = t2 * t; ut.push([0, 1].map(j => .5 * (2 * p1[j] + (p2[j] - p0[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (3 * p1[j] - p0[j] - 3 * p2[j] + p3[j]) * t3))); } }
  ut.push(P[n - 1]);
  // Jämna steg, så att farten blir lika hela vägen
  const l = [0]; for (let i = 1; i < ut.length; i++) l.push(l[i - 1] + Math.hypot(ut[i][0] - ut[i - 1][0], ut[i][1] - ut[i - 1][1])); const tot = l.at(-1), R = []; for (let k = 0, i = 0; k <= 120; k++){ const m = tot * k / 120; while (i < ut.length - 2 && l[i + 1] < m) i++; const f = (m - l[i]) / (l[i + 1] - l[i] || 1); R.push([ut[i][0] + (ut[i + 1][0] - ut[i][0]) * f, ut[i][1] + (ut[i + 1][1] - ut[i][1]) * f]); }
  R.langd = tot; return R;
}
