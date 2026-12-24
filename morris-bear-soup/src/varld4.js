// Värld 4: Grötslottet
import { bana, barOrd } from './byggare.js';
import { T } from './rutor.js';

bana('4-1', { namn: 'Korkregnet', tid: 260, musik: 'natt' }, rum => {
  rum('natt', 220, 14, 'natt', b => {
    b.mark(0, 26); b.start_(3); b.rad(9, 8, '=K='); b.kanon(20, 1); b.fi('klump', 15);
    b.mark(29, 23); b.kanon(36, 2); b.flera('klump', [40, 42]); b.kanon(44, 3); b.rad(38, 8, '?==?'); b.rad(40, 4, 'f'); b.fi('sugga', 48);
    b.mark(55, 5, 11); b.mark(63, 5, 9); b.mark(70, 8, 10); b.fi('ekorre', 74, 10); b.rad(57, 7, 'oo'); b.rad(64, 5, 'oo'); b.kanon(76, 1);
    b.mark(82, 28); b.skata(90, 82, 128, 2.6); b.rorupp(85, 3, { id: 'in', till: { rum: 'skafferi' } }); b.fi('igelkott', 90); b.rad(92, 8, '?=S=?'); b.flera('klump', [97, 99, 101]); b.eld(106);
    b.rad(112, 10, '--'); b.rad(117, 8, '--'); b.rad(122, 10, '--'); b.rad(117, 5, 'oo'); b.mygg(115, 6, { sicksack: 22 }); b.mygg(120, 6, { sicksack: 22, fas: 40 });
    b.mark(126, 34); b.kanon(130, 1); b.kanon(135, 3); b.fi('ekorre', 142); b.bild(146, 9, ['.===.', '==?==', '.....']); b.fi('sugga2', 150); b.kanon(156, 2); b.rorupp(152, 2, { id: 'ut' });
    b.faller(161.5, 11, 2); b.faller(165.5, 9, 2); b.faller(169.5, 11, 2); b.rad(165, 6, 'oo');
    b.mark(173, 47); b.fi('ekorre', 180); b.fi('ekorre', 185); b.rad(177, 8, '=='); b.rad(187, 8, '=k='); b.kanon(192, 1); b.kanon(192, 1, { y: 11 }); b.fi('igelkott', 189);
    b.bild(196, 9, ['..B', '.BB', 'BBB']); b.klocka_(206);
    for (const [t, x] of [['dottrad', 1], ['lykta', 7], ['dottrad', 24], ['lykta', 31], ['dottrad', 47], ['lykta', 71], ['dottrad', 84], ['lykta', 95], ['dottrad', 104], ['lykta', 127], ['dottrad', 139], ['lykta', 154], ['dottrad', 174], ['lykta', 183], ['dottrad', 200], ['dottrad', 218]]) b.dek(t, x);
  });
  rum('skafferi', 25, 14, 'kallare', b => {
    b.fyll(0, 0, 25, 1); b.fyll(0, 0, 1, 14); b.fyll(24, 0, 1, 14); b.mark(0, 25); b.start_(2, 3); b.rad(1, 3, '---');
    barOrd(b, 5, 5, 'MAT'); b.rad(5, 10, '==F====f======='); b.rorv(22, 10, 3, { till: { rum: 'natt', ror: 'ut' } }); b.fyll(22, 0, 3, 10); b.dek('hylla', 6, 3); b.dek('hylla', 16, 3);
  });
});

