// Kontrollerar att varje bana är olöst från början och att den sparade lösningen ger alla tre stjärnor
const { spela, farSitta } = require('../sim.js'), { BANOR } = require('../banor.js'); let fel = 0;
BANOR.forEach((b, i) => { const s = b.losning.map(([typ, x, y, v]) => ({ typ, x, y, v })), r = spela(b, s), antal = {}; s.forEach(t => antal[t.typ] = (antal[t.typ] || 0) + 1); const ok = !spela(b, []).hem && r.hem && r.stjarna && s.length <= b.guld && s.every(t => farSitta(b, t)) && Object.keys(antal).every(t => antal[t] <= (b.lada[t] || 0)); if (!ok) fel++; console.log(i + 1, b.namn, ok ? 'ok' : 'FEL', b.guld); });
console.log(fel ? fel + ' fel' : 'alla ok'); process.exit(fel ? 1 : 0);
