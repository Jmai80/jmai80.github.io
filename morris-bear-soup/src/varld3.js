// Värld 3: Snöfjället. Is är halt, lämlar är arga och på linbanan blåser det.
import { bana, barOrd } from './byggare.js';
import { T } from './rutor.js';

bana('3-1', { namn: 'Lämmeltåget', tid: 260, musik: 'fjall' }, rum => {
  rum('fjall', 212, 30, 'fjall', b => {
    const m = (x, n, t) => b.mark(x, n, t), is = (x, n, t) => { b.mark(x, n, t); b.fyll(x, t, n, 1, T.IS); };
    m(0, 24, 27); b.start_(3); b.rad(9, 23, '?'); b.flera('lammel', [17, 19]); m(24, 6, 25); m(30, 5, 23); b.rad(25, 21, 'oo'); b.rad(31, 19, 'ooo');
    is(35, 13, 23); b.fi('klump', 42); b.rad(39, 19, '=K='); m(48, 5, 21); b.fi('sugga2', 50); is(53, 9, 19); b.rad(55, 15, 'oooo'); b.flera('lammel', [59, 60.5]);
    m(65, 13, 19); b.rorupp(67, 2, { id: 'in', till: { rum: 'raststuga' } }); b.fi('igelkott', 73); b.rad(71, 15, '?=?'); m(78, 4, 17); m(82, 4, 15);
    // snöbollsbacken
    b.sno(118, 5, 84, 112, 118); m(86, 7, 13); m(93, 7, 11); m(100, 7, 9); m(107, 14, 7); b.rad(90, 9, 'oo'); b.rad(96, 7, 'oo'); b.rad(103, 5, 'oo'); b.fyll(94, 10, 2, 1, T.BLOCK); b.fyll(101, 8, 2, 1, T.BLOCK); b.eld(109);
    b.rad(114, 3, '=S?');
    is(124, 7, 8); b.fi('lammel', 129); m(134, 3, 9); is(140, 6, 10); b.rad(141, 6, 'oooo'); b.faller(148, 11, 2); b.faller(152, 12, 2); b.rad(148, 8, 'oo'); b.rad(152, 9, 'oo');
    m(156, 16, 14); b.rorupp(158, 2, { id: 'ut' }); b.flera('lammel', [165, 167, 169]); b.rad(162, 10, '=L='); is(172, 12, 16); b.fi('sugga2', 180); b.fi('klump', 176); b.rad(175, 12, '?==?');
    m(184, 28, 18); b.fi('igelkott', 188); b.bild(191, 15, ['..B', '.BB', 'BBB']); b.klocka_(200);
    for (const [t, x] of [['snogran', 1], ['snogran', 12], ['snosten', 21], ['snogran', 27], ['snogran', 49], ['snosten', 63], ['snogran', 70], ['snosten', 76], ['snogran', 84], ['snosten', 97], ['snogran', 107], ['snogran', 119], ['snosten', 135], ['snogran', 157], ['snosten', 163], ['snogran', 185], ['snosten', 196], ['snogran', 210]]) b.dek(t, x);
  });
  rum('raststuga', 25, 14, 'stuga', b => {
    b.fyll(0, 0, 25, 1); b.fyll(0, 0, 1, 14); b.fyll(24, 0, 1, 14); b.mark(0, 25); b.start_(2, 3); b.rad(1, 3, '---');
    barOrd(b, 2, 6, 'KAKA'); b.rorv(22, 10, 3, { till: { rum: 'fjall', ror: 'ut' } }); b.fyll(22, 0, 3, 10);
    b.dek('hylla', 6, 4); b.dek('hylla', 16, 4); 
  });
});

