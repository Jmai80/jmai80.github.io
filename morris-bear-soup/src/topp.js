// Topplistan. Sparas i Supabase (se supabase/morris_highscores.sql). Varje namn visas en gång, med sitt bästa resultat.
const SB = 'https://jisleyrtpojsfjtlbplp.supabase.co/rest/v1/morris_highscores';
const NYCKEL = 'sb_publishable_ts0hUrMnRc00kDfzeAZXsg_SZBQeETG'; // publik nyckel: får läsa listan och lägga till rader, inget mer
const H = { apikey: NYCKEL, Authorization: 'Bearer ' + NYCKEL, 'Content-Type': 'application/json' };
const LANGD = 16, VISA = 10, VISA_ALLA = 100;

const $ = id => document.getElementById(id);
const vanta = (p, ms = 10000) => Promise.race([p, new Promise((_, nej) => setTimeout(() => nej(new Error('tidsgräns')), ms))]);
const lika = s => String(s).trim().toLocaleLowerCase('sv');
export const tal = n => String(n).replace(/\B(?=(\d{3})+$)/g, '\u00a0');
// osynliga tecken bort, högst sexton tecken kvar
export const stada = s => [...String(s).replace(/[\p{Cc}\p{Cf}\p{Cs}]/gu, ' ').replace(/\s+/g, ' ').trim()].slice(0, LANGD).join('').trim();
// en rad per namn, bäst först
export function bast(rader) {
  const sett = new Set();
  return [...rader].sort((a, b) => b.poang - a.poang || a.id - b.id).filter(r => { const n = lika(r.namn); return !sett.has(n) && sett.add(n); });
}

// Finns tabellen? Nej bara om databasen säger att den saknas eller inte får läsas. Vid nätfel räknas listan som på plats.
export async function finns() { try { const r = await vanta(fetch(`${SB}?select=id&limit=1`, { headers: H })); return ![401, 403, 404].includes(r.status); } catch (e) { return true; } }
async function hamta() {
  const r = await vanta(fetch(`${SB}?select=id,namn,poang,bana,klarat,stark&order=poang.desc,id.asc&limit=1000`, { headers: H }));
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return vanta(r.json());
}
async function skicka(rad) {
  const r = await vanta(fetch(SB, { method: 'POST', headers: { ...H, Prefer: 'return=representation' }, body: JSON.stringify(rad) }));
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return (await vanta(r.json()))[0];
}
const mening = t => { const s = document.createElement('span'); s.textContent = t; return s; }; // radbryts hellre mellan meningarna än mitt i
let spelare = ''; export const satSpelare = n => { spelare = n; }; // den som valt sitt namn i "Vem spelar?"
const minns = plats => { if (plats === 0 && spelare) return spelare; try { return localStorage.getItem('morris_namn' + plats) || ''; } catch (e) { return ''; } };
const kom = (plats, namn) => { try { localStorage.setItem('morris_namn' + plats, namn); } catch (e) {} };

export class Topplista {
  constructor({ ORDNING, sag }) {
    this.ORDNING = ORDNING; this.sag = sag; this.omgang = 0; this.v = null; this.rader = [];
    $('toppForm').addEventListener('submit', e => { e.preventDefault(); this.spara(); });
    // en knapp som fortfarande hålls nere från spelet ska inte skriva i namnrutan eller välja något
    $('topp').addEventListener('keydown', e => { if (e.repeat && !this.redo(1500)) e.preventDefault(); });
    // telefonens tangentbord flyttar sidan: lägg den där den var
    let y = 0; $('toppNamn').addEventListener('focus', () => { y = Math.max(0, scrollY); }); $('toppNamn').addEventListener('blur', () => setTimeout(() => { scrollTo(0, y); dispatchEvent(new Event('resize')); }, 60));
  }
  redo(ms = 350) { return performance.now() - this.oppnad > ms; }

  /* v = { rubrik, text, rad: {poang, bana, …} eller null, knappar: [{text, gor}], plats: 0 eller 1 (vilken spelares namn som ska minnas), sparad(), alla: true för hela listan } */
  oppna(v) {
    const nr = ++this.omgang, k = $('toppKnappar'); this.v = v; this.oppnad = performance.now(); this.rader = [];
    $('topp').hidden = false; $('toppRubrik').textContent = v.rubrik; $('toppText').textContent = v.text || ''; $('toppStatus').textContent = 'Hämtar topplistan …'; $('toppLista').textContent = '';
    $('toppForm').hidden = !v.rad; $('toppSpara').disabled = false; $('toppNamn').value = v.rad ? minns(v.plats) : '';
    this.knappar(v.knappar); this.sag(`${v.rubrik}. ${v.text || ''}`);
    // med mus och tangentbord kan man börja skriva direkt, på telefon skulle tangentbordet täcka allt
    if (matchMedia('(hover:hover) and (pointer:fine)').matches) setTimeout(() => { if (nr === this.omgang) (v.rad ? $('toppNamn') : k.firstChild).focus({ preventScroll: true }); }, 60);
    hamta().then(r => {
      if (nr !== this.omgang || this.skickar) return; this.rader = r; if ($('toppStatus').textContent.startsWith('Hämtar')) $('toppStatus').textContent = '';
      if (v.rad) { const over = bast(r).filter(q => q.poang >= v.rad.poang).length; $('toppText').replaceChildren(mening(v.text), ' ', mening(`Det räcker till plats ${over + 1}.`)); }
      this.rita(v.rad ? null : [minns(0), minns(1)]);
    }).catch(() => { if (nr === this.omgang && !this.skickar) $('toppStatus').textContent = 'Topplistan går inte att nå just nu. Försök igen om en stund.'; });
  }
  knappar(l) {
    const k = $('toppKnappar'); k.textContent = '';
    for (const q of l) { const b = document.createElement('button'); b.type = 'button'; b.textContent = q.text; b.onclick = () => { if (this.redo()) q.gor(); }; k.append(b); }
  }
  stang() { this.omgang++; this.v = null; const a = document.activeElement; if (a && $('topp').contains(a)) a.blur(); $('topp').hidden = true; }

