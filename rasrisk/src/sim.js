/* Rasrisk: reglerna. Meter, y uppåt, marken på 0. Samma laddningar ger alltid samma ras. */
import RAPIER from '@dimforge/rapier2d-deterministic-compat';
export const start = () => RAPIER.init();
export const FORDR = [0, .4, .8, 1.4], DT = 1 / 120, MAXTID = 15;
//          täthet, draghållfasthet i fogen, kraft som spräcker
export const MAT = { betong: [2.2, 760, 300], tegel: [1.7, 420, 230], tra: [.6, 380, 150], stal: [3.2, 6000, Infinity], tank: [.9, 2500, Infinity] };
const slump = f => () => { f |= 0; f = f + 0x6D2B79F5 | 0; let t = Math.imul(f ^ f >>> 15, 1 | f); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export class Ras {
  constructor(bana) {
    this.bana = bana; this.v = new RAPIER.World({ x: 0, y: -9.81 }); this.v.timestep = DT; this.v.numSolverIterations = 10; this.ko = new RAPIER.EventQueue(true); this.r = slump(bana.fro || 7); this.t = 0; this.bitar = []; this.leder = []; this.haft = new Map(); this.handelser = []; this.skydd = []; this.tand = null; this.laddat = []; this.still = 0; this.resultat = null;
    this.mark = this.v.createRigidBody(RAPIER.RigidBodyDesc.fixed()); this.v.createCollider(RAPIER.ColliderDesc.cuboid(60, 2).setTranslation(0, -2).setFriction(.9), this.mark);
    for (const e of bana.delar) this.bit(e); this.foga();
    for (const l of bana.losore || []) this.bit({ ...l, los: true, mat: 'tra' });
    for (const s of bana.skydd) { const b = this.v.createRigidBody(RAPIER.RigidBodyDesc.fixed().setTranslation(s.x, 0)), c = this.v.createCollider(RAPIER.ColliderDesc.cuboid(s.w / 2, s.h / 2).setTranslation(0, s.h / 2).setActiveEvents(RAPIER.ActiveEvents.CONTACT_FORCE_EVENTS).setContactForceEventThreshold(s.tal || 130), b); const o = { ...s, hel: true, b }; this.skydd.push(o); this.haft.set(c.handle, { skydd: o }); }
  }
  bit(e, hast) {
    const [tat, , kraft] = MAT[e.mat], d = RAPIER.RigidBodyDesc.dynamic().setTranslation(e.x, e.y).setRotation(e.a || 0).setAngularDamping(.15).setLinearDamping(.02); if (hast) d.setLinvel(hast.x, hast.y).setAngvel(hast.w || 0);
    const b = this.v.createRigidBody(d); let cd = RAPIER.ColliderDesc.cuboid(e.w / 2, e.h / 2); cd.setDensity(e.los ? .25 : e.smula ? tat * .4 : tat).setFriction(.85).setRestitution(0).setActiveEvents(RAPIER.ActiveEvents.CONTACT_FORCE_EVENTS).setContactForceEventThreshold(e.los ? 60 : Math.min(kraft, 400)); const c = this.v.createCollider(cd, b), o = { ...e, b, c, w0: e.w0 ?? e.w, h0: e.h0 ?? e.h, fro: e.fro ?? (this.bitar.length * 7 % 23 + 1), id: e.id ?? null, u: e.u || 0, up: e.up || 0 }; this.bitar.push(o); this.haft.set(c.handle, o); return o;
  }
  /** Allt som rör vid vartannat från början sitter ihop */
  foga() {
    const B = this.bitar, g = .03; for (let i = 0; i < B.length; i++) { const a = B[i]; if (a.y - a.h / 2 < g) this.led(a, null, a.x, 0, a.w, 1);
      for (let j = i + 1; j < B.length; j++) { const b = B[j], x0 = Math.max(a.x - a.w / 2, b.x - b.w / 2), x1 = Math.min(a.x + a.w / 2, b.x + b.w / 2), y0 = Math.max(a.y - a.h / 2, b.y - b.h / 2), y1 = Math.min(a.y + a.h / 2, b.y + b.h / 2); if (x1 - x0 > -g && y1 - y0 > -g && (x1 - x0 > .1 || y1 - y0 > .1)) this.led(a, b, (x0 + x1) / 2, (y0 + y1) / 2, Math.max(x1 - x0, y1 - y0), x1 - x0 > y1 - y0 ? 1 : 0); } }
  }
  led(a, b, x, y, c, vag) { const pa = { x: x - a.x, y: y - a.y }, pb = b ? { x: x - b.x, y: y - b.y } : { x, y }, j = this.v.createImpulseJoint(RAPIER.JointData.fixed(pa, 0, pb, 0), a.b, b ? b.b : this.mark, true); j.setContactsEnabled(false); this.leder.push({ j, a, b, pa, pb, c, vag, s: Math.min(MAT[a.mat][1], MAT[b ? b.mat : a.mat][1]) }); }
  spranger(laddningar) { this.laddat = laddningar.map(l => ({ ...l, tid: FORDR[l.f] })); this.tand = 0; }
  ta(o) { const i = this.bitar.indexOf(o); if (i < 0) return; this.bitar.splice(i, 1); this.haft.delete(o.c.handle); this.leder = this.leder.filter(l => l.a !== o && l.b !== o); this.v.removeRigidBody(o.b); }
  small(l) {
    const o = this.bitar.find(b => b.id === l.id); if (!o) return; const p = o.b.translation(), a = o.b.rotation(), C = { x: p.x, y: p.y }, v0 = o.b.linvel(); this.handelser.push({ typ: 'small', x: p.x, y: p.y }); if (o.rum) this.handelser.push({ typ: 'rum', o, x: p.x, y: p.y, a: o.b.rotation() }); this.ta(o);
    const lang = Math.max(o.w, o.h), vag = o.w > o.h, tj = Math.min(o.w, o.h);
    if (vag && lang > 2) for (const s of [-1, 1]) { const w = (lang - 1) / 2, d = s * (lang / 2 - w / 2); this.bit({ ...o, id: null, rum: null, trasig: true, x: C.x + Math.cos(a) * d, y: C.y + Math.sin(a) * d, a, w, u: o.u + d }, { ...v0, w: s * .5 }); }
    else { const n = Math.min(4, Math.max(2, Math.round(lang / .7))); for (let i = 0; i < n; i++) { const d = (i + .5) / n * lang - lang / 2, k = .62; this.bit({ ...o, id: null, rum: null, smula: true, x: C.x + (vag ? Math.cos(a) : -Math.sin(a)) * d, y: C.y + (vag ? Math.sin(a) : Math.cos(a)) * d, a: a + this.r(), w: tj * k, h: lang / n * k }, { x: v0.x + (this.r() - .5) * 4, y: v0.y + this.r() * 2, w: (this.r() - .5) * 12 }); } }
    for (const b of this.bitar) { const q = b.b.translation(), dx = q.x - C.x, dy = q.y - C.y, d = Math.hypot(dx, dy), R = 2.4; if (d < R && d > .01) { const k = 2.6 * (1 - d / R) * b.b.mass(); b.b.applyImpulse({ x: dx / d * k, y: dy / d * k }, true); } }
  }
  sprack(o, kraft) {
    const lang = Math.max(o.w, o.h); if (lang < 1.15 || this.bitar.length > 170 || o.smula || o.los) return; const vag = o.w >= o.h, p = o.b.translation(), a = o.b.rotation(), v = o.b.linvel(), w = o.b.angvel(), k = .38 + this.r() * .24, del = [k, 1 - k]; let s = -lang / 2; const x0 = { x: p.x, y: p.y }; this.handelser.push({ typ: 'sprack', x: p.x, y: p.y, k: kraft }); if (o.rum) this.handelser.push({ typ: 'rum', o, x: p.x, y: p.y, a }); this.ta(o);
    for (const q of del) { const l = lang * q - .012, d = s + lang * q / 2; s += lang * q; const ux = vag ? Math.cos(a) : -Math.sin(a), uy = vag ? Math.sin(a) : Math.cos(a); this.bit({ ...o, id: o.id && q === Math.max(...del) ? o.id : null, rum: null, trasig: true, x: x0.x + ux * d, y: x0.y + uy * d, a, w: vag ? l : o.w, h: vag ? o.h : l, u: o.u + (vag ? d : 0), up: o.up + (vag ? 0 : d) }, { x: v.x - w * uy * d, y: v.y + w * ux * d, w }); }
  }
  steg() {
    this.v.step(this.ko); this.t += DT; const spr = new Map();
    this.ko.drainContactForceEvents(e => { const a = this.haft.get(e.collider1()), b = this.haft.get(e.collider2()), f = e.totalForceMagnitude(); for (const [x, y] of [[a, b], [b, a]]) { if (!x) continue; if (x.skydd) { if (x.skydd.hel && !y?.smula && f > (x.skydd.tal || 130)) { x.skydd.hel = false; this.handelser.push({ typ: 'kross', s: x.skydd }); } } else if (this.tand !== null && f > MAT[x.mat][2] && !x.los) spr.set(x, f); } if (f > 260 && this.t > .2) { const o = a?.b && !a.skydd ? a : b; if (o?.b && !o.skydd) { const p = o.b.translation(); this.handelser.push({ typ: 'duns', x: p.x, y: p.y, k: Math.min(1, f / 2500) }); } } });
    for (const [o] of spr) { for (const l of this.leder.filter(l => l.a === o || l.b === o)) this.bryt(l); }
    for (const [o, f] of spr) { if (o.h > o.w && this.bitar.includes(o)) o.b.applyTorqueImpulse((this.r() - .5) * 5 * o.b.principalInertia(), true); if (f > MAT[o.mat][2] * 1.25) this.sprack(o, f); }
    if (this.tand !== null) for (const o of this.bitar) if (o.rum && (Math.abs(o.b.rotation()) > .2 || spr.has(o) || Math.abs(o.b.translation().y - o.y) > o.rum.h * .75)) { const q = o.b.translation(); this.handelser.push({ typ: 'rum', o: { ...o }, x: q.x, y: q.y, a: o.b.rotation() }); o.rum = null; }
    if (this.tand !== null && (this.n = (this.n || 0) + 1) % 6 === 0) this.barning();
    if (this.tand !== null && !this.resultat) {
      this.tand += DT; for (const l of this.laddat) if (!l.klar && this.tand >= l.tid) { l.klar = true; this.small(l); }
      if (this.laddat.every(l => l.klar)) { let m = 0; for (const b of this.bitar) { const v = b.b.linvel(); m = Math.max(m, Math.hypot(v.x, v.y) + Math.abs(b.b.angvel()) * .3); } this.still = m < .22 ? this.still + DT : 0; if (this.still > .7 || this.tand > MAXTID) this.doma(); }
    }
  }
  bryt(l) { const i = this.leder.indexOf(l); if (i < 0) return; this.leder.splice(i, 1); this.v.removeImpulseJoint(l.j, true); const p = l.a.b.translation(); this.handelser.push({ typ: 'brott', x: p.x, y: p.y }); }
  /** Räknar ut lasten i varje fog som hänger ihop med marken och bryter dem som bär för mycket. Ger högsta utnyttjandet. */
  barning(bryt = true) {
    const gr = new Map(); for (const l of this.leder) { (gr.get(l.a) || gr.set(l.a, []).get(l.a)).push(l); if (l.b) (gr.get(l.b) || gr.set(l.b, []).get(l.b)).push(l); }
    const nr = new Map(), ko = []; for (const l of this.leder) if (!l.b && !nr.has(l.a)) { nr.set(l.a, nr.size); ko.push(l.a); } while (ko.length) for (const l of gr.get(ko.pop())) for (const o of [l.a, l.b]) if (o && !nr.has(o)) { nr.set(o, nr.size); ko.push(o); }
    const n = nr.size * 3; if (!n) return 0; const K = Array.from({ length: n }, () => new Float64Array(n)), F = new Float64Array(n); for (const [o, i] of nr) F[i * 3 + 1] = -9.81 * o.b.mass();
    const L = []; for (const l of this.leder) if (nr.has(l.a)) {   // fogens fjädrar: längs, tvärs och vridning
      const p = l.a.b.translation(), a = l.a.b.rotation(), c = Math.cos(a), s = Math.sin(a), rx = c * l.pa.x - s * l.pa.y, ry = s * l.pa.x + c * l.pa.y, X = p.x + rx, Y = p.y + ry, E = 1e6, kn = E * l.c, kt = E * .4 * l.c, kv = E * l.c ** 3 / 12, nx = l.vag ? -s : c, ny = l.vag ? c : s, q = l.b?.b.translation(), sx = q ? X - q.x : 0, sy = q ? Y - q.y : 0, ia = nr.get(l.a) * 3, ib = l.b ? nr.get(l.b) * 3 : -1;
      const rad = (dx, dy, k) => { const g = [[ia, dx], [ia + 1, dy], [ia + 2, dy * rx - dx * ry]]; if (ib >= 0) g.push([ib, -dx], [ib + 1, -dy], [ib + 2, -(dy * sx - dx * sy)]); for (const [i, u] of g) for (const [j, v] of g) K[i][j] += k * u * v; return g; }; const N = rad(nx, ny, kn), V = rad(-ny, nx, kt), M = [[ia + 2, 1]]; if (ib >= 0) M.push([ib + 2, -1]); for (const [i, u] of M) for (const [j, v] of M) K[i][j] += kv * u * v; L.push([l, N, V, M, kn, kt, kv, l.b && (p.x - X) * nx + (p.y - Y) * ny < 0 ? -1 : 1]); }
    for (let j = 0; j < n; j++) { const Kj = K[j]; let d = Kj[j]; for (let k = 0; k < j; k++) d -= Kj[k] * Kj[k]; d = Math.sqrt(Math.max(d, 1e-3)); Kj[j] = d; for (let i = j + 1; i < n; i++) { const Ki = K[i]; let q = Ki[j]; for (let k = 0; k < j; k++) q -= Ki[k] * Kj[k]; Ki[j] = q / d; } }
    for (let i = 0; i < n; i++) { let q = F[i]; for (let k = 0; k < i; k++) q -= K[i][k] * F[k]; F[i] = q / K[i][i]; } for (let i = n - 1; i >= 0; i--) { let q = F[i]; for (let k = i + 1; k < n; k++) q -= K[k][i] * F[k]; F[i] = q / K[i][i]; }
    let max = 0; const av = []; for (const [l, N, V, M, kn, kt, kv, t] of L) { const f = g => g.reduce((q, [i, u]) => q + u * F[i], 0), drag = f(N) * kn * t / l.c, skjuv = Math.abs(f(V) * kt) / l.c, boj = Math.abs(f(M) * kv) * 6 / (l.c * l.c), u = Math.max(drag + boj, skjuv * 1.2) / l.s; l.u = u; max = Math.max(max, u); if (u > 1) av.push([u, l]); }
    if (bryt && av.length) { av.sort((a, b) => b[0] - a[0]); for (const [u, l] of av) if (u > .8 * av[0][0]) this.bryt(l); } return max;
  }
  topp(b) { const p = b.b.translation(), a = b.b.rotation(); return p.y + Math.abs(Math.sin(a)) * b.w / 2 + Math.abs(Math.cos(a)) * b.h / 2; }
  hogst() { let m = 0; for (const b of this.bitar) if (!b.los) m = Math.max(m, this.topp(b)); return m; }
  doma() { const n = this.bana, hog = this.hogst(), rivet = hog <= n.linje, helt = this.skydd.every(s => s.hel), prydligt = this.bitar.every(b => b.los || b.smula || (q => q.x > n.tomt[0] && q.x < n.tomt[1])(b.b.translation())); this.resultat = { hog, rivet, helt, klar: rivet && helt, prydligt, sparsamt: this.laddat.length <= n.guld }; this.handelser.push({ typ: 'slut' }); }
  bort() { this.v.free(); this.ko.free(); }
}