bana('4-2', { namn: 'Rörverket', tid: 300, musik: 'verk' }, rum => {
  rum('verk', 176, 28, 'verk', b => {
    const g = (x, n) => { b.rad(x, 26, '~'.repeat(n)); b.rad(x, 27, '~'.repeat(n)); };
    b.fyll(0, 0, 176, 2); b.fyll(0, 0, 1, 28); b.fyll(175, 0, 1, 28);
    // nedervåningen: rullband och ål i vartenda rör
    b.mark(0, 14, 26); b.start_(3, 26); b.fyll(0, 13, 176, 2);
    b.rad(8, 22, '?K?'); b.mark(14, 12, 26); b.fyll(14, 26, 12, 1, T.BAND_V); b.flera('klump', [20, 23]); b.rad(16, 21, 'oooooooo'); g(26, 4); b.mark(30, 10, 26); b.fyll(30, 26, 10, 1, T.BAND_H); b.fi('klump', 38); g(40, 5); b.rad(42, 23, 'B');
    b.mark(45, 20, 26); b.rorupp(48, 2, { al: true }); b.rorupp(53, 3); b.rorupp(58, 4, { al: true, fas: 50 }); b.rorner(56, 3, { y: 15 }); b.rad(62, 22, '=?=');
    // köksvågen
    g(65, 15); b.vaga(66, 73, 22.6, 4, 1.7); b.rad(67, 18, 'oo'); b.rad(74, 18, 'oo'); b.dek('vag', 67, 22, { a: 66, bb: 73 });
    b.mark(80, 26, 26); b.eld(82); b.kanon(92, 1); b.kanon(92, 1, { y: 23 }); b.rad(88, 22, '=='); b.fi('sugga2', 87); b.fi('sugga', 98); b.rad(98, 22, '?S?');
    g(106, 12); b.fyll(107, 24, 9, 1, T.BAND_V); b.bubbla(109, 7, 110); b.bubbla(113, 7, 110, 55); b.rad(109, 20, 'ooooo');
    b.mark(118, 32, 26); b.fi('klump', 122); b.fi('igelkott', 126); b.rad(121, 22, '?=K=?');
    // tre rör: bara ett leder upp. Bären visar vilket.
    b.rorupp(130, 2, { till: { rum: 'verk', ror: 'fel' } }); b.rorupp(136, 2, { till: { rum: 'verk', ror: 'upp' } }); b.rorupp(142, 2, { till: { rum: 'verk', ror: 'fel' } }); b.rad(135, 19, 'o..o'); b.rad(134, 20, 'o.oo.o'); b.rad(135, 21, 'oooo'); b.fyll(147, 15, 3, 13);
    b.rorner(94, 4, { y: 15, id: 'fel' });
    // övervåningen
    b.rorupp(4, 2, { fot: 13, id: 'upp' });
    b.fyll(11, 13, 20, 1, T.BAND_V); b.flera('klump', [18, 23], 13); b.kanon(33, 1, { y: 13, rikt: -1 }); b.rad(20, 9, '=??=');
    b.fyll(36, 13, 7, 1, T.GROT); b.angpelare(38.5, 2, 4, 13, { pa: 110, av: 60 }); b.rad(39, 5, 'oo');
    b.fi('ekorre', 47, 13); b.rorupp(52, 2, { fot: 13, al: true }); b.rorner(57, 5, { y: 2, al: true, fas: 80 }); b.fi('sugga2', 61, 13); b.rad(63, 9, '?K?'); b.eld(69, 13);
    b.fyll(72, 13, 9, 1, T.GROT); b.flotte(72.5, 11, 3, 5, 0, 200); b.visp(89, 8, 4, .03, { armar: 2 }); b.fi('igelkott', 94, 13);
    b.fyll(98, 13, 12, 1, T.BAND_H); b.bild(101, 7, ['======', '=oooo=', '======']); b.fi('klump', 104, 13); b.kanon(112, 2, { y: 13, rikt: -1 });
    b.fyll(116, 13, 14, 1, T.GROT); b.cirkel(122, 8.6, 2.4, 3, 380, 0); b.cirkel(122, 8.6, 2.4, 3, 380, .5); b.rorner(133, 6, { y: 2, al: true, fas: 30 }); b.rorupp(138, 3, { fot: 13, al: true }); b.fi('klump', 144, 13);
    b.klocka_(152, { y: 13, hojd: 8, dorr: 7 });
    for (const [t, x, y] of [['matare', 5, 26], ['matare', 34, 26], ['matare', 84, 26], ['matare', 124, 26], ['matare', 45, 13], ['matare', 84, 13], ['matare', 148, 13]]) b.dek(t, x, y);
  });
});

bana('4-3', { namn: 'Skorstenarna', tid: 260, musik: 'natt' }, rum => {
  rum('tak', 204, 20, 'tak', b => {
    b.vind = { per: 600, del: .4, kraft: 1.0 };
    const hus = (x, n, y) => { b.fyll(x, y, n, 1, T.BLOCK); b.dek('hus', x, y, { l: n }); }, sk = (x, y, h, v) => { b.rorupp(x, h, { fot: y, ...v }); };
    hus(0, 14, 16); b.start_(3, 16); b.rad(8, 12, '?K?'); hus(16, 8, 14); sk(20, 14, 2, { al: true }); hus(26, 8, 12); b.fi('klump', 32, 12); hus(36, 5, 14); b.rad(28, 8, 'ooo');
    sk(43, 20, 5, {}); b.angpelare(43, 2, 3, 15, { pa: 150, av: 50 }); b.rad(43, 7, 'oo'); b.rad(43, 5, 'oo'); hus(47, 7, 9); b.fi('klump', 52, 9); b.rad(48, 5, '=S='); hus(56, 5, 11); b.kanon(59, 1, { y: 11, rikt: -1 }); b.mygg(64, 7, { sicksack: 22 });
    b.faller(63, 12, 2); b.faller(67, 11, 2); b.faller(71, 12, 2); b.rad(67, 8, 'oo'); hus(74, 10, 13); b.fi('sugga2', 81, 13); b.rad(77, 9, '?==');
    b.skata(88, 84, 140, 3);
    sk(87, 20, 6, {}); b.angpelare(87, 2, 2, 14, { pa: 160, av: 50, fas: 40 }); hus(91, 6, 8); b.rad(91, 5, 'ooooo'); hus(99, 10, 11); b.eld(102, 11); b.fi('klump', 107, 11); b.rad(104, 7, '=K=');
    b.flotte(111, 11, 3, 6, 0, 230); hus(122, 5, 12); b.kanon(125, 2, { y: 12, rikt: -1 }); hus(130, 5, 10); b.fi('klump', 132, 10); b.rad(130, 7, 'ooooo'); b.flotte(137, 10, 3, 0, 5, 220); b.rad(142, 9, 'BB'); b.rad(142, 6, 'oo');
    hus(146, 8, 13); b.fi('ekorre', 151, 13); sk(156, 20, 5, {}); b.angpelare(156, 2, 2, 15, { pa: 150, av: 50 }); b.rad(156, 4, 'oo'); hus(161, 4, 8); b.kanon(163, 1, { y: 8, rikt: -1 }); b.faller(168, 10, 2); b.faller(172, 12, 2); b.mygg(170, 7, { sicksack: 24 });
    hus(176, 28, 14); b.fi('sugga2', 182, 14); b.rad(179, 10, '=?='); b.bild(185, 11, ['..B', '.BB', 'BBB']); b.klocka_(193, { y: 14 });
  });
});

