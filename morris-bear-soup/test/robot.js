// Provspelare. Söker sig fram genom en bana med exakt samma regler som spelet och visar att den går att klara.
//   node test/robot.js            alla banor, liten Morris utan hjälp
//   node test/robot.js 2-3 4-4    bara vissa
import { BANOR, ORDNING } from '../src/banor.js';
import { skapaVarld, steg, klona } from '../src/sim.js';
import { FAST, T, RUTA } from '../src/rutor.js';

const ING = { h: 0, v: 0, ner: 0, hopp: 0, spring: 0 };
const VAL = [
  { h: 1, spring: 1 }, { h: 1, spring: 1, hopp: 1 }, { h: 1 }, { h: 1, hopp: 1 }, {}, { hopp: 1 }, { v: 1, spring: 1 }, { v: 1, hopp: 1 }, { v: 1, spring: 1, hopp: 1 }, { ner: 1 },
].map(a => ({ ...ING, ...a }));

/* Avstånd till målet, räknat med vad Morris faktiskt kan hoppa.
   Ett läge är (ruta, hur många rutor uppåt som finns kvar av hoppet). */
const NB = 9, HOPP = 5;
export function avstand(bana, mal) {
  const info = bana.rum.map(r => { // var kan man stå?
    const st = new Uint8Array(r.b * r.h), fri = new Uint8Array(r.b * r.h), las = (x, y) => x < 0 || x >= r.b ? T.VAGG : y < 0 || y >= r.h ? T.LUFT : r.rutor[y * r.b + x];
    for (let y = 0; y < r.h; y++) for (let x = 0; x < r.b; x++) { const i = y * r.b + x, t = r.rutor[i]; fri[i] = (FAST[t] === 1 && t !== T.KNACKE) || t === T.GROT ? 0 : 1; const u = las(x, y + 1); if (FAST[u]) st[i] = u === T.GELE ? 8 : HOPP; if (r.vatten !== undefined && y * 16 + 8 > r.vatten - 12) st[i] = HOPP; }
    for (const a of r.anga) for (let y = Math.max(0, Math.floor(a.y0 / 16)); y < a.y1 / 16; y++) for (let x = Math.floor(a.x / 16); x < (a.x + a.w) / 16; x++) if (y < r.h && x >= 0 && x < r.b) st[y * r.b + x] = HOPP;
    for (const q of r.plat) { const p = []; if (q.t === 'flotte') for (let u = 0; u <= 1; u += .04) p.push([q.x + q.dx * u, q.y + q.dy * u]); else if (q.t === 'cirkel') for (let v = 0; v < 6.3; v += .15) p.push([q.x + Math.cos(v) * q.r, q.y + Math.sin(v) * q.r]); else if (q.t === 'hiss') for (let y = q.y0; y < q.y1; y += 8) p.push([q.x, y]); else if (q.t === 'stol') for (let x = q.x0; x < q.x1; x += 8) p.push([x, q.y + (x - q.x0) * (q.lut || 0)]); else if (q.t === 'vag') for (let y = -q.spel; y <= q.spel; y += 8) p.push([q.x, q.y + y]); else p.push([q.x, q.y]);
      for (const [px, py] of p) { const cy = Math.floor((py - 4) / 16); for (let cx = Math.floor(px / 16); cx <= Math.floor((px + q.w - 1) / 16); cx++) if (cy >= 0 && cy < r.h && cx >= 0 && cx < r.b) st[cy * r.b + cx] = Math.max(st[cy * r.b + cx], HOPP); } }
    return { st, fri };
  });
  // baklängesgraf: för varje läge, vilka lägen kan leda hit?
  const D = bana.rum.map(r => new Float32Array(r.b * r.h * NB).fill(1e6)), hinkar = []; let min = 0;
  const lagg = (ri, x, y, b, d) => { const r = bana.rum[ri]; if (x < 0 || y < 0 || x >= r.b || y >= r.h) return; const i = y * r.b + x; if (!info[ri].fri[i]) return; const s = info[ri].st[i]; if (s && b !== s) return; const k = i * NB + b; if (d < D[ri][k] - 1e-4) { D[ri][k] = d; const h = Math.floor(d * 2); (hinkar[h] || (hinkar[h] = [])).push([ri, x, y, b, d]); if (h < min) min = h; } };
  const alla = (ri, x, y, d) => { for (let b = 0; b < NB; b++) lagg(ri, x, y, b, d); };
  bana.rum.forEach((r, ri) => { if (mal) { if (r.namn === mal.rum) alla(ri, mal.x, mal.y, 0); return; } if (r.klocka) for (let y = Math.max(0, r.klocka.y - r.klocka.hojd); y < r.klocka.y; y++) alla(ri, r.klocka.x, y, 0); if (r.arena) { const a = r.arena; if (a.lucka) { alla(ri, a.lucka[0] - 1, a.golv - 1, 0); alla(ri, a.lucka[0] + a.lucka[1], a.golv - 1, 0); } else alla(ri, a.x0 + 4, a.golv - 1, 0); } });
  for (; min < hinkar.length; min++) { const h = hinkar[min]; if (!h) continue; for (let n = 0; n < h.length; n++) {
    const [ri, x, y, b, d] = h[n], r = bana.rum[ri]; if (d > D[ri][(y * r.b + x) * NB + b] + 1e-4) continue; const I = info[ri], t = r.rutor[y * r.b + x], kost = t === T.KNACKE ? 6 : t === T.TAGG ? 5 : 0;
    // föregångare: läget (px,py,pb) som med ett steg hamnar i (x,y,b). När man landar blir b = stödets värde.
    const st = I.st[y * r.b + x];
    for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) { if (!dx && !dy) continue; const px = x - dx, py = y - dy; if (px < 0 || py < 0 || px >= r.b || py >= r.h || !I.fri[py * r.b + px]) continue; const ps = I.st[py * r.b + px], c = (dx && dy ? 1.41 : 1) + kost;
      if (dx && dy && !I.fri[py * r.b + x] && !I.fri[y * r.b + px]) continue;
      for (let pb = 0; pb < NB; pb++) { if (ps && pb !== ps) continue; let nb; if (dy < 0 || (dy === 0 && !(ps && st))) { if (pb < 1) continue; nb = pb - 1; } else nb = dy > 0 ? 0 : pb; if (st) nb = st; if (nb !== b) continue; lagg(ri, px, py, pb, d + c); } }
    bana.rum.forEach((r2, r2i) => { if (r2.himmel && bana.rumNr[r2.himmel.till.rum] === ri && Math.abs(r.start.x / 16 - x) <= 2 && Math.abs(r.start.y / 16 - 1 - y) <= 2) for (const a of r2.anga) if (a.y0 < 0) alla(r2i, Math.floor(a.x / 16), 0, d + 3); for (const q of r2.ror) { if (!q.till || q.till.varld || bana.rumNr[q.till.rum] !== ri) continue; const m = q.till.ror ? r.ror.find(z => z.id === q.till.ror) : null, ux = m ? m.x : q.till.x !== undefined ? q.till.x : r.start.x / 16, uy = m ? (m.r === 'upp' ? m.y - 1 : m.y + (m.r === 'ner' ? m.h : 1)) : q.till.y !== undefined ? q.till.y - 1 : r.start.y / 16 - 1; if (Math.abs(ux - x) <= 1 && Math.abs(uy - y) <= 1) { if (q.r === 'upp') { alla(r2i, q.x, q.y - 1, d + 3); alla(r2i, q.x + 1, q.y - 1, d + 3); } else alla(r2i, q.x - 1, q.y + 1, d + 3); } } });
  } }
  return D;
}