bana('3-2', { namn: 'Isgrottan', tid: 260, musik: 'under' }, rum => {
  rum('is', 200, 14, 'isgrotta', b => {
    const is = (x, n, t = 12) => { b.mark(x, n, t); b.fyll(x, t, n, 1, T.IS); };
    b.fyll(0, 0, 200, 2); b.fyll(0, 0, 1, 14); b.mark(0, 9); is(9, 23); b.start_(3);
    b.rad(12, 8, '?=?'); b.fi('klump', 17); b.istapp([20, 23, 27], 2); b.rad(20, 11, 'o.o.o.o.o'); b.rad(32, 12, ''); is(35, 12, 10); b.fi('sugga2', 42); b.fyll(38, 2, 6, 2); b.istapp([39, 41, 43], 4);
    b.rad(49, 9, 'BBB'); b.rad(54, 7, 'BBB'); b.flotte(59, 7, 3, 6, 0, 240); b.rad(50, 6, 'oo'); b.rad(55, 4, 'oo'); b.rad(62, 4, 'ooo');
    b.mark(69, 24); b.fyll(69, 2, 24, 2); b.fyll(75, 12, 13, 1, T.IS); b.rorupp(71, 2, { al: true }); b.rorupp(90, 2, { id: 'in', till: { rum: 'kristall' } }); b.istapp([76, 78, 80, 82, 84, 86], 4); b.flera('klump', [81, 84]); b.rad(78, 8, '?K==');
    b.eld(88);
    // flaken driver
    b.flotte(94, 11, 3, 5, 0, 200); b.flotte(103, 10, 3, 5, 0, 200, .5); b.flotte(112, 9, 3, 0, 3.5, 210); b.rad(97, 7, 'ooo'); b.rad(106, 6, 'ooo'); b.mygg(109, 6, { sicksack: 22 });
    is(117, 14, 11); b.bild(121, 7, ['====', '=oo=', '====']); b.fi('igelkott', 124); b.fi('sugga2', 128); b.istapp([119, 127, 129], 2);
    is(134, 4, 9); is(141, 4, 7); b.rad(134, 6, 'oooo'); b.rad(141, 4, 'oooo'); b.fyll(148, 2, 3, 3); is(148, 12, 11); b.istapp([152, 154, 156, 158], 2); b.fi('lammel', 157); b.rad(151, 7, '=S=');
    b.rad(162, 9, 'BB'); b.rad(166, 8, 'BB'); b.mark(170, 30); b.fyll(171, 12, 9, 1, T.IS);
    b.fi('lammel', 179); b.fi('lammel', 181); b.rad(173, 8, '?F?'); b.rorupp(182, 2, { id: 'ut' });
    b.klocka_(188, { hojd: 8, dorr: 6 });
    for (const [t, x] of [['kristall', 5], ['kristall', 33.9], ['kristall', 46], ['kristall', 73], ['kristall', 119], ['kristall', 131], ['kristall', 159], ['kristall', 175], ['kristall', 197]]) b.dek(t, x);
  });
  rum('kristall', 25, 14, 'isgrotta', b => {
    b.fyll(0, 0, 25, 1); b.fyll(0, 0, 1, 14); b.fyll(24, 0, 1, 14); b.mark(0, 25); b.fyll(1, 12, 21, 1, T.IS); b.start_(2, 3); b.rad(1, 3, '---');
    b.rad(6, 11, 'g'); b.rad(12, 11, 'g'); b.rad(18, 11, 'g'); b.rad(4, 3, 'ooooooooooooooooo'); b.rad(4, 5, 'ooooooooooooooooo'); b.rad(9, 8, '=='); b.rad(15, 8, '==');
    b.rorv(22, 10, 3, { till: { rum: 'is', ror: 'ut' } }); b.fyll(22, 0, 3, 10);
  });
});

bana('3-3', { namn: 'Linbanan', tid: 240, musik: 'fjall' }, rum => {
  rum('lift', 194, 18, 'lift', b => {
    b.vind = { per: 560, del: .4, kraft: -.7, x0: 60 };
    const stolpe = (x, y, n) => { b.rad(x, y, '-'.repeat(n)); b.dek('stolpe', x, y, { l: n }); };
    const vajer = (x0, x1, y0, y1) => b.vajrar.push({ x0, x1, y0, y1 });
    b.mark(0, 14, 14); b.start_(3); b.rad(8, 10, '?K'); b.dek('liftstuga', 10, 14);
    for (let i = 0; i < 5; i++) b.stol(14 + i * 6.4, 12.4, 3.4, .5, 13, 45, -.05); vajer(12, 47, 9.2, 7.6); b.mark(14, 30, 17); b.flera('lammel', [27, 35]); b.rad(20, 16, 'o.o.o'); b.rad(38, 16, 'oo'); b.rad(42, 16, 'g'); b.rad(22, 8, 'ooo'); b.rad(32, 7, 'ooo');
    stolpe(45, 11, 6); b.fi('ekorre', 49, 11); stolpe(54, 8, 4); b.rad(54, 5, 'oooo'); stolpe(61, 11, 4); stolpe(61, 6, 3); b.rad(61, 5, 'oFo');
    b.skata(66, 58, 104, 3);
    for (let i = 0; i < 5; i++) b.stol(66 + i * 6.4, 10, 3.4, -.4, 65, 97, .04); vajer(64, 99, 7.2, 8.6); b.rad(75, 6, 'ooo'); b.rad(85, 7, 'ooo');
    b.mark(98, 16, 13); b.eld(101); b.fi('lammel', 109); b.rad(104, 9, '=?=');
    b.angpelare(112, 2, -3, 13, { kraft: -3.4 }); b.himmel = { till: { rum: 'molnen' } };
    stolpe(117, 11, 3); stolpe(123, 9, 3); b.faller(127.6, 10, 3); b.faller(132.4, 10, 3); stolpe(137, 11, 4); b.fi('klump', 139, 11); b.rad(123, 6, 'ooo'); b.mygg(131, 6, { sicksack: 26 }); b.mygg(142, 8, { sicksack: 26, fas: 50 });
    for (let i = 0; i < 3; i++) b.stol(143 + i * 9, 11, 3.4, .55, 142, 169, -.09); vajer(141, 171, 8.3, 5.6); b.rad(152, 6, 'ooo'); b.rad(160, 5, 'ooo');
    stolpe(168, 9, 6); b.fi('ekorre', 172, 9);
    b.mark(176, 18, 13); b.klocka_(182, { dorr: 6 });
    for (const [t, x] of [['snogran', 1], ['snogran', 5], ['snogran', 106], ['snosten', 100], ['snogran', 178], ['snogran', 191]]) b.dek(t, x);
  });
  rum('molnen', 60, 14, 'moln', b => {
    b.start_(3, 9); b.start = { x: 3 * 16, y: 9 * 16 };
    b.rad(1, 9, '-'.repeat(13)); b.rad(4, 6, 'ooooooo'); b.rad(5, 8, 'ooooooo'); b.rad(17, 8, '-'.repeat(9)); b.rad(17, 5, 'ooooooooo'); b.rad(18, 7, 'ooooooo'); b.rad(29, 7, '-'.repeat(8)); b.rad(29, 4, 'oooooooo'); b.rad(32, 3, 'L'); b.rad(41, 9, '-'.repeat(12)); b.rad(41, 6, 'oooooooooooo'); b.rad(42, 8, 'oooooooooo');
    b.fallTill = { rum: 'lift', x: 118, y: 8 };
    b.rorupp(50, 2, { fot: 9, till: { rum: 'lift', x: 118, y: 9 } });
  });
});

