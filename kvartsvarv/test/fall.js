/* Spelar slumpvis och slarvigt. Efter varje plums ska man stå på fast mark och stå kvar. node test/fall.js */
const { Spel, byggTorn } = require('../sim.js'), BANOR = require('../banor.js'); let plums = 0, fel = 0, a = 3; const r = () => (a = a * 16807 % 2147483647) / 2147483647;
BANOR.forEach((b, nr) => { for (let k = 0; k < 40; k++) { const S = new Spel(b), g = S.g; S.sagt = 1e9;
  // börja på en slumpad hylla
  for (let q = 0; q < 50; q++) { const s = Math.floor(r() * 13) - 6, y = Math.floor(r() * b.hojd); S.v = Math.floor(r() * 4); const u = S.stod(s, y); if (u) { Object.assign(g, { s, y: y + 1, d: u.d }); break; } }
  let i = {}, p = 0, vakt = 0; for (let n = 0; n < 9000 && !S.klar; n++) { if (n % 24 === 0) { const x = r(); i = { v: x < .4, h: x > .5 && x < .95, upp: r() < .4 }; i.hoppNy = i.uppNy = i.upp && r() < .7; if (r() < .1) S.vrid(r() < .5 ? 1 : -1); } if (vakt > 0) i = {};
    S.steg(1 / 120, i); i = { ...i, hoppNy: false, uppNy: false }; if (S.plums > p) { if (vakt > 0) fel++; p = S.plums; plums++; vakt = 60; } else if (vakt > 0 && --vakt === 0 && !S.g.mark) fel++; } } });
console.log(`${plums} plums, ${fel} hamnade i luften`); process.exit(fel ? 1 : 0);
