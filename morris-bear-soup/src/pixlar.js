// All grafik för figurer och föremål, ritad som bokstäver. En bokstav = en pixel, färgerna finns i PAL.
export const PAL = {
  k: '#2b1d2e', K: '#4a3440', b: '#8a5230', B: '#b8783f', d: '#5e3522', c: '#f6e3bb', C: '#d8b684', w: '#fffaf0', W: '#ced6dc', g: '#8f9cab', G: '#5a6679',
  t: '#22a698', T: '#136c67', r: '#d8372f', R: '#8f1f2c', o: '#ef8b2c', O: '#b75a1e', y: '#f9cb3c', Y: '#fff0a0', u: '#4866c9', U: '#2a3a82', v: '#8457b8', V: '#4d2f7c',
  m: '#72a13d', M: '#3e6d37', l: '#b2d560', n: '#1f4f4a', p: '#f393a6', P: '#c4506f', s: '#c8743d', S: '#f1ab6c', q: '#84432b', Q: '#63b99e',
  x: '#efe2c4', X: '#cdb48c', z: '#94805f', i: '#c6ecf6', I: '#86c9e4', j: '#4b8fba', a: '#e8c27a', A: '#c08f4a', e: '#6e4a2c', f: '#1a1220',
};

/* ---------- Morris, liten (16 x 16, tittar åt höger) ---------- */
const lHuvud = [
  '..kk......kk....',
  '.kbBk....kBbk...',
  '.kbdkkkkkkdbk...',
  '..kkBBBBBBkk....',
  '..kBBBBBBBBBk...',
  '.kbBBBwkBBwkBk..',
  '.kbBBBkkBBkkBk..',
  '.kbBBBBBBccccck.',
  '.kbbBBBBcccckkk.',
  '..kbbBBBcccccck.',
];
const liten = kropp => [...lHuvud, ...kropp];
const L = {
  sta: liten(['..ktttttttttkk..', '.kTTkttttttttk..', '.kkkbbccccBbk...', '...kbccccccbk...', '...kddkkkkddk...', '...kkkk..kkkk...']),
  ga1: liten(['..ktttttttttkk..', '.kTTkttttttttk..', '..kkbbccccBBkk..', '..kdbbccccbbddk.', '.kddkkkkkkkkddk.', '.kkkk.....kkkk..']),
  ga2: liten(['..ktttttttttkk..', '.kkTTttttttttk..', '...kbbccccBbk...', '...kbbccccbbk...', '....kddddbbk....', '....kkkkkkkk....']),
  ga3: liten(['..ktttttttttkk..', 'kTTTkttttttttk..', '.kkkbbccccBbk...', '...kbbccccbbbk..', '...kbbkkkddddk..', '...kkkk..kkkk...']),
  hopp: liten(['.kkktttttttttkk.', 'kBbkTttttttkbBk.', 'kbbkbbccccBkbbk.', '.kkkbbccccbbkk..', '..kddbkkkkbddk..', '..kkkk....kkkk..']),
  sladd: liten(['..kktttttttttk..', '..kttttttttTTTk.', '...kbbccccBkkk..', '..kbbbccccbbk...', '.kdddkkkkbddk...', '.kkkk...kkkk....']),
  sim1: liten(['..ktttttttttkk..', '.kTkttttttttkbk.', '..kkbbccccBBbbk.', '..kbbbccccbkkk..', '.kddkkkkkkk.....', '..kk............']),
  sim2: liten(['..ktttttttttkk..', '.kTTttttttttk...', '..kkbbccccBbk...', '...kbbccccbbk...', '....kkkkkbddk...', '........kkkk....']),
  dod: [
    '..kk......kk....', '.kbBk....kBbk...', '.kbdkkkkkkdbk...', '..kkBBBBBBkk....', '..kBBBBBBBBBk...', '.kbBkBkBBkBkk...', '.kbBBkBBBBkBBk..', '.kbBkBkcckBkBk..', '.kbbBBBccccBBk..', '..kbbBcckkccBk..',
    '.kkkttttttttkkk.', 'kBbkttttttttkbBk', 'kbbkbbccccBbkbbk', '.kk.kbccccbk.kk.', '..kkddkkkkddkk..', '..kkkk....kkkk..'],
};

