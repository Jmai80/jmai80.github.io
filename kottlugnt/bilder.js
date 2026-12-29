// Allt ritat i spelet: igelkottar, kottar, löv, stjärnor och huset.
const VANNER = [
  ['Sigge', 'Har sovit i samma mössa sedan i våras.'],
  ['Tove', 'Fryser alltid. Även i juli.'],
  ['Greta', 'Läser bara ett kapitel till.'],
  ['Börje', 'Snarkar så att löven flyttar sig.'],
  ['Majken', 'Luktar på allt innan hon lägger sig.'],
  ['Nisse', 'Tror att ingen ser honom.'],
  ['Doris', 'Har hört Börje snarka. Aldrig mer.'],
  ['Kungen', 'Kräver den största högen. Får den inte.'],
  ['Bosse', 'Somnar bara till regnljud.'],
  ['Lova', 'Fin i taggarna till och med i sömnen.'],
  ['Ingvar', 'Räknar med att det blir äppelregn.'],
  ['Stina', 'Vill inte väckas före april.']
];
const PRYL = [
  '<path d="M22 32C28 8 56 2 84 22c4 3 2 8-3 6-6-3-11-3-13 0l8 6z" fill="#3f7fc4"/><path d="M36 14l10 20M54 9l8 23" stroke="#fff3dc" stroke-width="5"/><rect x="19" y="28" width="60" height="10" rx="5" fill="#fff3dc"/><circle cx="85" cy="27" r="7" fill="#fff3dc"/>',
  '<path d="M22 76q28 15 56 0v9q-28 14-56 0z" fill="#d9364f"/><path d="M62 82l11-2 3 17-11 2z" fill="#b3273f"/><path d="M32 80v9M44 84v8M56 84v8" stroke="#ffcb4d" stroke-width="4"/>',
  '<g fill="#fff6" stroke="#2a1b33" stroke-width="3"><circle cx="39" cy="59" r="9.5"/><circle cx="61" cy="59" r="9.5"/><path d="M48.500 58q1.500-2 3 0M29 57l-7-4M71 57l7-4"/></g>',
  '<path d="M50 70c-5-5-13-3-15 1-2 3-6 3-8 1 1 9 17 11 23 3 6 8 22 6 23-3-2 2-6 2-8-1-2-4-10-6-15-1z" fill="#4a2c1d"/>',
  '<g transform="translate(70 28)"><g fill="#fff"><circle cy="-9" r="7"/><circle cx="8.500" cy="-3" r="7"/><circle cx="5" cy="7" r="7"/><circle cx="-5" cy="7" r="7"/><circle cx="-8.500" cy="-3" r="7"/></g><circle r="6" fill="#ffcb4d"/></g>',
  '<path d="M14 37C16 10 36 2 50 2s34 8 36 35c-20 8-52 8-72 0z" fill="#8a4a2b"/><path d="M27 20q10-12 22-12" stroke="#c68a5e" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M17 38q33 9 66 0-10 8-33 8t-33-8z" fill="#f1ddb4"/>',
  '<path d="M17 52C17 8 83 8 83 52" fill="none" stroke="#fff3dc" stroke-width="6"/><circle cx="17" cy="55" r="11" fill="#ff8fb0"/><circle cx="83" cy="55" r="11" fill="#ff8fb0"/>',
  '<path d="M26 34L22 8l15 12L50 3l13 17L78 8l-4 26z" fill="#ffcb4d" stroke="#c2822a" stroke-width="2.500" stroke-linejoin="round"/><circle cx="50" cy="25" r="4.500" fill="#d9364f"/><circle cx="35" cy="27" r="3" fill="#3f7fc4"/><circle cx="65" cy="27" r="3" fill="#3f7fc4"/>',
  '<path d="M18 52C16 4 84 4 82 52" fill="none" stroke="#2a1b33" stroke-width="7"/><rect x="9" y="44" width="16" height="25" rx="8" fill="#26a69a"/><rect x="75" y="44" width="16" height="25" rx="8" fill="#26a69a"/>',
  '<path d="M50 25L27 11q-7 15 0 28zM50 25l23-14q7 15 0 28z" fill="#e0559a"/><circle cx="50" cy="25" r="7.500" fill="#b83677"/>',
  '<path d="M77 25h22v7H77z" fill="#3d4654"/><path d="M22 10h56v20q-28 12-56 0z" fill="#7d8b9e"/><ellipse cx="50" cy="10" rx="28" ry="5" fill="#a9b6c7"/><path d="M30 17v12" stroke="#c9d4e2" stroke-width="5" stroke-linecap="round"/>',
  '<path d="M16 40q34-16 68 0" stroke="#5b3f9e" stroke-width="5" fill="none"/><path d="M26 30q24-9 48 0 6 14-9 17-9 1-15-5-6 6-15 5-15-3-9-17z" fill="#7b5cc9"/><path d="M34 40q5-5 10 0M56 40q5-5 10 0" stroke="#fff3dc" stroke-width="3" fill="none" stroke-linecap="round"/>'
];
const PALS = ['#6b4630', '#7d5236', '#5a4038', '#74503f'];
function taggar(r1, r2, antal, vrid = 0) {
  let d = '';
  for (let i = 0; i < antal * 2; i++) { const a = (i + vrid) * Math.PI / antal, r = i % 2 ? r2 : r1; d += (i ? 'L' : 'M') + (50 + Math.cos(a) * r).toFixed(1) + ' ' + (51 + Math.sin(a) * r * .92).toFixed(1); }
  return d + 'z';
}
// lage: 'vaken' | 'sover' | 'arg'
function igelkott(id, lage = 'vaken', klass = '') {
  const f = PALS[id % 4], arg = lage === 'arg', streck = 'fill="none" stroke="#2a1b33" stroke-width="3" stroke-linecap="round"';
  const ogon = lage === 'sover' ? `<path d="M34 60q5 5 10 0M56 60q5 5 10 0" ${streck}/>`
    : `<g fill="#2a1b33"><circle cx="39" cy="59" r="${arg ? 3.4 : 4.6}"/><circle cx="61" cy="59" r="${arg ? 3.4 : 4.6}"/></g>` + (arg ? `<path d="M32 50l11 5M68 50l-11 5" ${streck}/>` : '<circle cx="40.500" cy="57.300" r="1.600" fill="#fff"/><circle cx="62.500" cy="57.300" r="1.600" fill="#fff"/>');
  return `<svg class="${klass}" viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="92" rx="34" ry="6" fill="#0003"/><g fill="#e2b288"><ellipse cx="37" cy="90" rx="9" ry="6"/><ellipse cx="63" cy="90" rx="9" ry="6"/></g>
<path d="${taggar(arg ? 49 : 45, 34, arg ? 17 : 19)}" fill="${f}"/><path d="${taggar(37, 28, 15, 1)}" fill="#fff" opacity=".17"/>
<g fill="#e2b288"><circle cx="27" cy="43" r="7"/><circle cx="73" cy="43" r="7"/></g><path d="M50 47c7-9 27-7 28 12 1 17-15 27-28 27S21 76 22 59c1-19 21-21 28-12z" fill="#fbe3c0"/>
<g fill="#f59a84" opacity=".7"><circle cx="30" cy="69" r="5"/><circle cx="70" cy="69" r="5"/></g>${ogon}
<path d="${arg ? 'M44 79q6-6 12 0' : lage === 'sover' ? 'M47 77q3 3 6 0' : 'M43 75q7 7 14 0'}" ${streck}/><ellipse cx="50" cy="67" rx="5.500" ry="4.300" fill="#2a1b33"/>${PRYL[id]}</svg>`;
}
const KOTTE = k => `<svg class="${k}" viewBox="0 0 40 48" aria-hidden="true"><path d="M20 3v6" stroke="#4a2c1d" stroke-width="4" stroke-linecap="round"/><path d="M20 6c13 0 17 12 15 22-2 9-9 17-15 17S7 37 5 28C3 18 7 6 20 6z" fill="#5e3a25"/><path d="M8 17q6 7 12 0 6 7 12 0M6 26q7 7 14 0 7 7 14 0M9 35q5.500 6 11 0 5.500 6 11 0" fill="none" stroke="#d29a6a" stroke-width="3" stroke-linecap="round"/></svg>`;
const STJARNA = pa => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.800l3.100 6.500 7.100.9-5.200 4.900 1.300 7.100L12 17.700l-6.300 3.500L7 14.100 1.800 9.200l7.100-.9z" fill="${pa ? '#ffcb4d' : '#0003'}" stroke="${pa ? '#c2822a' : 'none'}" stroke-linejoin="round"/></svg>`;

