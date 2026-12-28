// Kör varje blads lösning i spelets egna regler. node blyerts/test/banor.js
const { Varld, nyLinje, langd, iPlast, CM } = require('../sim.js'); const { BANOR } = require('../banor.js'); let fel = 0;
function kor(b, linjer) { const v = new Varld(b, linjer.map(nyLinje)); if (b.vanta) { v.linjer = []; while (v.t < b.vanta) v.steg(1 / 120); v.linjer = linjer.map(nyLinje); } else if (b.sudd && b.sudd[0].x1 === undefined) { v.linjer = []; let y0 = 0; for (;;) { v.steg(1 / 120); const y = v.suddPos(b.sudd[0]).y; if (y < y0 && y < b.sudd[0].y2 - 140) break; y0 = y; } v.linjer = linjer.map(nyLinje); } v.gar = true; while (!v.klar && !v.dod && v.tid < 60) v.steg(1 / 120); return v; }
BANOR.forEach((b, i) => {
  const cm = b.losning.reduce((s, l) => s + langd(l), 0) / CM, utan = kor(b, []), v = kor(b, b.losning), g = v.gubbar[0];
  const plast = b.losning.some(l => nyLinje(l).seg.some(s => iPlast(b, s.x1, s.y1))), ok = !plast && v.klar && v.stjarna && cm <= b.guld && cm > b.guld * .55 && b.guld < b.cm && !utan.klar; if (!ok) fel++;
  console.log(`${ok ? 'ok ' : 'FEL'} ${i + 1} ${b.namn}: ${v.klar ? 'klar' : 'dog ' + v.dod + ' vid ' + Math.round(g.x) + ',' + Math.round(g.y)} på ${v.tid.toFixed(1)} s, ${cm.toFixed(1)} cm (guld ${b.guld}, max ${b.cm}), stjärna ${v.stjarna}, ${plast ? 'RITAR I PLAST, ' : ''}utan att rita: ${utan.klar ? 'KLAR' : utan.dod || 'fastnar'}`);
});
// Samma svar oavsett små darr på handen: lösningen ska tåla att linjen hamnar några millimeter fel
let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647 - .5;
BANOR.forEach((b, i) => { let n = 0; for (let k = 0; k < 40; k++) if (kor(b, b.losning.map(l => { const dx = r() * 16, dy = r() * 16; return l.map(([x, y]) => [x + dx, y + dy]); })).klar) n++; console.log(`${i + 1} ${b.namn}: ${n} av 40 klarar 2 mm darr`); });
process.exit(fel ? 1 : 0);
