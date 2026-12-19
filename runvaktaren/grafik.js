/* =====================================================================
   GRAFIK.JS  –  alla bilder i Runväktaren
   ---------------------------------------------------------------------
   Figurerna är ritade som TEXT. En textrad = en pixelrad.
   Ett tecken = en pixel. '.' betyder genomskinligt.
   Övriga tecken slås upp i figurens PALETT (färgtabell).

   Vill du ändra hur något ser ut?  Ändra tecknen eller färgerna nedan.
   Vill du rita ett nytt monster?   Kopiera en figur, ge den ett nytt
                                    namn och rita om den. Använd sedan
                                    namnet som "bild" i monster.js.

   Längre ner finns RUTOR (marktyper som vägg, träd, vatten) och TEMAN
   (färgerna för varje miljö: äng, skog, sjö, ruin, grotta).
   ===================================================================== */

/* ---------- Paletter (färgtabeller) ---------- */

const P_HJALTE = {
  o: '#1c1a2e', // kontur
  b: '#2f5bb7', // luva och mantel
  l: '#6b98ea', // ljus del av luvan
  d: '#1f3c80', // skugga
  s: '#f0bf8c', // hud
  r: '#e2603a', // halsduk
  w: '#7b4a26', // bälte
  k: '#4a2c1c', // stövlar
  y: '#c08a3e', // sköldens trä
  m: '#d7d3c8', // sköldens kant
};

const P_SVARD = { o: '#1c1a2e', h: '#7b4a26', g: '#e1b545', w: '#eef3f8', v: '#9fb0c6' };

const P_SLEM = { o: '#13301d', g: '#3b9b4a', l: '#86dc7a', d: '#26703a', v: '#f4fff0', e: '#13301d' };

const P_VATTE = {
  o: '#241a1a', r: '#c7352b', R: '#ec6a4f', s: '#c9a27a', n: '#b5755b',
  e: '#fff4b0', w: '#d9d2c4', t: '#6b5a3e', T: '#4a3d2a', k: '#2e2620',
};

const P_LYKTA = { F: '#ff9a3c', f: '#ffd45a', y: '#fff8c2', e: '#3a2448' };

const P_BAGGE = {
  o: '#1e1e24', g: '#7d8590', l: '#b8c0c8', d: '#4c535c',
  h: '#3a3a44', e: '#e2483a', b: '#2a2a30',
};

const P_TROLL = {
  o: '#1d1a17', m: '#4f7a2e', M: '#7aa846', s: '#8b9a78', S: '#b4c29c',
  d: '#5f6d52', n: '#a07868', e: '#ffd23a', w: '#efe6cf', f: '#6e4a2c',
  F: '#4a3020', k: '#2f2a26',
};

const P_HJARTA = { o: '#2a0f18', r: '#e8344d', l: '#ffb3bd' };
const P_GLIMMER = { o: '#10203a', b: '#3aa7ff', l: '#c9f1ff', d: '#1f5fb8' };
const P_NYCKEL = { o: '#3a2508', g: '#f2c341', l: '#fff0a8', d: '#b07f1c' };
const P_SOLSTEN = { o: '#5a3208', y: '#ffd84a', Y: '#fff6c2', d: '#e09a22', r: '#b8641a' };
const P_PIL = { o: '#2a1a10', w: '#d8dde6', v: '#8a96a8', h: '#9a6a3a', f: '#e2483a' };
const P_STEN = { o: '#1e1c1a', l: '#b5afa4', g: '#8a847a', d: '#5c574f' };

/* Speglar en halv figur till en hel (vänster halva + spegelvänd höger). */
function spegla(rader) {
  return rader.map((r) => r + r.split('').reverse().join(''));
}

/* ---------- Figurerna ---------- */