/* ---------- Morris, stor (20 x 30, tittar åt höger) ---------- */
const sHuvud = [
  '....kkk......kkk....',
  '...kbBbk....kBBbk...',
  '...kbddkkkkkkddbk...',
  '....kkBBBBBBBBkk....',
  '....kBBBBBBBBBBk....',
  '...kbBBBBBBBBBBBk...',
  '...kbBBBBwkBBBwkBk..',
  '...kbBBBBkkBBBkkBk..',
  '...kbbBBBBBBBcccck..',
  '...kbbBBBBBBcccckkk.',
  '...kbbbBBBBBccccckk.',
  '....kbbbBBBBBccccck.',
];
const hals = ['....kktttttttttkk...', '...kTTtttttttttk....', '..kTTkkTTTTTTTk.....'];
const mage = { // förkläde och armar
  ner: ['..kTk.kbwwwwwwbk....', '...k.kbbwtwwtwbbk...', '....kbBbwwwwwwbBbk..', '....kbBkwtwwtwkBbk..', '....kbBkwwwwwwkBbk..', '....kccktwwtwwkcck..', '.....kkkwwwwwwkkk...'],
  fram: ['..kTk.kbwwwwwwbkk...', '...k.kbbwtwwtwbBbkk.', '.....kbbwwwwwwbkBBbk', '....kbBbwtwwtwbkkcck', '...kbBkkwwwwwwbk.kk.', '...kcck.wtwwtwbk....', '....kk.kwwwwwwbk....'],
  bak: ['..kTk.kbwwwwwwbk....', '...k.kbbwtwwtwbbk...', '....kbbbwwwwwwbbk...', '....kbBbwtwwtwbbk...', '....kkbBBwwwwwbbk...', '.....kkccktwwtbbk...', '......kkkwwwwwbbk...'],
  upp: ['.kkTk.kbwwwwwwbk.kk.', 'kbBkkkbbwtwwtwbbkBbk', 'kbBBbbbbwwwwwwbbBBbk', '.kkbbbbbwtwwtwbbbkk.', '...kkkkbwwwwwwbkk...', '......kbwtwwtwbk....', '......kbwwwwwwbk....'],
  kast: ['..kTk.kbwwwwwwbkkkk.', '...k.kbbwtwwtwbBBBck', '.....kbbwwwwwwbbBBck', '....kbBbwtwwtwbkkkk.', '....kbBkwwwwwwbk....', '....kcckwtwwtwbk....', '.....kk.kwwwwwbk....'],
};
const ben = {
  sta: ['......kbbbbbbbbk....', '......kbbbbbbbbk....', '......kbbbkkbbbk....', '......kbbk..kbbk....', '.....kddbk..kddbk...', '.....kddddk.kddddk..', '.....kkkkkk.kkkkkk..', '....................'],
  ga1: ['......kbbbbbbbbk....', '.....kbbbbbbbbbbk...', '....kbbbkkkkbbbbbk..', '...kbbkk....kkbbbk..', '..kddbk.......kbddk.', '..kdddk......kddddk.', '...kkk.......kkkkk..', '....................'],
  ga2: ['......kbbbbbbbbk....', '......kbbbbbbbbk....', '......kkbbbbbbbk....', '......kbbkbbbkk.....', '......kddkbbbk......', '......kkkddddk......', '........kkkkkk......', '....................'],
  ga3: ['......kbbbbbbbbk....', '......kbbbbbbbbk....', '.....kbbbbkbbbbk....', '....kbbbkk.kbbbk....', '....kddk...kbddk....', '.....kddk..kddddk...', '......kk...kkkkkk...', '....................'],
  hopp: ['......kbbbbbbbbk....', '.....kbbbbbbbbbbk...', '....kbbbbkkkbbbbbk..', '....kbbkk...kkbbbk..', '...kddbk......kddk..', '...kdddk.....kdddk..', '....kkk......kkkk...', '....................'],
  sladd: ['......kbbbbbbbbk....', '.....kbbbbbbbbbk....', '....kbbbbkkbbbbk....', '...kbbbkk..kbbk.....', '..kdddk...kdddk.....', '.kddddk..kddddk.....', '.kkkkkk..kkkkkk.....', '....................'],
};
const stor = (m, l) => [...sHuvud, ...hals, ...mage[m], ...ben[l]];
const S = {
  sta: stor('ner', 'sta'), ga1: stor('fram', 'ga1'), ga2: stor('ner', 'ga2'), ga3: stor('bak', 'ga3'), hopp: stor('upp', 'hopp'), sladd: stor('bak', 'sladd'), kast: stor('kast', 'sta'), klattra: stor('upp', 'ga2'),
  sim1: stor('fram', 'ga1'), sim2: stor('upp', 'ga2'),
  ducka: [...Array(12).fill('....................'), ...sHuvud.slice(0, 12), '....kktttttttttkk...', '..kTTTTttttttttTk...', '...kkkbbwwwwwwbbbk..', '..kddbbbwtwwtwbbddk.', '..kddddkkkkkkkkdddk.', '...kkkkk.....kkkkk..'],
};
/* kockmössa när man har sleven: ritas ovanpå huvudet */
const MOSSA_S = ['.....kkkkkkkk.......', '....kwwkwwwkwk......', '....kwwwwwwwwk......', '.....kwwwwwwk.......', '.....kWwwwwWk.......', '.....kooooook.......'];