const BOSSLIV = e => e.lage === 'bort' ? 0 : e.t === 'manna' ? [0, 1, 3, 7][e.d.st || 3] : e.liv;
function varde(W, D) {
  const p = W.p, R = W.R, px = p.x + p.w / 2, py = p.y + p.h - 4;
  if (W.boss === 1) {
    let liv = 0, n = 1e9;
    for (const e of R.ents) if (['havre', 'manna', 'rag', 'greve'].includes(e.t)) { liv += BOSSLIV(e); const s = e.t === 'rag' && e.lage !== 'yr' ? 90 : 0; n = Math.min(n, Math.abs(px - e.x - e.w / 2) * .5 + Math.abs(p.y + p.h - e.y + 10) * .6 + (e.skydd > 0 ? 40 : 0) + s); }
    return -1000 + liv * 60 + (n > 1e8 ? 0 : n * .1);
  }
  if (W.boss === 2) { const s = R.ents.find(e => e.t === 'skatt'); return -5000 + (s ? Math.abs(s.x - p.x) / 16 : 0); }
  const cx = Math.max(0, Math.min(R.b - 1, Math.floor(px / RUTA))), cy = Math.max(0, Math.min(R.h - 1, Math.floor(py / RUTA)));
  const d = D[W.ri], kvar = p.mark ? NB : p.vy < 0 ? Math.min(NB - 1, Math.floor(p.vy * p.vy / (p.hoppar || p.sim ? .29 : .74) / 16 + .6)) : 0;
  const las = (x, y) => { if (x < 0 || x >= R.b || y >= R.h) return 1e6; if (y < 0) y = 0; let m = 1e6; for (let b = 0; b < NB; b++) { const q = d[(y * R.b + x) * NB + b]; if (q < m && (b <= kvar || p.mark || p.sim)) m = q; } return m; };
  let v = las(cx, cy); if (v > 1e5) v = Math.min(las(cx, cy + 1), las(cx, cy - 1), las(Math.floor((p.x + 1) / RUTA), cy), las(Math.floor((p.x + p.w - 1) / RUTA), cy));
  if (v > 1e5) for (let k = 1; k < 6 && v > 1e5; k++) v = Math.min(las(cx, cy + k), las(cx - k, cy), las(cx + k, cy)) + k * 2; if (v > 1e5) v = 900;
  const nx = las(cx + 1, cy), vx = las(cx - 1, cy), f = px / RUTA - cx - .5; if (nx < 1e5 && vx < 1e5) v += Math.max(-.6, Math.min(.6, f * (nx - vx) / 2));
  // i luften utan något under fötterna: farligt läge, räkna ner det lite
  if (!p.mark && !p.sim) {
    let under = false; const fy = Math.max(0, Math.floor((p.y + p.h) / RUTA));
    for (let y = fy; y < R.h && !under; y++) { const t = R.rutor[y * R.b + cx]; if (FAST[t]) under = true; else if (t === T.GROT) break; }
    for (const q of R.plat) if (!under && px > q.x - 6 && px < q.x + q.w + 6 && q.y > p.y) under = true;
    if (!under) v += 3 + Math.max(0, p.vy) * .8 + Math.max(0, py / RUTA - R.h + 5);
  }
  return v - Math.abs(p.vx) * .12 - (p.mark ? .25 : 0);
}

