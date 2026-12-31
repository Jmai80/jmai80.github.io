// Hämtas av alla spel:  <script src="https://jmai80.github.io/hem.js" data-spel="Spelets namn" defer></script>
//  1. Visar en flik på vänsterkanten som leder tillbaka till alla spel, men bara när man spelar från
//     hemskärmen, där webbläsarens bakåtknapp saknas. data-hojd="60" flyttar fliken (procent uppifrån).
//     Från ett spel i /vr leder fliken till VR-sidan. data-knapp="nej" för spel som har en egen länk.
//  2. Räknar den som kommer direkt till spelet. Den som klickar på startsidan räknas redan där.
//     Sparar inga kakor, id-nummer eller ip-adresser.
(() => {
  const HEM = 'https://jmai80.github.io/', VR = /^\/vr\/./.test(location.pathname), mig = document.currentScript, d = mig ? mig.dataset : {};
  if (window.__hemknapp) return; window.__hemknapp = true;

  /* ---------- räkna ---------- */
  try {
    let fran = null; try { fran = new URL(document.referrer).hostname; } catch (e) {}
    const nav = performance.getEntriesByType('navigation')[0];
    if (d.spel && location.origin === new URL(HEM).origin && window === top && fran !== location.hostname
        && (!nav || nav.type === 'navigate') && !localStorage.getItem('statistik_raknas_inte'))
      fetch('https://jisleyrtpojsfjtlbplp.supabase.co/rest/v1/rpc/registrera_besok', { method:'POST', keepalive:true,
        headers:{ apikey:'sb_publishable_ts0hUrMnRc00kDfzeAZXsg_SZBQeETG', 'Content-Type':'application/json' },   // publik nyckel
        body:JSON.stringify({ p_typ:'spel', p_spel:d.spel, p_pek:navigator.maxTouchPoints > 1 }) }).catch(() => {});
  } catch (e) {}

  /* ---------- fliken ---------- */
  const hemskarm = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: minimal-ui)').matches;
  if (d.knapp === 'nej' || window !== top || !(hemskarm || location.hash === '#hem')) return;
  const rot = document.createElement('div');
  rot.style.cssText = 'all:initial;position:fixed;left:0;top:0;width:0;height:0;z-index:2147483647';
  rot.attachShadow({ mode:'open' }).innerHTML = `<style>
    div{position:fixed;left:0;top:${+d.hojd || 38}%;transform:translateY(-50%);display:flex;padding-left:env(safe-area-inset-left);background:rgba(20,22,40,.62);border-radius:0 12px 12px 0;color:#fff;font:700 17px/1 system-ui,sans-serif;touch-action:none;user-select:none;-webkit-user-select:none}
    div.ut{background:#14162a;box-shadow:0 2px 14px rgba(0,0,0,.45)}
    button{all:unset;box-sizing:border-box;cursor:pointer;height:54px;display:flex;align-items:center;justify-content:center;-webkit-tap-highlight-color:transparent}
    #flik{width:26px}.ut #flik{width:48px}
    #hem{display:none;padding:0 18px;border-radius:0 12px 12px 0;background:#ffd23f;color:#14162a}.ut #hem{display:flex}
    button:focus-visible{outline:3px solid #fff;outline-offset:-3px}
    svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
  </style><div><button id="flik" aria-expanded="false" aria-label="Tillbaka till alla ${VR ? 'VR-spel' : 'spel'}"><svg viewBox="0 0 20 20"><path d="M3 10l7-6.5 7 6.5M5 8.5V17h10V8.5"/></svg></button><button id="hem">${VR ? 'Alla VR-spel' : 'Alla spel'}</button></div>`;
  const s = rot.shadowRoot, ruta = s.querySelector('div'), flik = s.getElementById('flik'), ikon = flik.innerHTML; let tid;
  function oppna(ut){
    ruta.classList.toggle('ut', ut); flik.setAttribute('aria-expanded', ut); flik.setAttribute('aria-label', ut ? 'Stäng' : VR ? 'Tillbaka till alla VR-spel' : 'Tillbaka till alla spel');
    flik.innerHTML = ut ? '<svg viewBox="0 0 20 20"><path d="M5 5l10 10M15 5L5 15"/></svg>' : ikon;
    clearTimeout(tid); if (ut) tid = setTimeout(() => oppna(false), 5000);
  }
  // Många spel stoppar vanliga klick, så knapparna lyssnar på fingret direkt. detail 0 = tangentbord.
  const tryck = (b, gor) => { b.addEventListener('pointerup', e => { e.preventDefault(); gor(); }); b.addEventListener('click', e => { if (e.detail === 0) gor(); }); };
  tryck(flik, () => oppna(!ruta.classList.contains('ut')));
  tryck(s.getElementById('hem'), () => { location.href = VR ? HEM + 'vr/' : HEM; });
  // Spelet ska inte märka att man rör fliken
  for (const n of ['pointerdown','pointermove','pointerup','mousedown','mouseup','click','touchstart','touchmove','touchend']) rot.addEventListener(n, e => e.stopPropagation(), { passive:true });
  document.documentElement.append(rot);
})();