/* ---------- fiender (tittar åt vänster) ---------- */
const F = {
  klump1: ['................', '......kkkkk.....', '.....kyyYYyk....', '...kkxyyyyyxkk..', '..kxxxxyyyxxxxk.', '..kxxxxxxxxxxxk.', '.kxkkxxxxxkkxxxk', '.kxxkkxxxkkxxxxk', '.kxxwkxxxkwxxxXk', '.kxxwkxxxkwxxxXk', '.kxxxxxxxxxxxXXk', '.kxxxkkkkkkxxXXk', '..kXkxxxxxxkXXk.', '..kkXXXXXXXXkkk.', '..kzzzkkkkzzzk..', '..kkkkk..kkkkk..'],
  klump2: ['................', '......kkkkk.....', '.....kyyYYyk....', '...kkxyyyyyxkk..', '..kxxxxyyyxxxxk.', '..kxxxxxxxxxxxk.', '.kxkkxxxxxkkxxxk', '.kxxkkxxxkkxxxxk', '.kxxwkxxxkwxxxXk', '.kxxwkxxxkwxxxXk', '.kxxxxxxxxxxxXXk', '.kxxxkkkkkkxxXXk', '..kXkxxxxxxkXXk.', '...kkXXXXXXXkk..', '....kzzzkzzzk...', '....kkkkkkkk....'],
  klumpplatt: ['................', '................', '................', '................', '................', '................', '................', '................', '................', '................', '......kkkkkk....', '...kkkyyYYyykkk.', '.kkxxxyyyyyxxxxk', 'kxxkkxxxxxkkxxXk', 'kXxxxkkkkkxxxXXk', '.kkkkkkkkkkkkkk.'],
  sugga1: ['................', '................', '................', '......kkkkkk....', '....kkWgkWgkkk..', '...kWggkWggkgGk.', '..kWgGkWgGkWgGGk', '.kkgGGkgGGkgGGkk', '.kwkGGkGGGkGGGGk', 'kkwkkGkGGkGGkGGk', 'k.kkkkkkkkkkkkk.', '...k.k..k.k..k..', '..k..k..k..k..k.', '................', '................', '................'],
  sugga2: ['................', '................', '................', '......kkkkkk....', '....kkWgkWgkkk..', '...kWggkWggkgGk.', '..kWgGkWgGkWgGGk', '.kkgGGkgGGkgGGkk', '.kwkGGkGGGkGGGGk', 'k.wkkGkGGkGGkGGk', '.kkkkkkkkkkkkkk.', '...k..k.k..k.k..', '....k.k..k.k.k..', '................', '................', '................'],
  boll: ['....kkkkkk......', '..kkWWgggkkk....', '.kWWkgggGGGkk...', '.kWkggkgGGGkGk..', 'kWkggkggkGGGkGk.', 'kgkgkggGkGGGkGk.', 'kgkgkgGGkGGGkGk.', 'kgkgkgGGkGGGkGk.', 'kgkggkGGkGGkGGk.', '.kgkGGkkGGGkGk..', '.kkgkGGGGGkGGk..', '..kkGkkkkkGkk...', '....kkkkkkk.....'],
  igel1: ['................', '......k.k.k.....', '....kKkKkKkKk...', '...kKeKeKeKeKkk.', '..kKeKeKeKeKeKk.', '..kkKeKeKeKeKeKk', '.kckkKeKeKeKeKkk', '.kcckKeKeKeKeKeK', 'kwkcckKeKeKeKKkk', 'kkkccckKKKKKKKk.', 'kkccccccccccCCk.', '.kkkkkkkkkkkkk..', '..kdk.kdk.kdk...', '................', '................', '................'],
  igel2: ['................', '......k.k.k.....', '....kKkKkKkKk...', '...kKeKeKeKeKkk.', '..kKeKeKeKeKeKk.', '..kkKeKeKeKeKeKk', '.kckkKeKeKeKeKkk', '.kcckKeKeKeKeKeK', 'kwkcckKeKeKeKKkk', 'kkkccckKKKKKKKk.', 'kkccccccccccCCk.', '.kkkkkkkkkkkkk..', '.kdk.kdk...kdk..', '................', '................', '................'],
  mygg1: ['.......kk..kk...', '......kiik.kiik.', '......kiiikkiik.', '.......kiikiik..', '...kkkk.kkkkk...', '..kwwkwkvvvVkkk.', '..kwkkwkvVvVvVVk', '..kwwkwkkvVvVkk.', 'rwrkkkkkkkkkk...', '......k.k.k.....', '.....k..k..k....', '................'],
  mygg2: ['................', '................', '................', '......kkkkkkkkk.', '...kkkkiiiiiiiik', '..kwwkwkkiiiikk.', '..kwkkwkvkkkkVVk', '..kwwkwkkvVvVkk.', 'rwrkkkkkkkkkk...', '......k.k.k.....', '......k..k.k....', '................'],
  al1: ['....kkkkkk....', '...kMmmmMMk...', '..kMmmmmmMMk..', '.kkkmmmmmkkkk.', '.kwwkmmmkwwkk.', '.kwkkmmmkwkkk.', '.kkkmmmmmkkMk.', '.kMmmmmmmmMMk.', '.kMkkkkkkkkMk.', '.kkPPPPPPPkkk.', '.kwkPppppkwkk.', '.kPPppppPPPMk.', '.kwkPppPPkwkk.', '.kMkkkkkkkkMk.', '..kMcccccMMk..', '..kMclccCMMk..', '..kMcccccMMk..', '..kMcclcCMMk..', '..kMcccccMMk..', '..kMclccCMMk..', '..kMcccccMMk..', '..kMcclcCMMk..'],
  al2: ['..............', '....kkkkkk....', '...kMmmmMMk...', '..kMmmmmmMMk..', '.kkkmmmmmkkkk.', '.kwwkmmmkwwkk.', '.kkwkmmmkkwkk.', '.kkkmmmmmkkMk.', '.kMmmmmmmmMMk.', '.kMkmmmmmmkMk.', '.kkwkkkkkkwkk.', '..kkkkkkkkkk..', '..kMcccccMMk..', '..kMcccccMMk..', '..kMclccCMMk..', '..kMcccccMMk..', '..kMcclcCMMk..', '..kMcccccMMk..', '..kMclccCMMk..', '..kMcccccMMk..', '..kMcclcCMMk..', '..kMcccccMMk..'],
  ekorre1: ['..k.k...........', '.kOkOk....kkkk..', '.kOOOk...koOOOk.', 'kOoooOk.koOOkOOk', 'kowkowk.kOOkkkOk', 'kokkokk.kOOk.kk.', 'kkoooOk.kOOOk...', '.kccook..kOOOk..', '..kkkok..kkOOOk.', '..kccoOk.kkOOOk.', '.kocccoOkkOOOOk.', 'kookccooOkOOOOk.', 'kkokccooOOkOOk..', '..kkccooOOOkOk..', '...kccoooOOkk...', '..kkcoooOOOk....', '.kooookoOOOk....', '.kkkkkkkkkkk....'],
  ekorre2: ['..k.k...........', '.kOkOk....kkkk..', '.kOOOk...koOOOk.', 'kOoooOk.koOOkOOk', 'kowkowk.kOOkkkOk', 'kokkokk.kOOk.kk.', 'kkoooOk.kOOOk...', 'kkkkook..kOOOk..', 'kookkok..kkOOOk.', 'kkokcoOk.kkOOOk.', '.kookcoOkkOOOOk.', '..kkccooOkOOOOk.', '...kccooOOkOOk..', '...kccooOOOkOk..', '...kccoooOOkk...', '..kkcoooOOOk....', '.kooookoOOOk....', '.kkkkkkkkkkk....'],
  skata1: ['...........kkk..........', '.........kkUUUk.........', '........kUUuUUk.........', '...kkkkkkUuuUk..........', '..kffffkwwUUUk..........', '.kfwkffkwwwUUkkkkkkkkk..', 'kkkkffffwwwwkUUUUUUUUUkk', '.k..kfffwwwwwwkkkkkkkkk.', '.....kkfwwwwwkk.........', '.......kkkkkk...........', '.........k.k............', '........................'],
  skata2: ['........................', '........................', '...kkkkkk...............', '..kffffkwkkkkk..........', '.kfwkffkwwwUUkkkkkkkkk..', 'kkkkffffwUUUUUUUUUUUUUkk', '.k..kfffUuuuUUkkkkkkkkk.', '.....kkUuuuUUk..........', '......kUuUUUk...........', '......kUUUkk............', '.......kkk.k............', '........................'],
  gadda1: ['..............kkkk..........', '.............kMMMMk.......k.', '....kkkkkkkkkkMMMMkkkk..kkMk', '.kkkmmmmmmmMmmMmmMMMMMkkMMMk', 'kmmmmmwkmmylmmylmmylmMMMMMk.', 'kkkkkkkkmmmmmmmmmmmmmmMMMk..', '.kwkwkwkMmylmmylmmylmMMMMMk.', '.kkkkkklllllllllllllMMkkMMMk', '...kklllllkkkkkllkkkkk..kkMk', '.....kkkkk....kkMk........k.', '...............kkk..........'],
  gadda2: ['..............kkkk..........', '.............kMMMMk.....k...', '....kkkkkkkkkkMMMMkkkk..kMk.', 'kkkkmmmmmmmMmmMmmMMMMMk.kMMk', 'kmmmmmwkmmylmmylmmylmMMkMMk.', '.kkkkkkkmmmmmmmmmmmmmmMMMk..', '..kwkwkmMmylmmylmmylmMMkMMk.', '.kkkkkklllllllllllllMMk.kMMk', 'kllllllllllkkkkllkkkkk..kMk.', '.kkkkkkkkk....kkMk......k...', '...............kkk..........'],
  manet1: ['.....kkkk.....', '...kkpppPkk...', '..kpwpppppPk..', '.kpwppppppPPk.', '.kppppppppPPk.', 'kppkppppkppPPk', 'kpppppppppPPPk', 'kPppPkkPppPPPk', '.kPPPPPPPPPPk.', '..kkkkkkkkkk..', '..p..p..P..P..', '..P..p..P..p..', '...p..P..p..P.', '...P..p..P..p.', '..p..P..p..P..', '..P..p..P.....', '.....P........', '..............'],
  manet2: ['..............', '..............', '....kkkkkk....', '..kkppppPPkk..', '.kpwppppppPPk.', 'kpwpppppppPPPk', 'kppkppppkppPPk', 'kpppppppppPPPk', 'kPppPkkPppPPPk', '.kPPPPPPPPPPk.', '..kkkkkkkkkk..', '...p.p..P.P...', '...P.p..P.p...', '....pP..pP....', '....pP..Pp....', '.....p..P.....', '..............', '..............'],
  krafta1: ['............kk........', '...........kyYk.......', '..kk......kuyyuk......', '.krrk.k.kkkkkkkk......', 'krrkkkwkkrrrRrRRkkk...', 'krkk.kkkrrRrrRrrRRRkk.', '.krrkkrrrrRrrRrRRkRRRk', '..kkrrrrrrRrrRrRRkkRRk', '....kkkkkkkkkkkkk..kk.', '.....kRkkRkkRkkRk.....', '....kk..kk..kk..k.....'],
  krafta2: ['............kk........', '...........kyYk.......', '.kkk......kuyyuk......', 'krrkk.k.kkkkkkkk......', 'krrrkkwkkrrrRrRRkkk...', '.kkrkkkkrrRrrRrrRRRkk.', '..krrkrrrrRrrRrRRkRRRk', '...krrrrrrRrrRrRRkkRRk', '....kkkkkkkkkkkkk..kk.', '....kRk.kRkkRk.kRk....', '....k...kk..k...kk....'],
  kraftarygg: ['......................', '...kk...kk..kk..kk....', '..k..k.k..kk..kk..k...', '..kkRkkRkkRkkRkkk..kk.', '...kkkkkkkkkkkkk..kRRk', '.kkrOrrOrrOrrOrkkkRRk.', 'krrkorrorrorroRRRRRk..', '.kkwkRRRRRRRRRRRkkk...', 'krkkkkkkkkkkkkkkk.....', 'krrk...kuyyuk.........', '.kk.....kyk...........'],
  lammel1: ['...kkk.kkkkk....', '..kyykkyffyyk...', '.kyyfyyyfffyyk..', '.kkfyyyyyfffyok.', 'kwkkfyyyyyffyok.', 'kkkkfyyyyyyyyok.', 'kPkyyyyyyyyyook.', 'kwkccccccyyyook.', '.kkkkkkkkkkkkk..', '..kpk.kpk.kpk...', '................'],
  lammel2: ['...kkk.kkkkk....', '..kyykkyffyyk...', '.kyyfyyyfffyyk..', '.kkfyyyyyfffyok.', 'kwkkfyyyyyffyok.', 'kkkkfyyyyyyyyok.', '.kkyyyyyyyyyook.', '.kcccccccyyyook.', '.kkkkkkkkkkkkk..', '.kpk.kpk...kpk..', '................'],
  lax: ['................', '.......kkkk.....', '....kkkgggGkk.k.', '..kkgggGgGgGGkGk', '.kwkgGggGggGGGGk', 'kkkkSSWWSWWSGGk.', '.kSSSSSWWWSSkGGk', '..kkSSSSSSkkk.k.', '....kkkkkk......', '................'],
  kork1: ['..kkkk..........', '.kAaaakkkkkkkk..', 'kAaaaakaaAaaAAk.', 'kakakakAaaaAaAk.', 'kawkwakaaAaaaAk.', 'kakakakaAaaaAAk.', 'kAaaaakaaaAaaAk.', '.kAaAakkkkkkkk..', '..kkkk..........'],
  bubbla: ['....kkkk....', '..kkxxxxkk..', '.kxwxxxxxXk.', '.kwxxxxxxXk.', 'kxxkxxkxxXXk', 'kxxkxxkxxXXk', 'kxxxxxxxxXXk', 'kXxxkkxxXXXk', '.kXxxxxXXXk.', '.kXXXXXXXXk.', '..kkXXXXkk..', '....kkkk....'],
  snoboll: ['......kkkkkkk.......', '....kkwwwwwwwkk.....', '...kwwwwwwwwwwwk....', '..kwwwWwwwwwwwwWk...', '.kwwwwwwwwwwwwwWWk..', '.kwwWwwwwwwwwwwwWk..', 'kwwwwwwwkwwwkwwWWWk.', 'kwwwwwwwkwwwkwwwWWk.', 'kwwwWwwwwwwwwwwWWWk.', 'kwwwwwwwwwwwwwwwWik.', 'kwwwwwwwkkkkkwWWWik.', 'kWwwwwwwwwwwwwwWiik.', '.kWwwWwwwwwwwWWWik..', '.kWWwwwwwwwwWWiiik..', '..kWWWwwWwWWWiiik...', '...kWWWWWWWiiiik....', '....kkiiiiiiikk.....', '......kkkkkkk.......'],
};