export function sok(id, o = {}) {
  const bana = BANOR[id], D = avstand(bana, o.mal), bredd = o.bredd || 160, L = o.langd || 7;
  let W0 = skapaVarld(bana, { tyst: true, ...o.val });
  let lag = [{ W: W0, v: 0, vag: null }], bast = 1e9, t0 = Date.now(), sedan = 0, fram = 0;
  const klart = W => o.mal ? (bana.rum[W.ri].namn === o.mal.rum && Math.abs(W.p.x / 16 - o.mal.x) < 2.5 && Math.abs(W.p.y / 16 - o.mal.y) < 3) : W.slut && W.slut.typ === 'klar';
  for (let n = 0; n < (o.max || 3000); n++) {
    const nya = new Map();
    for (const S of lag) {
      const ner = S.W.R.d.ror.some(q => q.till && q.r === 'upp' && Math.abs(q.x * 16 + 16 - S.W.p.x - 6) < 20 && Math.abs(S.W.p.y + S.W.p.h - q.y * 16) < 2);
      for (let k = 0; k < VAL.length; k++) {
        const val = VAL[k]; if (val.ner && !ner) continue;
        const W = klona(S.W), inp = { ...val };
        const nytt = val.hopp && W.p.fh && (W.p.mark || W.p.sim);
        let n1 = 0; for (let i = 0; i < L; i++) { inp.hopp = nytt && i === 0 ? 0 : val.hopp; steg(W, inp); n1++; if (W.slut || W.p.lage === 'dod') break; }
        let extra = 0; while (!W.slut && W.p.lage !== 'spel' && W.p.lage !== 'dod' && extra < 900) { steg(W, ING); extra++; }
        if (W.p.lage === 'dod' || (W.slut && W.slut.typ !== 'klar')) continue;
        const vag = { fore: S.vag, k, nytt, extra, L: n1 };
        if (klart(W)) return { ok: true, tid: W.f, W, vag, ms: Date.now() - t0, kvar: W.tid };
        const v = varde(W, D) + (o.straff && W.p.stor === 0 ? 0 : 0);
        const p = W.p, ny = W.ri + ':' + (p.x >> 3) + ':' + (p.y >> 3) + ':' + Math.round(p.vy / 2) + ':' + Math.round(p.vx) + ':' + (p.mark ? 1 : 0) + (p.stor);
        const g = nya.get(ny); if (!g || v < g.v) nya.set(ny, { W, v, vag });
      }
    }
    let l = [...nya.values()]; if (!l.length) return { ok: false, varfor: 'alla dog', bast, fram, ms: Date.now() - t0 };
    l.sort((a, b) => a.v - b.v);
    // de bästa, plus några spridda längre bak så att den vågar vänta och backa
    const b2 = l.slice(0, bredd), hinkar = new Set();
    for (let i = bredd; i < l.length && b2.length < bredd * 1.6; i++) { const p = l[i].W.p, h = l[i].W.ri + ':' + (p.x >> 5) + ':' + (p.y >> 5) + ':' + p.mark; if (!hinkar.has(h)) { hinkar.add(h); b2.push(l[i]); } }
    lag = b2;
    if (lag[0].v < bast - .3) { bast = lag[0].v; sedan = 0; fram = lag[0].W.p.x / 16; } else if (++sedan > (o.tal || 160)) return { ok: false, varfor: 'fastnade', bast, fram, rum: lag[0].W.R.d.namn, y: lag[0].W.p.y / 16, liv: lag[0].W.R.ents.filter(e => e.liv > 1).map(e => e.liv), ms: Date.now() - t0 };
  }
  return { ok: false, varfor: 'tiden', bast, fram, ms: Date.now() - t0 };
}

