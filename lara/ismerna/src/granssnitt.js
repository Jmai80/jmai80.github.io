// Skyltar, reglage och knappar ovanpå bilden.
import {RIKTNINGAR, VERK, PERIODER, OM} from './texter.js';
import {apelsin, prickskrift} from './illustration.js';

const $ = id => document.getElementById(id);
const nod = (typ, val = {}, ...barn) => { const n = document.createElement(typ); for (const [k, v] of Object.entries(val)){ if (k === 'html') n.innerHTML = v; else if (k.startsWith('on')) n[k] = v; else if (v != null) n.setAttribute(k, v); } n.append(...barn.filter(b => b != null && b !== false)); return n; };

/* ---------- Rubrikerna har varje stils egen bokstavsform ---------- */
function rubrik(id, namn){
  const h = nod('h2', {id: 'rubrik', class: 'r-' + id, tabindex: -1});
  if (id === 'nyimpressionism'){                             // satt av prickar
    const c = prickskrift(namn); c.setAttribute('aria-hidden', 'true'); h.append(nod('span', {class: 'dold'}, namn), c);
  } else if (id === 'surrealism'){                           // bokstäverna har tappat fotfästet
    h.append(nod('span', {class: 'dold'}, namn)); const o = nod('span', {'aria-hidden': 'true'}); [...namn].forEach((b, i) => { const s = nod('i', {}, b); s.style.cssText = `transform:translateY(${[0, -5, 3, -2, 6, -4, 2, -6, 4, 0][i]}px) rotate(${[0, -7, 4, 0, 180, 5, -4, 9, -6, 3][i]}deg)`; o.append(s); }); h.append(o);
  } else h.append(namn);
  return h;
}

const LITEN = matchMedia('(max-width:640px),(max-height:500px)');

