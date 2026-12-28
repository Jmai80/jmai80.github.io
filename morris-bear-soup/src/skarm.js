// Skärmen på telefoner: hur mycket som syns, helskärm, och svepet som får bort webbläsarens menyer på iPhone.
// iPhone har ingen helskärm för webbsidor. Menyerna i liggande läge åker bara undan när man själv rullar sidan,
// så då görs sidan hög (spelet ligger fast ovanpå) och ett kort ber om ett svep uppåt. Kortet följer med fingret ut ur bild.
const rot = document.documentElement, $ = id => document.getElementById(id), lage = m => matchMedia(`(display-mode: ${m})`).matches;
const iphone = /iPhone|iPod/.test(navigator.userAgent), android = /Android/.test(navigator.userAgent);
const app = navigator.standalone === true || lage('standalone') || lage('fullscreen') || lage('minimal-ui'); // startat från hemskärmen: inga menyer
const kanHel = () => !!(document.fullscreenEnabled || document.webkitFullscreenEnabled), arHel = () => document.fullscreenElement || document.webkitFullscreenElement;

// Den yta som verkligen syns. Nyare Safari räknar ibland hela skärmen som höjd fast menyn täcker en del av den.
// Då är sidan i stället nedflyttad under menyn, och det märks på att rullningen är negativ.
export function yta() {
  const v = window.visualViewport, ok = v && v.height > 50 && Math.abs(v.scale - 1) < .02;
  const h = ok ? Math.min(innerHeight, v.height) : innerHeight, ner = Math.min(0, scrollY, ok ? v.offsetTop : 0);
  return { b: innerWidth, h: Math.max(100, Math.round(h + ner)) };
}

export class Skarm {
  // andrad() räknar om spelets storlek, upp() och ner() körs när kortet kommer och går, fri() säger om det går bra att svepa just nu
  constructor({ andrad, upp, ner, fri }) {
    Object.assign(this, { upp, ner, fri, pa: false, synligt: false, nej: false, fast: false, basta: 0, mest: 0, varv: 0, fran: 0, forr: 0, nere: false, el: $('svep'), knapp: $('hel') });
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    let t = 0, y0 = 0; const strax = ms => { clearTimeout(t); t = setTimeout(() => this.lugnt(), ms); };
    addEventListener('touchstart', e => { this.nere = true; y0 = e.touches[0].clientY; }, { passive: true, capture: true });
    for (const n of ['touchend', 'touchcancel']) addEventListener(n, e => { this.nere = e.touches.length > 0; strax(260); }, { passive: true, capture: true });
    // Svep uppåt gömmer menyerna, svep nedåt tar fram dem igen. Därför släpps bara uppåt fram, och under spelet inget alls.
    addEventListener('touchmove', e => { const l = e.target.closest && e.target.closest('#toppLista'); if (!this.pa || !e.cancelable || (l && l.scrollHeight > l.clientHeight + 2)) return; const upp = e.touches.length === 1 && e.touches[0].clientY - y0 <= 2; if (!upp || !(this.synligt || this.fri())) e.preventDefault(); }, { passive: false });
    addEventListener('scroll', () => { andrad(); strax(180); }, { passive: true });
    if (window.visualViewport) for (const n of ['resize', 'scroll']) visualViewport.addEventListener(n, andrad);
    for (const n of ['fullscreenchange', 'webkitfullscreenchange']) document.addEventListener(n, () => { if (arHel()) this.var = true; else if (this.var) this.lamnat = true; andrad(); });
    $('svepnej').onclick = () => { this.nej = true; this.dolj(); andrad(); };
    this.knapp.onclick = () => { this.knapp.blur(); if (kanHel()) this.vaxla(); else { this.nej = false; this.visa(); } };
  }

  matt() { // kallas varje gång storleken kan ha ändrats
    const y = yta(), pa = iphone && !kanHel() && !app && y.b > y.h; rot.style.setProperty('--hel', y.h + 'px'); this.mest = Math.max(this.mest, y.h);
    if (pa !== this.pa) { this.pa = pa; this.basta = 0; rot.classList.toggle('svep', pa); if (pa) this.visa(); else { this.dolj(); scrollTo(0, 0); } }
    else if (pa && this.basta && !this.nere) { // menyerna kan komma tillbaka, till exempel när man trycker högst upp på skärmen
      if (this.synligt) { if (y.h >= this.basta - 4) this.dolj(); } else { this.basta = Math.max(this.basta, y.h); if (y.h < this.basta - 15) this.visa(); }
    }
    this.knapp.hidden = kanHel() ? app || !!arHel() : !(pa && this.nej && y.h < Math.min(screen.width, screen.height) - 15);
    return y;
  }
  visa() {
    if (this.nej || this.fast || this.synligt) return;
    if (scrollY > 8000) scrollTo(0, 0); // alltid gott om plats att svepa
    clearTimeout(this.ut); this.el.classList.remove('ut'); this.synligt = true; this.fran = Math.max(0, scrollY); this.forr = this.mest = yta().h; this.varv++; this.el.style.top = this.fran + 'px'; this.el.hidden = false; rot.classList.add('svepkort'); this.upp();
  }
  dolj() { if (!this.synligt) return; this.synligt = false; this.el.classList.add('ut'); this.ut = setTimeout(() => { this.el.hidden = true; }, 240); rot.classList.remove('svepkort'); this.ner(); }
  lugnt() { // fingret är borta och sidan har slutat rulla: räckte svepet?
    if (!this.synligt || this.nere) return; const h = yta().h, rullat = scrollY - this.fran, sag = this.forr < Math.min(screen.width, screen.height) - 15;
    if (h <= this.forr + 15 && rullat < (sag ? 150 : 60)) { if (rullat > 0) this.el.style.top = scrollY + 'px'; return; } // för kort svep, kortet glider tillbaka
    this.basta = h; this.dolj(); const n = this.varv; if (sag) setTimeout(() => { if (this.varv === n && Math.max(this.mest, yta().h) <= this.forr + 4) this.fast = true; }, 1500); // i en del appar går menyerna inte att få bort: fråga inte igen
  }
  vaxla() { try { const d = document, p = arHel() ? (d.exitFullscreen || d.webkitExitFullscreen).call(d) : (rot.requestFullscreen || rot.webkitRequestFullscreen).call(rot, { navigationUI: 'hide' }); if (p && p.catch) p.catch(() => {}); } catch (e) {} }
  vidStart() { if ((android || iphone) && kanHel() && !app && !arHel() && !this.lamnat) this.vaxla(); } // på Android räcker trycket på start
}
