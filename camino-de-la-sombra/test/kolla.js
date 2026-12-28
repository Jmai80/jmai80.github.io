// Kontrollerar att varje bana är olöst från början och att den sparade lösningen ger alla tre stjärnor
const { vandra, borjan, flyttade, farSta, lampPlats } = require('../sim.js'), { BANOR } = require('../banor.js'); let fel = 0;
BANOR.forEach((b, i) => { const s = borjan(b), u = borjan(b), [l, ...p] = b.losning; u.lampa = { x: l[0], y: l[1] }; u.saker.forEach((o, j) => { [o.x, o.y, o.r] = p[j]; }); const r0 = vandra(b, s), r = vandra(b, u), q = lampPlats(b, ...l);
  const ok = !r0.hem && r.hem && r.mal && flyttade(b, u) <= b.guld && u.saker.every((o, j) => farSta(b, u, j, o)) && Math.hypot(q.x - l[0], q.y - l[1]) < 1; if (!ok) fel++; console.log(i + 1, b.namn, ok ? 'ok' : 'FEL', b.guld); });
console.log(fel ? fel + ' fel' : 'alla ok'); process.exit(fel ? 1 : 0);