/* ---------- skott och småsaker ---------- */
const O = {
  kotte: ['...kkk...', '.kkeeekk.', '.keAeAek.', 'keAeAeAek', 'kAeAeAeek', 'keAeAeAek', '.keAeAek.', '.kkeeekk.', '...kkk...'],
  flinga: ['..kkkk..', '.kaaaAk.', 'kaaYaaAk', 'kaaaAaAk', 'kaAaaaAk', 'kaaaaAAk', '.kAAAAk.', '..kkkk..'],
  sten: ['...kkkk...', '..kGGGGkk.', '.kGoGGGGGk', 'kGGooGGoGk', 'kGGGroGGGk', 'kGoGGrooGk', 'kGGoGGGGGk', '.kGGooGGk.', '..kkGGGk..', '....kkk...'],
  klick: ['....kkkk....', '..kkxxxxkk..', '.kxwxxxxxXk.', '.kxxxxxxxXk.', 'kxxxxxxxxXXk', 'kxxxxXxxxXXk', 'kxXxxxxxXXXk', '.kxxxxxxXXk.', '.kXxxxXXXXk.', '..kXXXXXXk..', '...kkkkkk...', '............'],
  burr: ['..k..k..k..', '.klk.k.klk.', '..kmkmkmk..', 'k.kmPmPmk.k', '.kmPpPpPmk.', 'kkPpPpPpPkk', '.kmPpPpPmk.', 'k.kmPmPmk.k', '..kmkmkmk..', '.klk.k.klk.', '..k..k..k..'],
  bulle: ['..kkkk..', '.kbBbbk.', 'kbBbbdbk', 'kBbdbbbk', 'kbbbbddk', 'kbdbbbdk', '.kbbddk.', '..kkkk..'],
  honung: ['...kkkkkkkk....', '..krwrwrwrwk...', '..kwrwrwrwrk...', '...kkkkkkkk....', '..kyYyyyyook...', '.kyYyyyyyyook..', '.kyYkkkkkkook..', '.kyykccccckok..', '.kyykckkkckok..', '.kyykckkkckok..', '.kyykccccckok..', '.kyyykkkkkook..', '.koyyyyyyooOk..', '..koooooooOk...', '...kkkkkkkk....'],
  slev: ['.........kkk...', '........kaaAk..', '.......kaAkAk..', '.......kakkk...', '......kaAk.....', '.....kaAk......', '....kaAk.......', '...kaAk........', '.kkaAkk........', 'kWggggGk.......', 'kwbBbbGk.......', 'kWBbdbGk.......', 'kgWbbgGk.......', '.kgggGk........', '..kkkk.........'],
  stjarna1: ['......kk......', '.....kaAk.....', '.kk..kaAk..kk.', 'kaakkkaAkkkaAk', 'kaYakyaAykaYAk', '.kaakyYyykaAk.', '..kkyYryYykkk.', 'kkkkyrRryykkkk', 'kaaYYyryYaaaAk', 'kAAAkyYyykAAAk', '.kkkakyyyAkkk.', '..kaYakkAaAk..', '..kaAk..kaAk..', '...kk....kk...'],
  stjarna2: ['......kk......', '.....kYyk.....', '.kk..kYyk..kk.', 'kYYkkkYykkkYyk', 'kYwYkwYywkYwyk', '.kYYkwwwwkYyk.', '..kkwwwwwwkkk.', 'kkkkwwwwwwkkkk', 'kYYwwwwwwYYYyk', 'kyyykwwwwkyyyk', '.kkkYkwwwykkk.', '..kYwYkkyYyk..', '..kYyk..kYyk..', '...kk....kk...'],
  liv: ['..kkkk..kkkk..', '.ksSSskksSSsk.', 'ksSwSwSSwSwSsk', 'ksSSSSwSSSSSsk', 'kswSSSSSSSSwqk', 'ksSSSwSSwSSSqk', 'kswSSSwwSSSwqk', '.ksSSSSSSSSqk.', '..kswSSSSwqk..', '...ksSSSSqk...', '....kswwqk....', '.....ksqk.....', '......kk......', '..............'],
};