bana('4-4', { namn: 'Greve Gröts kök', tid: 320, musik: 'borg' }, rum => {
  rum('kok', 226, 14, 'kok', b => {
    const g = (x, n) => { b.rad(x, 12, '~'.repeat(n)); b.rad(x, 13, '~'.repeat(n)); };
    b.fyll(0, 0, 226, 2); b.fyll(0, 0, 1, 14); b.mark(0, 13); b.start_(3); b.rad(8, 8, '=K=');
    g(13, 12); b.faller(14, 11, 2, { vanta: 30 }); b.faller(17.5, 9, 2, { vanta: 30 }); b.faller(21, 11, 2, { vanta: 30 }); b.bubbla(19.6, 8, 130, 60);
    b.mark(25, 26); b.fyll(28, 12, 11, 1, T.BAND_V); b.visp(33, 8, 4, .028); b.visp(43, 11, 3, -.03); b.fi('klump', 38); b.fi('sugga2', 48); b.rad(36, 8, '?');
    g(51, 9); b.rad(52, 10, 'BB'); b.rad(56, 9, 'BB'); b.bubbla(54.4, 8, 130, 10); b.mark(60, 18); b.kanon(76, 1, { rikt: -1 }); b.kanon(76, 1, { y: 8, rikt: -1 }); b.fi('klump', 67); b.rad(68, 8, '??'); b.rad(63, 8, '='); 
    // tre rör: fel rör leder tillbaka
    b.mark(78, 24); b.fyll(98, 2, 4, 10); b.eld(80); b.rorupp(84, 2, { till: { rum: 'kok', ror: 'bak' } }); b.rorupp(89, 3, { till: { rum: 'kok', ror: 'bak' } }); b.rorupp(94, 2, { till: { rum: 'kok', ror: 'fram' } }); b.rad(84, 6, 'oo'); b.rad(89, 5, 'oo'); b.rad(94, 5, 'oo'); b.rad(94, 6, 'oo'); b.rad(94, 4, 'oo'); b.dek('lapp', 82, 8);
    b.rorner(62, 4, { y: 2, id: 'bak' });
    b.mark(102, 20); b.rorner(104, 4, { y: 2, id: 'fram' }); b.visp(112, 8, 4, .028, { armar: 2 }); b.fi('klump', 117); b.rad(108, 8, 'K');
    g(122, 20); b.flotte(123, 11, 3, 5, 0, 200); b.angpelare(132, 2, 3, 13, { pa: 100, av: 60 }); b.fyll(135, 7, 3, 1, T.BLOCK); b.rad(135, 4, 'ooo'); b.flotte(138.5, 7, 3, 0, 4, 200); b.bubbla(130, 9, 110, 30); b.bubbla(137, 6, 110, 90);
    b.mark(142, 30); b.eld(145); b.fi('ekorre', 156); b.rad(149, 8, '=='); b.visp(163, 7, 4, .034); b.visp(168, 11, 4, -.03); b.rad(160, 8, '?');
    g(172, 14); b.rad(174, 9, 'g'); b.rad(174, 10, 'B'); b.fyll(174, 11, 1, 3, T.BLOCK); b.fyll(180, 6, 3, 1, T.BLOCK); b.rad(180, 3, 'ooo'); b.bubbla(177.5, 8, 110); b.bubbla(184, 10, 110, 50);
    b.mark(186, 40); b.rad(190, 8, 'K?K'); b.fi('igelkott', 196); b.fyll(200, 2, 1, 5);
    b.arena_(200, 12, 'greve', { y0: 2 }); b.fi('greve', 212, 7); b.rad(206, 11, 'g'); b.rad(218, 11, 'g');
    for (const x of [5, 30, 64, 82, 110, 148, 160, 189, 204, 219]) b.dek('kokfonster', x, 5); for (const x of [70, 86, 105, 146, 192]) b.dek('grytor', x, 3); b.dek('spis', 2); b.dek('spis', 114); b.dek('spis', 187);
  });
});
