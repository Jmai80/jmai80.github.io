// Reglerna, helt utan grafik. Körs även av test/provspela.js.
export const D = .66, DH = 1.0, Y0 = 1.3, Y1 = 9.9, GLIPA = .05;
export const radie = y => 3.7 * (1 - (y - .9) / 11);
const klamp = (v, a, b) => Math.max(a, Math.min(b, v));

export function slump(fro){
  return () => { fro |= 0; fro = fro + 1831565813 | 0; let e = Math.imul(fro ^ fro >>> 15, 1 | fro); e = e + Math.imul(e ^ e >>> 7, 61 | e) ^ e; return ((e ^ e >>> 14) >>> 0) / 4294967296; };
}

// Spiralen runt granen: sträcka s -> vinkel och höjd
export class Stig {
  constructor(varv, start){
    this.varv = varv; this.start = start; const N = this.N = 900; this.t = new Float64Array(N + 1);
    let fore = null;
    for (let i = 0; i <= N; i++){
      const p = this.vid(i / N); if (fore) this.t[i] = this.t[i-1] + Math.hypot(p.x - fore.x, p.y - fore.y, p.z - fore.z); fore = p;
    }
    this.L = this.t[N];
  }
  vid(u){ const y = Y0 + (Y1 - Y0) * u, v = this.start + u * this.varv * Math.PI * 2, r = radie(y) + .14; return { x:r * Math.sin(v), y, z:r * Math.cos(v), v, r }; }
  punkt(s){
    s = klamp(s, 0, this.L); let a = 0, b = this.N;
    while (b - a > 1){ const m = a + b >> 1; if (this.t[m] <= s) a = m; else b = m; }
    return this.vid((a + (s - this.t[a]) / (this.t[b] - this.t[a] || 1)) / this.N);
  }
}

export class Sim {
  constructor(bana, fro = Math.random() * 1e9){
    this.b = bana; this.r = slump(fro); this.tid = 0; this.poang = 0; this.id = 1; this.handelser = [];
    this.frys = 0; this.back = 0; this.slut = null; this.bastaKedja = 0; this.topp = 0;
    this.kast = []; this.vila = 0; this.halt = false;
    this.given = bana.ovning ? [...bana.ovning.hand] : [];                                     // bestämda kulor i övningen
    this.katt = { l:'borta', t:bana.katt ? 9 : Infinity, sida:1, x:9 };
    this.paket = null; this.paketTid = bana.paket ? 6 : Infinity;
    this.ormar = [];
    for (let k = 0; k < (bana.dubbel ? 2 : 1); k++){
      const stig = new Stig(bana.varv, k * Math.PI + .4);
      this.ormar.push({ k, stig, kulor:[{ id:this.id++, s:.2, d:DH, huvud:1 }], ko:bana.ovning ? bana.ovning.rad.map(f => ({ f, is:0 })) : this.kulrad(bana.antal), kedja:0, broms:0, intro:1 });
    }
    this.nu = this.nyKula(); this.nasta = this.nyKula();
  }
  kulrad(n){
    const ut = []; let f = -1, rad = 0;
    for (let i = 0; i < n; i++){
      if (f < 0 || rad >= 2 || this.r() > this.b.par){ let g; do g = this.r() * this.b.farger | 0; while (g === f); f = g; rad = 1; } else rad++;
      ut.push({ f, is:i > 3 && this.r() < this.b.is ? 1 : 0 });
    }
    return ut;
  }
  farger(){ const s = new Set(); for (const o of this.ormar){ for (const k of o.kulor) if (!k.huvud) s.add(k.f); if (s.size < 2) for (const k of o.ko.slice(0, 8)) s.add(k.f); } return [...s]; }
  nyKula(){
    if (this.given.length) return { f:this.given.shift() };
    // På telefon kommer oftare en kula som passar någonstans
    if (this.b.snall && this.r() < this.b.snall * 1.4){ const F = [...new Set(this.ormar.flatMap(o => o.kulor.slice(2).filter((k, i) => { const q = o.kulor[i+1]; return !k.huvud && !q.huvud && k.f === q.f && !k.is && !q.is; }).map(k => k.f)))]; if (F.length) return { f:F[this.r() * F.length | 0] }; }
    const f = this.farger(); return { f:f.length ? f[this.r() * f.length | 0] : 0 }; }
  byt(){ [this.nu, this.nasta] = [this.nasta, this.nu]; }
  // Ställen där kulan passar: minst två lika i rad, utan lucka och utan is. Med minst = 1 räknas även ensamma kulor.
  par(kula, minst = 2){
    const ut = []; if (!kula || kula.sort === 'bomb') return ut;
    for (const o of this.ormar){ if (o.besegrad) continue; const K = o.kulor, duger = k => !k.huvud && !k.is && !k.vax && k.s > .3;
      for (let i = 1; i < K.length; i++){ if (!duger(K[i]) || kula.sort !== 'joker' && K[i].f !== kula.f) continue;
        let e = i; while (e + 1 < K.length && duger(K[e+1]) && K[e+1].f === K[i].f && K[e].s - K[e+1].s - (K[e].d + K[e+1].d) / 2 < GLIPA * 2) e++;
        if (e - i + 1 >= minst) ut.push({ orm:o, kulor:K.slice(i, e + 1) }); i = e; } }
    return ut;
  }
  ut(typ, d = {}){ this.handelser.push({ typ, ...d }); }