/* ---------- bären: ett för varje värld ---------- */
const B = {
  1: ['.....kk.....', '...kkUUkk...', '..kUukkuUk..', '.kuwukkuuUk.', '.kwuuuuuuUk.', 'kuwuuuuuuUUk', 'kuuuuuuuuUUk', 'kuuuuuuuuUUk', '.kuuuuuuUUk.', '.kUuuuuUUUk.', '..kUUUUUUk..', '...kkkkkk...'],
  2: ['.......kk...', '.....kkMMk..', '...kkkMlmk..', '..koyokmk...', '.kowyook....', '.koyoookkk..', '.koooookoyk.', '..kooOkowyok', '...kkkkoyook', '......koooOk', '.......kOOk.', '........kk..'],
  3: ['....kkMk....', '..kkMmMMkk..', '.kMmkMMkmMk.', '..kYykyYkk..', '.kYyokYyokk.', 'kYyokYyokYyk', 'kyookyookyok', 'kkokYyokYokk', '.kYykyookyOk', '.kyookokyOk.', '..kkoOkOkk..', '....kkkk....'],
  4: ['......kk....', '..kk.kMMkk..', '.kmMkkMkmMk.', '..kkMMMkkk..', '...kkMkkk...', '.krrkkrrRk..', 'krwrrkwrrRk.', 'krrrRkrrrRk.', 'krrRRkrrRRk.', '.kRRkkkRRk..', '..kk...kk...', '............'],
};