const BILDER = {
  /* ---- Hjälten (Runväktaren) ---- */
  hjalte_ner: {
    palett: P_HJALTE,
    bilder: [
      [
        '................',
        '.....oooooo.....',
        '....oblllbbo....',
        '...oblbbbbbdo...',
        '...obbbbbbbdo...',
        '...obssssssdo...',
        '...obsossosdo...',
        '...odssssssdo...',
        '....orrrrrro....',
        '..ommmobrbbdo...',
        '..oyryobbbbdo...',
        '..oyryowwwwwo...',
        '..oyyyobbbsdo...',
        '...oooobbbbdo...',
        '......okkokko...',
        '......ooo.ooo...',
      ],
      [
        '................',
        '.....oooooo.....',
        '....oblllbbo....',
        '...oblbbbbbdo...',
        '...obbbbbbbdo...',
        '...obssssssdo...',
        '...obsossosdo...',
        '...odssssssdo...',
        '....orrrrrro....',
        '..ommmobrbbdo...',
        '..oyryobbbbdo...',
        '..oyryowwwwwo...',
        '..oyyyobbbsdo...',
        '...oooobbbbdo...',
        '.....okko.okko..',
        '.....ooo...ooo..',
      ],
    ],
  },
  hjalte_upp: {
    palett: P_HJALTE,
    bilder: [
      [
        '................',
        '.....oooooo.....',
        '....obbllbbo....',
        '...obbllllbbo...',
        '...obblllbbdo...',
        '...obbbllbbdo...',
        '...obbbbbbbdo...',
        '...odbbbbbbdo...',
        '....orrrrrro....',
        '...obbbrbommmo..',
        '...odbbrboyyyo..',
        '...owwwwwoyyyo..',
        '...odbbbboyyyo..',
        '...odbbbboooo...',
        '...okkokko......',
        '...ooo.ooo......',
      ],
      [
        '................',
        '.....oooooo.....',
        '....obbllbbo....',
        '...obbllllbbo...',
        '...obblllbbdo...',
        '...obbbllbbdo...',
        '...obbbbbbbdo...',
        '...odbbbbbbdo...',
        '....orrrrrro....',
        '...obbbrbommmo..',
        '...odbbrboyyyo..',
        '...owwwwwoyyyo..',
        '...odbbbboyyyo..',
        '...odbbbboooo...',
        '..okko.okko.....',
        '..ooo...ooo.....',
      ],
    ],
  },
  /* Sidan: ritad åt höger. Åt vänster speglas den automatiskt. */
  hjalte_sida: {
    palett: P_HJALTE,
    bilder: [
      [
        '................',
        '.....oooooo.....',
        '....obblllbo....',
        '...obbbbllbbo...',
        '...obbbbbbsso...',
        '...odbbbbssso...',
        '...odbbbbsosso..',
        '...odbbbbssso...',
        '....odrrrrro....',
        '....odbbbbomo...',
        '....odbbbbomyo..',
        '....owwwwwomyo..',
        '....odbbbsomyo..',
        '....odbbbbomo...',
        '....okko.okko...',
        '....ooo..oooo...',
      ],
      [
        '................',
        '.....oooooo.....',
        '....obblllbo....',
        '...obbbbllbbo...',
        '...obbbbbbsso...',
        '...odbbbbssso...',
        '...odbbbbsosso..',
        '...odbbbbssso...',
        '....odrrrrro....',
        '....odbbbbomo...',
        '....odbbbbomyo..',
        '....owwwwwomyo..',
        '....odbbbsomyo..',
        '....odbbbbomo...',
        '......okkko.....',
        '......ooooo.....',
      ],
    ],
  },

  /* Svärdet pekar nedåt. Övriga riktningar vrids automatiskt. */
  svard: {
    palett: P_SVARD,
    bilder: [
      [
        '...oo...',
        '..ohho..',
        '..ohho..',
        'oooooooo',
        'oggggggo',
        'ooowvooo',
        '..owvo..',
        '..owvo..',
        '..owvo..',
        '..owvo..',
        '..owvo..',
        '..owvo..',
        '..owvo..',
        '...wv...',
        '...oo...',
      ],
    ],
  },

  /* ---- Monster ---- */
  slem: {
    palett: P_SLEM,
    bilder: [
      [
        '................',
        '................',
        '................',
        '................',
        '................',
        '......oooo......',
        '....oollggoo....',
        '...ollggggggo...',
        '..olgggggggggo..',
        '..oggvvggvvggo..',
        '..oggveggveggo..',
        '..ogggggggggdo..',
        '.oggggggggggddo.',
        '.ogdgggggggdddo.',
        '..oddddddddddo..',
        '...oooooooooo...',
      ],
      [
        '................',
        '................',
        '................',
        '................',
        '......oooo......',
        '....oollggoo....',
        '...ollggggggo...',
        '..olgggggggggo..',
        '..oggvvggvvggo..',
        '..oggveggveggo..',
        '..ogggggggggdo..',
        '..ogggggggggdo..',
        '..ogggggggggdo..',
        '..ogdggggggddo..',
        '...oddddddddo...',
        '....oooooooo....',
      ],
    ],
  },

  /* Vätte: ritad åt höger, speglas åt vänster. */
  vatte: {
    palett: P_VATTE,
    bilder: [
      [
        '................',
        '.oo.............',
        '.orooo..........',
        '..orrrroo.......',
        '...orrRRrro.....',
        '....orrrRRro....',
        '....oooooooo....',
        '.....osssesno...',
        '.....ossssnnno..',
        '.....owwwwwno...',
        '....otwwwwwo....',
        '....otttwwto....',
        '....oTttttto....',
        '....oTTttTTo....',
        '.....okko.oko...',
        '.....ooo..ooo...',
      ],
      [
        '................',
        '................',
        '.oo.............',
        '.orooo..........',
        '..orrrroo.......',
        '...orrRRrro.....',
        '....orrrRRro....',
        '....oooooooo....',
        '.....osssesno...',
        '.....ossssnnno..',
        '.....owwwwwno...',
        '....otwwwwwo....',
        '....otttwwto....',
        '....oTttttto....',
        '......okkko.....',
        '......ooooo.....',
      ],
    ],
  },

  lyktgubbe: {
    palett: P_LYKTA,
    bilder: [
      [
        '........F.......',
        '.......FF.......',
        '......FffF......',
        '.....FfffF......',
        '.....FffyfF.....',
        '....FffyyffF....',
        '....FfyyyyfF....',
        '...FffyyyyffF...',
        '...FfyeyyeyfF...',
        '...FfyeyyeyfF...',
        '...FfyyyyyyfF...',
        '...FffyeeyffF...',
        '....FffyyffF....',
        '.....FffffF.....',
        '......FFFF......',
        '................',
      ],
      [
        '......F.........',
        '......FF........',
        '.....FffF.......',
        '.....FfffF......',
        '....FfffyF......',
        '....FffyyffF....',
        '....FfyyyyfF....',
        '...FffyyyyffF...',
        '...FfyeyyeyfF...',
        '...FfyyyyyyfF...',
        '...FfyyyyyyfF...',
        '...FffyeeyffF...',
        '....FffyyffF....',
        '.....FffffF.....',
        '......FFFF......',
        '................',
      ],
    ],
  },

  /* Stenbagge: ritad uppåt, vrids åt det håll den går. */
  stenbagge: {
    palett: P_BAGGE,
    bilder: [
      [
        '.....o....o.....',
        '.....oooooo.....',
        '.....oehheo.....',
        '.....ohhhho.....',
        '..b.oooooooo.b..',
        '.bbollgoggddobb.',
        '...olggoggddo...',
        '...olggoggddo...',
        '.bbolggoggddobb.',
        '...ogggogggdo...',
        '...odggogggdo...',
        '.bbodggoggddobb.',
        '...oddgoggddo...',
        '....oddodddo....',
        '.....oooooo.....',
        '................',
      ],
      [
        '......o..o......',
        '.....oooooo.....',
        '.....oehheo.....',
        '.....ohhhho.....',
        '.b..oooooooo..b.',
        '..bollgoggddob..',
        '...olggoggddo...',
        '.b.olggoggddo.b.',
        '..bolggoggddob..',
        '...ogggogggdo...',
        '.b.odggogggdo.b.',
        '..bodggoggddob..',
        '...oddgoggddo...',
        '....oddodddo....',
        '.....oooooo.....',
        '................',
      ],
    ],
  },

  /* Bergatrollet: 32x32. Bara vänstra halvan är ritad – den speglas. */
  troll: {
    palett: P_TROLL,
    bilder: [
      spegla([
        '................',
        '................',
        '..........oooooo',
        '........oomMMmmm',
        '.......omMmmmmMm',
        '......omMmmMmmmm',
        '......ommmmmmmmm',
        '.....ommmddddddd',
        '.....ommoddddddd',
        '.....ommodseedss',
        '.....ommosSSssnn',
        '.....ommosSSsdnn',
        '.....ommosSwsdnn',
        '.....ommosswoooo',
        '.....ommodssssss',
        '......omoddddddd',
        '...oooommmmoosss',
        '..ommmMMmmmosSSS',
        '..omMmmmmMmosSSs',
        '.osSommmmmmossss',
        '.osSSommmmosssSs',
        '.osSSoommoosssss',
        '.osSSoFFFFFFFFFF',
        '.osSSoffffFffffF',
        'osSSsoffFfffFfff',
        'okskkoofffFfffff',
        '.oooo..ofFoofFff',
        '.........osSso..',
        '.........osSso..',
        '........odsssdo.',
        '.......okkdddko.',
        '.......oooooooo.',
      ]),
      spegla([
        '................',
        '................',
        '..........oooooo',
        '........oomMMmmm',
        '.......omMmmmmMm',
        '......omMmmMmmmm',
        '......ommmmmmmmm',
        '.....ommmddddddd',
        '.....ommoddddddd',
        '.....ommodseedss',
        '.....ommosSSssnn',
        '.....ommosSSsdnn',
        '.....ommosSwsdnn',
        '.....ommosswkkkk',
        '.....ommodsooooo',
        '......omoddddddd',
        '...oooommmmoosss',
        '..ommmMMmmmosSSS',
        '..omMmmmmMmosSSs',
        '.osSommmmmmossss',
        '.osSSommmmosssSs',
        '.osSSoommoosssss',
        '.osSSoFFFFFFFFFF',
        '.osSSoffffFffffF',
        'osSSsoffFfffFfff',
        'okskkoofffFfffff',
        '.oooo..ofFoofFff',
        '.........osSso..',
        '........odsssdo.',
        '.......okkdddko.',
        '.......oooooooo.',
        '................',
      ]),
    ],
  },

  /* ---- Föremål ---- */
  hjarta: {
    palett: P_HJARTA,
    bilder: [[
      '.oo.oo.',
      'orlorro',
      'orrrrro',
      'orrrrro',
      '.orrro.',
      '..oro..',
      '...o...',
    ]],
  },
  hjartbehallare: {
    palett: P_HJARTA,
    bilder: [[
      '.ooo...ooo.',
      'orrro.orrro',
      'orlrrorrrro',
      'orllrrrrrro',
      'orlrrrrrrro',
      'orrrrrrrrro',
      '.orrrrrrro.',
      '..orrrrro..',
      '...orrro...',
      '....oro....',
      '.....o.....',
    ]],
  },
  glimmer: {
    palett: P_GLIMMER,
    bilder: [[
      '....o....',
      '...olo...',
      '..ollbo..',
      '.olbbbdo.',
      'olbbbbbdo',
      '.obbbddo.',
      '..obddo..',
      '...odo...',
      '....o....',
    ]],
  },
  nyckel: {
    palett: P_NYCKEL,
    bilder: [[
      '.ooooo.',
      'ogllgdo',
      'olo.odo',
      'ogllgdo',
      '.oogoo.',
      '..ogo..',
      '..ogo..',
      '..ogo..',
      '..ogoo.',
      '..oggo.',
      '..ogoo.',
      '..oggo.',
      '..ogoo.',
      '...o...',
    ]],
  },
  solsten: {
    palett: P_SOLSTEN,
    bilder: [[
      '.......yy.......',
      '..y....yy....y..',
      '...y........y...',
      '.....oooooo.....',
      '....oYYyyyyo....',
      '...oYYyyyyydo...',
      '...oYyyrryydo...',
      'yy.oyyryyrydo.yy',
      'yy.oyyryyrydo.yy',
      '...oyyyrryydo...',
      '...odyyyyyddo...',
      '....oddyyddo....',
      '.....oooooo.....',
      '...y........y...',
      '..y....yy....y..',
      '.......yy.......',
    ]],
  },

  /* ---- Skott ---- */
  pil: {
    palett: P_PIL,
    bilder: [[
      '..o..',
      '.owo.',
      'owwvo',
      '.oho.',
      '.oho.',
      '.oho.',
      '.oho.',
      '.oho.',
      '.oho.',
      'ofhfo',
      'ofhfo',
      'of.fo',
      'o...o',
    ]],
  },
  sten: {
    palett: P_STEN,
    bilder: [[
      '..oooo..',
      '.ollggo.',
      'olgggddo',
      'olggggdo',
      'oggggddo',
      'ogggdddo',
      '.oddddo.',
      '..oooo..',
    ]],
  },
};

