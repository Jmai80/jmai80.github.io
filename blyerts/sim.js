'use strict';
/* Blyerts: spelets regler, helt utan grafik. Pappret är 840 x 1188 enheter, ett A4 där 40 enheter = 1 cm. y växer nedåt. */
const PB = 840, PH = 1188, CM = 40;
const GA = 95, TYNGD = 1400, FALL_MAX = 330, KROPP = 62, STEG_UPP = 20, STEG_NER = 14, KLIV = 16, SKOR_TID = .6, SVAV = 110;

class Varld {
  constructor(bana, linjer = []) {
    this.bana = bana; this.linjer = linjer; this.t = 0; this.handelser = []; this.nollstall();
  }
  /** Gubbarna tillbaka till start. Det man ritat ligger kvar. */
  nollstall() {
    const b = this.bana;
    this.gar = false; this.klar = false; this.dod = null; this.tid = 0; this.stjarna = false; this.nyckel = !b.nyckel; this.grindar = new Set(); this.kulknapp = false;
    this.gubbar = (b.start[0].length ? b.start : [b.start]).map(([x, y, d = 1], i) => ({ x, y, d, i, luft: false, vx: 0, vy: 0, topp: y, fas: 0, inne: false, vand: 9, hal: 0, lut: 0 }));
    this.monster = (b.monster || []).map(([x1, x2, y]) => ({ x: (x1 + x2) / 2, x1, x2, y, d: 1, dod: 0 }));
    this.kulor = (b.kulor || []).map(([x, y]) => ({ x, y, vx: 0, vy: 0, r: 18, rot: 0 }));
    this.droppar = []; this.skor = []; this.paraplyer = (b.paraply || []).map(([x, y]) => ({ x, y, tagen: false }));
    for (const [x1, x2, y] of b.skor || []) { const n = Math.max(1, Math.round((x2 - x1) / 40)), l = (x2 - x1) / n; for (let i = 0; i < n; i++) this.skor.push({ x1: x1 + i * l, y1: y, x2: x1 + (i + 1) * l, y2: y, rord: null }); }
    this.fasta();
  }
  fasta() {
    this.fast = [];
    const lagg = (p, extra) => { for (let i = 0; i + 1 < p.length; i += 1) this.fast.push({ x1: p[i][0], y1: p[i][1], x2: p[i + 1][0], y2: p[i + 1][1], ...extra }); };
    for (const p of this.bana.mark) lagg(p, {});
    (this.bana.grindar || []).forEach(([x, y1, y2], i) => { if (!this.grindar.has(i)) this.fast.push({ x1: x, y1, x2: x, y2, grind: i }); });
  }
  *segment() { yield* this.fast; yield* this.skor; for (const l of this.linjer) yield* l.seg; }

  /** Högsta marken vid x mellan två höjder */
  markVid(x, yMin, yMax) {
    let ut = null;
    for (const s of this.segment()) {
      const a = Math.min(s.x1, s.x2), b = Math.max(s.x1, s.x2); if (x < a || x > b || b - a < .5) continue;
      const y = s.y1 + (s.y2 - s.y1) * (x - s.x1) / (s.x2 - s.x1); if (y >= yMin && y <= yMax && (ut === null || y < ut)) ut = y;
    }
    return ut;
  }
  /** Finns något i vägen vågrätt från x till x2, i kroppshöjd? */
  vagg(x, x2, y, hojder = [22, 40, 58]) {
    if (x2 < 8 || x2 > PB - 8) return true;
    for (const s of this.segment()) for (const h of hojder) {
      const yy = y - h; if ((s.y1 - yy) * (s.y2 - yy) > 0 || s.y1 === s.y2) continue;
      const xs = s.x1 + (s.x2 - s.x1) * (yy - s.y1) / (s.y2 - s.y1); if (xs >= Math.min(x, x2) && xs <= Math.max(x, x2)) return true;
    }
    return false;
  }
  /** Perforerat golv: en bit rasar en liten stund efter att någon har satt foten på den */
  stegSkor(dt) {
    if (!this.skor.length) return;
    for (const s of this.skor) {
      if (s.rord === null && (this.gubbar.some(g => !g.luft && !g.inne && Math.abs(g.y - s.y1) < 2 && g.x >= s.x1 && g.x <= s.x2) || this.kulor.some(k => k.x > s.x1 && k.x < s.x2 && Math.abs(k.y + k.r - s.y1) < 3))) { s.rord = 0; this.sag('knak', (s.x1 + s.x2) / 2, s.y1); }
      if (s.rord !== null) { s.rord += dt; if (s.rord > SKOR_TID) this.sag('ras', (s.x1 + s.x2) / 2, s.y1); }
    }
    this.skor = this.skor.filter(s => !(s.rord > SKOR_TID));
  }
  sag(typ, x, y, extra) { this.handelser.push({ typ, x, y, ...extra }); }
  do(g, hur) { if (!this.dod && !this.klar) { this.dod = hur; g.dog = true; this.sag('dog', g.x, g.y, { hur }); } }