const HOGAR = [['röda', '#dd4b3e'], ['gula', '#f7c93e'], ['gröna', '#79b24c'], ['lila', '#9b68c4'], ['orange', '#f08a32'], ['turkosa', '#45aeb0'], ['rosa', '#f49ab8'], ['bruna', '#a8714a'], ['vita', '#f3ead2']];
const LOV = [
  'M0-10L3-5 8-7 6-1 10 2 4 4 1 9-1 9-4 4-10 2-6-1-8-7-3-5z',
  'M0-10Q8-2 0 10-8-2 0-10z',
  'M0 10C-12 0-9-9-4-8Q-1-8 0-5 1-8 4-8C9-9 12 0 0 10z',
  'M0-10Q5-9 4-5 9-4 6 0 9 4 3 6L0 10-3 6Q-9 4-6 0-9-4-4-5-5-9 0-10z',
  'M0-9A8 8 0 1 1-1 7L0 11 1 7A8 8 0 0 1 0-9z'
];
// Lövhögarna i ett rutnät. x.y är 40 enheter per ruta.
function mark(n, hog) {
  const S = 40, g = 1.6, r = 9; let slump = 7;
  const R = () => (slump = slump * 16807 % 2147483647) / 2147483647;
  const lag = Array.from({ length: n }, () => ['', '']);
  for (let c = 0; c < n * n; c++) {
    const y = c / n | 0, x = c % n, h = hog[c], lika = (dx, dy) => x + dx >= 0 && x + dx < n && y + dy >= 0 && y + dy < n && hog[c + dy * n + dx] === h;
    const u = lika(0, -1), d = lika(0, 1), v = lika(-1, 0), e = lika(1, 0);
    const x0 = x * S + (v ? -.2 : g), x1 = x * S + S - (e ? -.2 : g), y0 = y * S + (u ? -.2 : g), y1 = y * S + S - (d ? -.2 : g);
    const a = !u && !v ? r : 0, b = !u && !e ? r : 0, f = !d && !e ? r : 0, k = !d && !v ? r : 0;
    lag[h][0] += `M${x0 + a} ${y0}H${x1 - b}q${b} 0 ${b} ${b}V${y1 - f}q0 ${f} ${-f} ${f}H${x0 + k}q${-k} 0 ${-k} ${-k}V${y0 + a}q0 ${-a} ${a} ${-a}z`;
    for (let i = 0; i < 4; i++) lag[h][1] += `<path d="${LOV[h % 5]}" transform="translate(${(x * S + 9 + (i % 2) * 21 + R() * 3).toFixed(1)} ${(y * S + 9 + (i >> 1) * 21 + R() * 3).toFixed(1)}) rotate(${R() * 360 | 0}) scale(${(.6 + R() * .25).toFixed(2)})" fill="${i % 3 ? '#000' : '#fff'}" opacity="${i % 3 ? .1 : .22}"/>`;
    if (e) lag[h][1] += `<path d="M${x * S + S} ${y * S + 7}v${S - 14}" class="s"/>`;
    if (d) lag[h][1] += `<path d="M${x * S + 7} ${y * S + S}h${S - 14}" class="s"/>`;
  }
  return `<svg class="mark" viewBox="0 0 ${n * S} ${n * S}" aria-hidden="true"><style>.s{stroke:#0000002e;stroke-width:1.4;stroke-dasharray:3 4;stroke-linecap:round}</style>` +
    lag.map(([p], h) => `<path d="${p}" fill="#12201a" transform="translate(0 3)"/>`).join('') + lag.map(([p, l], h) => `<path d="${p}" fill="${HOGAR[h][1]}"/>${l}`).join('') + '</svg>';
}
function husscen(n) {
  const trad = (x, s, f) => `<g transform="translate(${x} 262) scale(${s})"><path d="M-5 0V-50H5V0z" fill="#3d2433"/><circle cy="-78" r="34" fill="${f}"/><circle cx="-24" cy="-58" r="24" fill="${f}"/><circle cx="25" cy="-60" r="25" fill="${f}"/></g>`;
  const gran = (x, s) => `<path transform="translate(${x} 264) scale(${s})" d="M0-120L22-76H12L32-38H18L42 0H-42L-18-38H-32L-12-76H-22z" fill="#2b2f4a"/>`;
  let f = ''; const uppe = Math.floor(n / 2), nere = n - uppe;
  const rad = (antal, y, b) => { for (let i = 0; i < antal; i++) { const x = 600 + (i - (antal - 1) / 2) * b; f += `<rect x="${x - 13}" y="${y - 2}" width="26" height="30" fill="#fff3dc"/><rect class="fonster" x="${x - 10}" y="${y + 1}" width="20" height="24"/><path d="M${x} ${y + 1}v24M${x - 10} ${y + 12}h20" stroke="#fff3dc" stroke-width="2.500"/>`; } };
  rad(uppe, 160, 40); rad(nere, 212, 40);
  return `<svg viewBox="-600 90 2400 210" preserveAspectRatio="xMidYMax slice"><path d="M-600 225Q-400 175-200 220T0 235Q200 170 420 225T820 215 1200 220 1500 190 1800 225V300H-600z" fill="#5a3a66"/>${[-560, -420, -150, 1290, 1480, 1720].map((x, i) => gran(x, .8 + i % 3 * .15)).join('')}${trad(-500, 1, '#e0a03a')}${trad(-280, 1.1, '#c9602f')}${trad(-70, .9, '#e0a03a')}${trad(1380, 1.05, '#e0a03a')}${trad(1590, 1, '#b8433a')}${gran(150, 1.1)}${gran(230, .8)}${gran(395, .95)}${gran(815, 1.05)}${gran(980, .8)}${gran(1080, 1.2)}
${trad(330, 1, '#c9602f')}${trad(890, 1.05, '#e0a03a')}${trad(60, 1.1, '#b8433a')}${trad(1165, 1, '#c9602f')}
<path d="M662 108h22v42h-22z" fill="#4c3550"/><path d="M492 148H708V256H492z" fill="#a83232"/><path d="M492 148h7v108h-7zM701 148h7v108h-7z" fill="#fff3dc"/><path d="M474 152L512 112H688L726 152z" fill="#3a2a48"/>${f}
<path d="M-600 258Q-300 250 0 260 300 246 600 254T1200 256 1800 258V300H-600z" fill="#26402f"/></svg>`;
}