/* ---------------------------------------------------------------------
   Bildfabriken: gör om textfigurerna till riktiga bilder (en gång)
   --------------------------------------------------------------------- */
const Grafik = (() => {
  const cache = new Map();

  function figur(namn) {
    const f = BILDER[namn];
    if (!f) throw new Error(`Bilden "${namn}" finns inte i grafik.js`);
    return f;
  }

  function bygg(namn, ram, val) {
    const f = figur(namn);
    const rader = f.bilder[ram % f.bilder.length];
    const h = rader.length;
    const w = Math.max(...rader.map((r) => r.length));
    const palett = Object.assign({}, f.palett, val.palett || {});
    const ut = document.createElement('canvas');
    const vridenSida = val.vrid === 90 || val.vrid === 270;
    ut.width = vridenSida ? h : w;
    ut.height = vridenSida ? w : h;
    const g = ut.getContext('2d');
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const t = rader[y][x];
        if (!t || t === '.' || t === ' ') continue;
        const farg = val.vit ? '#ffffff' : palett[t];
        if (!farg) continue;
        let px = val.spegel ? w - 1 - x : x;
        let py = y;
        // vrid medurs
        if (val.vrid === 90) { const tx = px; px = h - 1 - py; py = tx; }
        else if (val.vrid === 180) { px = w - 1 - px; py = h - 1 - py; }
        else if (val.vrid === 270) { const tx = px; px = py; py = w - 1 - tx; }
        g.fillStyle = farg;
        g.fillRect(px, py, 1, 1);
      }
    }
    return ut;
  }

  /* bild('slem', 0, { spegel: true, vrid: 90, palett: {g:'#f00'}, vit: true }) */
  function bild(namn, ram = 0, val = {}) {
    const nyckel = namn + '|' + ram + '|' + (val.spegel ? 1 : 0) + '|' + (val.vrid || 0) + '|' +
      (val.vit ? 1 : 0) + '|' + (val.palett ? JSON.stringify(val.palett) : '');
    let b = cache.get(nyckel);
    if (!b) { b = bygg(namn, ram, val); cache.set(nyckel, b); }
    return b;
  }

  function antalRamar(namn) { return figur(namn).bilder.length; }
  function finns(namn) { return !!BILDER[namn]; }

  return { bild, antalRamar, finns };
})();