  steg(dt) {
    this.t += dt; const b = this.bana;
    // suddgummit och bläcket är igång hela tiden, så att man kan studera dem
    for (const s of b.sudd || []) {
      const p = this.suddPos(s);
      for (const l of this.linjer) { const n = l.seg.length; l.seg = l.seg.filter(q => { const x = (q.x1 + q.x2) / 2, y = (q.y1 + q.y2) / 2; return !(Math.abs(x - p.x) < s.b / 2 && Math.abs(y - p.y) < 34); }); if (l.seg.length < n) this.sag('suddat', p.x, p.y); }
    }
    for (const [i, [x, y, period, fas = 0]] of (b.lackor || []).entries()) { const k = Math.floor((this.t + fas) / period); this.senast ??= []; if (this.senast[i] !== k) { if (this.senast[i] !== undefined) this.droppar.push({ x, y, vy: 60 }); this.senast[i] = k; } }
    this.droppar = this.droppar.filter(d => {
      const y0 = d.y; d.vy += 700 * dt; d.y += d.vy * dt; const m = this.markVid(d.x, y0, d.y);
      if (m !== null) { this.sag('plask', d.x, m); return false; }
      for (const g of this.gubbar) if (this.gar && !g.inne && Math.abs(g.x - d.x) < 13 && d.y > g.y - KROPP - 4 && d.y < g.y) { if (g.paraply) this.sag('plask', d.x, d.y - 30); else this.do(g, 'black'); return false; }
      return d.y < PH + 20;
    });
    if (!this.gar || this.klar) return;
    this.tid += dt; if (this.dod) return;
    for (const m of this.monster) this.stegMonster(m, dt);
    for (const k of this.kulor) this.stegKula(k, dt);
    for (const g of this.gubbar) if (!g.inne) this.stegGubbe(g, dt);
    this.stegSkor(dt);
    if (this.gubbar.every(g => g.inne)) { this.klar = true; this.sag('klar', b.dorr[0], b.dorr[1]); }
  }
  /** Suddgummit går upp och ner (y1, y2) eller i sidled (x1, x2) */
  suddPos(s) { const [a, b] = s.x1 === undefined ? [s.y1, s.y2] : [s.x1, s.x2], L = b - a, u = (this.t * s.v + (s.fas || 0)) % (2 * L), v = a + (u < L ? u : 2 * L - u); return s.x1 === undefined ? { x: s.x, y: v } : { x: v, y: s.y }; }
  /** Fläkt [x1, x2, överkant, nederkant]: lyfter den som är i luften */
  blas(x, y) { return (this.bana.flaktar || []).some(([a, b, o, n]) => x > a && x < b && y > o && y < n); }

