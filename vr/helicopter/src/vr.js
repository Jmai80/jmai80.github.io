/* VR för Helikoptern. Två vyer:
   modell: världen är 1/14 så stor och man står bakom helikoptern som en jätte. Vyn vrids aldrig av sig själv.
   förarplats: man sitter i helikoptern, med fast ram runt sig, vågrät horisont och mörkare kanter i svängar. */
import * as THREE from 'three';
import { VRBas, skylt, rundruta, bakaIhop } from '../../src/bas.js';
import { UPPDRAG } from './systems/Missions.js';
const V3 = THREE.Vector3, klm = (x, a, b) => Math.max(a, Math.min(b, x)), vinkel = a => Math.atan2(Math.sin(a), Math.cos(a)), SKALA = 14, F = "'Barlow Condensed',system-ui,sans-serif";
const TID = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`, STJ = n => '★'.repeat(n) + '☆'.repeat(3 - n);

/** Hus, stugor och helikopterns kropp blir några få ritanrop i stället för hundratals */
export function bakaVarld(spel) {
  const { env, heli, scene } = spel, fast = new THREE.Group(), typ = m => !m.isMeshLambertMaterial || m.vertexColors || m.transparent || m.side !== THREE.FrontSide ? null : m.map ? 'fonster' : 'farg';
  const behall = new Set([heli.mesh, heli.tunna, heli.lina, heli.skugga, spel.himmel, env.lykta, env.kagla]); for (const o of [...scene.children]) if ((o.isMesh || o.isGroup) && !o.isInstancedMesh && !behall.has(o) && o !== spel.motor?.grupp && o !== spel.motor?.stolpe) fast.add(o); scene.add(fast);
  const f0 = env.fonster[0], fm = new THREE.MeshLambertMaterial({ vertexColors: true, map: f0.map, emissive: 0xffffff, emissiveMap: f0.emissiveMap, emissiveIntensity: 0 }); bakaIhop(fast, [], { typ, mat: k => k === 'fonster' ? fm : new THREE.MeshLambertMaterial({ vertexColors: true }) }); env.fonster = [fm];
  bakaIhop(heli.mainRotor); bakaIhop(heli.tailRotor); bakaIhop(heli.mesh, [heli.mainRotor, heli.tailRotor, heli.ljusRod]); heli.kropp = heli.mesh.children.filter(o => o !== heli.mainRotor && !o.isLight && o !== heli.lampa.target);
}

export class HeliVR extends VRBas {
  constructor(spel) {
    super(); this.s = spel; this.vy = 'modell'; try { this.vy = localStorage.getItem('helikopter_vrvy') || 'modell'; } catch (e) {} this.yaw = Math.PI; this.mt = 0; this.foljer = new V3(); this.sista = '';
    this.koppla(spel.renderer, spel.camera, { start: () => this.borja(), slut: () => this.sluta(), dold: () => spel.pausa() }); this.knapp(document.getElementById('vrB'), document.getElementById('vrInfo'));
    this.stil = { bg: 'rgba(255,212,0,.97)', ink: '#14171c', acc: '#14171c', rubrik: '#14171c', paAcc: '#ffd400', rad: 'rgba(255,255,255,.55)', font: F };
    this.hud = skylt(1024, 330, 1.05); this.nav.add(this.hud.m);
    // förarplatsen, byggd runt ögonen
    const c = this.kabin = new THREE.Group(), mat = f => new THREE.MeshLambertMaterial({ color: f }), svart = mat(0x23272e), gul = mat(0xffc814), gra = mat(0x3a4048), lada = (b, h, d, m, x, y, z, rx = 0, rz = 0) => { const o = new THREE.Mesh(new THREE.BoxGeometry(b, h, d), m); o.position.set(x, y, z); o.rotation.set(rx, 0, rz); c.add(o); return o; };
    lada(1.02, .30, .34, svart, 0, -.52, -.86, -.35); lada(1.10, .035, .40, gra, 0, -.355, -.87, -.35); lada(.34, .5, .5, svart, 0, -.86, -.70); for (const s of [-1, 1]) { lada(.05, 1.25, .06, gul, s * .66, .02, -.92, .30, s * .12); lada(.05, .06, 1.5, gul, s * .74, -.42, -.10); lada(.05, .5, 1.5, gul, s * .78, -.70, -.10); lada(.05, .06, 1.3, gul, s * .60, .60, -.15); lada(.045, 1.05, .05, gul, s * .69, .08, .42, 0, s * .09); lada(.30, .02, .5, gra, s * .30, -1.02, -.72); }
    lada(1.25, .06, .07, gul, 0, .60, -.78); lada(.05, .06, .60, gul, 0, .62, -.48); lada(1.25, .06, .07, gul, 0, .61, .42); lada(1.5, .04, 1.0, gra, 0, -1.05, .30); this.spak = lada(.03, .34, .03, gra, .0, -.62, -.36); lada(.52, .12, .5, svart, 0, -.92, .06); bakaIhop(c, [this.spak]); c.visible = false; this.nav.add(c);
    // mörkare kanter när det svänger
    const d = document.createElement('canvas'); d.width = d.height = 256; const g = d.getContext('2d'), q = g.createRadialGradient(128, 128, 52, 128, 128, 118); q.addColorStop(0, 'rgba(6,8,12,0)'); q.addColorStop(1, 'rgba(6,8,12,1)'); g.fillStyle = q; g.fillRect(0, 0, 256, 256); this.kant = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(d), transparent: true, depthTest: false, depthWrite: false, fog: false })); this.kant.renderOrder = 40; this.kant.frustumCulled = false; this.kant.position.z = -.4; this.hg = new THREE.Group(); this.hg.add(this.kant); this.rigg.add(this.hg);
    // pil i luften mot målet
    this.pil = new THREE.Group(); const pm = new THREE.MeshBasicMaterial({ color: 0xffd400, fog: false }), k = new THREE.Mesh(new THREE.ConeGeometry(.9, 2, 4).rotateX(Math.PI / 2).scale(1, .45, 1), pm), st = new THREE.Mesh(new THREE.BoxGeometry(.6, .3, 1.8), pm); k.position.z = 1.4; st.position.z = -.4; this.pil.add(k, st); this.pil.visible = false; spel.scene.add(this.pil);
    // enkla handskar
    this.handG = [0, 1].map(i => { const h = new THREE.Group(), a = new THREE.Mesh(new THREE.SphereGeometry(.045, 14, 10).scale(.9, .8, 1.25), mat(0xff6a1a)), b = new THREE.Mesh(new THREE.CylinderGeometry(.04, .05, .10, 14).rotateX(Math.PI / 2), mat(0x1c3f6e)); b.position.z = .085; h.add(a, b); this.hander[i].grepp.add(h); return h; });
  }
  borja() { const s = this.s; s.scene.add(this.rigg); s.camera.clearViewOffset(); this.flyttaDirekt = true; if (s.lage !== 'meny') s.meny(); this.ljusskala(); s.ljud.vack(); }
  sluta() { const s = this.s; s.inp.vr = null; s.scene.remove(this.rigg); s.camera.scale.setScalar(1); this.pil.visible = false; for (const o of s.heli.kropp) o.visible = true; s.camera.near = .3; s.camera.far = 2200; this.on = false; s.natt(!!s.motor.u?.natt); for (const o of s.heli.mainRotor.children) o.visible = true; if (s.lage === 'flyg') s.pausa(); const l = s.lage; if (l !== 'meny') { s.lage = 'slut'; for (let i = 0; i < 60; i++) s.kamera(.1); s.lage = l; } s.storlek(); }
  medd(t) { this.text = t; this.mt = 2.6; }
  bytVy() { this.vy = this.vy === 'modell' ? 'forare' : 'modell'; try { localStorage.setItem('helikopter_vrvy', this.vy); } catch (e) {} this.flyttaDirekt = true; }
  get skala() { return this.vy === 'forare' && this.s.lage !== 'meny' ? 1 : SKALA; }
  /** Dimma och strålkastare räknas i ögats mått, så de måste följa skalan */
  ljusskala() { const s = this.s, n = s.fysik && s.motor.u?.natt, k = this.skala; s.camera.near = .06; s.camera.far = k > 1 ? 260 : 2200; s.scene.fog.near = (n ? 120 : 260) / k; s.scene.fog.far = (n ? 760 : 1050) / k; s.heli.lampa.distance = 150 / k; s.heli.lampa.intensity = n ? 210 / k ** 1.1 : 0; }

  fore(dt, ram) {
    const s = this.s; this.las(ram, dt); if (s.lage !== 'flyg') { s.inp.vr = { lift: 0, forward: 0, yaw: 0 }; return; }
    const v = this.hand('left') || this.hander.find(u => u.kalla), h = this.hand('right'), st = s.fysik.state, ut = { lift: 0, forward: 0, yaw: 0 };
    if (v) { if (this.vy === 'forare') { ut.forward = -v.y; ut.yaw = -v.x; } else { const l = Math.min(1, Math.hypot(v.x, v.y)); if (l > .05) { const mal = this.yaw + Math.PI - Math.atan2(v.x, -v.y), d = vinkel(mal - st.heading); ut.yaw = klm(d * 2, -1, 1) * Math.min(1, l * 1.6); ut.forward = l * Math.max(0, Math.cos(d)); } } }
    if (h) { ut.lift = klm(-h.y + (h.nere.avtr ? 1 : 0) - (h.nere.grepp ? 1 : 0), -1, 1); if (this.vy === 'forare') { if (Math.abs(h.x) > .3 && !ut.yaw) ut.yaw = -h.x; } else if (h.nyss.sid) this.yaw -= h.nyss.sid * Math.PI / 4; }
    s.inp.vr = ut; if (this.nyss('a')) s.motor.slappVatten(); if (this.nyss('b')) s.pausa();
  }
  kamera(dt) {
    const s = this.s, st = s.fysik.state, p = st.position, meny = s.lage === 'meny', forare = this.vy === 'forare' && !meny, k = this.skala; if (k !== this.sistaK || s.motor.u !== this.sistaU) { this.sistaK = k; this.sistaU = s.motor.u; this.ljusskala(); this.flyttaDirekt = true; }
    if (forare) { const v = st.heading + Math.PI; this.placera(new V3(p.x + Math.sin(st.heading) * .55, p.y + .62, p.z + Math.cos(st.heading) * .55), v, 1); }
    else { if (this.flyttaDirekt) { this.foljer.copy(p); if (s.lage !== 'paus') this.yaw = st.heading + Math.PI; if (meny) this.yaw = Math.PI * .8; } this.foljer.lerp(p, this.flyttaDirekt ? 1 : 1 - Math.exp(-dt * 5)); const b = meny ? 1.3 : 1.55, o = new V3(this.foljer.x + Math.sin(this.yaw) * b * k, this.foljer.y + (meny ? .45 : .62) * k, this.foljer.z + Math.cos(this.yaw) * b * k); o.y = Math.max(o.y, s.env.mark(o.x, o.z) + .3 * k); this.placera(o, this.yaw, k); }
    this.flyttaDirekt = false; for (const o of s.heli.kropp) o.visible = !forare; for (const o of s.heli.mainRotor.children) if (o !== s.heli.disk) o.visible = !forare || s.heli.rotorSpeed < 9; this.kabin.visible = forare; this.spak.rotation.set((s.inp.vr?.forward || 0) * -.3, 0, (s.inp.vr?.yaw || 0) * .3); this.handG.forEach((g, i) => { g.visible = !!this.hander[i].kalla; });
    const sv = forare && s.lage === 'flyg' ? klm(Math.abs(s.fysik.yaw || 0) * .85 + Math.max(0, st.horizontalSpeed - 14) * .02, 0, .85) : 0; this.kv = (this.kv || 0) + (sv - (this.kv || 0)) * Math.min(1, dt * 5); this.kant.visible = this.kv > .03; this.kant.material.opacity = this.kv; this.hg.position.copy(this.huvud); this.hg.quaternion.copy(this.huvudQ);
    this.varld(s.himmel.position); const flyg = s.lage === 'flyg', m = flyg && s.motor.mal(); this.pil.visible = !!m; if (m) { this.pil.position.set(p.x, p.y + (forare ? 3.2 : 4.4), p.z); if (forare) this.pil.position.add(new V3(Math.sin(st.heading) * 9, 0, Math.cos(st.heading) * 9)); this.pil.rotation.y = Math.atan2(m.x - p.x, m.z - p.z); }
    this.mt -= dt; this.hud.m.visible = flyg || s.lage === 'slut' && !this.ruta; if (forare) { this.hud.m.position.set(0, -.40, -.735); this.hud.m.rotation.x = -.55; this.hud.m.scale.setScalar(.72); } else { this.hud.m.position.set(0, .42, -1.9); this.hud.m.rotation.x = .16; this.hud.m.scale.setScalar(1.3); } if (this.hud.m.visible) this.ritaHud(m); if (flyg) this.ruta = null;
    this.visaMeny(meny ? this.uppdragsmeny() : (s.lage === 'paus' || s.lage === 'slut') && this.ruta ? { rubrik: this.ruta.rubrik, text: (this.ruta.stj != null ? STJ(this.ruta.stj) + '\n' : '') + this.ruta.text + (s.lage === 'paus' ? '\n' + this.hjalp() : ''), val: [...this.ruta.val.map(([t, gor]) => ({ t, gor: () => { this.ruta = null; gor(); } })), ...(s.lage === 'paus' ? [this.vyval()] : [])] } : null);
  }
  hjalp() { return (this.vy === 'forare' ? 'Vänster spak: framåt, bakåt och sväng.' : 'Vänster spak: flyg åt det hållet. Höger spak åt sidan: vrid vyn.') + '\nHöger spak upp och ner: stig och sjunk.' + (this.s.motor.u?.tunna ? '\nA eller X: släpp vatten.' : ''); }
  vyval() { return { t: 'Vy: ' + (this.vy === 'forare' ? 'förarplatsen' : 'modell'), hoger: 'Byt', gor: () => this.bytVy() }; }
  uppdragsmeny() { const s = this.s, st = s.sparat(); return { rubrik: 'Helikoptern', y: .02, val: [...UPPDRAG.map((u, i) => { const last = i > 0 && !st[i - 1] && !st[i]; return { t: `${i + 1}. ${u.namn}`, under: last ? `Klara uppdrag ${i} först` : u.text, hoger: last ? '' : STJ(st[i] || 0), av: last, gor: () => this.flyg(i) }; }), { t: 'Fri flygning', gor: () => this.flyg(-1) }, this.vyval()] }; }
  flyg(i) { this.stallIn = true; this.flyttaDirekt = true; const s = this.s, u = UPPDRAG[i]; s.starta(i); s.pausa(); this.ruta = { rubrik: u ? u.namn : 'Fri flygning', text: u ? u.text : 'Flyg vart du vill.', val: [['Flyg!', () => s.fortsatt()], ['Tillbaka', () => s.meny()]] }; }
  ritaHud(m) {
    const s = this.s, st = s.fysik.state, p = st.position, u = s.motor.u, y = s.env.yta(p.x, p.z, p.y).y, rad1 = this.mt > 0 ? this.text : u ? s.motor.text() : 'Fri flygning', av = m ? `${Math.round(Math.hypot(m.x - p.x, m.z - p.z) / 5) * 5} m bort` : '';
    const tal = [[u ? TID(s.motor.tid) : '–', 'tid'], [Math.max(0, Math.round(p.y - 1 - y)), 'm höjd'], [Math.round(st.horizontalSpeed * 3.6), 'km/h'], [Math.round(s.hel), '% hel'], ...(u?.tunna ? [[s.motor.vatten, 'vatten']] : [])]; const pv = m ? Math.round(vinkel(Math.atan2(m.x - p.x, m.z - p.z) - (this.vy === 'forare' ? st.heading : this.yaw + Math.PI)) * 12) / 12 : null, nk = JSON.stringify([rad1, av, tal, pv]); if (nk === this.hud.nyckel) return; if (performance.now() - (this.hudT || 0) < 90) return; this.hudT = performance.now(); this.hud.nyckel = nk;
    const { g, b, h, t } = this.hud; g.clearRect(0, 0, b, h); g.fillStyle = '#ffd400'; rundruta(g, 0, 0, b, 160, 28); g.fill(); g.fillStyle = 'rgba(20,23,28,.92)'; rundruta(g, 0, 172, b, 158, 28); g.fill(); g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillStyle = '#14171c'; let x = 40; if (pv != null) { g.save(); g.translate(84, 80); g.rotate(-pv); g.beginPath(); g.moveTo(0, -56); g.lineTo(44, 48); g.lineTo(0, 24); g.lineTo(-44, 48); g.closePath(); g.fill(); g.restore(); x = 164; } g.font = `800 62px ${F}`; g.fillText(rad1, x, av ? 58 : 82, b - x - 30); if (av) { g.font = `600 44px ${F}`; g.fillText(av, x, 118); }
    const kb = b / tal.length; tal.forEach(([v, n], i) => { g.textAlign = 'center'; g.fillStyle = n === '% hel' && v < 35 ? '#ff7a5c' : '#fff'; g.font = `800 82px ${F}`; g.fillText(v, kb * (i + .5), 232); g.fillStyle = '#c9cfd8'; g.font = `600 38px ${F}`; g.fillText(n, kb * (i + .5), 298); }); t.needsUpdate = true;
  }
}