/* =====================================================================
   TEMAN – färger för varje miljö. Ett rum väljer tema med  tema: 'skog'
   ===================================================================== */
const TEMAN = {
  ang: {
    underlag: '.',  // vad som ritas under träd, buskar och monster
    golv: '#6f9b4c', golvLjus: '#86b35d', golvMork: '#5a8540', tuvor: true,
    stig: '#c8ae78', stigMork: '#b0965f',
    platta: '#9a958a', plattaFog: '#6e6a62', plattaLjus: '#b3aea2',
    vagg: { stil: 'granit', bas: '#8b8a86', ljus: '#b6b4ad', mork: '#5f5e5b', kant: '#2c2b30' },
    trad: { kant: '#132b1b', mork: '#1f4a2c', mitt: '#2d6b3b', ljus: '#4f9450', stam: '#5a3a24' },
    vatten: { bas: '#2f6fb5', ljus: '#8fd0ff', mork: '#22599a', kant: '#173560' },
    buske: { kant: '#14301b', bas: '#2f6f3a', ljus: '#4f9a4a', mork: '#1f4f2a', bar: '#4a5ae0' },
    deko: 'blommor',
  },
  skog: {
    underlag: '.',
    golv: '#3f6237', golvLjus: '#4f7744', golvMork: '#30502b', tuvor: true,
    stig: '#7a6a48', stigMork: '#665838',
    platta: '#77736a', plattaFog: '#55524b', plattaLjus: '#8f8a7f',
    vagg: { stil: 'granit', bas: '#6f706c', ljus: '#94958f', mork: '#4b4c49', kant: '#1c1d20' },
    trad: { kant: '#0b1d12', mork: '#16371f', mitt: '#22502d', ljus: '#3a7341', stam: '#4a2f1d' },
    vatten: { bas: '#25588f', ljus: '#6fb0e0', mork: '#1b4573', kant: '#122b4a' },
    buske: { kant: '#0e2414', bas: '#285e31', ljus: '#428543', mork: '#1a4223', bar: '#5a6af0' },
    deko: 'svamp',
  },
  sjo: {
    underlag: '.',
    golv: '#d2bb84', golvLjus: '#e2cf9e', golvMork: '#bea46c', tuvor: false,
    stig: '#b99d66', stigMork: '#a48a55',
    platta: '#a8a296', plattaFog: '#7d786e', plattaLjus: '#c0baae',
    vagg: { stil: 'granit', bas: '#8f8c84', ljus: '#b8b5ac', mork: '#64625c', kant: '#2c2b30' },
    trad: { kant: '#132b1b', mork: '#1f4a2c', mitt: '#2d6b3b', ljus: '#4f9450', stam: '#5a3a24' },
    vatten: { bas: '#2a74c2', ljus: '#9be0ff', mork: '#1f5c9e', kant: '#7a6440' },
    buske: { kant: '#14301b', bas: '#2f6f3a', ljus: '#4f9a4a', mork: '#1f4f2a', bar: '#4a5ae0' },
    deko: 'vass',
  },
  ruin: {
    underlag: '_',
    golv: '#5d7a4a', golvLjus: '#6f8f58', golvMork: '#4c663c', tuvor: true,
    stig: '#8a7c5e', stigMork: '#746850',
    platta: '#8d887d', plattaFog: '#625e56', plattaLjus: '#a6a195',
    vagg: { stil: 'tegel', bas: '#7c6f62', ljus: '#9e9083', mork: '#4f453d', kant: '#221d1b' },
    trad: { kant: '#132b1b', mork: '#1f4a2c', mitt: '#2d6b3b', ljus: '#4f9450', stam: '#5a3a24' },
    vatten: { bas: '#2f6fb5', ljus: '#8fd0ff', mork: '#22599a', kant: '#173560' },
    buske: { kant: '#14301b', bas: '#2f6f3a', ljus: '#4f9a4a', mork: '#1f4f2a', bar: '#4a5ae0' },
    deko: 'sprickor',
  },
  tron: {
    underlag: '_',
    golv: '#3b3142', golvLjus: '#4a3f52', golvMork: '#2c2433', tuvor: false,
    stig: '#4f4357', stigMork: '#3f3546',
    platta: '#4d4256', plattaFog: '#2f2836', plattaLjus: '#5e5268',
    vagg: { stil: 'grotta', bas: '#5a4a5e', ljus: '#78667c', mork: '#3d3141', kant: '#16111a' },
    trad: { kant: '#0b1d12', mork: '#16371f', mitt: '#22502d', ljus: '#3a7341', stam: '#4a2f1d' },
    vatten: { bas: '#7a2a1c', ljus: '#ffb04a', mork: '#5a1e14', kant: '#1a0e0a' },
    buske: { kant: '#14301b', bas: '#2f6f3a', ljus: '#4f9a4a', mork: '#1f4f2a', bar: '#4a5ae0' },
    deko: 'ben',
  },
};

