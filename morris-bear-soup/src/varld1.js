// Värld 1: Blåbärsskogen
import { bana, barOrd } from './byggare.js';
import { T } from './rutor.js';

bana('1-1', { namn: 'Morgonpromenaden', tid: 240, musik: 'skog' }, rum => {
  rum('skog', 214, 14, 'skog', b => {
    b.mark(0, 70); b.start_(3);
    b.skylt(6, 'GA'); b.skylt(12, 'HOPP');
    b.rad(17, 11, 'B'); b.bild(15, 7, ['..o..', '.o.o.', 'o...o']);
    b.rad(24, 8, '?==K'); b.rad(26, 4, '?');
    b.fi('klump', 32); b.skylt(21, 'STUDS');
    // kulle i två avsatser
    b.mark(37, 2, 11); b.mark(39, 9, 10); b.mark(48, 2, 11);
    b.rad(40, 6, 'oo.oo.oo'); b.fi('klump', 44); b.rad(42, 5, '');
    b.rorupp(53, 2); b.flera('klump', [57, 59]);
    b.rorupp(63, 3, { id: 'in', till: { rum: 'syltkallare' } });
    // första hålet
    b.bild(69, 7, ['.ooo.', 'o...o']);
    b.mark(73, 34);
    b.rad(78, 8, '==s='); b.rad(85, 8, '?'); b.rad(82, 4, '=??=');
    b.fi('sugga', 86); b.fi('klump', 91);
    b.rad(93, 9, '---'); b.rad(97, 6, '----'); b.rad(97, 5, 'oooo'); b.rad(98, 2, '?');
    b.eld(103);
    // brett hål med en gren mitt i
    b.rad(108, 10, '---'); b.rad(108, 8, 'ooo');
    b.mark(112, 45);
    b.fi('sugga', 119); b.flera('klump', [127, 129, 131, 133]); b.rad(121, 8, '=?='); b.rad(129, 8, 'f');
    b.bild(138, 9, ['..B..', '.BBB.', 'BBBBB']);
    b.rorupp(147, 2, { id: 'ut' });
    b.rad(152, 8, 'D');
    b.rad(157, 9, 'oo');
    b.mark(160, 54);
    b.rad(165, 8, '=K='); b.fi('igelkott', 172); b.skylt(163, 'TAGGAR');
    b.fi('klump', 177); b.fi('sugga2', 180);
    b.bild(184, 8, ['......B', '....BBB', '..BBBBB', 'BBBBBBB']);
    b.klocka_(198);
    for (const [t, x] of [['gran', 1], ['gran', 9.5], ['buske', 14], ['bjork', 20], ['gran', 30], ['buske', 34], ['bjork', 51], ['buske', 60], ['gran', 66], ['gran', 75], ['bjork', 89], ['buske', 95], ['gran', 101], ['buske', 114], ['bjork', 117], ['gran', 124], ['buske', 135], ['gran', 144], ['bjork', 154], ['buske', 161], ['gran', 169], ['bjork', 175], ['buske', 194], ['gran', 211]]) b.dek(t, x);
    b.dek('staket', 40, 10, { l: 6 }); b.dek('sten', 28); b.dek('sten', 106); b.dek('sten', 182);
  });
  rum('syltkallare', 25, 14, 'kallare', b => {
    b.fyll(0, 0, 25, 1); b.fyll(0, 0, 1, 14); b.mark(0, 25); b.fyll(24, 0, 1, 14);
    b.start_(2, 3); b.rad(1, 3, '---');
    barOrd(b, 6, 6, 'BÄR'); b.rad(10, 11, 'B'); b.rad(15, 11, 'B');
    b.rorv(22, 10, 3, { till: { rum: 'skog', ror: 'ut' } }); b.fyll(22, 0, 3, 10);
    b.dek('hylla', 7, 5); b.dek('hylla', 17, 5);
  });
});

