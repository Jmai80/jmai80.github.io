// Räknar besök på startsidan och vilka spel som öppnas. Sparar inga kakor, id-nummer
// eller ip-adresser. Land och typ av enhet räknas ut i databasen (supabase/besok.sql).
(() => {
  const URL_ = 'https://jisleyrtpojsfjtlbplp.supabase.co/rest/v1/rpc/registrera_besok';
  const NYCKEL = 'sb_publishable_ts0hUrMnRc00kDfzeAZXsg_SZBQeETG'; // publik nyckel
  // Slås på från statistiksidan, så att ägarens egna besök inte räknas
  try { if (localStorage.getItem('statistik_raknas_inte')) return; } catch (e) {}

  function skicka(data){
    try {
      fetch(URL_, { method:'POST', keepalive:true,
        headers:{ apikey:NYCKEL, 'Content-Type':'application/json' },
        body:JSON.stringify({ ...data, p_pek:navigator.maxTouchPoints > 1 }) }).catch(() => {});
    } catch (e) {}
  }
  window.raknaSpel = namn => skicka({ p_typ:'spel', p_spel:namn });

  // Omladdningar, bakåtknappen och återkomst från ett spel är inte nya besök
  let kalla = null;
  try { kalla = new URL(document.referrer).hostname; } catch (e) {}
  const nav = performance.getEntriesByType('navigation')[0];
  if (kalla !== location.hostname && (!nav || nav.type === 'navigate')) skicka({ p_typ:'sida', p_kalla:kalla });

  const klick = e => {
    if (e.type === 'auxclick' && e.button !== 1) return;
    const ruta = e.target.closest && e.target.closest('a[data-spel]');
    if (ruta) window.raknaSpel(ruta.dataset.spel);
  };
  document.addEventListener('click', klick);
  document.addEventListener('auxclick', klick);
})();
