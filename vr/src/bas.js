/* Gemensam grund för VR-spelen: session, handkontroller, meny att peka på och inställning efter spelarens längd.
   Allt som sitter i `nav` har origo i spelarens ögon (när hen står rakt upp) och ser mot -z. */
import * as THREE from 'three';
const V3 = THREE.Vector3, klm = (x, a, b) => Math.max(a, Math.min(b, x));

export function rundruta(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
/** Ritar text som bryts på flera rader. Ger tillbaka y för nästa rad. */
export function rader(g, text, x, y, bredd, hojd) { for (const st of String(text).split('\n')) { let rad = ''; for (const o of st.split(' ')) { const n = rad ? rad + ' ' + o : o; if (g.measureText(n).width > bredd && rad) { g.fillText(rad, x, y); y += hojd; rad = o; } else rad = n; } g.fillText(rad, x, y); y += hojd; } return y; }
export function skylt(b, h, meter, ordning = 50) {
  const c = document.createElement('canvas'); c.width = b; c.height = h; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(meter, meter * h / b), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthTest: false, depthWrite: false, fog: false, toneMapped: false })); m.renderOrder = ordning; m.frustumCulled = false;
  return { m, g: c.getContext('2d'), t, b, h, nyckel: '' };
}

/** Slår ihop fasta delar till få ritanrop. Delar i `kvar` lämnas som de är. */
export function bakaIhop(rot, kvar = [], egna = {}) {
  rot.updateMatrixWorld(true); const inv = rot.matrixWorld.clone().invert(), hink = new Map(), bort = [];
  const typ = m => egna.typ?.(m) ?? (m.isMeshLambertMaterial && !m.map && !m.transparent && !m.vertexColors && m.side === THREE.FrontSide ? 'farg' : null);
  (function ga(o) {
    if (o !== rot && kvar.includes(o)) return;
    if (o.isMesh && !o.isInstancedMesh && o !== rot) {
      const ms = Array.isArray(o.material) ? o.material : [o.material];
      if (ms.every(m => typ(m))) {
        bort.push(o); const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); if (ms[0].flatShading) g.computeVertexNormals(); g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld));
        for (const [m, s, n] of Array.isArray(o.material) ? g.groups.map(q => [o.material[q.materialIndex], q.start, q.count]) : [[o.material, 0, g.attributes.position.count]]) { const k = typ(m); if (!hink.has(k)) hink.set(k, []); hink.get(k).push([g, s, n, m.color]); }
      }
    }
    o.children.forEach(ga);
  })(rot);
  bort.forEach(m => m.removeFromParent()); const ut = {};
  for (const [k, delar] of hink) {
    const n = delar.reduce((a, d) => a + d[2], 0), A = { position: 3, normal: 3, uv: 2 }, G = new THREE.BufferGeometry(), farg = new Float32Array(n * 3);
    for (const [namn, st] of Object.entries(A)) { const f = new Float32Array(n * st); let i = 0; for (const [g, s, c] of delar) { const a = g.attributes[namn]; if (a) f.set(a.array.subarray(s * st, (s + c) * st), i); i += c * st; } G.setAttribute(namn, new THREE.BufferAttribute(f, st)); }
    let i = 0; for (const [, , c, f] of delar) for (let q = 0; q < c; q++) { farg[i++] = f.r; farg[i++] = f.g; farg[i++] = f.b; }
    G.setAttribute('color', new THREE.BufferAttribute(farg, 3)); ut[k] = new THREE.Mesh(G, egna.mat?.(k) ?? new THREE.MeshLambertMaterial({ vertexColors: true })); rot.add(ut[k]);
  }
  return ut;
}