bana('1-2', { namn: 'Under rötterna', tid: 260, musik: 'under' }, rum => {
  rum('rot', 196, 14, 'rot', b => {
    b.fyll(0, 0, 196, 2); b.fyll(0, 0, 1, 14);
    b.mark(0, 66); b.start_(3);
    b.rad(9, 8, '?K?'); b.flera('klump', [16, 18]);
    // brödvalv med bär i, bara för stora björnar
    b.bild(21, 5, ['===========', '=ooooooooo=', '===========']);
    b.fi('sugga', 30);
    b.mark(35, 4, 11); b.mark(39, 3, 9); b.fyll(38, 2, 5, 2); b.rad(43, 11, '^^^'); b.rad(46, 9, 'BB'); b.rad(46, 10, 'BB'); b.rad(46, 11, 'BB');
    b.rad(43, 7, 'ooo');
    b.rorupp(51, 2, { al: true, fas: 20 }); b.rorupp(56, 3, { al: true, fas: 100 }); b.rorupp(61, 2, { id: 'in', till: { rum: 'jordkallare' } });
    b.rad(53, 7, '?=='); b.fyll(50, 2, 8, 2);
    // hissarna
    b.hiss(68, 4, 3, .8); b.hiss(68, 12, 3, .8); b.hiss(74, 2, 3, -.8); b.hiss(74, 10, 3, -.8);
    b.rad(69, 5, 'o'); b.rad(75, 7, 'o');
    b.mark(79, 32);
    b.fi('klump', 84); b.fi('sugga2', 88);
    // övervåning
    b.rad(83, 9, '--'); b.fyll(86, 7, 17, 1); b.fi('sugga2', 92, 7); b.fi('klump', 98, 7); b.rad(89, 3, 'S'); b.rad(94, 4, 'oooo'); b.rad(103, 4, '='); b.rad(103, 5, '='); b.rad(103, 6, '='); b.rad(103, 7, '=');
    b.fi('igelkott', 96); b.flera('klump', [100, 102]); b.rad(91, 11, '');
    b.eld(107);
    // hyllan med det hemliga röret: hoppa över brödväggen från övervåningen
    b.fyll(109, 5, 2, 2); b.fyll(119, 2, 7, 3); b.rorupp(115, 1, { fot: 5, id: 'gen', till: { rum: 'genvag' } }); b.rad(105, 3, 'o.o'); b.rad(110, 4, 'o.o');
    // smala gångar och hål
    b.fyll(111, 5, 9, 2); b.rad(115, 4, ''); b.mark(113, 5, 11); b.mark(121, 5, 11);
    b.faller(127.5, 11, 2); b.faller(131.5, 10, 2); b.rad(128, 7, 'oo'); b.rad(132, 6, 'oo');
    b.mark(135, 61);
    b.rad(138, 8, '=K='); b.fi('sugga', 146); b.flera('klump', [150, 152, 154]);
    b.bild(158, 7, ['==', '==', '==', '==', '==']); b.fyll(156, 2, 6, 2); b.rad(158, 6, '');
    b.rorupp(164, 3, { al: true, fas: 60 }); b.rorupp(169, 4, { al: true, fas: 10 }); b.rad(166, 6, 'oo'); b.rorupp(148, 2, { id: 'ut' });
    b.fi('igelkott', 173);
    b.klocka_(181, { hojd: 8 });
    for (const [t, x] of [['lysmossa', 6], ['lysmossa', 26], ['lysmossa', 48], ['lysmossa', 81], ['lysmossa', 116], ['lysmossa', 143], ['lysmossa', 176]]) b.dek(t, x);
  });
  rum('jordkallare', 25, 14, 'kallare', b => {
    b.fyll(0, 0, 25, 1); b.fyll(0, 0, 1, 14); b.fyll(24, 0, 1, 14); b.mark(0, 25);
    b.start_(2, 3); b.rad(1, 3, '---');
    b.bild(6, 4, ['.oooooooooooo.', 'oooooooooooooo', '==============']); b.bild(6, 9, ['.o.o.o.o.o.o.o', 'o.o.o.o.o.o.o.']); b.rad(9, 9, 'K');
    b.rorv(22, 10, 3, { till: { rum: 'rot', ror: 'ut' } }); b.fyll(22, 0, 3, 10);
  });
  rum('genvag', 25, 14, 'kallare', b => {
    b.fyll(0, 0, 25, 1); b.fyll(0, 0, 1, 14); b.fyll(24, 0, 1, 14); b.mark(0, 25);
    b.start_(2, 3); b.rad(1, 3, '---');
    b.rorupp(7, 3, { till: { varld: '2-1' }, skylt: '2' }); b.rorupp(13, 3, { till: { varld: '3-1' } }); b.rorupp(19, 3, { till: { varld: '4-1' } });
    b.dek('nummer', 7, 7, { n: 2 }); b.dek('nummer', 13, 7, { n: 3 }); b.dek('nummer', 19, 7, { n: 4 }); b.dek('valkommen', 13, 4);
  });
});

function trad(b, x, y, w, v) { b.rad(x, y, '-'.repeat(w)); b.dek('trad', x, y, { l: w, ...v }); }