  // mal: {orm, id, fram} | {paket:1} | {katt:1} | {punkt:{...}}
  kasta(mal){
    if (this.slut || this.vila > 0) return null;
    const k = { ...this.nu, mal, t:0, tid:.3, kid:this.id++ }; this.kast.push(k);
    this.nu = this.nasta; this.nasta = this.nyKula(); this.vila = .22; this.ut('kast', { kast:k }); return k;
  }
  steg(dt){
    if (this.slut) return;
    this.tid += dt; this.vila -= dt; this.frys = Math.max(0, this.frys - dt); this.back = Math.max(0, this.back - dt);
    for (const o of this.ormar) this.stegOrm(o, dt);
    for (const k of this.kast) if ((k.t += dt) >= k.tid) this.landa(k);
    this.kast = this.kast.filter(k => k.t < k.tid);
    this.stegKatt(dt); this.stegPaket(dt);
    // Färger som inte längre finns på ormen byts ut
    const f = this.farger();
    if (f.length && !this.halt) for (const n of ['nu', 'nasta']) if (!this[n].sort && !f.includes(this[n].f)) this[n] = this.nyKula();
    for (const o of this.ormar){
      const u = o.kulor[0].s / o.stig.L; this.topp = Math.max(this.topp, u);
      if (u >= 1){ this.slut = 'forlust'; this.ut('forlust', { orm:o }); return; }
    }
    for (const o of this.ormar) if (!o.besegrad && !o.ko.length && o.kulor.length === 1){ o.besegrad = 1; this.poang += 200; this.ut('besegrad', { orm:o }); }
    if (this.ormar.every(o => o.besegrad)){ this.slut = 'vinst'; this.ut('vinst'); }
  }
  get stjarnor(){ return this.topp < .55 ? 3 : this.topp < .78 ? 2 : 1; }