  // topp tio (hela listan om man öppnat den från menyn) och de egna raderna om de ligger längre ner
  rita(egna) {
    const ol = $('toppLista'), l = bast(this.rader), n = (egna || []).filter(Boolean).map(lika), min = l.map((r, i) => n.includes(lika(r.namn)) ? i : -1).filter(i => i >= 0);
    ol.textContent = ''; ol.scrollTop = 0;
    const li = (klass, ...barn) => { const e = document.createElement('li'); if (klass) e.className = klass; e.append(...barn); ol.append(e); return e; };
    const bit = (klass, ...barn) => { const e = document.createElement('span'); e.className = klass; e.append(...barn); return e; };
    if (!l.length) { li('tom', 'Ingen har sparat ännu. Bli först!'); return min; }
    const antal = Math.min(l.length, this.v && this.v.alla ? VISA_ALLA : VISA), visa = [...Array(antal).keys()]; for (const i of min) if (i >= antal) visa.push(i);
    visa.forEach((i, j) => {
      const r = l[i], b = this.ORDNING[r.bana - 1] || '?'; if (j && i !== visa[j - 1] + 1) li('glapp', '…');
      const e = li((min.includes(i) ? 'du ' : '') + (r.stark ? 'stark' : ''), bit('nr', String(i + 1)), bit('vem', r.namn), bit('langt', ...(r.stark ? [bit('ord', 'stark, ')] : []), ...(r.klarat ? ['i mål'] : [bit('till', 'till '), b])), bit('p', tal(r.poang)));
      if (r.stark) e.title = 'Spelade med extra stark soppa';
    });
    const du = ol.querySelector('.du'); if (du && !(this.v && this.v.alla) && ol.scrollHeight > ol.clientHeight) ol.scrollTop = du.getBoundingClientRect().bottom - ol.getBoundingClientRect().bottom;
    return min;
  }

  async spara() {
    const v = this.v; if (!v || !v.rad || this.skickar || !this.redo(500)) return;
    const namn = stada($('toppNamn').value), nr = this.omgang, har = () => nr === this.omgang;
    if (!namn) { $('toppStatus').textContent = 'Skriv ett namn först.'; $('toppNamn').focus(); return; }
    this.skickar = true; $('toppSpara').disabled = true; $('toppStatus').textContent = 'Sparar …';
    try {
      const rad = await skicka({ ...v.rad, namn }); kom(v.plats, namn); v.rad = null; if (v.sparad) v.sparad();
      let r = null; try { if (har()) r = await hamta(); } catch (e) {} if (!har()) return;
      this.rader = r || [...this.rader, rad]; $('toppForm').hidden = true; const plats = this.rita([namn])[0] + 1, b = bast(this.rader)[plats - 1];
      $('toppStatus').textContent = ''; $('toppText').replaceChildren(mening('Sparat!'), ' ', mening(b && b.poang > rad.poang ? `Bästa resultatet för ${b.namn} är ${tal(b.poang)} poäng, plats ${plats}.` : `Du hamnade på plats ${plats}.`));
      this.sag($('toppText').textContent); if (!document.body.classList.contains('pek')) $('toppKnappar').firstChild.focus({ preventScroll: true });
    } catch (e) { if (har()) { $('toppSpara').disabled = false; $('toppStatus').textContent = 'Det gick inte att spara just nu. Försök igen.'; } }
    finally { this.skickar = false; }
  }

  // piltangenter och handkontroll: flytta mellan knapparna, eller rulla listan när det bara finns en
  flytta(d, upp) {
    const l = [...$('topp').querySelectorAll('input,button')].filter(b => b.offsetParent && !b.disabled), i = l.indexOf(document.activeElement), ol = $('toppLista');
    if (upp && l.length < 2) { ol.scrollTop += d * 90; return; }
    if (l.length) l[i < 0 ? 0 : (i + d + l.length) % l.length].focus({ preventScroll: true });
  }
  tryck() { const a = document.activeElement; if (!a || !$('topp').contains(a) || !a.matches('input,button')) this.flytta(1); else if (a.tagName === 'INPUT') this.spara(); else a.click(); }
  bort() { const l = $('toppKnappar').lastChild; if (l) l.click(); }
}