bana('1-3', { namn: 'Trädkronorna', tid: 220, musik: 'skog' }, rum => {
  rum('kron', 188, 14, 'kron', b => {
    b.mark(0, 14); b.start_(3); b.rad(9, 8, 'K');
    trad(b, 15, 10, 6); b.fi('klump', 19, 10); trad(b, 23, 8, 5); b.rad(23, 5, 'ooooo'); trad(b, 30, 7, 7); b.rad(33, 3, '?'); b.mygg(37.4, 3.2, { sicksack: 14 });
    trad(b, 39, 9, 5); b.flotte(45, 8, 3, 4, 0, 240); b.rad(46, 5, 'o.o.o');
    trad(b, 53, 7, 6); b.fi('sugga2', 57, 7); trad(b, 61, 10, 5); trad(b, 61, 6, 5); b.rad(61, 5, 'ooooo'); b.rad(63, 2, 'f');
    trad(b, 68, 8, 5); b.faller(74, 8, 2); b.faller(78, 8, 2); b.rad(74, 5, 'oo'); b.rad(78, 5, 'oo');
    trad(b, 81, 8, 11); b.eld(83, 8); b.fi('klump', 90, 8); b.rad(86, 4, '=?=');
    trad(b, 94, 7, 4); b.flotte(98.7, 8, 3.4, 0, -3.5, 260); trad(b, 103, 5, 6); b.rad(103, 4, 'oooooo'); b.rad(111, 4, 'L');
    trad(b, 103, 10, 8); b.fi('klump', 108, 10); trad(b, 113, 8, 5); trad(b, 120, 7, 4); b.mygg(125, 5, { sicksack: 16 });
    trad(b, 126, 9, 6); b.rad(128, 5, 'K'); b.flotte(133, 9, 3, 5, 0, 260); b.rad(135, 5, 'o.o.o');
    trad(b, 142, 7, 6); b.fi('sugga2', 146, 7); b.mygg(149, 4, { sicksack: 16, fas: 60 }); trad(b, 150, 9, 6); b.fi('klump', 154, 9); trad(b, 158, 8, 4); b.rad(158, 5, 'oooo');
    b.mark(163, 25); b.bild(166, 9, ['..B', '.BB', 'BBB']);
    b.fi('ekorre', 172); b.klocka_(177, { dorr: 6 });
    b.dek('gran', 1); b.dek('bjork', 5); b.dek('buske', 11); b.dek('gran', 170); b.dek('buske', 186);
  });
});

bana('1-4', { namn: 'Baron Havres kvarn', tid: 220, musik: 'borg' }, rum => {
  rum('kvarn', 152, 14, 'kvarn', b => {
    b.fyll(0, 0, 152, 2); b.fyll(0, 0, 1, 14);
    b.mark(0, 14); b.start_(3); b.rad(10, 11, 'BB'); b.rad(14, 13, '~~~~~'); b.rad(14, 12, '~~~~~'); b.rad(16, 10, 'B'); b.bubbla(14.5, 7, 110, 0); b.bubbla(17.5, 7, 110, 55);
    b.mark(19, 16, 10); b.rad(22, 6, '=K='); b.visp(28, 6, 5, .026); b.fi('klump', 33, 10);
    b.rad(35, 12, '~'.repeat(10)); b.rad(35, 13, '~'.repeat(10)); b.flotte(35.5, 10, 3, 6, 0, 230); b.rad(38, 6, 'ooo');
    b.mark(45, 16); b.fyll(45, 2, 16, 3); b.visp(50, 8, 4, -.03); b.visp(57, 11, 5, .024); b.rad(53, 8, '?'); b.fi('klump', 55);
    // kvarnhjulet
    b.rad(61, 12, '~'.repeat(15)); b.rad(61, 13, '~'.repeat(15)); for (let i = 0; i < 4; i++) b.cirkel(67.4, 7.6, 2.4, 3.7, 460, i / 4); b.dek('kvarnhjul', 68.6, 8);
    b.rad(66, 7, ''); b.mark(76, 25); b.eld(79);
    b.mark(84, 4, 10); b.mark(88, 5, 8); b.visp(90, 4, 4, .03, { armar: 2 }); b.mark(93, 8, 10); b.fi('sugga2', 98, 10); b.rad(95, 6, '?K?');
    b.rad(101, 12, '~'.repeat(13)); b.rad(101, 13, '~'.repeat(13)); b.faller(102.5, 10, 2, { vanta: 34 }); b.faller(106, 9, 2, { vanta: 34 }); b.faller(109.5, 10, 2, { vanta: 34 }); b.bubbla(105, 8, 140, 30); b.bubbla(108.5, 8, 140, 90);
    b.mark(114, 38); b.visp(119, 8, 4, .022); b.rad(123, 8, 'K'); b.rad(125, 8, '?');
    b.fyll(127, 2, 1, 5); b.arena_(127, 12, 'havre', { y0: 2 });
    b.fi('havre', 145, 12); b.rad(133, 9, '---'); b.rad(142, 9, '---');
    for (const x of [6, 22, 48, 82, 116]) b.dek('fonster', x, 5); b.dek('sack', 12); b.dek('sack', 81); b.dek('sack', 115); b.dek('kugghjul', 39, 5); b.dek('kugghjul', 98, 4); b.dek('kugghjul', 130, 5);
  });
});