  stegOrm(o, dt){
    if (o.besegrad) return;
    const K = o.kulor, sp = (a, b) => (a.d + b.d) / 2, L = o.stig.L;
    for (const k of K) if (k.vax){ k.d = Math.min(D, k.d + D * dt / .14); if (k.d >= D){ k.vax = 0; k.prova = 1; } }
    o.broms = Math.max(0, o.broms - dt);
    // fart
    if (K[0].s > L * (this.b.dubbel ? .2 : .26)) o.intro = 0;
    let v = this.b.fart; const svans = K[K.length - 1];
    let fram = K.length - 1; while (fram > 0 && K[fram-1].s - K[fram].s - sp(K[fram-1], K[fram]) < GLIPA) fram--;   // främst i svansdelen
    if (o.intro) v = 6; else if (fram > 0 && K[fram].s < 5) v = 4.5; else if (K[0].s > L * .8 && fram === 0) v *= .62;
    if (this.halt && !o.intro) v = fram > 0 ? 5 : 0;                                            // övningen: ormen väntar, men luckor går ihop
    if (o.broms > 0 || this.frys > 0) v = 0;
    if (this.back > 0){ if (K[0].s > 4) for (const k of K) k.s -= 2.4 * dt; }
    else if (!svans.huvud || o.ko.length) svans.s += v * dt;
    // nya kulor ur paketet
    while (o.ko.length && K[K.length-1].s > 0){ const t = K[K.length-1], n = o.ko.shift(); K.push({ id:this.id++, s:Math.min(t.s - (t.d + D) / 2, -.3), d:D, f:n.f, is:n.is }); }
    for (let i = K.length - 2; i >= 0; i--) K[i].s = Math.max(K[i].s, K[i+1].s + sp(K[i], K[i+1]));
    // lika färger dras ihop över en lucka
    for (let i = 0; i < K.length - 1; i++){
      const a = K[i], b = K[i+1], lucka = a.s - b.s - sp(a, b);
      if (a.huvud || a.f !== b.f || a.is || b.is || lucka <= GLIPA){ a.mv = 0; continue; }
      a.mv = Math.min(11, (a.mv || 1) + 22 * dt); const m = Math.min(a.mv * dt, lucka);
      let j = i; while (j > 0 && K[j-1].s - K[j].s - sp(K[j-1], K[j]) < GLIPA) j--;
      for (let q = j; q <= i; q++) K[q].s -= m;
      if (lucka - m <= GLIPA){ a.mv = 0; o.broms = .45; this.ut('klack', { orm:o, s:a.s }); if (this.prova(o, a, true)) return; }
    }
    for (const k of K) if (k.prova){ k.prova = 0; if (this.prova(o, k, false)) return; }
  }
  // Smäller gruppen runt kulan om den är minst tre
  prova(o, kula, kedja){
    const K = o.kulor, i = K.indexOf(kula); if (i < 0 || kula.is) return false;
    const hop = (a, b) => K[a].s - K[b].s - (K[a].d + K[b].d) / 2 < GLIPA * 2, ok = q => !K[q].huvud && K[q].f === kula.f && !K[q].is;
    let a = i, b = i; while (a > 0 && ok(a-1) && hop(a-1, a)) a--; while (b < K.length - 1 && ok(b+1) && hop(b, b+1)) b++;
    if (b - a < 2) return false;
    o.kedja = kedja ? o.kedja + 1 : 1; this.ta(o, a, b, o.kedja); return true;
  }
  ta(o, a, b, kedja, small){
    const K = o.kulor, bort = K.slice(a, b + 1), n = bort.length, p = (n * 10 + Math.max(0, n - 3) * 10) * kedja;
    for (const g of [K[a-1], K[b+1]]) if (g && g.is){ g.is = 0; this.ut('tina', { orm:o, s:g.s }); }
    K.splice(a, n); this.poang += p; this.bastaKedja = Math.max(this.bastaKedja, kedja);
    this.ut('small', { orm:o, kulor:bort, kedja, poang:p, bomb:small });
  }
  landa(k){
    const m = k.mal;
    if (m.paket){ if (this.paket && this.paket.id === m.id) this.oppna(); return; }
    if (m.katt){ if (['smyger','laddar'].includes(this.katt.l)){ this.katt.l = 'leker'; this.katt.t = 2.2; this.poang += 50; this.ut('lek'); } return; }
    const o = m.orm; if (!o || o.besegrad) return this.ut('miss', { kast:k });
    let i = o.kulor.findIndex(q => q.id === m.id), fram = m.fram;
    if (i < 0){ let b = 1.1; o.kulor.forEach((q, j) => { const a = Math.abs(q.s - m.s); if (a < b){ b = a; i = j; fram = m.s > q.s; } }); }
    if (i < 0) return this.ut('miss', { kast:k });
    const g = o.kulor[i]; if (g.huvud) fram = false;
    if (k.sort === 'bomb') return this.bomb(o, g.s);
    const j = fram ? i : i + 1, ny = { id:this.id++, s:g.s + (fram ? 1 : -1) * g.d / 2, d:.02, f:k.f, vax:1 };
    if (k.sort === 'joker'){
      // regnbågskulan tar färgen från den största gruppen intill
      const rad = (q, steg) => { let n = 0; const f = o.kulor[q] && o.kulor[q].f; if (f == null) return 0; while (o.kulor[q] && o.kulor[q].f === f){ n++; q += steg; } return n; };
      const x = rad(j - 1, -1), y = rad(j, 1); ny.f = x >= y && x ? o.kulor[j-1].f : y ? o.kulor[j].f : 0;
    }
    for (const q of [o.kulor[j-1], o.kulor[j]]) if (q && q.is){ q.is = 0; this.ut('tina', { orm:o, s:q.s }); }
    o.kulor.splice(j, 0, ny); this.ut('fast', { orm:o, s:ny.s });
  }
  bomb(o, s){
    const c = o.stig.punkt(s); this.ut('bomb', { p:c });
    for (const q of this.ormar) for (let i = q.kulor.length - 1; i > 0; i--){
      const p = q.stig.punkt(q.kulor[i].s); if (q.kulor[i].s < 0 || Math.hypot(p.x - c.x, p.y - c.y, p.z - c.z) > 1.75) continue;
      let a = i; while (a > 1){ const w = q.stig.punkt(q.kulor[a-1].s); if (Math.hypot(w.x - c.x, w.y - c.y, w.z - c.z) > 1.75) break; a--; }
      this.ta(q, a, i, 1, true); i = a;
    }
  }
  oppna(){
    const val = ['frys','back','joker','bomb'], vad = val[this.r() * 4 | 0]; this.ut('oppna', { vad, paket:this.paket }); this.poang += 30;
    this.paket = null; this.paketTid = this.b.paket + this.r() * 5;
    if (vad === 'frys') this.frys = 6; if (vad === 'back') this.back = 2.6;
    if (vad === 'joker' || vad === 'bomb') this.nu = { f:this.nu.f, sort:vad };
  }
  stegPaket(dt){
    if (!this.paket){ if ((this.paketTid -= dt) < 0){ this.paket = { id:this.id++, x:(this.r() - .5) * 5, y:12.5, t:0 }; this.ut('paket'); } return; }
    const p = this.paket; p.t += dt; p.y -= 1.15 * dt; if (p.y < .4){ this.paket = null; this.paketTid = this.b.paket + this.r() * 5; }
  }
  stegKatt(dt){
    const k = this.katt; k.t -= dt;
    if (k.l === 'smyger') k.x = 3 + 6 * klamp(k.t / 2.4, 0, 1);
    if (k.l === 'springer' || k.l === 'leker' && k.t < 1.4) k.x += 7 * dt;
    if (k.t > 0) return;
    if (k.l === 'borta'){ k.l = 'smyger'; k.t = 2.4; k.sida = this.r() < .5 ? -1 : 1; this.ut('katt'); }
    else if (k.l === 'smyger'){ k.l = 'laddar'; k.t = 2.4; }
    else if (k.l === 'laddar'){ k.l = 'hoppar'; k.t = .5; }
    else if (k.l === 'hoppar'){ k.l = 'springer'; k.t = 1.4; this.ut('tass', { sida:k.sida }); }
    else { k.l = 'borta'; k.t = this.b.katt * (.8 + this.r() * .4); k.x = 9; }
  }
}