/* =====================================================================
   RUTOR – marktyperna. Tecknet till vänster används i rummens kartor.
     fast:    true = man kan inte gå igenom
     lag:     true = skott flyger över (t.ex. vatten)
     huggbar: true = svärdet hugger bort den
     last:    true = öppnas med en nyckel
   ===================================================================== */
const RUTOR = {
  '.': { namn: 'Mark', fast: false, rita: ritaGolv },
  ',': { namn: 'Dekor (blommor, svamp, vass ...)', fast: false, rita: ritaDekor },
  ':': { namn: 'Stig', fast: false, rita: ritaStig },
  '_': { namn: 'Stenplattor', fast: false, rita: ritaPlattor },
  '=': { namn: 'Bro', fast: false, rita: ritaBro },
  '#': { namn: 'Vägg / berg', fast: true, rita: ritaVagg },
  'T': { namn: 'Gran', fast: true, rita: ritaGran },
  '~': { namn: 'Vatten', fast: true, lag: true, rita: ritaVatten },
  'b': { namn: 'Blåbärsbuske', fast: true, huggbar: true, rita: ritaBuske },
  'D': { namn: 'Låst dörr', fast: true, last: true, rita: ritaDorr },
  'S': { namn: 'Runsten', fast: true, rita: ritaRunsten },
  'F': { namn: 'Eldfat', fast: true, lag: true, rita: ritaEld },
};

/* ---------- Ritverktyg för rutorna ---------- */

function px(g, x, y, farg, w = 1, h = 1) { g.fillStyle = farg; g.fillRect(x, y, w, h); }

function ritaUnderlag(g, x, y, r) {
  const u = RUTOR[r.tema.underlag] || RUTOR['.'];
  u.rita(g, x, y, r);
}

