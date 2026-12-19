/* =====================================================================
   MOTOR.JS  –  spelmotorn
   ---------------------------------------------------------------------
   Styrning, hjälten, kollisioner, rumsbyten, ljud och allt som ritas.
   Oftast behöver du inte ändra något här – bygg världen i rum.js,
   monstren i monster.js och utseendet i grafik.js.
   ===================================================================== */
(() => {
  'use strict';

  /* ---------- Mått ---------- */
  const RUTA = 16, KOLUMNER = 16, RADER = 11;
  const BREDD = RUTA * KOLUMNER;        // 256
  const SPELHOJD = RUTA * RADER;        // 176
  const HUD = 48;
  const HOJD = SPELHOJD + HUD;          // 224

  const TEXT = '"Pixelify Sans", ui-monospace, monospace';
  const RUBRIK = '"Jacquard 12", "Pixelify Sans", serif';
  const FARG = { hud: '#0e0c18', guld: '#e7b54a', text: '#ece6d6', dov: '#9a93b5', kant: '#2e2a48' };

  const RIKT = { norr: { x: 0, y: -1 }, soder: { x: 0, y: 1 }, ost: { x: 1, y: 0 }, vast: { x: -1, y: 0 } };
  const MOTSATS = { norr: 'soder', soder: 'norr', ost: 'vast', vast: 'ost' };
  const LUGN = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const canvas = document.getElementById('skarm');
  const g = canvas.getContext('2d');
  let skala = 3;

  /* =================================================================
     LJUD – små syntljud, inga ljudfiler
     ================================================================= */
  const Ljud = (() => {
    let ctx = null, utgang = null, pa = true, brusBuffer = null;
    function vakna() {
      if (!ctx) {
        try {
          ctx = new (window.AudioContext || window.webkitAudioContext)();
          utgang = ctx.createGain();
          utgang.gain.value = 0.32;
          utgang.connect(ctx.destination);
        } catch (e) { ctx = null; }
      }
      if (ctx && ctx.state === 'suspended') ctx.resume();
    }
    function ton(f1, f2, tid, typ = 'square', vol = 0.15, start = 0) {
      if (!ctx || !pa) return;
      const t = ctx.currentTime + start;
      const o = ctx.createOscillator(), v = ctx.createGain();
      o.type = typ;
      o.frequency.setValueAtTime(f1, t);
      if (f2 !== f1) o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + tid);
      v.gain.setValueAtTime(vol, t);
      v.gain.exponentialRampToValueAtTime(0.001, t + tid);
      o.connect(v); v.connect(utgang);
      o.start(t); o.stop(t + tid + 0.03);
    }
    function brus(tid, vol = 0.2, start = 0, filter = 1500) {
      if (!ctx || !pa) return;
      if (!brusBuffer) {
        brusBuffer = ctx.createBuffer(1, ctx.sampleRate * 0.6, ctx.sampleRate);
        const d = brusBuffer.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      }
      const t = ctx.currentTime + start;
      const k = ctx.createBufferSource(), f = ctx.createBiquadFilter(), v = ctx.createGain();
      k.buffer = brusBuffer;
      f.type = 'lowpass'; f.frequency.value = filter;
      v.gain.setValueAtTime(vol, t);
      v.gain.exponentialRampToValueAtTime(0.001, t + tid);
      k.connect(f); f.connect(v); v.connect(utgang);
      k.start(t); k.stop(t + tid + 0.03);
    }
    const melodi = (toner, langd, typ = 'square', vol = 0.12) =>
      toner.forEach((f, i) => f && ton(f, f, langd * 0.95, typ, vol, i * langd));
    const LJUD = {
      svard: () => { brus(0.1, 0.18, 0, 3500); ton(1100, 380, 0.09, 'square', 0.06); },
      strale: () => ton(500, 1700, 0.22, 'square', 0.08),
      traff: () => ton(240, 90, 0.12, 'square', 0.16),
      besegrad: () => { brus(0.22, 0.25, 0, 1600); ton(320, 70, 0.22, 'square', 0.12); },
      bossDod: () => { brus(0.9, 0.35, 0, 900); melodi([196, 165, 131, 98, 65], 0.14, 'square', 0.16); },
      aj: () => { ton(170, 70, 0.22, 'sawtooth', 0.16); brus(0.12, 0.16); },
      plock: () => melodi([1046, 1568], 0.06, 'square', 0.1),
      hjarta: () => melodi([784, 988, 1175], 0.06, 'square', 0.1),
      nyckel: () => melodi([880, 1175, 1480, 1760], 0.08, 'triangle', 0.2),
      dorr: () => { ton(120, 60, 0.4, 'square', 0.16); brus(0.35, 0.14, 0, 450); },
      last: () => ton(140, 120, 0.12, 'square', 0.12),
      block: () => melodi([1500, 2000], 0.04, 'square', 0.1),
      buske: () => brus(0.12, 0.18, 0, 2800),
      hemlighet: () => melodi([523, 659, 784, 1046, 1318, 1568], 0.09, 'triangle', 0.2),
      duns: () => { ton(95, 40, 0.3, 'sine', 0.4); brus(0.2, 0.2, 0, 300); },
      kast: () => { brus(0.15, 0.18, 0, 900); ton(220, 120, 0.12, 'square', 0.08); },
      rus: () => ton(80, 160, 0.4, 'sawtooth', 0.12),
      fanfar: () => melodi([523, 659, 784, 0, 784, 1046], 0.1, 'square', 0.12),
      dod: () => melodi([392, 349, 311, 262, 0, 196], 0.18, 'square', 0.13),
      vinst: () => melodi([392, 523, 659, 784, 0, 659, 784, 0, 1046, 1046, 1046], 0.13, 'square', 0.12),
      start: () => melodi([330, 392, 523, 659], 0.08, 'square', 0.1),
    };
    return {
      vakna,
      spela(namn) { const f = LJUD[namn]; if (f) f(); },
      vaxla() { pa = !pa; return pa; },
      get pa() { return pa; },
    };
  })();

  /* =================================================================
     STYRNING – tangentbord och pekskärm
     ================================================================= */
  const tangent = { upp: false, ner: false, vanster: false, hoger: false, attack: false, start: false, paus: false, ljud: false };
  const riktningsOrdning = [];  // senast nedtryckta riktningen först
  const nyss = new Set();       // knappar som just trycktes ner
  const KNAPPAR = {
    ArrowUp: 'upp', KeyW: 'upp', ArrowDown: 'ner', KeyS: 'ner',
    ArrowLeft: 'vanster', KeyA: 'vanster', ArrowRight: 'hoger', KeyD: 'hoger',
    Space: 'attack', KeyJ: 'attack', KeyX: 'attack', KeyK: 'attack',
    Enter: 'start', KeyP: 'paus', Escape: 'paus', KeyM: 'ljud',
  };
  const RIKTNINGSKNAPPAR = { upp: { x: 0, y: -1 }, ner: { x: 0, y: 1 }, vanster: { x: -1, y: 0 }, hoger: { x: 1, y: 0 } };

  function tryck(k) {
    if (RIKTNINGSKNAPPAR[k]) {
      if (!tangent[k]) { tangent[k] = true; riktningsOrdning.unshift(k); }
    } else {
      if (!tangent[k]) nyss.add(k);
      tangent[k] = true;
    }
  }
  function slapp(k) {
    tangent[k] = false;
    const i = riktningsOrdning.indexOf(k);
    if (i >= 0) riktningsOrdning.splice(i, 1);
  }
  function tryckt(k) { if (nyss.has(k)) { nyss.delete(k); return true; } return false; }
  function aktuellRiktning() { const k = riktningsOrdning[0]; return k ? RIKTNINGSKNAPPAR[k] : null; }

  window.addEventListener('keydown', (e) => {
    const k = KNAPPAR[e.code];
    if (!k) return;
    if (e.target && /INPUT|TEXTAREA|BUTTON/.test(e.target.tagName) && (k === 'start' || k === 'attack')) return;
    e.preventDefault();
    Ljud.vakna();
    if (!e.repeat) tryck(k);
  });
  window.addEventListener('keyup', (e) => { const k = KNAPPAR[e.code]; if (k) slapp(k); });
  window.addEventListener('blur', () => { for (const k in tangent) slapp(k); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && lage === 'spel') lage = 'paus'; });

  canvas.addEventListener('pointerdown', () => {
    Ljud.vakna();
    if (lage === 'titel' || lage === 'dod' || lage === 'vinst' || lage === 'paus') { tryck('start'); slapp('start'); }
  });

  function kopplaPekskarm() {
    const dpad = document.getElementById('dpad');
    if (dpad) {
      let aktiv = null;
      const satt = (namn) => {
        for (const k of Object.keys(RIKTNINGSKNAPPAR)) if (k !== namn && tangent[k]) slapp(k);
        if (namn && !tangent[namn]) tryck(namn);
        dpad.dataset.riktning = namn || '';
      };
      const riktningFran = (e) => {
        const r = dpad.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        if (Math.hypot(dx, dy) < r.width * 0.1) return null;
        return Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'hoger' : 'vanster') : (dy > 0 ? 'ner' : 'upp');
      };
      dpad.addEventListener('pointerdown', (e) => {
        e.preventDefault(); Ljud.vakna();
        try { dpad.setPointerCapture(e.pointerId); } catch (_) { /* ok */ }
        aktiv = e.pointerId; satt(riktningFran(e));
      });
      dpad.addEventListener('pointermove', (e) => { if (e.pointerId === aktiv) satt(riktningFran(e)); });
      const slut = (e) => { if (e.pointerId === aktiv) { aktiv = null; satt(null); } };
      dpad.addEventListener('pointerup', slut);
      dpad.addEventListener('pointercancel', slut);
    }
    const knapp = (id, namn) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('pointerdown', (e) => { e.preventDefault(); Ljud.vakna(); tryck(namn); el.classList.add('nere'); });
      const upp = () => { slapp(namn); el.classList.remove('nere'); };
      el.addEventListener('pointerup', upp);
      el.addEventListener('pointercancel', upp);
      el.addEventListener('pointerleave', upp);
    };
    knapp('knappA', 'attack');
    knapp('knappStart', 'start');
    const ljudKnapp = document.getElementById('ljudKnapp');
    if (ljudKnapp) ljudKnapp.addEventListener('click', () => { Ljud.vakna(); vaxlaLjud(); });
  }

  function vaxlaLjud() {
    const pa = Ljud.vaxla();
    const el = document.getElementById('ljudKnapp');
    if (el) { el.textContent = pa ? 'Ljud: på' : 'Ljud: av'; el.setAttribute('aria-pressed', String(!pa)); }
  }

  /* =================================================================
     KONTROLL AV RUM.JS OCH MONSTER.JS – visar vänliga felmeddelanden
     ================================================================= */
  const fel = [], varningar = [];

  function harLucka(karta, hall) {
    const oppen = (t) => { const r = RUTOR[t]; return !r || !r.fast || r.last; };
    if (hall === 'norr') return [...karta[0]].some(oppen);
    if (hall === 'soder') return [...karta[RADER - 1]].some(oppen);
    if (hall === 'vast') return karta.some((rad) => oppen(rad[0]));
    return karta.some((rad) => oppen(rad[KOLUMNER - 1]));
  }

  function kontrolleraVarlden() {
    const kanda = new Set([...Object.keys(RUTOR), ...Object.keys(FOREMAL), ...Object.keys(MONSTER_TECKEN), '@']);
    if (!RUM[SPEL.startRum]) fel.push(`SPEL.startRum är "${SPEL.startRum}", men det rummet finns inte.`);
    for (const [id, r] of Object.entries(RUM)) {
      const namn = `Rummet "${id}"`;
      if (!Array.isArray(r.karta)) { fel.push(`${namn} saknar karta.`); r.karta = []; }
      if (r.karta.length !== RADER) fel.push(`${namn} har ${r.karta.length} rader – det ska vara ${RADER}.`);
      r.karta.forEach((rad, i) => {
        if (typeof rad !== 'string') { fel.push(`${namn}, rad ${i + 1} är ingen text.`); return; }
        if (rad.length !== KOLUMNER) fel.push(`${namn}, rad ${i + 1} har ${rad.length} tecken – det ska vara ${KOLUMNER}.`);
        for (const t of rad) if (!kanda.has(t)) { fel.push(`${namn}, rad ${i + 1}: okänt tecken "${t}".`); break; }
      });
      // Rätta till storleken så spelet ändå kan köras
      r.karta = Array.from({ length: RADER }, (_, i) =>
        (String(r.karta[i] || '') + '#'.repeat(KOLUMNER)).slice(0, KOLUMNER));
      if (!TEMAN[r.tema]) {
        fel.push(`${namn}: temat "${r.tema}" finns inte. Välj något av: ${Object.keys(TEMAN).join(', ')}.`);
        r.tema = 'ang';
      }
      if (!r.namn) r.namn = id;
      r.utgangar = r.utgangar || {};
      for (const [hall, mal] of Object.entries(r.utgangar)) {
        if (!RIKT[hall]) { fel.push(`${namn}: utgången "${hall}" finns inte – använd norr, soder, ost eller vast.`); delete r.utgangar[hall]; continue; }
        if (!RUM[mal]) { fel.push(`${namn}: utgången ${hall} leder till "${mal}", men det rummet finns inte.`); delete r.utgangar[hall]; continue; }
        if (!harLucka(r.karta, hall)) varningar.push(`${namn}: utgången ${hall} har ingen lucka i kanten av kartan.`);
        const tillbaka = RUM[mal].utgangar && RUM[mal].utgangar[MOTSATS[hall]];
        if (tillbaka !== id) varningar.push(`${namn} leder ${hall} till "${mal}", men "${mal}" saknar ${MOTSATS[hall]}: '${id}' tillbaka.`);
      }
      if (r.justera) for (const t of Object.keys(r.justera)) {
        if (!MONSTER_TECKEN[t]) fel.push(`${namn}: justera har "${t}", men inget monster har det tecknet.`);
      }
      if (r.narRensat && !FOREMAL[r.narRensat.foremal]) fel.push(`${namn}: narRensat har ett okänt föremål "${r.narRensat.foremal}".`);
    }
    for (const [t, Klass] of Object.entries(MONSTER_TECKEN)) {
      if (typeof Klass !== 'function') { fel.push(`MONSTER_TECKEN["${t}"] pekar inte på någon klass.`); continue; }
      const st = Monster.samlaStats(Klass, {});
      if (!Grafik.finns(st.bild)) fel.push(`Monstret ${Klass.name} använder bilden "${st.bild}", som inte finns i grafik.js.`);
      if (RUTOR[t] || FOREMAL[t]) fel.push(`Tecknet "${t}" används både av monstret ${Klass.name} och av en ruta eller ett föremål.`);
    }
    for (const [t, f] of Object.entries(FOREMAL)) {
      if (!Grafik.finns(f.bild)) fel.push(`Föremålet "${t}" använder bilden "${f.bild}", som inte finns i grafik.js.`);
    }
    visaFel();
  }

  function visaFel() {
    const ruta = document.getElementById('fel');
    if (!ruta || (!fel.length && !varningar.length)) return;
    const lista = ruta.querySelector('ul');
    const rubrik = ruta.querySelector('h2');
    rubrik.textContent = fel.length ? 'Något i världen behöver rättas' : 'Kolla gärna det här';
    lista.innerHTML = '';
    for (const [text, typ] of [...fel.map((f) => [f, 'fel']), ...varningar.map((v) => [v, 'varning'])]) {
      const li = document.createElement('li');
      li.textContent = text;
      li.className = typ;
      lista.appendChild(li);
    }
    ruta.hidden = false;
    const stang = ruta.querySelector('button');
    if (stang) stang.onclick = () => { ruta.hidden = true; };
    for (const f of fel) console.warn('Runväktaren:', f);
    for (const v of varningar) console.info('Runväktaren:', v);
  }

  /* =================================================================
     VÄRLDEN – vad som har hänt i varje rum
     ================================================================= */
  let varld, spelare, rum, titelRum;
  let lage = 'titel';         // titel | spel | paus | byter | doende | dod | vinst
  let klocka = 0, dodTid = 0, vinstTid = 0;
  let statistik = { tid: 0, dodsfall: 0 };
  let byte = null, textRuta = null, skak = { tid: 0, styrka: 0 }, senastLast = -10;

  function nyVarld() {
    const v = { rum: {} };
    for (const [id, def] of Object.entries(RUM)) {
      v.rum[id] = { karta: def.karta.map((r) => r.split('')), besokt: false, sagt: false, rensad: false, besegrade: [] };
    }
    return v;
  }

  function startId() {
    const fran = decodeURIComponent((location.hash || '').slice(1));
    return RUM[fran] ? fran : SPEL.startRum;
  }

  /* =================================================================
     HJÄLTEN
     ================================================================= */
  class Spelare {
    constructor() {
      this.x = 0; this.y = 0;
      this.riktning = { x: 0, y: 1 };
      this.maxHp = SPEL.hjartan; this.hp = this.maxHp;
      this.nycklar = 0; this.glimmer = 0;
      this.attack = 0; this.oskadbar = 0; this.knuff = 0; this.kvx = 0; this.kvy = 0;
      this.gang = 0; this.gar = false;
      this.traffade = new Set();
    }
    get mittX() { return this.x + 8; }
    get mittY() { return this.y + 8; }
    vaggKropp(x = this.x, y = this.y) { return { x: x + 3, y: y + 5, w: 10, h: 10 }; }
    traffKropp() { return { x: this.x + 2, y: this.y + 2, w: 12, h: 12 }; }
    hela(n) { this.hp = Math.min(this.maxHp, this.hp + n); }
  }

  /* =================================================================
     RUTOR OCH KOLLISIONER
     ================================================================= */
  const tecken = (r, tx, ty) => (r.lage.karta[ty] ? r.lage.karta[ty][tx] : undefined);
  const arFast = (t) => { const r = RUTOR[t]; return !!(r && r.fast); };
  const overlapp = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;

  function rutorUnder(x, y, w, h, fn) {
    const x0 = Math.floor(x / RUTA), x1 = Math.floor((x + w - 0.001) / RUTA);
    const y0 = Math.floor(y / RUTA), y1 = Math.floor((y + h - 0.001) / RUTA);
    for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) if (fn(tx, ty) === false) return false;
    return true;
  }

  /* Används av monstren: får inte lämna rummet. */
  function ytaFri(x, y, w, h, genomVaggar) {
    if (x < 0 || y < 0 || x + w > BREDD || y + h > SPELHOJD) return false;
    if (genomVaggar) return true;
    return rutorUnder(x, y, w, h, (tx, ty) => !arFast(tecken(rum, tx, ty)));
  }

  /* Används av hjälten: får gå ut genom luckor där det finns en utgång. */
  function fastForSpelare(tx, ty) {
    if (tx < 0 || ty < 0 || tx >= KOLUMNER || ty >= RADER) {
      const hall = tx < 0 ? 'vast' : tx >= KOLUMNER ? 'ost' : ty < 0 ? 'norr' : 'soder';
      return !rum.def.utgangar[hall];
    }
    return arFast(tecken(rum, tx, ty));
  }
  function spelarenKanSta(x, y) {
    const k = spelare.vaggKropp(x, y);
    return rutorUnder(k.x, k.y, k.w, k.h, (tx, ty) => !fastForSpelare(tx, ty));
  }

  function flyttaSpelare(dx, dy, provaDorrar) {
    const p = spelare;
    for (const [axel, d] of [['x', dx], ['y', dy]]) {
      if (!d) continue;
      const nx = axel === 'x' ? p.x + d : p.x, ny = axel === 'y' ? p.y + d : p.y;
      if (spelarenKanSta(nx, ny)) { p.x = nx; p.y = ny; }
      else if (provaDorrar) provaLastaDorrar(nx, ny);
    }
  }

  function rata(axel, steg) {
    const p = spelare;
    const mal = Math.round(p[axel] / 8) * 8;
    const d = mal - p[axel];
    if (Math.abs(d) < 0.01) return;
    const flytt = Math.sign(d) * Math.min(Math.abs(d), steg);
    if (axel === 'x' ? spelarenKanSta(p.x + flytt, p.y) : spelarenKanSta(p.x, p.y + flytt)) p[axel] += flytt;
  }

  function provaLastaDorrar(nx, ny) {
    const k = spelare.vaggKropp(nx, ny);
    rutorUnder(k.x, k.y, k.w, k.h, (tx, ty) => {
      const r = RUTOR[tecken(rum, tx, ty)];
      if (!r || !r.last) return true;
      if (spelare.nycklar > 0) {
        spelare.nycklar--;
        oppnaDorr(tx, ty);
      } else if (klocka - senastLast > 3) {
        senastLast = klocka;
        Ljud.spela('last');
        visaText('Dörren är låst. Du behöver en nyckel.', 2.5);
      }
      return false;
    });
  }

  function oppnaDorr(tx, ty) {
    const ko = [[tx, ty]];
    while (ko.length) {
      const [x, y] = ko.pop();
      const r = RUTOR[tecken(rum, x, y)];
      if (!r || !r.last) continue;
      rum.lage.karta[y][x] = rum.tema.underlag;
      skapaPartiklar(x * RUTA + 8, y * RUTA + 8, 10, ['#8a5a30', '#3d3d45', '#e1b545'], 60);
      ko.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
    }
    Ljud.spela('dorr');
    skaka(0.2, 1);
    ritaBakgrund(rum);
  }

  /* =================================================================
     RUMMEN – bygg, rita bakgrund, fyll med monster och föremål
     ================================================================= */
  function byggRum(id, v = varld) {
    const def = RUM[id];
    const r = {
      id, def, lage: v.rum[id], tema: TEMAN[def.tema] || TEMAN.ang,
      monster: [], skott: [], foremal: [], partiklar: [], eldar: [],
      bakgrund: null, hadeMonster: false,
    };
    ritaBakgrund(r);
    return r;
  }

  function visningsTecken(r, t) {
    if (RUTOR[t]) return t;
    return r.tema.underlag;
  }

  function stranghash(s) { let h = 7; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 2654435761); return h >>> 0; }
  function slumptal(a, b, c) {
    let h = Math.imul(a, 374761393) ^ Math.imul(b, 668265263) ^ Math.imul(c, 2246822519);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  }

  function ritaBakgrund(r) {
    const fro = stranghash(r.id);
    r.eldar = [];
    r.bakgrund = [0, 1].map((fram) => {
      const c = document.createElement('canvas');
      c.width = BREDD; c.height = SPELHOJD;
      const bg = c.getContext('2d');
      for (let ty = 0; ty < RADER; ty++) {
        for (let tx = 0; tx < KOLUMNER; tx++) {
          const t = visningsTecken(r, r.lage.karta[ty][tx]);
          if (t === 'F' && fram === 0) r.eldar.push({ tx, ty });
          const info = {
            tema: r.tema, tx, ty, fram,
            granne: (dx, dy) => {
              const nx = tx + dx, ny = ty + dy;
              if (nx < 0 || ny < 0 || nx >= KOLUMNER || ny >= RADER) return t;
              return visningsTecken(r, r.lage.karta[ny][nx]);
            },
            slump: (n) => slumptal(tx + 1, ty + 1, n * 31 + fro),
          };
          (RUTOR[t] || RUTOR['.']).rita(bg, tx * RUTA, ty * RUTA, info);
        }
      }
      return c;
    });
  }

  function gaInIRum() {
    rum.lage.besokt = true;
    rum.monster = [];
    rum.foremal = [];
    rum.skott = [];
    const karta = rum.lage.karta;
    for (let ty = 0; ty < RADER; ty++) {
      for (let tx = 0; tx < KOLUMNER; tx++) {
        const t = karta[ty][tx];
        if (FOREMAL[t]) rum.foremal.push(nySak(t, tx * RUTA + 8, ty * RUTA + 8, { kart: { tx, ty } }));
        const Klass = MONSTER_TECKEN[t];
        if (Klass) {
          const id = tx + ',' + ty;
          if (rum.lage.besegrade.includes(id)) continue;
          const justering = (rum.def.justera && rum.def.justera[t]) || {};
          let m;
          try { m = new Klass(0, 0, justering); } catch (e) { console.error(e); continue; }
          const st = m.s.storlek;
          m.x = tx * RUTA + Math.max(0, (RUTA - st) / 2);
          m.y = ty * RUTA + Math.max(0, (RUTA - st) / 2);
          m.spel = api;
          m.kartId = id;
          m.framtrader = 0.45 + Math.random() * 0.25;
          rum.monster.push(m);
        }
      }
    }
    rum.hadeMonster = rum.monster.length > 0;
    if (rum.def.meddelande && !rum.lage.sagt) {
      rum.lage.sagt = true;
      visaText(rum.def.meddelande, 3.5);
    }
  }

  function placeraSpelareFritt() {
    if (spelarenKanSta(spelare.x, spelare.y)) return;
    for (let rad = 1; rad < 12; rad++) {
      for (let dy = -rad; dy <= rad; dy++) {
        for (let dx = -rad; dx <= rad; dx++) {
          const nx = spelare.x + dx * 4, ny = spelare.y + dy * 4;
          if (nx < 0 || ny < 0 || nx > BREDD - 16 || ny > SPELHOJD - 16) continue;
          if (spelarenKanSta(nx, ny)) { spelare.x = nx; spelare.y = ny; return; }
        }
      }
    }
  }

  function gaTillStart() {
    const id = startId();
    rum = byggRum(id);
    let hittad = false;
    rum.lage.karta.forEach((rad, ty) => rad.forEach((t, tx) => {
      if (t === '@' && !hittad) { spelare.x = tx * RUTA; spelare.y = ty * RUTA; hittad = true; }
    }));
    if (!hittad) { spelare.x = BREDD / 2 - 8; spelare.y = SPELHOJD / 2; }
    spelare.riktning = { x: 0, y: -1 };
    placeraSpelareFritt();
    gaInIRum();
  }

  function nyttSpel() {
    varld = nyVarld();
    spelare = new Spelare();
    statistik = { tid: 0, dodsfall: 0 };
    textRuta = null;
    gaTillStart();
    lage = 'spel';
    Ljud.spela('start');
  }

  function fortsatt() {
    spelare.hp = spelare.maxHp;
    spelare.attack = 0; spelare.knuff = 0; spelare.oskadbar = 0;
    textRuta = null;
    gaTillStart();
    lage = 'spel';
  }

  /* ---------- Rumsbyte med glidande skärm ---------- */
  function bytRum(hall) {
    const malId = rum.def.utgangar[hall];
    const r = RIKT[hall];
    const ny = byggRum(malId);
    let ex = spelare.x, ey = spelare.y;
    if (r.x > 0) ex = 0;
    if (r.x < 0) ex = BREDD - 16;
    if (r.y > 0) ey = 0;
    if (r.y < 0) ey = SPELHOJD - 16;
    byte = { gammal: rum, ny, r, t: 0, langd: 0.7, sx: spelare.x, sy: spelare.y, ex, ey };
    spelare.attack = 0; spelare.knuff = 0;
    textRuta = null;
    lage = 'byter';
  }

  function uppdateraByte(dt) {
    byte.t += dt;
    spelare.gang += dt;
    if (byte.t < byte.langd) return;
    rum = byte.ny;
    spelare.x = byte.ex; spelare.y = byte.ey;
    byte = null;
    placeraSpelareFritt();
    gaInIRum();
    lage = 'spel';
  }

  /* =================================================================
     SKOTT, FÖREMÅL OCH PARTIKLAR
     ================================================================= */
  function skapaSkott(o) {
    rum.skott.push(Object.assign({
      x: 0, y: 0, vx: 0, vy: 0, bild: 'pil', vrid: 0, skada: 0.5,
      blockbar: false, fran: 'monster', strale: false, snurrar: false, tid: 0, dod: false,
    }, o));
  }

  function nySak(typ, x, y, { kart = null, tid = Infinity } = {}) {
    return { typ, x, y, kart, tid, alder: 0, dod: false };
  }

  /* Lägger ett föremål i kartan så det ligger kvar tills du tar det. */
  function placeraForemal(typ, px, py) {
    let tx = Math.max(0, Math.min(KOLUMNER - 1, Math.floor(px / RUTA)));
    let ty = Math.max(0, Math.min(RADER - 1, Math.floor(py / RUTA)));
    const fri = (x, y) => x >= 0 && y >= 0 && x < KOLUMNER && y < RADER && !arFast(rum.lage.karta[y][x]) && !FOREMAL[rum.lage.karta[y][x]];
    if (!fri(tx, ty)) {
      outer: for (let rad = 1; rad < 6; rad++) {
        for (let dy = -rad; dy <= rad; dy++) for (let dx = -rad; dx <= rad; dx++) {
          if (fri(tx + dx, ty + dy)) { tx += dx; ty += dy; break outer; }
        }
      }
    }
    rum.lage.karta[ty][tx] = typ;
    rum.foremal.push(nySak(typ, tx * RUTA + 8, ty * RUTA + 8, { kart: { tx, ty } }));
    skapaPartiklar(tx * RUTA + 8, ty * RUTA + 8, 14, ['#fff6c2', '#ffd84a', '#ffffff'], 70);
  }

  function skapaPartiklar(x, y, antal, farger, fart = 60, { grav = 0, liv = 0.5, storlek = 2 } = {}) {
    for (let i = 0; i < antal; i++) {
      const a = Math.random() * Math.PI * 2, v = fart * (0.4 + Math.random() * 0.8);
      rum.partiklar.push({
        x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, grav,
        liv: liv * (0.6 + Math.random() * 0.6), max: liv, farg: farger[i % farger.length], st: storlek,
      });
    }
  }

  function skaka(tid, styrka) {
    if (LUGN) return;
    skak.tid = Math.max(skak.tid, tid);
    skak.styrka = Math.max(skak.styrka, styrka);
  }

  function visaText(text, tid = 4) { textRuta = { text, t: 0, tid }; }

  function skadaSpelare(skada, fx, fy) {
    const p = spelare;
    if (p.oskadbar > 0 || lage !== 'spel') return;
    p.hp = Math.max(0, p.hp - skada);
    p.oskadbar = SPEL.oskadbarTid;
    const l = Math.hypot(fx, fy) || 1;
    p.kvx = (fx / l) * 170; p.kvy = (fy / l) * 170; p.knuff = 0.15;
    p.attack = 0;
    Ljud.spela('aj');
    skaka(0.15, 2);
    if (p.hp <= 0) startaDod();
  }

  function monsterBesegrat(m) {
    Ljud.spela(m.s.boss ? 'bossDod' : 'besegrad');
    const farger = m.s.boss ? ['#ffd23a', '#ffffff', '#7aa846', '#e2603a'] : ['#ffffff', '#ffe27a', '#ff9a3c'];
    skapaPartiklar(m.mittX, m.mittY, m.s.boss ? 50 : 12, farger, m.s.boss ? 110 : 70, { liv: m.s.boss ? 1 : 0.45 });
    if (m.s.boss) skaka(0.7, 4);
    if (m.s.engang && m.kartId) rum.lage.besegrade.push(m.kartId);
    if (m.s.tappar && FOREMAL[m.s.tappar]) {
      placeraForemal(m.s.tappar, m.mittX, m.mittY);
    } else if (Math.random() < m.s.droppChans) {
      const typ = spelare.hp < spelare.maxHp && Math.random() < 0.5 ? 'h' : 'g';
      rum.foremal.push(nySak(typ, m.mittX, m.mittY, { tid: 9 }));
    }
  }

  function vinn() {
    lage = 'vinst';
    vinstTid = 0;
    textRuta = null;
    rum.skott = [];
    Ljud.spela('vinst');
  }

  function startaDod() {
    lage = 'doende';
    dodTid = 0;
    rum.skott = [];
    statistik.dodsfall++;
    Ljud.spela('dod');
  }

  /* Det här är allt monstren och föremålen får använda av motorn. */
  const api = {
    get spelare() { return spelare; },
    get rum() { return rum; },
    ytaFri, skapaSkott, skaka, visaText, vinn, monsterBesegrat,
    ljud: (namn) => Ljud.spela(namn),
    partiklar: (x, y, antal, farger, fart) => skapaPartiklar(x, y, antal, farger, fart),
  };

  /* =================================================================
     UPPDATERING – en gång per bildruta (60 gånger i sekunden)
     ================================================================= */
  const SVARD_TID = 0.26;

  function svardPlats(p) {
    const r = p.riktning;
    const e = SVARD_TID - p.attack;
    const ut = e < 0.05 ? 0.45 : e > 0.21 ? 0.6 : 1;
    const drag = Math.round((1 - ut) * 9);
    if (r.y > 0) return { bild: Grafik.bild('svard', 0, { vrid: 0 }), x: p.x + 6, y: p.y + 11 - drag, box: { x: p.x + 7, y: p.y + 15 - drag, w: 6, h: 11 } };
    if (r.y < 0) return { bild: Grafik.bild('svard', 0, { vrid: 180 }), x: p.x + 2, y: p.y - 10 + drag, box: { x: p.x + 3, y: p.y - 10 + drag, w: 6, h: 11 } };
    if (r.x > 0) return { bild: Grafik.bild('svard', 0, { vrid: 270 }), x: p.x + 11 - drag, y: p.y + 5, box: { x: p.x + 15 - drag, y: p.y + 6, w: 11, h: 6 } };
    return { bild: Grafik.bild('svard', 0, { vrid: 90 }), x: p.x - 10 + drag, y: p.y + 5, box: { x: p.x - 10 + drag, y: p.y + 6, w: 11, h: 6 } };
  }

  const vridFor = (r) => (r.y > 0 ? 0 : r.y < 0 ? 180 : r.x > 0 ? 270 : 90);

  function startaAttack() {
    const p = spelare;
    p.attack = SVARD_TID;
    p.traffade.clear();
    Ljud.spela('svard');
    if (SPEL.svardStrale && p.hp >= p.maxHp && !rum.skott.some((s) => s.fran === 'spelare')) {
      const r = p.riktning;
      skapaSkott({
        x: p.mittX + r.x * 14 + (r.y ? 2 : 0), y: p.mittY + r.y * 14 + (r.x ? 1 : 0),
        vx: r.x * SPEL.stralFart, vy: r.y * SPEL.stralFart,
        bild: 'svard', vrid: vridFor(r), skada: SPEL.svardSkada, fran: 'spelare', strale: true,
      });
      Ljud.spela('strale');
    }
  }

  const monsterKropp = (m) => {
    const o = (m.s.storlek - m.s.traffyta) / 2;
    return { x: m.x + o, y: m.y + o, w: m.s.traffyta, h: m.s.traffyta };
  };
  const aktiv = (m) => !m.dod && m.synlig && !(m.framtrader > 0);

  function svardetTraffar() {
    const p = spelare;
    const e = SVARD_TID - p.attack;
    if (e < 0.03 || e > 0.22) return;
    const { box } = svardPlats(p);
    for (const m of rum.monster) {
      if (!aktiv(m) || p.traffade.has(m)) continue;
      if (overlapp(box, monsterKropp(m))) {
        if (m.traffad(SPEL.svardSkada, p.riktning.x, p.riktning.y)) p.traffade.add(m);
      }
    }
    // hugg bort buskar
    rutorUnder(box.x, box.y, box.w, box.h, (tx, ty) => {
      const t = tecken(rum, tx, ty);
      const r = RUTOR[t];
      if (r && r.huggbar) {
        rum.lage.karta[ty][tx] = rum.tema.underlag;
        const c = rum.tema.buske;
        skapaPartiklar(tx * RUTA + 8, ty * RUTA + 8, 12, [c.bas, c.ljus, c.mork, c.bar], 55, { grav: 160, liv: 0.6 });
        Ljud.spela('buske');
        if (Math.random() < 0.18) rum.foremal.push(nySak(Math.random() < 0.5 ? 'h' : 'g', tx * RUTA + 8, ty * RUTA + 8, { tid: 9 }));
        ritaBakgrund(rum);
      }
      return true;
    });
  }

  function uppdateraSpelare(dt) {
    const p = spelare;
    if (p.oskadbar > 0) p.oskadbar -= dt;
    p.gar = false;
    if (p.knuff > 0) {
      p.knuff -= dt;
      flyttaSpelare(p.kvx * dt, p.kvy * dt, false);
      return;
    }
    if (p.attack > 0) {
      p.attack -= dt;
      svardetTraffar();
      return;
    }
    if (tryckt('attack')) { startaAttack(); svardetTraffar(); return; }
    const r = aktuellRiktning();
    if (r) {
      p.riktning = r;
      p.gar = true;
      const steg = SPEL.spelarFart * dt;
      flyttaSpelare(r.x * steg, r.y * steg, true);
      rata(r.x ? 'y' : 'x', steg);
      p.gang += dt;
    }
    // genom en lucka och ut ur rummet?
    const u = rum.def.utgangar;
    if (p.x < -8 && u.vast) bytRum('vast');
    else if (p.x > BREDD - 8 && u.ost) bytRum('ost');
    else if (p.y < -8 && u.norr) bytRum('norr');
    else if (p.y > SPELHOJD - 8 && u.soder) bytRum('soder');
  }

  function uppdateraSkott(dt) {
    const p = spelare;
    for (const s of rum.skott) {
      s.tid += dt;
      s.x += s.vx * dt; s.y += s.vy * dt;
      if (s.x < -8 || s.y < -8 || s.x > BREDD + 8 || s.y > SPELHOJD + 8) { s.dod = true; continue; }
      const t = tecken(rum, Math.floor(s.x / RUTA), Math.floor(s.y / RUTA));
      const r = RUTOR[t];
      if (r && r.fast && !r.lag) {
        s.dod = true;
        skapaPartiklar(s.x, s.y, s.strale ? 8 : 4, s.strale ? ['#ffffff', '#8fe8ff'] : ['#c9c3dc', '#ffffff'], 50);
        continue;
      }
      const box = { x: s.x - 3, y: s.y - 3, w: 6, h: 6 };
      if (s.fran === 'monster') {
        if (lage === 'spel' && overlapp(box, p.traffKropp())) {
          const l = Math.hypot(s.vx, s.vy) || 1;
          const mot = (s.vx / l) * p.riktning.x + (s.vy / l) * p.riktning.y;
          if (s.blockbar && p.attack <= 0 && p.knuff <= 0 && mot < -0.7) {
            Ljud.spela('block');
            skapaPartiklar(s.x, s.y, 6, ['#ffffff', '#d7d3c8'], 60);
          } else {
            skadaSpelare(s.skada, s.vx, s.vy);
          }
          s.dod = true;
        }
      } else {
        for (const m of rum.monster) {
          if (!aktiv(m) || !overlapp(box, monsterKropp(m))) continue;
          m.traffad(s.skada, s.vx, s.vy);
          s.dod = true;
          break;
        }
        if (s.dod && s.strale) skapaPartiklar(s.x, s.y, 8, ['#ffffff', '#8fe8ff', '#ffe27a'], 80);
      }
    }
    rum.skott = rum.skott.filter((s) => !s.dod);
  }

  function uppdateraForemal(dt) {
    const kropp = spelare.traffKropp();
    for (const s of rum.foremal) {
      s.alder += dt;
      if (s.tid !== Infinity) { s.tid -= dt; if (s.tid <= 0) { s.dod = true; continue; } }
      if (lage !== 'spel') continue;
      if (overlapp({ x: s.x - 5, y: s.y - 6, w: 10, h: 12 }, kropp)) {
        s.dod = true;
        if (s.kart) rum.lage.karta[s.kart.ty][s.kart.tx] = rum.tema.underlag;
        skapaPartiklar(s.x, s.y, 6, ['#ffffff', '#fff6c2'], 40);
        FOREMAL[s.typ].tag(api);
        if (lage !== 'spel') break;
      }
    }
    rum.foremal = rum.foremal.filter((s) => !s.dod);
  }

  function uppdateraPartiklar(r, dt) {
    for (const q of r.partiklar) {
      q.liv -= dt; q.vy += q.grav * dt;
      q.x += q.vx * dt; q.y += q.vy * dt;
      q.vx *= 0.94; if (!q.grav) q.vy *= 0.94;
    }
    r.partiklar = r.partiklar.filter((q) => q.liv > 0);
  }

  function uppdateraSpel(dt) {
    statistik.tid += dt;
    uppdateraSpelare(dt);
    if (lage !== 'spel') return;
    for (const m of rum.monster) {
      if (m.framtrader > 0) { m.framtrader -= dt; continue; }
      try { m.uppdatera(dt); } catch (e) { console.error(e); m.dod = true; }
    }
    rum.monster = rum.monster.filter((m) => !m.dod);
    // monster som nuddar hjälten
    const kropp = spelare.traffKropp();
    for (const m of rum.monster) {
      if (aktiv(m) && overlapp(monsterKropp(m), kropp)) {
        skadaSpelare(m.s.skada, spelare.mittX - m.mittX, spelare.mittY - m.mittY);
        break;
      }
    }
    uppdateraSkott(dt);
    uppdateraForemal(dt);
    // alla monster besegrade?
    const n = rum.def.narRensat;
    if (n && !rum.lage.rensad && rum.hadeMonster && rum.monster.length === 0) {
      rum.lage.rensad = true;
      placeraForemal(n.foremal, n.x * RUTA + 8, n.y * RUTA + 8);
      Ljud.spela('hemlighet');
    }
  }

  function uppdatera(dt) {
    klocka += dt;
    if (tryckt('ljud')) vaxlaLjud();
    if (skak.tid > 0) { skak.tid -= dt; if (skak.tid <= 0) skak.styrka = 0; }
    if (textRuta) { textRuta.t += dt; if (textRuta.t > textRuta.text.length / 45 + textRuta.tid) textRuta = null; }

    switch (lage) {
      case 'titel':
        if (tryckt('start') || tryckt('attack')) nyttSpel();
        break;
      case 'spel':
        if (tryckt('paus') || tryckt('start')) { lage = 'paus'; break; }
        uppdateraSpel(dt);
        uppdateraPartiklar(rum, dt);
        break;
      case 'paus':
        if (tryckt('paus') || tryckt('start') || tryckt('attack')) lage = 'spel';
        break;
      case 'byter':
        uppdateraByte(dt);
        break;
      case 'doende':
        dodTid += dt;
        uppdateraPartiklar(rum, dt);
        if (dodTid > 1.3 && dodTid - dt <= 1.3) skapaPartiklar(spelare.mittX, spelare.mittY, 16, ['#ffffff', '#6b98ea', '#e2603a'], 70, { liv: 0.8 });
        if (dodTid > 2.4) lage = 'dod';
        break;
      case 'dod':
        if (tryckt('start') || tryckt('attack')) fortsatt();
        break;
      case 'vinst':
        vinstTid += dt;
        uppdateraPartiklar(rum, dt);
        if (Math.random() < dt * 8) skapaPartiklar(spelare.mittX, spelare.y - 8, 2, ['#fff6c2', '#ffd84a'], 50, { liv: 0.8 });
        if (vinstTid > 2 && (tryckt('start') || tryckt('attack'))) nyttSpel();
        break;
    }
    nyss.clear();
  }

  /* =================================================================
     RITNING
     ================================================================= */
  function text(str, x, y, { farg = FARG.text, storlek = 8, font = TEXT, justera = 'left', skugga = true } = {}) {
    g.font = `${storlek}px ${font}`;
    g.textAlign = justera;
    g.textBaseline = 'alphabetic';
    if (skugga) { g.fillStyle = 'rgba(0,0,0,0.75)'; g.fillText(str, x + 1, y + 1); }
    g.fillStyle = farg;
    g.fillText(str, x, y);
  }

  function radbryt(str, bredd, storlek = 8) {
    g.font = `${storlek}px ${TEXT}`;
    const rader = [];
    let rad = '';
    for (const ord of str.split(' ')) {
      const prov = rad ? rad + ' ' + ord : ord;
      if (g.measureText(prov).width > bredd && rad) { rader.push(rad); rad = ord; } else rad = prov;
    }
    if (rad) rader.push(rad);
    return rader;
  }

  const bgRam = () => Math.floor(klocka * 2) % 2;

  function ritaRumBakgrund(r, ox, oy) {
    g.drawImage(r.bakgrund[bgRam()], Math.round(ox), Math.round(oy));
  }

  function ritaSpelareVid(x, y) {
    const p = spelare;
    if ((lage === 'spel' || lage === 'paus') && p.oskadbar > 0 && Math.floor(p.oskadbar * 16) % 2 === 0) return;
    let r = p.riktning;
    if (lage === 'doende') {
      if (dodTid > 1.3) return;
      r = [{ x: 0, y: 1 }, { x: -1, y: 0 }, { x: 0, y: -1 }, { x: 1, y: 0 }][Math.floor(dodTid / 0.08) % 4];
    }
    if (lage === 'vinst') r = { x: 0, y: 1 };
    const namn = r.y > 0 ? 'hjalte_ner' : r.y < 0 ? 'hjalte_upp' : 'hjalte_sida';
    const gar = (p.gar || lage === 'byter') && p.attack <= 0 && lage !== 'vinst';
    const ram = gar ? Math.floor(p.gang * 7) % 2 : 0;
    const kropp = Grafik.bild(namn, ram, { spegel: r.x < 0 });
    const sv = p.attack > 0 && lage === 'spel' ? svardPlats(p) : null;
    const ox = x - p.x, oy = y - p.y;
    if (sv && r.y < 0) g.drawImage(sv.bild, Math.round(sv.x + ox), Math.round(sv.y + oy));
    g.drawImage(kropp, Math.round(x), Math.round(y));
    if (sv && r.y >= 0) g.drawImage(sv.bild, Math.round(sv.x + ox), Math.round(sv.y + oy));
    if (lage === 'vinst') {
      const sol = Grafik.bild('solsten');
      const lyft = Math.min(1, vinstTid * 2);
      g.drawImage(sol, Math.round(x), Math.round(y - 4 - 12 * lyft));
    }
  }

  function ritaPuff(m) {
    const t = Math.max(0, Math.min(1, 1 - m.framtrader / 0.6));
    const rad = 2 + t * 7;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4 + t * 2;
      const st = t < 0.7 ? 3 : 2;
      g.fillStyle = i % 2 ? '#ffffff' : '#c9c3dc';
      g.fillRect(Math.round(m.mittX + Math.cos(a) * rad - st / 2), Math.round(m.mittY + Math.sin(a) * rad - st / 2), st, st);
    }
  }

  function ritaSak(s) {
    const info = FOREMAL[s.typ];
    if (!info) return;
    if (s.tid < 2.5 && Math.floor(s.tid * 10) % 2) return;
    const b = Grafik.bild(info.bild);
    const gung = info.glittrar ? Math.round(Math.sin(s.alder * 3) * 1.5) : 0;
    if (info.glittrar) {
      const glans = g.createRadialGradient(s.x, s.y, 1, s.x, s.y, 14);
      glans.addColorStop(0, 'rgba(255,240,170,0.35)');
      glans.addColorStop(1, 'rgba(255,240,170,0)');
      g.fillStyle = glans;
      g.fillRect(s.x - 14, s.y - 14, 28, 28);
      if (Math.floor(s.alder * 3) % 4 === 0) {
        g.fillStyle = '#ffffff';
        g.fillRect(Math.round(s.x + 5), Math.round(s.y - 7), 1, 3);
        g.fillRect(Math.round(s.x + 4), Math.round(s.y - 6), 3, 1);
      }
    }
    g.fillStyle = 'rgba(0,0,0,0.25)';
    g.fillRect(Math.round(s.x - b.width / 2 + 1), Math.round(s.y + b.height / 2 - 1), b.width - 2, 2);
    g.drawImage(b, Math.round(s.x - b.width / 2), Math.round(s.y - b.height / 2) + gung);
  }

  function ritaSkott(s) {
    let val = { vrid: s.vrid };
    if (s.strale) {
      val.palett = Math.floor(s.tid * 24) % 2
        ? { w: '#ffffff', v: '#8fe8ff', o: '#2f6fe0', g: '#ffe27a', h: '#ffe27a' }
        : { w: '#fff6c2', v: '#ffb04a', o: '#e2483a', g: '#ffffff', h: '#ffffff' };
    }
    const b = Grafik.bild(s.bild, 0, val);
    g.drawImage(b, Math.round(s.x - b.width / 2), Math.round(s.y - b.height / 2));
  }

  function ritaInnehall(r) {
    // varmt sken från eldfat
    for (const e of r.eldar) {
      const cx = e.tx * RUTA + 8, cy = e.ty * RUTA + 6;
      const rad = 30 + Math.sin(klocka * 9 + e.tx) * 2;
      const glans = g.createRadialGradient(cx, cy, 2, cx, cy, rad);
      glans.addColorStop(0, 'rgba(255,170,70,0.32)');
      glans.addColorStop(1, 'rgba(255,170,70,0)');
      g.fillStyle = glans;
      g.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
    }
    for (const s of r.foremal) ritaSak(s);
    for (const m of r.monster) {
      if (m.dod) continue;
      if (m.framtrader > 0) ritaPuff(m); else m.rita(g);
    }
    if (lage !== 'byter') ritaSpelareVid(spelare.x, spelare.y);
    for (const s of r.skott) ritaSkott(s);
    for (const q of r.partiklar) {
      g.globalAlpha = Math.max(0, Math.min(1, q.liv / q.max * 1.5));
      g.fillStyle = q.farg;
      g.fillRect(Math.round(q.x - q.st / 2), Math.round(q.y - q.st / 2), q.st, q.st);
    }
    g.globalAlpha = 1;
  }

  function ritaBossMatare(r) {
    const boss = r.monster.find((m) => m.s.boss && !m.dod && !(m.framtrader > 0));
    if (!boss) return;
    const x = 64, y = SPELHOJD - 10, w = 128;
    text(boss.s.namn || 'Boss', x, y - 3, { storlek: 8, farg: FARG.guld });
    g.fillStyle = '#0e0c18'; g.fillRect(x - 1, y - 1, w + 2, 6);
    g.fillStyle = '#3a2232'; g.fillRect(x, y, w, 4);
    g.fillStyle = '#e8344d'; g.fillRect(x, y, Math.round((w * Math.max(0, boss.hp)) / boss.s.hp), 4);
    g.fillStyle = '#ff8a9a'; g.fillRect(x, y, Math.round((w * Math.max(0, boss.hp)) / boss.s.hp), 1);
  }

  function ritaTextRuta() {
    if (!textRuta) return;
    const rader = radbryt(textRuta.text, 220);
    const visa = Math.floor(textRuta.t * 45);
    const kvar = textRuta.text.length / 45 + textRuta.tid - textRuta.t;
    const h = rader.length * 10 + 9;
    g.globalAlpha = Math.max(0, Math.min(1, kvar * 3));
    g.fillStyle = 'rgba(14,12,24,0.9)';
    g.fillRect(12, 6, 232, h);
    g.fillStyle = '#a8771f';
    g.fillRect(12, 6, 232, 1); g.fillRect(12, 6 + h - 1, 232, 1);
    g.fillRect(12, 6, 1, h); g.fillRect(243, 6, 1, h);
    let tecknat = 0;
    rader.forEach((rad, i) => {
      const del = rad.slice(0, Math.max(0, visa - tecknat));
      tecknat += rad.length + 1;
      if (del) text(del, 18, 15 + i * 10, { skugga: false });
    });
    g.globalAlpha = 1;
  }

  /* ---------- HUD: karta, räknare, rumsnamn och hjärtan ---------- */
  let kartlayout = null;
  function raknaKarta() {
    const pos = {}, ko = [SPEL.startRum];
    if (!RUM[SPEL.startRum]) return { pos: {}, minX: 0, minY: 0, maxX: 0, maxY: 0 };
    pos[SPEL.startRum] = { x: 0, y: 0 };
    const upptagen = new Set(['0,0']);
    while (ko.length) {
      const id = ko.shift();
      for (const [hall, mal] of Object.entries(RUM[id].utgangar || {})) {
        if (pos[mal] || !RIKT[hall] || !RUM[mal]) continue;
        const p = { x: pos[id].x + RIKT[hall].x, y: pos[id].y + RIKT[hall].y };
        if (upptagen.has(p.x + ',' + p.y)) continue;
        upptagen.add(p.x + ',' + p.y);
        pos[mal] = p;
        ko.push(mal);
      }
    }
    const v = Object.values(pos);
    return {
      pos,
      minX: Math.min(...v.map((p) => p.x)), maxX: Math.max(...v.map((p) => p.x)),
      minY: Math.min(...v.map((p) => p.y)), maxY: Math.max(...v.map((p) => p.y)),
    };
  }

  function ritaHud() {
    g.fillStyle = FARG.hud;
    g.fillRect(0, 0, BREDD, HUD);
    g.fillStyle = '#2a2540';
    g.fillRect(0, HUD - 1, BREDD, 1);

    // Minikarta
    const kx = 8, ky = 8, kw = 62, kh = 32;
    g.fillStyle = '#1b1828';
    g.fillRect(kx, ky, kw, kh);
    if (!kartlayout) kartlayout = raknaKarta();
    const L = kartlayout;
    const kol = L.maxX - L.minX + 1, rad = L.maxY - L.minY + 1;
    const cw = Math.max(3, Math.min(14, Math.floor((kw - 6 - (kol - 1) * 2) / kol)));
    const ch = Math.max(2, Math.min(8, Math.floor((kh - 6 - (rad - 1) * 2) / rad)));
    const bx = kx + Math.floor((kw - (kol * cw + (kol - 1) * 2)) / 2);
    const by = ky + Math.floor((kh - (rad * ch + (rad - 1) * 2)) / 2);
    const besokt = (id) => varld && varld.rum[id] && varld.rum[id].besokt;
    for (const [id, p] of Object.entries(L.pos)) {
      const x = bx + (p.x - L.minX) * (cw + 2), y = by + (p.y - L.minY) * (ch + 2);
      const kand = besokt(id) || Object.values(RUM[id].utgangar || {}).some(besokt);
      if (rum && id === rum.id) {
        g.fillStyle = Math.floor(klocka * 3) % 2 ? FARG.guld : '#fff0b8';
        g.fillRect(x, y, cw, ch);
      } else if (besokt(id)) {
        g.fillStyle = '#5b5470';
        g.fillRect(x, y, cw, ch);
      } else if (kand) {
        g.fillStyle = '#3a3550';
        g.fillRect(x, y, cw, 1); g.fillRect(x, y + ch - 1, cw, 1);
        g.fillRect(x, y, 1, ch); g.fillRect(x + cw - 1, y, 1, ch);
      }
    }

    // Glimmer och nycklar
    const p = spelare;
    g.drawImage(Grafik.bild('glimmer'), 82, 9);
    text('× ' + String(p ? p.glimmer : 0).padStart(2, '0'), 95, 17);
    g.drawImage(Grafik.bild('nyckel'), 83, 24);
    text('× ' + (p ? p.nycklar : 0), 95, 35);

    // Rumsnamn
    if (rum) text(rum.def.namn, 136, 17, { storlek: 12, font: RUBRIK, farg: FARG.guld });

    // Hjärtan
    if (p) {
      const hel = Grafik.bild('hjarta');
      const tom = Grafik.bild('hjarta', 0, { palett: { r: '#3a2232', l: '#3a2232' } });
      for (let i = 0; i < p.maxHp; i++) {
        const x = 136 + (i % 10) * 9, y = 24 + Math.floor(i / 10) * 9;
        g.drawImage(tom, x, y);
        if (p.hp >= i + 1) g.drawImage(hel, x, y);
        else if (p.hp >= i + 0.5) g.drawImage(hel, 0, 0, 4, 7, x, y, 4, 7);
      }
    }
  }

  /* ---------- Skärmar: titel, paus, död, vinst ---------- */
  function morkna(alfa, farg = '14,12,24') {
    g.fillStyle = `rgba(${farg},${alfa})`;
    g.fillRect(0, 0, BREDD, HOJD);
  }

  const pekskarm = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;

  function ritaTitel() {
    g.fillStyle = FARG.hud;
    g.fillRect(0, 0, BREDD, HOJD);
    if (titelRum) g.drawImage(titelRum.bakgrund[bgRam()], 0, 24);
    morkna(0.74);
    g.font = `48px ${RUBRIK}`;
    const rubrikStorlek = Math.min(48, Math.floor(48 * 232 / Math.max(1, g.measureText('Runväktaren').width)));
    text('Runväktaren', 128, 69, { storlek: rubrikStorlek, font: RUBRIK, farg: '#3a2410', justera: 'center', skugga: false });
    text('Runväktaren', 128, 66, { storlek: rubrikStorlek, font: RUBRIK, farg: FARG.guld, justera: 'center', skugga: false });
    text('Ett äventyr i fem rum', 128, 84, { farg: FARG.dov, justera: 'center' });

    // Figurerna i spelet
    const rad = [['hjalte_ner', {}], ['slem', {}], ['vatte', {}], ['lyktgubbe', {}],
      ['vatte', { palett: { r: '#3d7a3a', R: '#6fb35a' } }], ['stenbagge', {}]];
    const y = 108;
    let x = 30;
    rad.forEach(([namn, val], i) => {
      const ram = Math.floor(klocka * 4 + i) % Grafik.antalRamar(namn);
      g.drawImage(Grafik.bild(namn, ram, val), x, y + (i === 0 ? 0 : 0));
      x += i === 0 ? 30 : 22;
    });
    g.drawImage(Grafik.bild('troll', Math.floor(klocka * 2) % 2), 194, y - 16);

    if (LUGN || Math.floor(klocka * 2) % 2 === 0) {
      text(pekskarm ? 'Tryck på A för att börja' : 'Tryck Enter för att börja', 128, 160, { justera: 'center', storlek: 10 });
    }
    if (pekskarm) {
      text('Korset: gå   A: svärd   Start: paus', 128, 186, { farg: FARG.dov, justera: 'center' });
    } else {
      text('Pilar / WASD: gå    Mellanslag / J: svärd', 128, 184, { farg: FARG.dov, justera: 'center' });
      text('P: paus    M: ljud av och på', 128, 196, { farg: FARG.dov, justera: 'center' });
    }
  }

  function ritaOverlagg() {
    if (lage === 'paus') {
      morkna(0.6);
      text('Paus', 128, 116, { storlek: 36, font: RUBRIK, farg: FARG.guld, justera: 'center' });
      text(pekskarm ? 'Tryck Start för att fortsätta' : 'Tryck P för att fortsätta', 128, 136, { justera: 'center', farg: FARG.dov });
    } else if (lage === 'doende') {
      morkna(Math.min(0.5, dodTid * 0.4), '120,10,30');
    } else if (lage === 'dod') {
      morkna(0.8, '30,6,14');
      text('Du föll …', 128, 110, { storlek: 36, font: RUBRIK, farg: '#ff8a9a', justera: 'center' });
      text('Men en runväktare ger inte upp.', 128, 130, { justera: 'center', farg: FARG.text });
      if (LUGN || Math.floor(klocka * 2) % 2 === 0) {
        text(pekskarm ? 'Tryck på A för att fortsätta' : 'Tryck Enter för att fortsätta', 128, 152, { justera: 'center', farg: FARG.dov });
      }
    } else if (lage === 'vinst' && vinstTid > 1.2) {
      morkna(Math.min(0.78, (vinstTid - 1.2) * 0.8));
      if (vinstTid > 1.8) {
        const sol = Grafik.bild('solsten');
        const glans = g.createRadialGradient(128, 86, 4, 128, 86, 44);
        glans.addColorStop(0, 'rgba(255,220,110,0.55)');
        glans.addColorStop(1, 'rgba(255,220,110,0)');
        g.fillStyle = glans;
        g.fillRect(84, 42, 88, 88);
        g.drawImage(sol, 104, 62, 48, 48);
        text('Solstenen är tillbaka!', 128, 140, { storlek: 24, font: RUBRIK, farg: FARG.guld, justera: 'center' });
        const min = Math.floor(statistik.tid / 60), sek = Math.floor(statistik.tid % 60);
        text(`Tid ${min}:${String(sek).padStart(2, '0')}    Glimmer ${spelare.glimmer}    Fall ${statistik.dodsfall}`, 128, 160, { justera: 'center', farg: FARG.text });
        if (vinstTid > 2 && (LUGN || Math.floor(klocka * 2) % 2 === 0)) {
          text(pekskarm ? 'Tryck på A för att spela igen' : 'Tryck Enter för att spela igen', 128, 184, { justera: 'center', farg: FARG.dov });
        }
      }
    }
  }

  function rita() {
    g.setTransform(skala, 0, 0, skala, 0, 0);
    g.imageSmoothingEnabled = false;
    if (lage === 'titel') { ritaTitel(); return; }

    g.fillStyle = FARG.hud;
    g.fillRect(0, 0, BREDD, HOJD);
    let sx = 0, sy = 0;
    if (skak.tid > 0) {
      sx = Math.round((Math.random() * 2 - 1) * skak.styrka);
      sy = Math.round((Math.random() * 2 - 1) * skak.styrka);
    }
    g.save();
    g.beginPath(); g.rect(0, HUD, BREDD, SPELHOJD); g.clip();
    g.translate(sx, HUD + sy);
    if (lage === 'byter' && byte) {
      const t0 = Math.min(1, byte.t / byte.langd);
      const t = t0 < 0.5 ? 2 * t0 * t0 : 1 - Math.pow(-2 * t0 + 2, 2) / 2;
      const dx = byte.r.x * BREDD, dy = byte.r.y * SPELHOJD;
      const ox = -dx * t, oy = -dy * t;
      ritaRumBakgrund(byte.gammal, ox, oy);
      ritaRumBakgrund(byte.ny, ox + dx, oy + dy);
      const px = byte.sx + (byte.ex + dx - byte.sx) * t + ox;
      const py = byte.sy + (byte.ey + dy - byte.sy) * t + oy;
      ritaSpelareVid(px, py);
    } else {
      ritaRumBakgrund(rum, 0, 0);
      ritaInnehall(rum);
      ritaBossMatare(rum);
      ritaTextRuta();
    }
    g.restore();
    ritaHud();
    ritaOverlagg();
  }

  /* =================================================================
     STORLEK OCH HUVUDSLINGA
     ================================================================= */
  function anpassa() {
    const ram = canvas.parentElement;
    const b = ram.clientWidth || window.innerWidth;
    const h = ram.clientHeight || window.innerHeight;
    const dpr = window.devicePixelRatio || 1;
    const passning = Math.max(0.5, Math.min(b / BREDD, h / HOJD));
    skala = Math.max(1, Math.round(passning * dpr));
    canvas.width = BREDD * skala;
    canvas.height = HOJD * skala;
    canvas.style.width = Math.floor(BREDD * passning) + 'px';
    canvas.style.height = Math.floor(HOJD * passning) + 'px';
  }

  let senast = performance.now(), ackumulator = 0;
  const STEG = 1 / 60;
  function slinga(nu) {
    ackumulator += Math.min(0.1, (nu - senast) / 1000);
    senast = nu;
    while (ackumulator >= STEG) {
      try { uppdatera(STEG); } catch (e) { console.error(e); }
      ackumulator -= STEG;
    }
    try { rita(); } catch (e) { console.error(e); }
    requestAnimationFrame(slinga);
  }

  /* ---------- Spara läget om sidan laddas om under spelets gång ---------- */
  function sparaLage() {
    if (!varld || !rum || lage === 'titel') return {};
    return {
      rumId: rum.id,
      varld: { rum: Object.fromEntries(Object.entries(varld.rum).map(([id, l]) => [id, { ...l, karta: l.karta.map((r) => r.join('')) }])) },
      spelare: { x: spelare.x, y: spelare.y, hp: spelare.hp, maxHp: spelare.maxHp, nycklar: spelare.nycklar, glimmer: spelare.glimmer },
      statistik,
    };
  }

  function aterstall(data) {
    try {
      if (!data || !data.rumId || !RUM[data.rumId]) return false;
      varld = nyVarld();
      for (const [id, l] of Object.entries(data.varld.rum)) {
        if (!varld.rum[id]) continue;
        Object.assign(varld.rum[id], l, { karta: l.karta.map((r) => r.padEnd(KOLUMNER, '#').slice(0, KOLUMNER).split('')) });
      }
      spelare = new Spelare();
      Object.assign(spelare, data.spelare);
      statistik = data.statistik || statistik;
      rum = byggRum(data.rumId);
      placeraSpelareFritt();
      gaInIRum();
      lage = 'paus';
      return true;
    } catch (e) {
      console.warn('Kunde inte återställa spelet', e);
      return false;
    }
  }

  function start(data) {
    kontrolleraVarlden();
    kopplaPekskarm();
    anpassa();
    if (window.ResizeObserver) new ResizeObserver(anpassa).observe(canvas.parentElement);
    window.addEventListener('resize', anpassa);
    titelRum = byggRum(RUM[SPEL.startRum] ? SPEL.startRum : Object.keys(RUM)[0], nyVarld());
    if (!aterstall(data)) lage = 'titel';
    if (document.fonts && document.fonts.load) {
      document.fonts.load('12px "Jacquard 12"').catch(() => {});
      document.fonts.load('8px "Pixelify Sans"').catch(() => {});
    }
    requestAnimationFrame((t) => { senast = t; slinga(t); });
  }

  // Exponera lite för felsökning i konsolen: Runvaktaren.spelare.hp = 99
  window.Runvaktaren = {
    get spelare() { return spelare; },
    get rum() { return rum; },
    get lage() { return lage; },
    nyttSpel,
    gaTill(id) { if (!RUM[id] || !spelare) return; rum = byggRum(id); spelare.x = 120; spelare.y = 128; placeraSpelareFritt(); gaInIRum(); lage = 'spel'; },
  };

  const hot = window.claude && window.claude.hot;
  if (hot && typeof hot.snapshot === 'function') { try { hot.snapshot(sparaLage); } catch (_) { /* ok */ } }
  if (hot && typeof hot.ready === 'function') hot.ready(start);
  else start((hot && hot.data) || {});
})();