  stegGubbe(g, dt) {
    g.fas += dt; g.vand += dt; if (g.hal > 0) g.hal -= dt;
    if (g.luft) {
      if (this.blas(g.x, g.y - 20)) { g.vy = Math.max(-330, g.vy - 1900 * dt); g.topp = g.y; g.saker = undefined; } else g.vy = Math.min(g.vy + TYNGD * dt, g.paraply ? SVAV : 900); if (g.paraply && g.vy > 0) g.vx = g.d * 80; let nx = g.x + g.vx * dt; const ny = g.y + g.vy * dt;
      if (this.vagg(g.x, nx + Math.sign(g.vx) * 8, g.y)) { g.vx *= -.4; g.d *= -1; nx = g.x; }
      if (g.vy > 0) {
        const m = this.markVid(nx, g.y - 3, ny);
        if (m !== null) { g.x = nx; g.y = m; if (g.paraply) { if (m - g.topp > 90) { g.paraply = false; this.sag('fallihop', nx, m); } } else if (m - (g.saker ?? g.topp) > FALL_MAX) return this.do(g, 'fall'); g.saker = undefined; g.luft = false; g.vy = 0; this.sag('landa', nx, m, { kraft: m - g.topp }); return this.traffar(g); }
      }
      g.x = nx; g.y = ny; g.topp = Math.min(g.topp, g.y); if (g.saker !== undefined && g.y < g.saker) g.topp = g.saker;   // en studs är aldrig farligare än därifrån den började
      if (g.y > PH + 70) return this.do(g, 'ut');
    } else {
      const ner = g.paraply ? 32 : STEG_NER, cos = 1 / Math.sqrt(1 + g.lut * g.lut), nx = g.x + g.d * GA * cos * dt;
      if (this.vagg(g.x, nx + g.d * 9, g.y)) { if (g.vand > .3) this.sag('vand', g.x, g.y); g.d *= -1; g.vand = 0; return this.traffar(g); }
      let m = this.markVid(nx, g.y - STEG_UPP, g.y + ner), x = nx;
      if (m === null) for (let k = 4; k <= KLIV && m === null; k += 4) { m = this.markVid(nx + g.d * k, g.y - STEG_UPP, g.y + ner); if (m !== null) x = nx + g.d * k; }
      if (m === null) { g.luft = true; g.vx = g.d * 70; g.vy = 0; g.topp = g.y; g.x = nx; }
      else { const l = Math.max(-3, Math.min(3, (m - g.y) / Math.max(.2, Math.abs(x - g.x)))); g.lut += (l - g.lut) * Math.min(1, dt * 14); g.x = x; g.y = m; }
    }
    this.traffar(g);
  }
  traffar(g) {
    const b = this.bana, cy = g.y - 32;
    for (const [x1, x2, y] of b.taggar || []) if (g.x > x1 && g.x < x2 && g.y > y - 14 && g.y < y + 40) return this.do(g, 'tagg');
    for (const m of this.monster) if (!m.dod && Math.abs(m.x - g.x) < 30 && g.y > m.y - 44 && g.y - KROPP < m.y) return this.do(g, 'monster');
    for (const k of this.kulor) if (Math.hypot(k.x - g.x, k.y - cy) < 36 && Math.hypot(k.vx, k.vy) > 90) return this.do(g, 'kula');
    if (b.stjarna && !this.stjarna && Math.abs(g.x - b.stjarna[0]) < 26 && b.stjarna[1] > g.y - KROPP - 22 && b.stjarna[1] < g.y + 16) { this.stjarna = true; this.sag('stjarna', ...b.stjarna); }
    if (!this.nyckel && Math.abs(g.x - b.nyckel[0]) < 26 && b.nyckel[1] > g.y - KROPP - 22 && b.nyckel[1] < g.y + 16) { this.nyckel = true; this.sag('nyckel', ...b.nyckel); }
    for (const p of this.paraplyer) if (!p.tagen && !g.paraply && Math.abs(g.x - p.x) < 26 && p.y > g.y - KROPP - 22 && p.y < g.y + 16) { p.tagen = g.paraply = true; this.sag('paraply', p.x, p.y); }
    for (const [x, y, d] of b.pilar || []) if (!g.luft && g.d !== d && Math.abs(g.x - x) < 8 && Math.abs(g.y - y) < 20) { g.d = d; g.vand = 0; this.sag('vand', x, y); }
    for (const [x, y, i] of b.knappar || []) if (!this.grindar.has(i) && Math.abs(g.x - x) < 26 && g.y > y - 36 && g.y < y + 20) this.oppna(i, x, y);
    for (const [x, y, kraft] of b.fjadrar || []) if (Math.abs(g.x - x) < 24 && Math.abs(g.y - y) < 14 && g.vy >= 0) { g.luft = true; g.vy = -kraft; g.vx = g.d * 105; g.topp = g.saker = g.y; g.y -= 8; this.sag('fjader', x, y); return; }
    for (const [ax, ay, bx, by] of b.hal || []) if (g.hal <= 0 && Math.hypot(g.x - ax, cy - ay) < 42) { this.sag('hal', ax, ay, { bx, by }); g.x = bx; g.y = by + 24; g.luft = true; g.vy = 0; g.vx = g.d * 40; g.topp = g.y; g.saker = undefined; g.hal = 1; return; }
    if (this.nyckel && !g.luft && Math.abs(g.x - b.dorr[0]) < 12 && Math.abs(g.y - b.dorr[1]) < 24) { g.inne = true; this.sag('dorr', ...b.dorr); }
  }
  oppna(i, x, y) { this.grindar.add(i); this.fasta(); this.sag('knapp', x, y); }
  stegMonster(m, dt) {
    if (m.dod) { m.dod += dt; return; }
    const nx = m.x + m.d * 60 * dt; if (nx < m.x1 || nx > m.x2 || this.vagg(m.x, nx + m.d * 24, m.y, [12, 28])) m.d *= -1; else m.x = nx;
  }
  stegKula(k, dt) {
    if (k.y > PH + 60) return;
    for (let n = 0; n < 2; n++) {
      const h = dt / 2; k.vy += 900 * h; k.x += k.vx * h; k.y += k.vy * h;
      if (k.x < k.r) { k.x = k.r; k.vx = Math.abs(k.vx) * .5; } if (k.x > PB - k.r) { k.x = PB - k.r; k.vx = -Math.abs(k.vx) * .5; }
      for (const s of this.segment()) {
        const dx = s.x2 - s.x1, dy = s.y2 - s.y1, L = dx * dx + dy * dy || 1, u = Math.max(0, Math.min(1, ((k.x - s.x1) * dx + (k.y - s.y1) * dy) / L)), px = s.x1 + dx * u, py = s.y1 + dy * u, ex = k.x - px, ey = k.y - py, d = Math.hypot(ex, ey);
        if (d >= k.r || d < 1e-6) continue;
        const nx = ex / d, ny = ey / d, v = k.vx * nx + k.vy * ny; k.x += nx * (k.r - d); k.y += ny * (k.r - d);
        if (v < 0) { const e = v < -160 ? 1.28 : 1; if (v < -160) this.sag('duns', k.x, k.y, { kraft: -v }); k.vx -= nx * v * e; k.vy -= ny * v * e; }
      }
    }
    const br = 1 - .12 * dt; k.vx *= br; k.rot += k.vx * dt / k.r;
    for (const m of this.monster) if (!m.dod && Math.abs(m.x - k.x) < 38 && Math.abs(m.y - 22 - k.y) < 38) { m.dod = .01; this.sag('klet', m.x, m.y); k.vx = Math.max(-70, Math.min(70, k.vx * .15)); }
    for (const [x, y, i] of this.bana.knappar || []) if (!this.grindar.has(i) && Math.abs(k.x - x) < 34 && k.y + k.r > y - 40 && k.y + k.r < y + 16) this.oppna(i, x, y);
  }
}
/** Punkter till en linje som går att gå på */
function nyLinje(p) { const seg = []; for (let i = 0; i + 1 < p.length; i++) { const [x1, y1] = p[i], [x2, y2] = p[i + 1], n = Math.max(1, Math.round(Math.hypot(x2 - x1, y2 - y1) / 10)); for (let k = 0; k < n; k++) seg.push({ x1: x1 + (x2 - x1) * k / n, y1: y1 + (y2 - y1) * k / n, x2: x1 + (x2 - x1) * (k + 1) / n, y2: y1 + (y2 - y1) * (k + 1) / n }); } return { seg, langd: langd(p) }; }
const langd = p => p.reduce((s, q, i) => i ? s + Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]) : 0, 0);
/** Ligger punkten under en plastficka? Där fäster inte pennan. */
const iPlast = (b, x, y) => (b.plast || []).some(([a, o, w, h]) => x > a && x < a + w && y > o && y < o + h);
if (typeof module !== 'undefined') module.exports = { Varld, nyLinje, langd, iPlast, PB, PH, CM };