/* ---------- byten från bossarna ---------- */
const BY = {
  1: ['..........................', '..........................', '....kkkkkkkkkk............', '..kkGGGGGGGGGGkk..........', '.kGGffffffffffGGk.........', 'kGGffffffffffffGGkkkkkkkkk', 'kGffffffffffffffGkeeeeeeek', 'kGGffffffffffffGGkkkkkkkkk', '.kWGGffffffffGGGk.........', '..kkgGGGGGGGGGkk..........', '....kkkkkkkkkk............', '..........................'],
  2: ['.........kkkk.............', '........krrRRk............', '.......kkkkkkkk...........', '......kWgggggGGk..kkkk....', '.kkk..kWgggggGGkkkGGGk....', '.kWgkkWggggggGGGkk.kGGk...', '..kWggWggggggGGGk...kGk...', '...kkgWgggggggGGGk..kGk...', '.....kWgggggggGGGk.kGGk...', '.....kWgggggggGGGkkGGk....', '.....kWgggggggGGGkkkk.....', '....kWggggggggGGGGk.......', '....kggggggggGGGGGk.......', '....kkkkkkkkkkkkkkk.......'],
  3: ['..........................', '....kkkkkkkkkkkk..........', '..kkGGGkGGGkGGGGkk........', '.kGGfGGkGfGkGGfGGGk.......', '.kGGGGGkGGGkGGGGGGkkkkkkkk', 'kkkkkkkkkkkkkkkkkkkeeeeeek', 'kGGfGGGkGfGkGGfGGGkkkkkkkk', 'kaaaaaaaaaaaaaaaaaakeeeeek', 'kGGGGGGkGGGkGGGGGGkkkkkkkk', '.kGGfGGkGfGkGGfGGk........', '..kkGGGkGGGkGGGkk.........', '....kkkkkkkkkkkk..........'],
  4: ['.......kkkkkkkkkkk........', '......kvVvvUvvvVvvk.......', '....kkkkkkkkkkkkkkkkk.....', '...kSSSSSSSSSSSSSSSSSk....', '.kkksssssssssssssssssskkk.', 'kSkksSssssssssssssssqkkSk', 'kskksSsssssssssssssqqkksk', 'kskksSssssksskksssqqqkksk', '.kkksSssssskkkkssssqqkkk.', '...ksSssssssssssssqqqk...', '...ksssssssssssssqqqqk...', '....ksssssssssssqqqqk....', '.....kkqqqqqqqqqqqkk.....', '.......kkkkkkkkkkk.......'],
};