function ritaGolv(g, x, y, r) {
  const t = r.tema;
  px(g, x, y, t.golv, 16, 16);
  for (let i = 0; i < 8; i++) {
    px(g, x + Math.floor(r.slump(i * 2) * 16), y + Math.floor(r.slump(i * 2 + 1) * 16),
      i % 2 ? t.golvLjus : t.golvMork);
  }
  if (t.tuvor && r.slump(30) < 0.55) {
    const ax = x + 2 + Math.floor(r.slump(31) * 11), ay = y + 3 + Math.floor(r.slump(32) * 10);
    px(g, ax, ay, t.golvMork, 1, 2); px(g, ax + 2, ay, t.golvMork, 1, 2); px(g, ax + 1, ay + 1, t.golvMork, 1, 2);
  }
}

function ritaStig(g, x, y, r) {
  const t = r.tema;
  px(g, x, y, t.stig, 16, 16);
  for (let i = 0; i < 10; i++) {
    px(g, x + Math.floor(r.slump(i * 2) * 16), y + Math.floor(r.slump(i * 2 + 1) * 16),
      i % 3 ? t.stigMork : t.golvLjus);
  }
}

function ritaPlattor(g, x, y, r) {
  const t = r.tema;
  px(g, x, y, t.platta, 16, 16);
  // fogar
  px(g, x, y, t.plattaFog, 16, 1);
  px(g, x, y + 8, t.plattaFog, 16, 1);
  const forskjut = (r.ty % 2) * 4;
  px(g, x + forskjut, y, t.plattaFog, 1, 8);
  px(g, x + 8 + forskjut, y + 8, t.plattaFog, 1, 8);
  if (forskjut === 0) px(g, x + 8, y, t.plattaFog, 1, 8);
  // ljus kant överst på varje platta
  px(g, x + 1, y + 1, t.plattaLjus, 6, 1);
  px(g, x + 9, y + 9, t.plattaLjus, 5, 1);
  // små sprickor och prickar
  for (let i = 0; i < 4; i++) {
    px(g, x + 1 + Math.floor(r.slump(i + 40) * 14), y + 2 + Math.floor(r.slump(i + 50) * 13),
      i % 2 ? t.plattaFog : t.plattaLjus);
  }
}

function ritaDekor(g, x, y, r) {
  ritaUnderlag(g, x, y, r);
  const t = r.tema;
  const sx = (n) => x + 2 + Math.floor(r.slump(n) * 11);
  const sy = (n) => y + 2 + Math.floor(r.slump(n) * 11);
  if (t.deko === 'blommor') {
    const farger = ['#ffffff', '#ffd6e8', '#c9dcff'];
    for (let i = 0; i < 3; i++) {
      const bx = sx(60 + i * 3), by = sy(61 + i * 3), f = farger[i % 3];
      px(g, bx, by - 1, f); px(g, bx - 1, by, f); px(g, bx + 1, by, f); px(g, bx, by + 1, f);
      px(g, bx, by, '#f5c542');
    }
  } else if (t.deko === 'svamp') {
    const bx = sx(70), by = sy(71);
    px(g, bx - 2, by + 2, '#1a1a14', 6, 1);
    px(g, bx - 1, by - 1, '#2a0d0d', 4, 1);
    px(g, bx - 2, by, '#d0322a', 6, 2);
    px(g, bx - 1, by - 1, '#d0322a', 4, 1);
    px(g, bx - 1, by, '#ffffff'); px(g, bx + 2, by + 1, '#ffffff'); px(g, bx + 1, by - 1, '#ffffff');
    px(g, bx, by + 2, '#efe7d4', 2, 3);
    // ormbunke
    const ox = sx(72), oy = sy(73);
    px(g, ox, oy, t.golvLjus, 1, 4); px(g, ox - 2, oy + 1, t.golvLjus, 2, 1); px(g, ox + 1, oy + 1, t.golvLjus, 2, 1);
    px(g, ox - 1, oy + 3, t.golvLjus, 1, 1); px(g, ox + 1, oy + 3, t.golvLjus, 1, 1);
  } else if (t.deko === 'vass') {
    for (let i = 0; i < 4; i++) {
      const bx = x + 3 + i * 3 + Math.floor(r.slump(80 + i) * 2), h = 7 + Math.floor(r.slump(90 + i) * 4);
      px(g, bx, y + 15 - h, '#4f7a2e', 1, h);
      if (i % 2 === 0) px(g, bx, y + 14 - h, '#6a4122', 1, 3);
    }
  } else if (t.deko === 'sprickor') {
    const bx = sx(100), by = sy(101);
    px(g, bx, by, t.plattaFog, 3, 1); px(g, bx + 2, by + 1, t.plattaFog, 2, 1); px(g, bx + 3, by + 2, t.plattaFog, 1, 2);
    const mx = sx(102), my = sy(103);
    px(g, mx, my, '#5e7d3e', 3, 2); px(g, mx + 1, my - 1, '#79a050', 1, 1);
  } else if (t.deko === 'ben') {
    for (let i = 0; i < 3; i++) px(g, sx(110 + i), sy(120 + i), '#2a2230', 2, 1);
    const bx = sx(130), by = sy(131);
    px(g, bx, by, '#d8d0c0', 5, 1); px(g, bx - 1, by - 1, '#d8d0c0'); px(g, bx - 1, by + 1, '#d8d0c0');
    px(g, bx + 5, by - 1, '#d8d0c0'); px(g, bx + 5, by + 1, '#d8d0c0');
  }
}

