// "Vem spelar?" för alla spel: samma spelare och framsteg på alla enheter, utan inloggning.
// En öppen lista, som en topplista. Man skriver sitt namn en gång. Databasen: supabase/spelare.sql.
//
//   <script src="https://jmai80.github.io/vem.js"></script>        (före spelets egna skript)
//   const vem = window.VemSpelar?.({
//     spel: 'blyerts',                    // samma namn som mappen
//     sammanfoga: (a, b) => c,            // slår ihop två sparningar, b är den här enhetens. Inget avklarat får försvinna. Kan få {}.
//     beskriv: data => 'Värld 7',         // visas under namnet
//     lokala: () => [{ id, namn, data }], // det som sparats bara på enheten. Utan namn om spelet bara har en spelare.
//     tema: { bg, ink, acc, paAcc, kort, kant, font, rund },
//     andrad: data => {},                 // framsteg från en annan enhet har kommit medan spelet är öppet
//   });
//   await vem.valj()      { id, namn, figur, data } eller null (spela utan namn, eller inget nät)
//   vem.spara(data)       sparar på enheten direkt och på nätet strax efter. Utan nät skickas det senare.
(() => {
  const API = window.__vemApi || 'https://jisleyrtpojsfjtlbplp.supabase.co', NYCKEL = 'sb_publishable_ts0hUrMnRc00kDfzeAZXsg_SZBQeETG'; // publik nyckel
  const MAX = 20;
  const FIGUR = [['🦊', 'räv'], ['🐼', 'panda'], ['🦁', 'lejon'], ['🐸', 'groda'], ['🐙', 'bläckfisk'], ['🦄', 'enhörning'], ['🐯', 'tiger'], ['🐰', 'kanin'], ['🐨', 'koala'], ['🐵', 'apa'], ['🐷', 'gris'], ['🐮', 'ko'], ['🐔', 'höna'], ['🐧', 'pingvin'], ['🦉', 'uggla'], ['🐝', 'bi'], ['🦋', 'fjäril'], ['🐢', 'sköldpadda'], ['🐬', 'delfin'], ['🐳', 'val'], ['🦖', 'dinosaurie'], ['🐞', 'nyckelpiga'], ['🐱', 'katt'], ['🐶', 'hund']];
  const FARG = ['#ffd9b8', '#cfe8ff', '#ffe89a', '#d3f2c4', '#ffd0dc', '#e6d8ff', '#ffdf9e', '#e9e4da', '#c9f0ea'];
  const las = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const skriv = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const esc = t => String(t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const kanon = v => v && typeof v === 'object' ? Array.isArray(v) ? '[' + v.map(kanon) + ']' : '{' + Object.keys(v).sort().map(k => k + ':' + kanon(v[k])) + '}' : JSON.stringify(v) ?? 'null';
  async function rpc(namn, data, keepalive) {
    const c = new AbortController(), t = setTimeout(() => c.abort(), 9000);
    try {
      const r = await fetch(`${API}/rest/v1/rpc/${namn}`, { method: 'POST', keepalive, signal: c.signal, headers: { apikey: NYCKEL, 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      if (!r.ok) throw Object.assign(new Error(namn + ' ' + r.status), { svar: r.status }); return await r.json();
    } finally { clearTimeout(t); }
  }

  /* ---------- namn som liknar varandra ---------- */
  // Bokstäverna, utan accenter, mellanslag och tecken. å, ä och ö är egna bokstäver.
  const stad = n => n.toLowerCase().replace(/[^åäöæø]/g, c => c.normalize('NFD').replace(/[\u0300-\u036f]/g, '')).replace(/æ/g, 'ä').replace(/ø/g, 'ö').replace(/[^\p{L}\p{N}]/gu, '');
  // Hur namnet låter på svenska: Theo, Teho, Teo → teo. Clara, Klara → klara.
  const ljud = n => stad(n).replace(/ph/g, 'f').replace(/^(sch|stj|skj|sh|sj|ch(?=[aeiouyåäö]))/, 'S').replace(/sch|sh/g, 'S').replace(/ch|ck/g, 'k').replace(/c(?=[eiy])/g, 's').replace(/^[hlgd]j/, 'j')
    .replace(/qu/g, 'kv').replace(/[cq]/g, 'k').replace(/w/g, 'v').replace(/x/g, 'ks').replace(/z/g, 's').replace(/(?<=.)h/g, '').replace(/ä/g, 'e')
    .replace(/(?<=[aeouåö])[yi](?=[aeouåö])/g, 'j').replace(/y/g, 'i').replace(/ie$/, 'i').replace(/(.)\1+/g, '$1');
  function avstand(a, b) { // antal bokstäver som är fel, saknas eller har bytt plats
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    } return d[a.length][b.length];
  }
  function likhet(a, b) { // 0 = olika, 4 = samma
    const s = stad(a), t = stad(b); if (!s || !t) return 0; if (s === t) return 4;
    const p = ljud(a), q = ljud(b); if (p === q) return 3;
    const l = Math.min(s.length, t.length), tal = l >= 7 ? 2 : l >= 3 ? 1 : 0;
    if (avstand(s, t) <= tal || (l >= 3 && avstand(p, q) <= 1)) return s[0] === t[0] ? 2 : 1;
    const f = ljud(a.trim().split(/[\s-]+/)[0]), g = ljud(b.trim().split(/[\s-]+/)[0]); // Klara och Klara B
    return f === g && f.length > 1 ? 1 : 0;
  }
  const STIL = `
    :host{all:initial}*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}
    #rot{position:fixed;inset:0;z-index:2147483000;overflow-y:auto;overscroll-behavior:contain;background:var(--bg);color:var(--ink);font:500 19px/1.35 var(--font);-webkit-user-select:none;user-select:none}
    #i{min-height:100%;max-width:820px;margin:auto;padding:calc(18px + env(safe-area-inset-top)) 20px calc(22px + env(safe-area-inset-bottom));display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;text-align:center}
    h2{font-size:clamp(28px,6vw,42px);line-height:1.12;font-weight:700;outline:0;text-wrap:balance}p{max-width:30em;text-wrap:pretty}
    button,input{font:inherit;color:inherit}button{cursor:pointer;background:none;border:0;touch-action:manipulation}
    :focus-visible{outline:3px solid var(--acc);outline-offset:3px}h2:focus-visible{outline:0}
    .stor{background:var(--acc);color:var(--paAcc);padding:12px 28px;border-radius:var(--rund);font-weight:700;min-height:52px}.stor:disabled{opacity:.5}
    .vit{background:var(--kort);padding:11px 22px;border-radius:var(--rund);min-height:50px;border:2px solid var(--kant)}
    .lank{text-decoration:underline;text-underline-offset:3px;padding:10px 8px;min-height:44px}
    .rad{display:flex;flex-wrap:wrap;gap:10px 14px;justify-content:center;align-items:center}
    .alla{list-style:none;width:100%;display:flex;flex-wrap:wrap;justify-content:center;gap:16px 10px}
    .alla li{width:clamp(96px,17vw,124px)}.alla button{width:100%;display:flex;flex-direction:column;align-items:center;gap:3px;line-height:1.15;border-radius:14px;padding:4px 0}
    .f{display:grid;place-items:center;width:clamp(72px,13vw,96px);aspect-ratio:1;border-radius:50%;background:var(--f,var(--kort));font-size:clamp(38px,7vw,52px);line-height:1;font-family:"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif;border:3px solid transparent;transition:transform .15s}
    .senast .f{border-color:var(--acc)}button:hover .f{transform:scale(1.06)}.plus{border:3px dashed var(--ink);font:500 46px/1 var(--font);background:none}
    .alla b{font-weight:700;overflow-wrap:anywhere;margin-top:4px}small{font-size:15px;opacity:.82}
    input{user-select:text;-webkit-user-select:text;width:min(100%,340px);min-height:54px;text-align:center;font-size:24px;padding:8px 14px;border-radius:14px;border:2px solid var(--kant);background:var(--kort);color:var(--ink)}
    .fig{display:grid;grid-template-columns:repeat(auto-fill,minmax(50px,1fr));gap:8px;width:min(100%,480px)}.fig button{aspect-ratio:1;border-radius:50%;background:var(--f);font:30px/1 "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif;border:3px solid transparent}.fig [aria-pressed=true]{border-color:var(--ink);transform:scale(1.12)}
    .fel{color:var(--ink);background:var(--kort);border-left:5px solid var(--acc);padding:8px 14px;border-radius:6px}[hidden]{display:none!important}
    @media(prefers-reduced-motion:reduce){*{transition:none!important}}`;

  window.VemSpelar = opt => {
    const spel = opt.spel, fk = id => `spelare-f-${spel}-${id}`, fuse = (a, b) => a == null ? b : b == null ? a : opt.sammanfoga(a, b);
    // mina: spelare som använts på den här enheten, senaste först. nycklar: de som skapats här (används inte längre, alla får ändra alla).
    const mina = () => las('spelare-mina') || [], nycklar = () => las('spelare-nycklar') || {}, listk = 'spelare-lista-' + spel;
    let alla = las(listk) || [], aktiv = null, rot = null, svar = null, nat = true;

    /* ---------- spara och hämta ---------- */
    const pagar = {}; let tim = 0, paus = 0;
    const osparade = () => { const p = fk(''); let k = []; try { k = Object.keys(localStorage).filter(x => x.startsWith(p)); } catch (e) {} return k.filter(x => las(x)?.o).map(x => x.slice(p.length)); };
    function snart(ms) { clearTimeout(tim); tim = setTimeout(skicka, ms); }
    async function skicka(sist) {
      clearTimeout(tim); let miss = false;
      for (const id of osparade()) { try { await synka(id, sist === true); } catch (e) { miss = miss || !(e.svar >= 400 && e.svar < 500); } }
      nat = !miss; if (miss) { paus = Math.min((paus || 5000) * 2, 120000); snart(paus); } else paus = 0;
    }
    function glom(id) { skriv(fk(id)); skriv('spelare-mina', mina().filter(x => x !== id)); alla = alla.filter(s => s.id !== id); skriv(listk, alla); }
    function synka(id, sist) { return pagar[id] ??= (async () => {
      for (let varv = 0; varv < 6; varv++) {
        const c = las(fk(id)); if (!c?.o) return;
        const sant = kanon(c.d), r = await rpc('spelare_synka', { p_id: id, p_spel: spel, p_data: c.d, p_version: c.v }, sist);
        if (!r) { if (id !== aktiv) glom(id); return; } // spelaren är borttagen
        const nu = las(fk(id)) || c; nu.v = r.version;
        if (r.ok) nu.o = kanon(nu.d) !== sant; else { const d = fuse(r.data, nu.d), nytt = kanon(d) !== kanon(nu.d); nu.d = d; nu.o = kanon(d) !== kanon(r.data); if (nytt && id === aktiv) opt.andrad?.(structuredClone(d)); }
        skriv(fk(id), nu);
      }
    })().finally(() => { delete pagar[id]; }); }
    function taEmot(lista) {
      for (const s of lista) {
        const c = las(fk(s.id)); if (c && c.v === s.version) continue; if (!c && !s.data) continue;
        const d = c ? fuse(s.data, c.d) : s.data, nytt = c && kanon(d) !== kanon(c.d); skriv(fk(s.id), { d, v: s.version, o: kanon(d) !== kanon(s.data) }); if (nytt && s.id === aktiv) opt.andrad?.(structuredClone(d));
      }
      if (osparade().length) snart(0);
    }
    async function hamta(extra = []) {
      const m = mina(), r = await rpc('spelare_lista', { p_spel: spel, p_ids: [...new Set([...extra, ...m])] }); nat = true; taEmot(r);
      // Den här enhetens spelare först, sedan de som senast spelade. Glöm gamla kopior av andras.
      const n = r.map(({ id, namn, figur }) => ({ id, namn, figur })), egna = n.filter(s => m.includes(s.id)), ovr = n.filter(s => !m.includes(s.id) && !extra.includes(s.id));
      const bort = m.filter(id => !n.some(s => s.id === id)); if (bort.length) skriv('spelare-mina', m.filter(id => !bort.includes(id)));
      const ny = [...egna.slice(0, MAX), ...ovr].slice(0, MAX); for (const s of alla) if (!n.some(x => x.id === s.id) && !las(fk(s.id))?.o && s.id !== aktiv) skriv(fk(s.id));
      alla = ny; skriv(listk, alla); return n;
    }
    const data = id => las(fk(id))?.d ?? null, text = id => { const d = data(id); let t = ''; try { t = d ? opt.beskriv(d) : ''; } catch (e) {} return t || 'Inte börjat än'; };
    function spara(d) { if (!aktiv) return; const c = las(fk(aktiv)) || { d: null, v: 0 }, n = fuse(c.d, structuredClone(d)); if (kanon(n) === kanon(c.d)) return; skriv(fk(aktiv), { d: n, v: c.v, o: true }); snart(700); }
    addEventListener('online', () => { paus = 0; snart(0); });
    document.addEventListener('visibilitychange', () => { if (document.hidden) { if (osparade().length) skicka(true); } else if (aktiv) hamta().catch(() => {}); });
    addEventListener('pagehide', () => { if (osparade().length) skicka(true); });

    /* ---------- rutan ---------- */
    let q;
    function visa(html, ref) {
      if (!rot) {
        rot = document.createElement('div'); const t = { bg: '#f3f4f8', ink: '#1d2033', acc: '#2f55d4', paAcc: '#fff', kort: '#fff', kant: '#0002', font: 'system-ui,sans-serif', rund: '99px', ...opt.tema };
        rot.attachShadow({ mode: 'open' }).innerHTML = `<style>${STIL}</style><div id="rot" role="dialog" aria-modal="true" aria-labelledby="h" style="${Object.entries(t).map(([k, v]) => `--${k}:${v.replace(/"/g, "'")}`).join(';')}"><div id="i"></div></div>`;
        for (const n of ['pointerdown', 'pointermove', 'pointerup', 'mousedown', 'mousemove', 'mouseup', 'click', 'touchstart', 'touchmove', 'touchend', 'keydown', 'keyup', 'keypress', 'wheel', 'contextmenu']) rot.addEventListener(n, e => e.stopPropagation(), { passive: true });
        document.documentElement.append(rot); document.body.inert = true;
      }
      const i = rot.shadowRoot.getElementById('i'); i.innerHTML = html; q = s => i.querySelector(s); q.alla = s => [...i.querySelectorAll(s)];
      rot.shadowRoot.getElementById('rot').scrollTop = 0; if (ref) return; const h = q('h2'); if (h) { h.id = 'h'; h.tabIndex = -1; h.focus(); }
    }
    function stang(v) { if (rot) { rot.remove(); rot = null; document.body.inert = false; } const s = svar; svar = null; s?.(v); }
    const pa = (s, f) => { const e = q(s); if (e) e.onclick = f; };
    const fel = t => { let e = q('.fel'); if (!e) { e = document.createElement('p'); e.className = 'fel'; e.setAttribute('role', 'alert'); const s = q('.stor'); s ? s.before(e) : q('h2').after(e); } e.textContent = t; };
    const INGET_NAT = 'Det går inte att nå nätet just nu. Försök igen om en liten stund.';
    // Kör ett nätanrop från en knapp, låst under tiden
    const kor = async (b, f) => { b.disabled = true; try { await f(); } catch (e) { if (rot) fel(INGET_NAT); } finally { b.disabled = false; } };
    const disk = (f, x = '') => `<span class="f" style="--f:${FARG[f % 9]}" ${x}>${FIGUR[f][0]}</span>`;
    const kort = s => `<button data-id="${s.id}">${disk(s.figur, 'aria-hidden="true"')}<b>${esc(s.namn)}</b><small>${esc(text(s.id))}</small></button>`;
    const figurer = (val, f) => `<div class="fig">${val.map(i => `<button data-f="${i}" aria-label="${FIGUR[i][1]}" aria-pressed="${i === f}" style="--f:${FARG[i % 9]}">${FIGUR[i][0]}</button>`).join('')}</div>`;
    const figval = satt => q.alla('[data-f]').forEach(b => b.onclick = () => { satt(+b.dataset.f); q.alla('[data-f]').forEach(x => x.setAttribute('aria-pressed', x === b)); });
    const stor1 = n => { n = n.trim().replace(/\s+/g, ' '); return n.charAt(0).toUpperCase() + n.slice(1); };
    const lediga = (namn, lista) => { const t = new Set(lista.filter(s => s.namn.toLowerCase() === namn.toLowerCase()).map(s => s.figur)); return FIGUR.map((_, i) => i).filter(i => !t.has(i)); };
    const VANTA = 'Det har kommit många nya spelare härifrån nyss. Vänta en stund och försök igen.';
    const MANGA = 'Det har gjorts många ändringar härifrån nyss. Vänta en stund och försök igen.';
    // Vilka finns som heter något liknande? Hämtar även deras framsteg, så att man känner igen sig.
    async function sok(namn) {
      const r = (await rpc('spelare_sok', { p_ljud: ljud(namn) || stad(namn) })).map(s => [likhet(namn, s.namn), s]).filter(x => x[0]).sort((a, b) => b[0] - a[0]).map(x => x[1]);
      const m = mina(), topp = [...r.filter(s => m.includes(s.id)), ...r.filter(s => !m.includes(s.id))].slice(0, 24); if (topp.length) taEmot(await rpc('spelare_lista', { p_spel: spel, p_ids: topp.map(s => s.id) })); return { topp, r };
    }
    async function skapa(namn, f) { const r = await rpc('spelare_ny', { p_namn: namn, p_ljud: ljud(namn) || stad(namn), p_figur: f, p_spel: spel }); if (r.id) { skriv('spelare-nycklar', { ...nycklar(), [r.id]: r.nyckel }); skriv(fk(r.id), { d: {}, v: 1, o: false }); } return r; }

    function vyVem(ref) {
      const m = mina();
      visa(`<h2>Vem spelar?</h2><ul class="alla"><li><button id="ny"><span class="f plus" aria-hidden="true">+</span><b>Ny spelare</b></button></li>${alla.map(s => `<li class="${s.id === m[0] ? 'senast' : ''}">${kort(s)}</li>`).join('')}</ul>
        ${nat ? '' : '<p><small>Inget nät just nu. Det går att spela ändå, och allt skickas när nätet är tillbaka.</small></p>'}
        <div class="rad"><button class="vit" id="leta">Hittar du inte dig själv?</button>${alla.length ? '<button class="lank" id="andra">Ändra spelare</button>' : ''}<button class="lank" id="utan">Spela utan namn</button></div>`, ref);
      q.alla('[data-id]').forEach(b => b.onclick = () => vald(alla.find(s => s.id === b.dataset.id))); pa('#ny', () => vyNamn()); pa('#leta', () => vyNamn(true)); pa('#andra', vyLista); pa('#utan', () => { aktiv = null; stang(null); });
      const u = q('#utan'); vyVem.lever = () => rot && q('#utan') === u;
    }
    async function oppnaVem() { // visar det enheten minns direkt och fyller på när svaret kommer
      const bild = () => alla.map(s => s.id + s.namn + s.figur + text(s.id)).join(); vyVem(); const fore = bild();
      try { await hamta(); } catch (e) { nat = false; }
      if (vyVem.lever() && !nat && !alla.length) { aktiv = null; return stang(null); }
      if (vyVem.lever() && (!nat || bild() !== fore)) vyVem(true);
      if (vyVem.lever() && nat) flytta();
    }

    function vald(s) {
      // Spel med bara en spelare per enhet: är det som redan finns här den här spelarens?
      const l = opt.lokala?.().find(x => !x.namn && x.data), fl = las('spelare-flytt-' + spel) || {};
      if (l && !fl.klar && !fl[s.id]) {
        visa(`<h2>Är det här dina framsteg, ${esc(s.namn)}?</h2><p>På den här enheten finns redan sparat: <b>${esc(opt.beskriv(l.data))}</b>.</p><div class="rad"><button class="stor" id="ja">Ja, ta med dem</button><button class="vit" id="nej">Nej, de är någon annans</button></div>`);
        pa('#ja', () => { aktiv = s.id; spara(l.data); skriv('spelare-flytt-' + spel, { ...fl, klar: s.id }); klar(s); }); pa('#nej', () => { skriv('spelare-flytt-' + spel, { ...fl, [s.id]: 1 }); klar(s); }); return;
      } klar(s);
    }
    function klar(s) {
      aktiv = s.id; skriv('spelare-mina', [s.id, ...mina().filter(x => x !== s.id)].slice(0, 40)); if (!alla.some(x => x.id === s.id)) { alla = [{ id: s.id, namn: s.namn, figur: s.figur }, ...alla].slice(0, MAX); skriv(listk, alla); }
      if (osparade().length) snart(0); stang({ ...s, figur: FIGUR[s.figur][0], data: structuredClone(data(s.id)) });
    }

    // Spelare som bara finns på enheten, till exempel i Glimmerskolan, kan få följa med. Namnet läggs aldrig ut utan ett ja.
    async function flytta() {
      const fl = las('spelare-flytt-' + spel) || {}, l = (opt.lokala?.() || []).find(x => x.namn && x.data && !fl[x.id]); if (!l) return;
      const lever = vyVem.lever; let hit; try { hit = await sok(l.namn); } catch (e) { return; } if (!lever()) return;
      const marke = () => skriv('spelare-flytt-' + spel, { ...las('spelare-flytt-' + spel), [l.id]: 1 }), lika = hit.topp;
      visa(`<h2>Ska ${esc(l.namn)} kunna spela på alla enheter?</h2><p>Sparat här: <b>${esc(opt.beskriv(l.data) || 'början')}</b>. Säger du ja syns namnet för alla som spelar.</p>
        ${lika.length ? `<p>Är det samma som någon av de här?</p><ul class="alla">${lika.map(s => `<li>${kort(s)}</li>`).join('')}</ul>` : ''}
        <div class="rad"><button class="${lika.length ? 'vit' : 'stor'}" id="ny">${lika.length ? 'Nej, lägg till som ny' : 'Ja'}</button><button class="vit" id="nej">Nej, bara här</button></div>`);
      const till = async id => { const g = aktiv; aktiv = id; spara(l.data); aktiv = g; marke(); skriv('spelare-mina', [...mina().filter(x => x !== id), id]); await oppnaVem(); };
      q.alla('[data-id]').forEach(b => b.onclick = () => till(b.dataset.id)); pa('#nej', () => { marke(); vyVem(); flytta(); });
      pa('#ny', e => kor(e.currentTarget, async () => { const v = lediga(l.namn, hit.r), r = await skapa(l.namn, v[Math.floor(Math.random() * v.length)] ?? 0); if (r.id) await till(r.id); else fel(r.fel === 'vanta' ? VANTA : 'Det gick inte att lägga till namnet. Försök igen.'); }));
    }

    function vyNamn(leta, namn = '') {
      visa(`<h2>Vad heter du?</h2><input id="n" maxlength="16" aria-label="Ditt namn" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="next"><p>${leta ? 'Skriv samma namn som förut. Det gör inget om det blir lite felstavat.' : 'Namnet syns för alla som spelar, så skriv bara förnamn eller ett smeknamn.'}</p><div class="rad"><button class="stor">Fortsätt</button><button class="lank" id="bak">Tillbaka</button></div>`);
      const n = q('#n'); n.value = namn; n.focus();
      const ok = () => { const v = stor1(n.value); if (!stad(v)) { fel('Skriv ditt namn först.'); n.focus(); return; } kor(q('.stor'), async () => { const { topp, r } = await sok(v); if (topp.length) vyLika(v, topp, r); else vyFigur(v, r, leta); }); };
      pa('.stor', ok); n.onkeydown = e => { if (e.key === 'Enter') ok(); }; pa('#bak', () => vyVem());
    }
    function vyLika(namn, topp, r) {
      visa(`<h2>Är det här du?</h2><ul class="alla">${topp.map(s => `<li>${kort(s)}</li>`).join('')}</ul><p>Tryck på din bild om du har spelat förut.</p><div class="rad"><button class="vit" id="nej">Nej, jag är ny</button><button class="lank" id="bak">Skriv ett annat namn</button></div>`);
      q.alla('[data-id]').forEach(b => b.onclick = () => vald(topp.find(s => s.id === b.dataset.id))); pa('#nej', () => vyFigur(namn, r)); pa('#bak', () => vyNamn(false, namn));
    }
    function vyFigur(namn, r, leta, tips) {
      const val = lediga(namn, r); if (!val.length) { vyNamn(false, namn); return fel(`Det finns redan många som heter ${namn}. Lägg till något, till exempel ${namn.slice(0, 14)} B.`); }
      let f = val[Math.floor(Math.random() * val.length)];
      visa(`<h2>${leta ? `Det finns ingen ${esc(namn)} än` : `Hej ${esc(namn)}!`}</h2><p>${leta ? 'Välj en figur om du vill börja som ny spelare.' : 'Välj en figur.'} Den visar vilken ${esc(namn)} som är du.</p>${figurer(val, f)}<div class="rad"><button class="stor">Börja spela</button><button class="lank" id="bak">${leta ? 'Skriv ett annat namn' : 'Tillbaka'}</button></div>`); if (tips) fel(tips);
      figval(x => f = x); pa('#bak', () => vyNamn(leta, namn));
      pa('.stor', e => kor(e.currentTarget, async () => { const s = await skapa(namn, f); if (s.id) return vald({ id: s.id, namn, figur: f }); if (s.fel === 'vanta') return fel(VANTA); if (s.fel === 'finns') return vyFigur(namn, [...r, { namn, figur: f }], false, 'Någon annan hann ta den figuren. Välj en annan.'); vyNamn(false, namn); fel('Skriv ett namn med bokstäver.'); }));
    }

    function vyLista() {
      visa(`<h2>Ändra spelare</h2><p>Vem vill du ändra? Det nya namnet syns i alla spel.</p><ul class="alla">${alla.map(s => `<li>${kort(s)}</li>`).join('')}</ul><button class="stor" id="bak">Tillbaka</button>`);
      q.alla('[data-id]').forEach(b => b.onclick = () => vyAndra(alla.find(s => s.id === b.dataset.id))); pa('#bak', () => vyVem());
    }
    function vyAndra(s) {
      let f = s.figur; const anrop = (namn, lj) => rpc('spelare_andra', { p_id: s.id, p_nyckel: null, p_namn: namn, p_ljud: lj, p_figur: f });
      visa(`<h2>Ändra ${esc(s.namn)}</h2><input id="n" maxlength="16" aria-label="Namn" autocomplete="off" spellcheck="false">${figurer(FIGUR.map((_, i) => i), f)}<div class="rad"><button class="stor">Spara</button><button class="lank" id="bak">Tillbaka</button><button class="lank" id="bort">Ta bort ${esc(s.namn)}</button></div>`);
      q('#n').value = s.namn; figval(x => f = x); pa('#bak', vyLista);
      pa('.stor', e => { const n = stor1(q('#n').value); if (!stad(n)) return fel('Skriv ett namn.'); kor(e.currentTarget, async () => { const r = await anrop(n, ljud(n) || stad(n)); if (r.fel === 'vanta') return fel(MANGA); if (r.fel) return fel('Det finns redan en med samma namn och figur. Välj en annan figur.'); await hamta(); vyLista(); }); });
      pa('#bort', e => { const b = e.currentTarget; if (!b.dataset.s) { b.dataset.s = 1; b.textContent = `Säker? ${s.namn} försvinner i alla spel. Tryck igen.`; return; } kor(b, async () => { const r = await anrop('', ''); if (r.fel) return fel(MANGA); const k = nycklar(); delete k[s.id]; skriv('spelare-nycklar', k); if (aktiv === s.id) aktiv = null; glom(s.id); vyVem(); }); });
    }

    return {
      get aktiv() { return aktiv; }, spara,
      valj() { if (svar) return Promise.resolve(null); return new Promise(ok => { svar = ok; if (osparade().length) snart(0); oppnaVem(); }); },
    };
  };
  window.VemSpelar.likhet = likhet; window.VemSpelar.figurer = FIGUR; window.VemSpelar.farger = FARG; window.VemSpelar.ljud = n => ljud(n) || stad(n); // till /statistik
  window.VemSpelar.storst = (a, b) => { const ut = { ...a }; for (const k in b) ut[k] = Math.max(ut[k] || 0, b[k]); return ut; }; // { nyckel: tal }
  // Ett id för enheten, till saker som räknas ihop från flera enheter (se glimmergalopp)
  window.VemSpelar.enhet = () => { let e = las('spelare-enhet'); if (!e) skriv('spelare-enhet', e = Math.random().toString(36).slice(2, 10)); return e; };

  // För spel där varje enhet bara har en sparning. Sköter knappen "Byt spelare" och frågan vid start.
  //   const vem = window.VemSpelar?.enkel?.({ spel, sammanfoga, beskriv, tema,
  //     las: () => data | null,        // det som är sparat på enheten utan namn
  //     har: data => true,             // finns det något avklarat?
  //     satt: (data, bytt) => {},      // använd de här framstegen. bytt = ny spelare, annars bara nytt från en annan enhet. data kan vara {}.
  //     knapp: b => {},                // lägg in knappen i menyn
  //     kort: true,                    // bara figur och namn på knappen, där det är trångt
  //     fore: () => {} });             // innan frågan visas, till exempel stäng en dialog
  //   if (!vem?.spara(data)) …         // false = ingen har valt namn, spara på enheten som vanligt
  //   vem?.valj()                      // fråga vem som spelar
  window.VemSpelar.enkel = opt => {
    let s = null; const har = d => { try { return !!d && !!opt.har(d); } catch (e) { return false; } };
    const v = window.VemSpelar({ ...opt, beskriv: d => har(d) ? opt.beskriv(d) : '', lokala: () => { const d = opt.las(); return har(d) ? [{ id: 'har', data: d }] : []; }, andrad: d => opt.satt(d, false) });
    const b = document.createElement('button'); b.type = 'button'; b.id = 'vem';
    const rita = () => { b.textContent = s ? `${s.figur} ${s.namn}${opt.kort ? '' : '. Byt spelare'}` : 'Vem spelar?'; if (s && opt.kort) b.setAttribute('aria-label', `${s.namn}. Byt spelare`); else b.removeAttribute('aria-label'); };
    async function valj() { b.blur(); opt.fore?.(); s = await v.valj(); rita(); opt.satt((s ? s.data : opt.las()) || {}, true); }
    rita(); b.onclick = valj; opt.knapp(b);
    return { valj, spara: d => { if (!s) return false; v.spara(d); return true; }, get namn() { return s?.namn || ''; } };
  };
})();
