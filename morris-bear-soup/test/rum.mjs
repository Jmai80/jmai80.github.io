// Kontrollerar alla bonusrum: att det går att komma in genom röret, ta sig ut igen och att genvägen fungerar.
import { sok } from './robot.js'; import { BANOR, ORDNING } from '../src/banor.js'; import { skapaVarld, steg } from '../src/sim.js';
let fel = 0; const visa = (ok, t) => { if (!ok) fel++; console.log(ok ? 'ok ' : 'FEL', t); };
for (const id of ORDNING) { const b = BANOR[id]; for (const [ri, r] of b.rum.entries()) if (ri && !process.env.BARA) {
  const s = r.start, k = { rum: ri, x: s.x, y: s.y, nr: 0 }; // börja i bonusrummet och ta sig vidare till målet
  if (r.namn === 'genvag') { for (const q of r.ror) { const W = skapaVarld(b, { tyst: true, kontroll: k }); W.p.x = q.x * 16 + 10; W.p.y = q.y * 16 - W.p.h; for (let i = 0; i < 200 && !W.slut; i++) steg(W, { ner: i > 3 }); visa(W.slut && W.slut.typ === 'genvag' && W.slut.till === q.till.varld, `${id} genvägen till ${q.till.varld}`); } continue; }
  const till = r.ror.filter(q => q.till).map(q => q.till)[0]; const res = sok(id, { val: { kontroll: k }, mal: { rum: b.rum[0].namn, x: till.ror ? b.rum[0].ror.find(z => z.id === till.ror).x + 1 : till.x, y: till.ror ? b.rum[0].ror.find(z => z.id === till.ror).y - 1 : till.y - 1 }, bredd: 60 });
  visa(res.ok, `${id} ut ur ${r.namn}` + (res.ok ? ` på ${(res.tid / 60).toFixed(0)} s` : ' ' + res.varfor + ' x=' + res.fram)); } 
  for (const r of b.rum) for (const q of r.ror) if (q.till && !q.till.varld) { const m = b.rum[b.rumNr[q.till.rum]]; if (!m) visa(false, `${id} rör till okänt rum ${q.till.rum}`); else if (q.till.ror && !m.ror.some(z => z.id === q.till.ror)) visa(false, `${id} rör till okänt rör ${q.till.ror}`); }
  // går varje hemlig väg att hitta från banans början?
  for (const q of b.rum[0].ror) if (q.till && !['fel', 'bak'].includes(q.till.ror)) { const m = b.rum[b.rumNr[q.till.rum]], st = q.till.ror ? m.ror.find(z => z.id === q.till.ror) : null; const res = sok(id, { mal: st ? { rum: b.rum[0].namn, x: q.x, y: q.y - 1 } : { rum: m.namn, x: Math.floor(m.start.x / 16), y: Math.floor(m.start.y / 16) - 1 }, bredd: 110 }); visa(res.ok, `${id} hittar in till ${q.till.rum}` + (res.ok ? '' : ' ' + res.varfor + ' x=' + res.fram + ' y=' + res.y)); }
  if (b.rum[0].himmel) { const m = b.rum[b.rumNr[b.rum[0].himmel.till.rum]], res = sok(id, { mal: { rum: m.namn, x: Math.floor(m.start.x / 16), y: Math.floor(m.start.y / 16) - 1 }, bredd: 110 }); visa(res.ok, `${id} ångan bär upp till ${m.namn}` + (res.ok ? '' : ' ' + res.varfor + ' x=' + res.fram)); }
  // går det att klara banan från lägerelden?
  if (!process.env.BARA) for (const e of b.rum[0].eldar) { const res = sok(id, { val: { kontroll: { rum: 0, x: e.x * 16, y: e.y * 16, nr: e.nr } }, bredd: 110 }); visa(res.ok, `${id} från elden vid ${e.x}` + (res.ok ? '' : ' ' + res.varfor + ' x=' + res.fram)); } }
console.log(fel ? fel + ' FEL' : 'allt stämmer'); process.exit(fel ? 1 : 0);