/* ---------- rutor (16 x 16) ---------- */
const R = {
  burk: ['..kkkkkkkkkkkk..', '.kwrwrwrwrwrwrk.', '.krwrwrwrwrwrwk.', 'krwrwrwrwrwrwrwk', 'kkkkkkkkkkkkkkkk', '.kiw112222223ik.', 'kiw11222222233ik', 'kiw12222222233ik', 'kiw12kkkkkk233ik', 'kiw2kwwwwwwk33ik', 'kiw2kwkwwkwk33ik', 'kiw2kwwwwwwk33ik', 'kiw22kkkkkk333ik', 'kii22222223333ik', '.kii333333333ik.', '..kkkkkkkkkkkk..'],
  tom: ['..kkkkkkkkkkkk..', '.kWgWgWgWgWgWgk.', '.kgWgWgWgWgWgWk.', 'kgWgWgWgWgWgWgWk', 'kkkkkkkkkkkkkkkk', '.kGwGGGGGGGGGGk.', 'kGwGGGGGGGGGGgGk', 'kGwGGGGGGGGGGgGk', 'kGwGGGGGGGGGGgGk', 'kGGGGGGGGGGGGgGk', 'kGGGGGGGGGGGGgGk', 'kGGGGGGGGGGGGgGk', 'kGGGGGGGGGGGGgGk', 'kGGGGGGGGGGGggGk', '.kGGgggggggggGk.', '..kkkkkkkkkkkk..'],
  knacke: ['kkkkkkkkkkkkkkkk', 'kaaaaaaaaaaaaaAk', 'kaYaaAaYaaAaaYAk', 'kaaAaaaaAaaaaaAk', 'kaakkaaakkaaakAk', 'kaakAaaakAaaakAk', 'kaaaaaYaaaaaaaAk', 'kaYaaaaaaaaYaaAk', 'kaaaaAaaaaaaaaAk', 'kaakkaaakkaaakAk', 'kaakAaaakAaaakAk', 'kaaaaaaaaaAaaaAk', 'kaAaaYaaaaaaaaAk', 'kaaaaaaaaYaaAaAk', 'kAAAAAAAAAAAAAAk', 'kkkkkkkkkkkkkkkk'],
  gele: ['................', '..kkkkkkkkkkkk..', '.kpprrrrrrrrrrk.', 'kpwprrrrrrrrrrRk', 'kpprrrrrrrrrrrRk', 'kprrrrrrrrrrrRRk', 'krrrRrrrrrRrrRRk', 'krrrrrrrrrrrrRRk', 'krrrrrRrrrrrrRRk', 'krrrrrrrrrRrRRRk', 'krRrrrrrrrrrRRRk', 'krrrrrrrrrrRRRRk', 'krrrRRRRRRRRRRRk', 'kRRRRRRRRRRRRRRk', 'kaaaaaaaaaaaaaAk', 'kkkkkkkkkkkkkkkk'],
  galler: ['GG....GG....GG..', 'gGk...gGk...gGk.', 'gGk...gGk...gGk.', 'gGkkkkgGkkkkgGkk', 'gGgggggGgggggGgg', 'gGGGGGgGGGGGgGGG', 'gGkkkkgGkkkkgGkk', 'gGk...gGk...gGk.', 'gGk...gGk...gGk.', 'gGk...gGk...gGk.', 'gGk...gGk...gGk.', 'gGkkkkgGkkkkgGkk', 'gGgggggGgggggGgg', 'gGGGGGgGGGGGgGGG', 'gGkkkkgGkkkkgGkk', 'gGk...gGk...gGk.'],
  nassla: ['................', '.....m.....l....', '..l.mMm...mMm...', '.mMm.M..l..M..m.', '..M.mMmmMm.MmmMm', '.mMm.M..M.mMm.M.', '..M.mMm.MmmM.mMm', 'l.Mm.M.mMm.M..M.', 'MmM.mMm.M.mMmmMm', '.MmmM.M.MmmM..M.', '.M..MmMmMm.MmmM.', 'mMm.M.M.M..M..Mm', '.MmmMmMmMmmMmmM.', '.M..M.MMM..M..M.', '.MMMMMMMMMMMMMM.', 'MMMMMMMMMMMMMMMM'],
  sjoborre: ['.......k........', '..k....k....k...', '...k...k...k....', '....k.kvk.k.....', '.k...kvvvk...k..', '..k.kvvVvvk.k...', '...kvvVvVvvk....', '....kVvVvVk.....', 'kkkkvvVvVvvkkkk.', '...kVvVvVvVk....', '..kvvVvVvVvvk...', '.k.kvVvVvVvk.k..', 'k..kvvVvVvvk..k.', '....kVvVvVk.....', '...kkkkkkkkk....', '................'],
  istagg: ['................', '................', '...k............', '..kik......k....', '..kwk.....kik...', '..kwIk..k.kwk...', '.kiwIk.kikkwIk..', '.kwiIk.kwkiwIk..', '.kwiIjkiwkwiIjk.', 'kiwiIjkwiIkiIjk.', 'kwiiIjkwiIkiIIjk', 'kwiIIjkwiIjiIIjk', 'kwiIIjjwiIjiIIjk', 'kwiIIjjwiIjiIIjk', 'kiiIjjjiIjjiIjjk', 'kkkkkkkkkkkkkkkk'],
  hetsten: ['................', '.....o....y.....', '..o...y..o...o..', '......o.......y.', '....kkkk..kkk...', '..kkGGoGkkGGGk..', '.kGoGGGGGkGoGGk.', '.kGGGroGGkGGGoGk', 'kGGoGGGGkkkGGGGk', 'kGGGGkkkGGGkkGGk', 'kkkkkGoGGGoGGkkk', 'kGGGkGGGroGGkGGk', 'kGoGGkGGGGGkGoGk', 'kGGroGkkkkkGGGGk', 'kGGGGGkGGoGkGGGk', 'kkkkkkkkkkkkkkkk'],
};
export const DATA = { L, S, F, O, B, BY, R, MOSSA_S };