// gör om sökvägen till en lista med knapptryckningar, en per bildruta
export function inmatning(r) {
  const l = []; let v = r.vag; const st = []; while (v) { st.push(v); v = v.fore; } st.reverse();
  for (const { k, nytt, extra, L } of st) { for (let i = 0; i < L; i++) l.push(k * 2 + (nytt && i === 0 ? 1 : 0)); for (let i = 0; i < extra; i++) l.push(-1); } return l;
}
export { VAL, varde, ING };
if (process.argv[1].endsWith('robot.js')) {
  const val = process.argv.slice(2).filter(a => /^\d-\d$/.test(a)), kor = val.length ? val : ORDNING; let fel = 0;
  for (const id of kor) {
    const r = sok(id, { bredd: +(process.env.BREDD || 160) }); if (!r.ok) fel++;
    console.log(id.padEnd(4), BANOR[id].namn.padEnd(22), r.ok ? `klarad på ${(r.tid / 60).toFixed(0)} s, ${r.W.bar} bär, stor=${r.W.p.stor}` : `EJ KLARAD (${r.varfor}) vid x=${r.fram?.toFixed(1)} y=${r.y?.toFixed?.(1)} rum=${r.rum} liv=${r.liv}`, `(sökte ${(r.ms / 1000).toFixed(0)} s)`);
  }
  process.exit(fel ? 1 : 0);
}