bana('3-4', { namn: 'Herr Rågs bastu', tid: 240, musik: 'borg' }, rum => {
  rum('bastu', 160, 14, 'bastu', b => {
    const g = (x, n) => { b.rad(x, 12, '~'.repeat(n)); b.rad(x, 13, '~'.repeat(n)); };
    b.fyll(0, 0, 160, 2); b.fyll(0, 0, 1, 14); b.mark(0, 13); b.start_(3); b.rad(8, 8, '?');
    g(13, 9); b.angpelare(15, 2, 3, 13, { pa: 90, av: 70, kraft: -2.7 }); b.angpelare(19, 2, 3, 13, { pa: 90, av: 70, fas: 80, kraft: -2.7 }); b.rad(17, 9, 'B'); b.rad(15, 4, 'oo'); b.rad(19, 4, 'oo');
    b.mark(22, 18, 10); b.rad(29, 9, '^'); b.rad(34, 9, '^'); b.fi('klump', 32, 10); b.rad(23, 6, '=K='); b.visp(37, 5, 3, .03); b.bubbla(41.5, 9, 120); b.bubbla(45, 9, 120, 60);
    g(40, 8); b.rad(43, 10, 'BB'); b.mark(48, 14); b.fyll(48, 2, 14, 4); b.visp(52, 7, 3, -.032); b.visp(58, 7, 3, .032); b.rad(55, 11, '^');
    // lavarna: höga bänkar med ånga emellan
    g(62, 18); b.fyll(65, 9, 3, 1, T.BLOCK); b.fyll(71, 7, 3, 1, T.BLOCK); b.fyll(76, 5, 3, 1, T.BLOCK); b.angpelare(68.5, 2, 3, 13, { pa: 100, av: 60 }); b.rad(71, 4, 'ooo'); b.rad(76, 2, 'ooo'); b.bubbla(69, 8, 140, 20); b.bubbla(74.5, 9, 140, 80);
    b.mark(80, 22); b.eld(83); b.rad(87, 8, '?K?'); b.fi('igelkott', 95); b.kanon(100, 1, { rikt: -1 });
    g(102, 16); b.flotte(103, 10, 3, 4, 0, 190); b.flotte(111, 9, 3, 4, 0, 190, .5); b.bubbla(106.5, 8, 110); b.bubbla(110, 9, 110, 40); b.bubbla(114, 8, 110, 80); b.rad(108, 5, 'ooo');
    b.mark(118, 42); b.visp(122, 11, 4, .028, { armar: 2 }); b.rad(127, 8, 'K?'); b.fyll(132, 2, 1, 5);
    b.arena_(132, 12, 'rag', { y0: 2 }); b.fi('rag', 150, 12); b.rad(143, 8, '---');
    for (const x of [6, 28, 86, 94, 125, 138, 152]) b.dek('lampa', x, 5); b.dek('stuva', 4); b.dek('stuva', 85); b.dek('stuva', 119); b.dek('hink', 10); b.dek('hink', 89);
  });
});