/* ---------- från bokstäver till bild ---------- */
function rgb(h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }
export function duk(w, h) { const c = document.createElement('canvas'); c.width = Math.max(1, w); c.height = Math.max(1, h); return c; }
export function sprajt(rader, byt) {
  const w = Math.max(...rader.map(r => r.length)), h = rader.length, c = duk(w, h), g = c.getContext('2d'), im = g.createImageData(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < rader[y].length; x++) {
    const t = rader[y][x]; if (t === '.' || t === ' ') continue;
    const f = rgb((byt && byt[t]) || PAL[t] || '#ff00ff'), i = (y * w + x) * 4; im.data[i] = f[0]; im.data[i + 1] = f[1]; im.data[i + 2] = f[2]; im.data[i + 3] = 255;
  }
  g.putImageData(im, 0, 0); return c;
}
export function spegla(c) { const n = duk(c.width, c.height), g = n.getContext('2d'); g.translate(c.width, 0); g.scale(-1, 1); g.drawImage(c, 0, 0); return n; }
export function fargad(c, farg) { const n = duk(c.width, c.height), g = n.getContext('2d'); g.drawImage(c, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = farg; g.fillRect(0, 0, c.width, c.height); return n; }
export function vriden(c, v) { // vrid utan att sudda
  const s = Math.ceil(Math.hypot(c.width, c.height)), n = duk(s, s), g = n.getContext('2d'); g.imageSmoothingEnabled = false; g.translate(s / 2, s / 2); g.rotate(v); g.drawImage(c, -c.width / 2, -c.height / 2); return n;
}