/* Ritar mörka kanter mot rutor som inte hör till samma grupp. */
function kanter(g, x, y, r, grupp, kant, mork) {
  if (!grupp.includes(r.granne(0, -1))) { px(g, x, y, kant, 16, 1); px(g, x, y + 1, mork, 16, 1); }
  if (!grupp.includes(r.granne(0, 1))) { px(g, x, y + 15, kant, 16, 1); px(g, x, y + 14, mork, 16, 1); }
  if (!grupp.includes(r.granne(-1, 0))) { px(g, x, y, kant, 1, 16); px(g, x + 1, y, mork, 1, 16); }
  if (!grupp.includes(r.granne(1, 0))) { px(g, x + 15, y, kant, 1, 16); px(g, x + 14, y, mork, 1, 16); }
}

function ritaVagg(g, x, y, r) {
  const v = r.tema.vagg;
  px(g, x, y, v.bas, 16, 16);
  if (v.stil === 'tegel') {
    for (let rad = 0; rad < 4; rad++) {
      const yy = y + rad * 4;
      px(g, x, yy + 3, v.mork, 16, 1);
      px(g, x, yy, v.ljus, 16, 1);
      const fs = (rad + r.ty) % 2 ? 4 : 0;
      px(g, x + fs, yy, v.mork, 1, 3);
      px(g, x + fs + 8, yy, v.mork, 1, 3);
    }
    if (r.slump(1) < 0.4) px(g, x + 3 + Math.floor(r.slump(2) * 9), y + 5, '#5e7d3e', 3, 2);
  } else {
    // granit eller grotta: rundade stenblock
    const antal = v.stil === 'grotta' ? 4 : 3;
    for (let i = 0; i < antal; i++) {
      const cx = x + 2 + Math.floor(r.slump(i * 3) * 11), cy = y + 2 + Math.floor(r.slump(i * 3 + 1) * 11);
      const rad = 2 + Math.floor(r.slump(i * 3 + 2) * 2);
      for (let yy = -rad; yy <= rad; yy++) {
        for (let xx = -rad; xx <= rad; xx++) {
          if (xx * xx + yy * yy > rad * rad + 1) continue;
          const fx = cx + xx, fy = cy + yy;
          if (fx < x || fy < y || fx > x + 15 || fy > y + 15) continue;
          const f = xx + yy < -1 ? v.ljus : xx + yy > 1 ? v.mork : v.bas;
          px(g, fx, fy, f);
        }
      }
    }
    for (let i = 0; i < 3; i++) {
      px(g, x + Math.floor(r.slump(20 + i) * 15), y + Math.floor(r.slump(30 + i) * 15), v.mork, 2, 1);
    }
  }
  kanter(g, x, y, r, '#D', v.kant, v.mork);
}

function ritaGran(g, x, y, r) {
  ritaUnderlag(g, x, y, r);
  const c = r.tema.trad;
  px(g, x + 3, y + 14, 'rgba(0,0,0,0.28)', 10, 2);
  px(g, x + 7, y + 12, c.stam, 2, 3);
  const lager = [[0, 5, 3], [3, 9, 5], [7, 13, 7]];
  for (const [a, b, w] of lager) {
    for (let rad = a; rad <= b; rad++) {
      const hw = Math.max(1, Math.round(w * (rad - a + 1) / (b - a + 1)));
      px(g, x + 8 - hw - 1, y + rad, c.kant, hw * 2 + 2, 1);
    }
    px(g, x + 7, y + Math.max(0, a - 1), c.kant, 2, 1);
    for (let rad = a; rad <= b; rad++) {
      const hw = Math.max(1, Math.round(w * (rad - a + 1) / (b - a + 1)));
      px(g, x + 8 - hw, y + rad, c.mitt, hw * 2, 1);
      px(g, x + 8 - hw, y + rad, c.ljus, Math.max(1, hw - 1), 1);
      px(g, x + 8 + hw - 2, y + rad, c.mork, 2, 1);
    }
    px(g, x + 8 - w, y + b, c.mork, w * 2, 1);
  }
}

function ritaVatten(g, x, y, r) {
  const v = r.tema.vatten;
  px(g, x, y, v.bas, 16, 16);
  for (let i = 0; i < 3; i++) {
    const bx = (Math.floor(r.slump(i) * 12) + r.fram * 3) % 12;
    const by = 3 + i * 4 + Math.floor(r.slump(i + 5) * 2);
    px(g, x + bx, y + by, v.ljus, 3, 1);
    px(g, x + bx + 1, y + by + 1, v.mork, 3, 1);
  }
  kanter(g, x, y, r, '~=', v.kant, v.mork);
}

function ritaBro(g, x, y, r) {
  const tra = '#a0703c', mork = '#6b4423', ljus = '#c08a50', kant = '#3a2414';
  const vatten = '~=';
  const lodrat = vatten.includes(r.granne(-1, 0)) && vatten.includes(r.granne(1, 0));
  px(g, x, y, tra, 16, 16);
  if (lodrat) {
    for (let i = 0; i < 16; i += 4) { px(g, x, y + i, mork, 16, 1); px(g, x, y + i + 1, ljus, 16, 1); }
    px(g, x, y, kant, 2, 16); px(g, x + 14, y, kant, 2, 16);
  } else {
    for (let i = 0; i < 16; i += 4) { px(g, x + i, y, mork, 1, 16); px(g, x + i + 1, y, ljus, 1, 16); }
    px(g, x, y, kant, 16, 2); px(g, x, y + 14, kant, 16, 2);
  }
}

