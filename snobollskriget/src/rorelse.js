/* Rörelsestyrning med kameran. Två delar som inte vet något om spelet:
   Kamera: startar kameran och ger kroppens leder för varje bild. Inget sparas och inget skickas från enheten.
   Gester: gör om lederna till { huk, sid, hander } och händelserna 'kast' och 'bada'.
   Det som kommer ut är små tal, så samma sak kan senare skickas mellan spelare i ett flerspelarläge. */
const klm = (x, a, b) => Math.max(a, Math.min(b, x));

export class Kamera {
  constructor(video, bas) { this.v = video; this.bas = new URL(bas, document.baseURI).href; this.pa = false; this.onKropp = () => {}; this.onFel = () => {}; }
  static finns() { return !!(navigator.mediaDevices?.getUserMedia && window.Worker && window.OffscreenCanvas && window.createImageBitmap); }
  async starta() {
    if (this.pa) return; const nr = this.nr = (this.nr || 0) + 1; const s = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 }, frameRate: { ideal: 30 } } });
    if (nr !== this.nr) { s.getTracks().forEach(t => t.stop()); return false; } this.s = s; this.v.srcObject = s; this.v.muted = true; this.v.playsInline = true; await this.v.play(); s.getVideoTracks()[0].onended = () => this.onFel('Kameran stängdes av.');
    if (!this.a) await new Promise((ok, fel) => { const a = new Worker(this.bas + 'arbetare.js'); a.onmessage = e => { const d = e.data; if (d.typ === 'klar') { this.a = a; ok(); } else if (d.typ === 'fel' && d.start) { a.terminate(); fel(Error(d.text)); } else this.svar(d); }; a.onerror = e => { e.preventDefault?.(); fel(Error(e.message || 'Rörelsekollen kunde inte laddas')); }; a.postMessage({ typ: 'start', bas: this.bas }); });
    if (nr !== this.nr) return false; this.pa = true; this.upptagen = false; this.senast = -1; this.t0 = Math.max(this.t0 || 0, performance.now()); this.slinga(nr); return true;
  }
  slinga(nr) {
    if (!this.pa || nr !== this.nr) return; const nu = performance.now(); if (this.upptagen && nu - this.skickad > 3000) this.upptagen = false;
    if (!this.upptagen && this.v.readyState >= 2 && this.v.currentTime !== this.senast) { this.senast = this.v.currentTime; this.upptagen = true; this.skickad = nu; createImageBitmap(this.v).then(b => { if (this.pa) this.a.postMessage({ typ: 'bild', bild: b, t: nu }, [b]); else b.close(); }).catch(() => { this.upptagen = false; }); }
    setTimeout(() => this.slinga(nr), 12);
  }
  svar(d) { this.upptagen = false; if (!this.pa) return; if (d.typ === 'kropp') { this.fel = 0; this.ms = performance.now() - d.t; const w = this.v.videoWidth || 4, h = this.v.videoHeight || 3; this.onKropp(d.kroppar[0] || null, d.t / 1000, w / h); } else if (++this.fel > 20) this.onFel(d.text); }
  stang() { this.nr = (this.nr || 0) + 1; this.pa = false; this.s?.getTracks().forEach(t => { t.onended = null; t.stop(); }); this.s = null; this.v.srcObject = null; }
}