export class VRBas {
  constructor() { this.on = false; this.rigg = new THREE.Group(); this.nav = new THREE.Group(); this.rigg.add(this.nav); }
  /** Kan sättas före start: h = { start(), slut(), dold() } */
  fas(h) { this.h = h; }
  koppla(R, kam, h = this.h) {
    Object.assign(this, { R, kam, h, on: false, session: null }); R.xr.enabled = true; R.xr.setReferenceSpaceType('local-floor');
    this.bas = { p: new V3(0, 1.6, 0), yaw: 0 }; this.huvud = new V3(0, 1.6, 0); this.huvudQ = new THREE.Quaternion(); this.stallIn = true;
    this.hander = [0, 1].map(i => {
      const u = { i, stråle: R.xr.getController(i), grepp: R.xr.getControllerGrip(i), sida: i ? 'left' : 'right', kalla: null, nere: {}, nyss: {}, x: 0, y: 0, hist: [], p: new V3(), tr: false }; this.rigg.add(u.stråle, u.grepp);
      u.stråle.addEventListener('connected', e => { u.kalla = e.data; u.sida = e.data.handedness; }); u.stråle.addEventListener('disconnected', () => { u.kalla = null; u.tr = false; u.hist = []; });
      u.stråle.addEventListener('selectstart', () => { u.tr = true; }); u.stråle.addEventListener('selectend', () => { u.tr = false; });
      const l = new THREE.Mesh(new THREE.CylinderGeometry(.0025, .0025, 1, 6).rotateX(Math.PI / 2).translate(0, 0, -.5), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .75, fog: false, toneMapped: false, depthTest: false })); l.renderOrder = 60; l.visible = false; u.linje = l; u.stråle.add(l); return u;
    });
    this.prick = new THREE.Mesh(new THREE.CircleGeometry(.012, 16), new THREE.MeshBasicMaterial({ color: 0xffffff, depthTest: false, fog: false, toneMapped: false })); this.prick.renderOrder = 61; this.prick.visible = false;
    this.menyS = skylt(1024, 1024, 1.6); this.menyS.m.visible = false; this.menyS.m.add(this.prick); this.nav.add(this.menyS.m); this.meny = null; this.vald = -1; this.stil = { bg: 'rgba(16,24,48,.94)', ink: '#fff', acc: '#ffd23f', paAcc: '#14172b', rad: 'rgba(255,255,255,.13)', font: 'system-ui,sans-serif' };
  }
  /** Kopplar en vanlig knapp på sidan till VR */
  knapp(b, info) { b.onclick = () => this.starta().catch(e => { info.textContent = 'VR gick inte att starta: ' + (e.message || e); }); (navigator.xr ? navigator.xr.isSessionSupported('immersive-vr') : Promise.resolve(false)).catch(() => false).then(ok => { b.hidden = !ok; info.textContent = ok ? '' : 'Öppna sidan i headsetets webbläsare för att spela i VR.'; }); }
  async starta() {
    if (this.on || this.startar) return; this.startar = true;
    try {
      const s = await navigator.xr.requestSession('immersive-vr', { requiredFeatures: ['local-floor'] });
      s.addEventListener('end', () => { this.on = false; this.session = null; this.rigg.remove(this.kam); this.h.slut(); }); s.addEventListener('visibilitychange', () => { if (s.visibilityState !== 'visible') this.h.dold?.(); });
      await this.R.xr.setSession(s); this.R.xr.setFoveation(1); try { if (s.supportedFrameRates?.length && [...s.supportedFrameRates].includes(72)) await s.updateTargetFrameRate(72); } catch (e) {} this.spar = 0; this.m = null; this.session = s; this.stallIn = true; this.rigg.add(this.kam); this.on = true; this.menyS.nyckel = ''; this.h.start();
    } finally { this.startar = false; }
  }
  /** Läser huvud och kontroller. Anropas först i varje bildruta. */
  las(ram, dt) {
    const ref = this.R.xr.getReferenceSpace(), pose = ram && ref && ram.getViewerPose(ref);
    if (pose) { const { position: p, orientation: o } = pose.transform; this.huvud.set(p.x, p.y, p.z); this.huvudQ.set(o.x, o.y, o.z, o.w); if (this.stallIn) { const f = new V3(0, 0, -1).applyQuaternion(this.huvudQ); this.bas.p.copy(this.huvud); this.bas.p.y = Math.max(.6, p.y); this.bas.yaw = Math.atan2(-f.x, -f.z); this.stallIn = false; } }
    this.nav.position.copy(this.bas.p); this.nav.rotation.y = this.bas.yaw; this.tid = (this.tid || 0) + dt;
    for (const u of this.hander) {
      const gp = u.kalla?.gamepad, b = i => !!gp?.buttons[i]?.pressed, nu = { avtr: u.tr, grepp: b(1), a: b(4), b: b(5) }; u.nyss = {}; for (const k in nu) u.nyss[k] = nu[k] && !u.nere[k]; u.slappt = !nu.avtr && !nu.grepp && (u.nere.avtr || u.nere.grepp); u.nere = nu;
      const ax = gp?.axes ?? [], x = ax.length > 2 ? ax[2] : ax[0] || 0, y = ax.length > 2 ? ax[3] : ax[1] || 0, d = v => Math.abs(v) < .16 ? 0 : Math.sign(v) * (Math.abs(v) - .16) / .84; u.x = d(x); u.y = d(y); const s = Math.abs(x) > .65 ? Math.sign(x) : Math.abs(x) < .35 ? 0 : u.sx || 0; u.nyss.sid = s && s !== u.sx ? s : 0; u.sx = s; const sy = Math.abs(y) > .65 ? Math.sign(y) : Math.abs(y) < .35 ? 0 : u.sy || 0; u.nyss.hojd = sy && sy !== u.sy ? sy : 0; u.sy = sy;
      if (u.kalla) { u.hist.push([this.tid, (u.grepp.visible ? u.grepp : u.stråle).position.clone()]); while (u.hist.length > 2 && this.tid - u.hist[0][0] > .11) u.hist.shift(); }
    }
  }
  /** Mäter hur det flyter. Hinner headsetet inte med i tre sekunder höjs `spar` ett steg (0 till 3) och h.spara(n) får ta bort detaljer. */
  matFart(ms) {
    const f = this.fms; this.fms = ms; const d = ms - f; if (!(d > 0) || d > 400) { this.m = null; return; } this.m ??= { t: 0, n: 0, vila: this.on2 ? 0 : 2000 }; this.on2 = true; if (this.m.vila > 0) { this.m.vila -= d; return; } this.m.t += d; if (++this.m.n && this.m.t < 3000) return;
    const fps = this.m.n / this.m.t * 1000, mal = this.session?.frameRate || 72; this.fps = fps; this.m = { t: 0, n: 0, vila: 0 }; if (fps < mal * .86 && this.spar < 3) { this.spar++; this.m.vila = 1500; this.h.spara?.(this.spar); }
  }
  /** Grövre bild per öga, där webbläsaren har stöd för det */
  bildskala(ram, k) { const ref = this.R.xr.getReferenceSpace(); try { for (const v of ram?.getViewerPose(ref)?.views || []) v.requestViewportScale?.(k); } catch (e) {} }
  hand(sida) { return this.hander.find(u => u.kalla && u.sida === sida); }
  nyss(k) { return this.hander.some(u => u.nyss[k]); }
  puls(u, styrka, ms) { for (const q of u ? [u] : this.hander) try { q.kalla?.gamepad?.hapticActuators?.[0]?.pulse(styrka, ms)?.catch?.(() => {}); } catch (e) {} }
  /** Lägger spelarens ögon (rakt upp) i `oga`, med blicken åt `yaw`. skala > 1 gör världen till en modell. */
  placera(oga, yaw = 0, skala = 1) { const v = yaw - this.bas.yaw; this.rigg.scale.setScalar(skala); this.rigg.rotation.y = v; this.rigg.position.copy(this.bas.p).multiplyScalar(skala).applyAxisAngle(new V3(0, 1, 0), v).negate().add(oga); this.rigg.updateMatrixWorld(true); for (const u of this.hander) u.p.setFromMatrixPosition((u.grepp.visible ? u.grepp : u.stråle).matrixWorld); }
  varld(ut = new V3()) { return ut.copy(this.huvud).applyMatrix4(this.rigg.matrixWorld); }
  blick(ut = new V3()) { return ut.set(0, 0, -1).applyQuaternion(this.huvudQ).applyAxisAngle(new V3(0, 1, 0), this.rigg.rotation.y); }
  /** Handens fart i meter per sekund, i världens riktningar */
  fart(u, ut = new V3()) { const h = u.hist; if (h.length < 2) return ut.set(0, 0, 0); const a = h[0], b = h[h.length - 1]; return ut.copy(b[1]).sub(a[1]).divideScalar(Math.max(.01, b[0] - a[0])).applyAxisAngle(new V3(0, 1, 0), this.rigg.rotation.y); }

  /** Visar bokstavstavlan i stället för menyn. klar(namn) eller klar(null) om man hoppar över. */
  visaTavla(tb, rubrik, klar) {
    const S = this.menyS; this.meny = null; S.m.visible = true; S.m.position.set(0, .06, -1.55); S.m.rotation.y = 0; S.m.updateWorldMatrix(true, false); const inv = S.m.matrixWorld.clone().invert(); this.prick.visible = false; let tryck = false;
    for (const u of this.hander) {
      u.linje.visible = !!u.kalla; if (!u.kalla) continue; const tr = this.stråle(u, inv); u.linje.scale.z = tr ? tr.t : .6; if (tr) { this.prick.visible = true; this.prick.position.set(tr.x, tr.y, .002); if (u.nyss.avtr || Math.hypot(tr.px - (u.fx ?? -99), tr.py - (u.fy ?? -99)) > 7) { if (tb.peka(tr.px, tr.py)) { u.fx = tr.px; u.fy = tr.py; } } }
      if (u.nyss.sid) tb.flytta(u.nyss.sid, 0); if (u.nyss.hojd) tb.flytta(0, u.nyss.hojd); if (u.nyss.b) tb.sudda(); if (u.nyss.avtr || u.nyss.a) { tryck = true; this.puls(u, .35, 20); }
    }
    const ut = tryck ? tb.tryck() : null; if (S.nyckel !== tb.nyckel + this.typsnitt) { S.nyckel = tb.nyckel + this.typsnitt; tb.rita(S.g, S.b, S.h, rubrik); S.t.needsUpdate = true; } if (ut) { this.vald = -1; S.nyckel = ''; klar(ut === 'klar' ? tb.namnet : null); }
  }
  /** Var strålen träffar skylten, i meter och i skyltens bildpunkter */
  stråle(u, inv) { const o = new V3().setFromMatrixPosition(u.stråle.matrixWorld).applyMatrix4(inv), e = new V3(0, 0, -1).applyMatrix4(u.stråle.matrixWorld).applyMatrix4(inv).sub(o), t = -o.z / e.z; if (!(t > 0 && t < 20)) return null; const x = o.x + e.x * t, y = o.y + e.y * t, S = this.menyS, px = (x / 1.6 + .5) * S.b, py = (.5 - y / 1.6) * S.h; return px > 0 && px < S.b && py > 0 && py < S.h ? { t, x, y, px, py } : null; }
  /** m: { rubrik, text, val: [{ t, under, hoger, av, gor }] } eller null */
  visaMeny(m) {
    this.meny = m; this.menyS.m.visible = !!m; if (!m) { this.vald = -1; for (const u of this.hander) u.linje.visible = false; return; }
    this.menyS.m.position.set(m.x || 0, m.y ?? -.08, -1.75); this.menyS.m.rotation.y = -(m.x || 0) * .5; const mini = m.val.findIndex(v => !v.av); if (this.vald < 0 || !m.val[this.vald] || m.val[this.vald].av) this.vald = mini;
    let trycker = false; this.prick.visible = false; this.menyS.m.updateWorldMatrix(true, false); const inv = this.menyS.m.matrixWorld.clone().invert();
    for (const u of this.hander) {
      u.linje.visible = !!u.kalla; if (!u.kalla) continue; const o = new V3().setFromMatrixPosition(u.stråle.matrixWorld).applyMatrix4(inv), e = new V3(0, 0, -1).applyMatrix4(u.stråle.matrixWorld).applyMatrix4(inv).sub(o); const t = -o.z / e.z; u.linje.scale.z = .6; 
      if (t > 0 && t < 20) { const x = o.x + e.x * t, y = o.y + e.y * t, S = this.menyS, px = (x / 1.6 + .5) * S.b, py = (.5 - y / 1.6) * S.h; if (px > 0 && px < S.b && py > 0 && py < S.h) { u.linje.scale.z = t; this.prick.visible = true; this.prick.position.set(x, y, .002); (this.rutor || []).forEach((r, i) => { if (py > r[0] && py < r[1] && m.val[i] && !m.val[i].av) this.vald = i; }); } }
      if (u.nyss.hojd) { let i = this.vald; do i += u.nyss.hojd; while (m.val[i]?.av); if (m.val[i]) this.vald = i; }
      if (u.nyss.avtr || u.nyss.a) trycker = true;
    }
    const k = JSON.stringify([m.rubrik, m.text, m.val.map(v => [v.t, v.under, v.hoger, v.av]), this.vald, this.typsnitt]); if (k !== this.menyS.nyckel) { this.menyS.nyckel = k; this.ritaMeny(m); }
    if (trycker && m.val[this.vald]) { this.puls(null, .4, 30); const g = m.val[this.vald].gor; this.vald = -1; this.meny = null; g(); }
  }
  ritaMeny(m) {
    const { g, b, t, h } = this.menyS, s = this.stil; g.clearRect(0, 0, b, h); const rad = m.val.length > 4 ? 84 : 104, mell = 12; g.font = `800 92px ${s.font}`; g.textBaseline = 'top'; g.textAlign = 'left';
    g.font = `600 40px ${s.font}`; const prov = document.createElement('canvas').getContext('2d'); prov.font = g.font; prov.fillText = () => {}; const th = m.text ? rader(prov, m.text, 0, 0, b - 120, 48) : 0, tot = 50 + 104 + (th ? th + 26 : 6) + m.val.length * (rad + mell) + 38, y0 = Math.max(0, (h - tot) / 2);
    g.fillStyle = s.bg; rundruta(g, 0, y0, b, Math.min(h, tot), 48); g.fill(); g.fillStyle = s.rubrik || s.acc; g.font = `800 92px ${s.font}`; g.fillText(m.rubrik, 58, y0 + 42, b - 116); let y = y0 + 150; g.fillStyle = s.ink; if (m.text) { g.font = `600 40px ${s.font}`; y = rader(g, m.text, 60, y + 4, b - 120, 48) + 18; }
    this.rutor = m.val.map((v, i) => { const pa = i === this.vald; g.globalAlpha = v.av ? .45 : 1; g.fillStyle = pa ? s.acc : s.rad; rundruta(g, 40, y, b - 80, rad, 22); g.fill(); g.fillStyle = pa ? s.paAcc : s.ink; g.textBaseline = 'middle'; g.font = `800 ${v.under ? 42 : 48}px ${s.font}`; g.fillText(v.t, 72, y + (v.under ? rad * .33 : rad * .53), b - 330); if (v.under) { g.font = `600 27px ${s.font}`; g.fillText(v.under, 72, y + rad * .74, b - (v.hoger ? 290 : 150)); } if (v.hoger) { g.textAlign = 'right'; g.font = `800 42px ${s.font}`; g.fillText(v.hoger, b - 72, y + rad * .53); g.textAlign = 'left'; } g.globalAlpha = 1; const r = [y - mell / 2, y + rad + mell / 2]; y += rad + mell; return r; }); t.needsUpdate = true;
  }
}