function ritaBuske(g, x, y, r) {
  ritaUnderlag(g, x, y, r);
  const c = r.tema.buske;
  px(g, x + 3, y + 14, 'rgba(0,0,0,0.25)', 10, 2);
  for (let yy = 0; yy < 16; yy++) {
    for (let xx = 0; xx < 16; xx++) {
      const d = Math.hypot(xx + 0.5 - 8, yy + 0.5 - 8);
      if (d > 7.4) continue;
      let f = c.bas;
      if (d > 6.5) f = c.kant;
      else if (xx + yy < 11 && d < 5.5) f = c.ljus;
      else if (xx + yy > 19) f = c.mork;
      px(g, x + xx, y + yy, f);
    }
  }
  for (let i = 0; i < 6; i++) {
    px(g, x + 4 + Math.floor(r.slump(i + 60) * 8), y + 4 + Math.floor(r.slump(i + 70) * 8), c.mork);
  }
  for (let i = 0; i < 4; i++) {
    const bx = x + 4 + Math.floor(r.slump(i + 80) * 8), by = y + 4 + Math.floor(r.slump(i + 90) * 8);
    px(g, bx, by, c.bar, 2, 2); px(g, bx, by, '#c9d2ff');
  }
}

function ritaDorr(g, x, y, r) {
  ritaVagg(g, x, y, r);
  px(g, x + 1, y, '#24160e', 14, 16);
  px(g, x + 2, y + 1, '#8a5a30', 12, 15);
  for (const lx of [5, 8, 11]) px(g, x + lx, y + 1, '#6a4224', 1, 15);
  px(g, x + 2, y + 4, '#3d3d45', 12, 2); px(g, x + 2, y + 11, '#3d3d45', 12, 2);
  for (const lx of [3, 12]) { px(g, x + lx, y + 4, '#9a9aa8'); px(g, x + lx, y + 11, '#9a9aa8'); }
  px(g, x + 6, y + 6, '#e1b545', 4, 5);
  px(g, x + 7, y + 7, '#1a1010', 2, 2); px(g, x + 7, y + 9, '#1a1010', 2, 1);
}

function ritaRunsten(g, x, y, r) {
  ritaUnderlag(g, x, y, r);
  const form = [3, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6];
  px(g, x + 2, y + 14, 'rgba(0,0,0,0.3)', 12, 2);
  form.forEach((hw, i) => px(g, x + 8 - hw - 1, y + 1 + i, '#26232a', hw * 2 + 2, 1));
  px(g, x + 6, y, '#26232a', 4, 1);
  form.forEach((hw, i) => {
    px(g, x + 8 - hw, y + 1 + i, '#8c8a86', hw * 2, 1);
    px(g, x + 8 - hw, y + 1 + i, '#aaa8a2', 2, 1);
    px(g, x + 8 + hw - 1, y + 1 + i, '#6c6a66', 1, 1);
  });
  // rött runband som slingrar runt kanten
  const rott = '#c4392f';
  form.forEach((hw, i) => {
    if (i < 1) return;
    px(g, x + 8 - hw + 1, y + 1 + i, rott);
    px(g, x + 8 + hw - 2, y + 1 + i, rott);
  });
  px(g, x + 5, y + 3, rott, 6, 1);
  for (let i = 4; i < 13; i += 2) { px(g, x + 3, y + i, '#3a1a16'); px(g, x + 12, y + i + 1, '#3a1a16'); }
  // kors i mitten
  px(g, x + 7, y + 6, rott, 2, 6); px(g, x + 5, y + 8, rott, 6, 2);
}

function ritaEld(g, x, y, r) {
  ritaUnderlag(g, x, y, r);
  px(g, x + 3, y + 14, 'rgba(0,0,0,0.3)', 10, 2);
  px(g, x + 4, y + 12, '#2a2a30', 1, 3); px(g, x + 11, y + 12, '#2a2a30', 1, 3);
  px(g, x + 2, y + 8, '#1a1a20', 12, 5);
  px(g, x + 3, y + 9, '#4a4a56', 10, 3);
  px(g, x + 3, y + 9, '#6a6a78', 10, 1);
  px(g, x + 4, y + 8, '#c9441e', 8, 1);
  const lagor = r.fram === 0
    ? [[7, 1, 2, 7], [5, 3, 2, 5], [9, 2, 2, 6], [4, 5, 8, 3]]
    : [[8, 1, 2, 7], [5, 2, 2, 6], [10, 3, 2, 5], [4, 5, 8, 3]];
  for (const [lx, ly, lw, lh] of lagor) px(g, x + lx, y + ly, '#f08a2a', lw, lh);
  px(g, x + 5, y + 5, '#ffd75a', 6, 3);
  px(g, x + (r.fram ? 8 : 7), y + 3, '#ffd75a', 1, 3);
  px(g, x + 7, y + 6, '#fff6d0', 2, 2);
}