export function skapaGranssnitt(H){
  /* ---- Tidslinjen: vägvisare i salen ---- */
  const linje = $('tidslinje'), fran = 1870, till = 1942;
  const axel = nod('div', {id: 'axel'}), RAD = {postimpressionism: 1, kubism: 1, futurism: 2};
  axel.append(...VERK.map(id => { const d = RIKTNINGAR[id], k = nod('button', {type: 'button', 'data-id': id, 'aria-label': `${d.namn}, ${d.ar.join('–')}. Gå till tavlan`, onclick: () => H.vand(id)}, d.namn); for (const [v, x] of [['--f', d.vagg], ['--t', d.ljusVagg ? '#191613' : '#fdfaf3'], ['--r', RAD[id] || 0], ['--a', (d.ar[0] - fran) / (till - fran) * 100 + '%'], ['--b', (d.ar[1] - d.ar[0]) / (till - fran) * 100 + '%']]) k.style.setProperty(v, x); return k; }),
    ...[1880, 1890, 1900, 1910, 1920, 1930, 1940].map(y => { const t = nod('span', {'aria-hidden': 'true'}, y); t.style.left = (y - fran) / (till - fran) * 100 + '%'; return t; }));
  for (const p of PERIODER){ const e = nod('em', {}, p.namn); e.style.left = (p.ar - fran) / (till - fran) * 100 + '%'; e.style.setProperty('--r', p.rad); axel.append(e); }
  linje.append(axel);

  document.querySelectorAll('#steg [data-steg]').forEach(b => b.onclick = () => H.steg(+b.dataset.steg));
  // Mobil: text och reglage öppnas från raden i underkanten, ett i taget
  const prova = p => { document.body.classList.toggle('provar', p); $('prova').setAttribute('aria-expanded', p); if (!p && document.body.classList.contains('kisar') && LITEN.matches) $('kisa')?.click(); };
  $('las').onclick = () => { prova(false); if (!document.body.classList.contains('laser')) $('vik').click(); $('skylt').scrollTop = 0; $('rubrik').focus({preventScroll: true}); };
  $('prova').onclick = () => { prova(true); $('simulator').querySelector('input,button:not(#klar)')?.focus({preventScroll: true}); };
  $('klivin').onclick = () => H.kliv(G.vald);
  $('tillsalen').onclick = () => H.salen();
  const om = $('om'), omruta = $('omruta');
  $('omtext').append(...OM.stycken.map(s => nod('p', {}, s)), nod('h3', {}, 'Källor'), nod('ul', {}, ...OM.kallor.map(([n, l]) => nod('li', {}, nod('a', {href: l, target: '_blank', rel: 'noopener'}, n)))));
  om.onclick = () => omruta.showModal(); $('stangom').onclick = () => omruta.close(); omruta.onclick = e => { if (e.target === omruta) omruta.close(); };

  const G = {
    vald: null, punktNoder: [], lupp: false,
    lage(l){ document.body.dataset.lage = l; G.status(''); },
    tips(t){ const p = $('tips'); p.textContent = t || ''; p.classList.toggle('syns', !!t); },
    status(t, ms){ clearTimeout(G.klocka); $('status').textContent = t || ''; $('status').classList.toggle('syns', !!t); if (ms) G.klocka = setTimeout(() => G.status(''), ms); },
    markera(id){                                             // vilken tavla man står framför
      if (id === G.vald) return; G.vald = id; const k = $('klivin'); k.hidden = !id; if (id) k.textContent = `Kliv in i ${RIKTNINGAR[id].iBestamd}`;
      linje.querySelectorAll('button').forEach(b => b.setAttribute('aria-current', b.dataset.id === id)); const v = linje.querySelector('[aria-current=true]'); if (v && linje.scrollWidth > linje.clientWidth) linje.scrollTo({left: v.offsetLeft - (linje.clientWidth - v.clientWidth) / 2, behavior: 'smooth'});
    },

    /* ---- Skylten och reglagen i en värld ---- */
    oppna(id, varld){
      const d = RIKTNINGAR[id], s = $('skylt'), r = $('simulator'), ljus = d.ljusVagg;
      document.documentElement.style.setProperty('--vagg', d.vagg); document.body.classList.toggle('mork', !ljus); s.classList.remove('hopfalld'); document.body.classList.add('laser');
      const lista = namn => namn.length > 1 ? namn.slice(0, -1).join(', ') + ' och ' + namn.at(-1) : namn[0];
      const inneh = nod('div', {id: 'skylttext'}, nod('p', {html: d.text}), d.egen && nod('h3', {}, d.egen[0]), d.egen && nod('p', {html: d.egen[1]}), nod('h3', {}, 'Konstnärer'), nod('p', {}, lista(d.konstnarer) + '.'), d.sverige && nod('h3', {}, 'Svenska konstnärer'), d.sverige && nod('p', {}, d.sverige));
      const skala = nod('div', {class: 'aren', 'aria-hidden': 'true'}, nod('i')); skala.firstChild.style.cssText = `left:${(d.ar[0] - fran) / (till - fran) * 100}%;width:${(d.ar[1] - d.ar[0]) / (till - fran) * 100}%`; skala.append(...[1880, 1900, 1920, 1940].map(y => { const t = nod('span', {}, y); t.style.left = (y - fran) / (till - fran) * 100 + '%'; return t; }));
      const vik = nod('button', {id: 'vik', type: 'button', 'aria-expanded': 'true', 'aria-controls': 'skylttext', onclick(){ const h = s.classList.toggle('hopfalld'); document.body.classList.toggle('laser', !h); G.stangPunkter(); vik.setAttribute('aria-expanded', !h); $('las').setAttribute('aria-expanded', !h); vik.textContent = h ? 'Visa text' : 'Dölj text'; if (h && LITEN.matches && document.activeElement === vik) $('las').focus(); }}, 'Dölj text');
      s.replaceChildren(...[rubrik(id, d.namn), nod('p', {class: 'storst'}, d.storst), skala, inneh, nod('div', {class: 'skyltfot'}, d.vidare && nod('button', {class: 'vidare', type: 'button', onclick: () => H.vidare()}, d.vidare.namn), vik)].filter(Boolean));
      if (LITEN.matches) vik.click(); prova(false); $('las').firstElementChild.textContent = d.namn;
      r.replaceChildren(); const text = nod('p', {class: 'regltext', role: 'status'});
      for (const g of varld.reglage || []){
        const t = d.reglage[g.id]; if (!t) continue;
        if (g.typ === 'skala'){ const i = nod('input', {type: 'range', id: 'r-' + g.id, min: g.min, max: g.max, step: g.steg, value: g.varde, oninput: () => { g.vid(+i.value); i.style.setProperty('--v', (i.value - g.min) / (g.max - g.min) * 100 + '%'); H.rort(); }}); i.style.setProperty('--v', (g.varde - g.min) / (g.max - g.min) * 100 + '%'); r.append(nod('div', {class: 'skala'}, nod('label', {for: i.id}, t.namn), i, nod('span', {}, t.fran), nod('span', {}, t.till))); text.textContent = t.text; }
        if (g.typ === 'steg'){ const kn = []; for (let n = g.min; n <= g.max; n++) kn.push(nod('button', {type: 'button', 'aria-pressed': n === g.varde, onclick(){ kn.forEach(k => k.setAttribute('aria-pressed', k === this)); g.vid(n); H.rort(); }}, n)); r.append(nod('div', {class: 'steg', role: 'group', 'aria-label': t.namn}, nod('span', {}, t.namn), nod('div', {}, ...kn))); text.textContent = t.text; }
        if (g.typ === 'val'){ const kn = g.val.map(v => nod('button', {type: 'button', 'aria-pressed': v === g.varde, onclick(){ kn.forEach(k => k.setAttribute('aria-pressed', k === this)); g.vid(v); text.textContent = t['text' + v[0].toUpperCase() + v.slice(1)]; H.rort(); }}, t[v])); r.append(nod('div', {class: 'val', role: 'group', 'aria-label': t.namn, style: `grid-template-columns:repeat(${g.val.length},1fr)`}, ...kn)); if (!text.textContent) text.textContent = t['text' + g.varde[0].toUpperCase() + g.varde.slice(1)]; }
        if (g.typ === 'knapp') r.append(nod('button', {class: 'stor', type: 'button', onclick(){ g.vid(); H.rort(); }}, t.namn));
        if (g.typ === 'kisa'){ const b = nod('button', {type: 'button', class: 'stor', id: 'kisa', 'aria-pressed': 'false', onclick(){ const p = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', p); document.body.classList.toggle('kisar', p); b.textContent = p ? 'Sluta kisa' : t.namn; H.rort(); }}, t.namn); r.append(b); }
        if (g.typ === 'lupp'){ const c = nod('canvas', {width: 96, height: 96}), o = nod('i'), l = nod('div', {id: 'lupp', 'aria-hidden': 'true'}, nod('div', {}, c, nod('span', {}, t.duk)), nod('div', {}, o, nod('span', {}, t.oga))); r.append(l); G.lupp = {x: c.getContext('2d', {willReadFrequently: true}), o}; }
      }
      if (varld.titel){ const m = nod('p', {class: 'mote', role: 'status'}, varld.titel()); varld.vidTitel(v => m.textContent = v); r.prepend(m); }
      r.append(text, nod('button', {id: 'klar', type: 'button', 'aria-label': 'Stäng reglagen', onclick(){ prova(false); $('prova').focus(); }})); r.hidden = false;
      // Klickbara platser i världen
      const pl = $('punkter'); pl.replaceChildren(); G.punktNoder = (varld.punkter || []).map(p => { const [n, tx] = d.punkter[p.id], b = nod('button', {type: 'button', 'aria-expanded': 'false', onclick(e){ e.stopPropagation(); const pa = b.getAttribute('aria-expanded') !== 'true'; G.stangPunkter(); b.setAttribute('aria-expanded', pa); w.classList.toggle('oppen', pa); H.rort(); }}, nod('span', {}, n)), kort = nod('p', {html: tx}), w = nod('div', {class: 'punkt'}, b, kort); if (d.illustration?.[p.id]){ const c = apelsin(); c.setAttribute('role', 'img'); c.setAttribute('aria-label', d.illustration[p.id]); kort.prepend(c); w.classList.add('bred'); } pl.append(w); return {...p, w}; });
      if (varld.port){ const w = nod('div', {class: 'punkt port'}, nod('button', {type: 'button', onclick: () => H.vidare()}, nod('span', {}, RIKTNINGAR[varld.port.mal].namn))); pl.append(w); G.punktNoder.push({pos: varld.port.pos, w, port: true}); }
      $('tillsalen').textContent = 'Till salen'; $('tillbaka').hidden = !d.fran; if (d.fran){ $('tillbaka').textContent = `Till ${RIKTNINGAR[d.fran].iBestamd}`; $('tillbaka').onclick = () => H.kliv(d.fran, true); }
    },
    oppnaPunkt(id){ const p = G.punktNoder.find(p => p.id === id); if (p && !p.w.classList.contains('oppen')) p.w.querySelector('button').click(); },
    stangPunkter(){ G.punktNoder.forEach(p => { p.w.classList.remove('oppen'); p.w.querySelector('button').setAttribute('aria-expanded', 'false'); }); },
    stang(){ document.body.classList.remove('kisar'); G.punktNoder = []; G.lupp = null; $('punkter').replaceChildren(); $('simulator').hidden = true; },
  };
  return G;
}