/* Ledernas nummer i modellen */
const NASA = 0, AXEL = [11, 12], HAND = [15, 16];
export const BEN = [[11, 12], [11, 13], [13, 15], [12, 14], [14, 16], [11, 23], [12, 24], [23, 24]];
/** Alla mått räknas i axelbredder, så att det inte spelar någon roll hur stor man är eller hur långt bort man står. Bilden är spegelvänd: +x är spelarens höger. */
export class Gester {
  constructor() { this.val = 1; this.egen = 1; this.prova = false; this.svep = []; this.onKast = () => {}; this.onBada = () => {}; this.nolla(); }
  nolla() { this.byt = false; this.noll = null; this.prov = []; this.sedd = false; this.huk = false; this.djup = 0; this.sid = 0; this.badaT = 0; this.sistSedd = -9; this.h = [0, 1].map(i => ({ i, ser: false, x: 0, y: 0, sikte: 0, redo: false, redoT: 0, topp: 0, vila: 0, hist: [] })); }
  get klar() { return !!this.noll; }
  /** Övningen: medan den pågår räknas även försiktiga kast. Efteråt ställs gränsen in efter hur just den här spelaren kastar. */
  ova(pa) { if (pa) { this.prova = true; this.svep = []; return; } this.prova = false; const m = this.svep.map(s => s.max).sort((a, b) => a - b); if (m.length >= 2) this.egen = klm(m[0] * .5 / 3.6, .65, 1.3); }
  mata(l, t, asp) {
    const dt = klm(t - (this.t ?? t), 0, .2); this.t = t; const bra = i => l && l[i][2] > .5 && l[i][1] < 1.05, X = i => (1 - l[i][0]) * asp, Y = i => l[i][1];
    this.sedd = !!l && bra(NASA) && bra(AXEL[0]) && bra(AXEL[1]);
    if (!this.sedd) { if (this.djup > .3) this.huk = true; for (const h of this.h) h.ser = false; this.badaT = 0; this.prov = []; return; } // den som hukar sig ur bild räknas som hukad
    this.sistSedd = t; const mx = (X(11) + X(12)) / 2, my = (Y(11) + Y(12)) / 2, br = Math.hypot(X(11) - X(12), Y(11) - Y(12)), ny = Y(NASA);
    if (!this.noll) {
      this.prov.push([t, mx, my, br, ny]); this.prov = this.prov.filter(p => t - p[0] < 1.1); const sp = k => Math.max(...this.prov.map(p => p[k])) - Math.min(...this.prov.map(p => p[k])); this.still = klm((t - this.prov[0][0]) / 1, 0, 1); if (sp(1) > br * .35 || sp(2) > br * .25) { this.prov = this.prov.slice(-1); this.still = 0; }
      if (this.still >= 1 && this.prov.length > 3 && br > .06) { const med = k => this.prov.map(p => p[k]).sort((a, b) => a - b)[this.prov.length >> 1]; this.noll = { x: med(1), y: med(2), br: med(3), ny: med(4) }; } else return;
    }
    // Modellen kan tro att man står med ryggen mot kameran. Då byter vänster och höger plats, så sidan avgörs av bilden.
    const n = this.noll, s = n.br, ax = (X(12) - X(11)) / s; if (this.byt ? ax > .4 : ax < -.4) { this.byt = !this.byt; this.h.forEach(h => { h.hist = []; h.uppT = 0; }); } const smal = Math.abs(ax) < .22; this.djup = Math.max((my - n.y) / s, (ny - n.ny) / s * .85); if (!this.huk && this.djup > .5) this.huk = true; else if (this.huk && this.djup < .3) this.huk = false;
    const K = this.prova ? .65 : this.egen * this.val, sid = (mx - n.x) / s; this.sid += (sid - this.sid) * Math.min(1, dt * 12);
    // nollan följer långsamt med om man flyttar sig lite
    if (Math.abs(this.djup) < .22) { const k = dt * .25; n.y += (my - n.y) * k; n.ny += (ny - n.ny) * k; n.br += (Math.max(br, n.br * .85) - n.br) * k * .5; } else if (this.djup < -.22) { n.y += (my - n.y) * dt * 1.5; n.ny += (ny - n.ny) * dt * 1.5; } if (Math.abs(sid) < .5) n.x += (mx - n.x) * dt * .06;
    for (const h of this.h) {
      const e = this.byt ? 1 - h.i : h.i, w = HAND[e], sida = h.i ? 1 : -1, ser = l[w][2] > .35 && l[w][1] < 1.1; h.ser = ser; if (!ser) { if (t - h.redoT > .5) h.redo = false; continue; }
      const x = (X(w) - mx) / s, y = (my - Y(w)) / s; const fo = h.hist[h.hist.length - 1]; if (fo && Math.hypot(x - fo[1], y - fo[2]) > Math.max(1.5, 32 * (t - fo[0]))) h.hist = []; h.x = x; h.y = y; h.hist.push([t, x, y]); while (h.hist.length > 2 && t - h.hist[0][0] > .30) h.hist.shift();
      if (h.las && y < 0) h.las = false; const uppe = y > .12 && !this.huk && !h.las; if (uppe) { if (!h.uppT) h.uppT = t; if (t - h.uppT > .07 && t > h.vila) { h.redo = true; h.redoT = t; } } else h.uppT = 0;
      const f = h.hist.find(q => t - q[0] <= .13) || h.hist[0], d = Math.max(.02, t - f[0]), vx = (x - f[1]) / d, vy = (y - f[2]) / d, fart = Math.hypot(vx, vy); h.fart = fart; for (const q of this.svep) if (q.hand === h.i && t - q.t < .2) q.max = Math.max(q.max, fart);
      // siktet följer den lyfta handen, men fryser när kastet börjar
      if (h.redo && fart < 2.6 * Math.min(1, K)) h.sikte += (klm((x - sida * .75) / .95, -1, 1) - h.sikte) * Math.min(1, dt * 10); h.topp = Math.max(y, h.topp - dt * 1.2);
      if (h.redo && !smal && t - h.redoT < .45 && d > .03 && h.topp - y > .32 && (vy < -3.6 * K || (vy < -1.2 && fart > 5 * K))) { h.redo = false; h.uppT = 0; h.vila = t + .28; h.topp = y; if (this.prova) this.svep.push({ hand: h.i, t, max: fart }); this.onKast({ x: h.sikte, hand: h.i, fart }); }
      if (h.redo && t - h.redoT > .5) h.redo = false;
    }
    const upp = this.h.every(h => h.ser && h.y > .55); this.badaT = upp ? this.badaT + dt : 0; if (this.badaT > 1) { this.badaT = -1.5; this.h.forEach(h => { h.redo = false; h.las = true; }); this.onBada(); }
  }
  /** Den hand som siktar just nu */
  get sikte() { const r = this.h.filter(h => h.redo).sort((a, b) => b.y - a.y)[0]; return r ? r.sikte : null; }
}
/** Ritar kameran och lederna i en liten ruta, spegelvänt */
export function ritaKropp(c, v, l, video = true) {
  const g = c.getContext('2d'), b = c.width, h = c.height, a = (v.videoWidth || 4) / (v.videoHeight || 3), k = Math.max(b / a, h), bb = k * a, x0 = (b - bb) / 2, y0 = (h - k) / 2; g.clearRect(0, 0, b, h); g.save(); g.translate(b, 0); g.scale(-1, 1); if (video && v.readyState >= 2) g.drawImage(v, x0, y0, bb, k); if (l) { const P = i => [x0 + l[i][0] * bb, y0 + l[i][1] * k]; g.lineCap = 'round'; g.lineWidth = Math.max(3, b / 70); g.strokeStyle = '#ffc071'; for (const [p, q] of BEN) if (l[p][2] > .4 && l[q][2] > .4) { g.beginPath(); g.moveTo(...P(p)); g.lineTo(...P(q)); g.stroke(); } g.fillStyle = '#fff'; for (const i of [NASA, ...HAND]) if (l[i][2] > .35) { g.beginPath(); g.arc(...P(i), g.lineWidth * (i ? 1.8 : 1.3), 0, 7); g.fill(); } } g.restore();
}
