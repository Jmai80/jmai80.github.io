// Värld 2: Kräftviken. I den här världen kan man alltid simma i vattnet.
import { bana, barOrd } from './byggare.js';
import { T } from './rutor.js';

const brygga = (b, x, n, y = 12) => { b.rad(x, y, '-'.repeat(n)); b.dek('brygga', x, y, { l: n }); };

bana('2-1', { namn: 'Bryggorna', tid: 260, musik: 'kust' }, rum => {
  rum('vik', 214, 19, 'kust', b => {
    b.vatten = 13.4 * 16; b.mark(0, 214, 18); const o = (x, n, t) => b.mark(x, n, t);
    o(0, 17, 12); b.start_(3); b.fi('klump', 13);
    brygga(b, 17, 8); brygga(b, 28, 8); b.rad(20, 8, '?=?'); b.fi('krafta', 32, 12); b.rad(25, 9, 'oo'); b.rad(24, 15, 'oooo');
    o(36, 10, 11); b.rad(43, 10, 'g'); b.rad(46, 5, '-----'); b.rad(46, 4, 'ooKoo'); b.dek('batskjul', 46, 11, { l: 5 }); b.fi('klump', 45, 11);
    o(46, 5, 12);
    b.flotte(52, 12, 4, 0, .6, 170); b.dek('sjomarke', 57.5, 13); b.flotte(59, 11.6, 4, 0, .7, 190, .3); b.gadda(58, 15.5); b.gadda(66, 16); b.rad(53, 16, 'ooo'); b.rad(60, 16, 'ooo'); b.rad(54, 8, 'oo'); b.rad(61, 7, 'oo');
    o(65, 17, 12); b.rorupp(69, 2, { al: true }); b.rorupp(75, 3, { id: 'in', till: { rum: 'sjogrotta' } }); b.fi('krafta', 72.5); b.fi('sugga', 80);
    brygga(b, 82, 24); b.lax(82, 106, 66); b.rad(86, 8, '=S='); b.fi('krafta', 95, 12); b.rad(98, 8, 'o.o.o'); b.gadda(104, 15.5, { hugg: 1 }); b.rad(90, 16, 'oooooo');
    o(106, 9, 11); b.eld(109); b.rad(112, 7, '?');
    // skären
    o(119, 3, 12); o(126, 2, 11); o(132, 3, 12); o(139, 2, 10); b.rad(122, 17, '^^^^'); b.rad(128, 17, '^^^^'); b.rad(135, 17, '^^^^'); b.mygg(124, 9, { sicksack: 20 }); b.mygg(130, 8, { sicksack: 24 }); b.mygg(137, 8, { sicksack: 24, fas: 60 }); b.rad(126, 8, 'oo'); b.rad(139, 7, 'oo'); b.manet(136, 16);
    o(145, 17, 12); b.rad(149, 8, '==?=='); b.rad(151, 4, 'L'); b.fi('sugga2', 156);  b.rorupp(146, 2, { id: 'ut' });
    brygga(b, 162, 7); brygga(b, 171, 6, 10); brygga(b, 179, 5, 8); b.rad(179, 7, 'ooooo'); b.fi('krafta', 167, 12); b.fi('klump', 174, 10); b.lax(160, 186, 80);
    o(186, 28, 12); b.rad(188, 11, 'B'); b.rad(189, 10, 'B'); b.rad(189, 11, 'B'); b.rad(190, 9, 'B'); b.rad(190, 10, 'B'); b.rad(190, 11, 'B');
    b.klocka_(200);
    for (const [t, x] of [['tall', 1], ['tall', 9], ['vass', 15], ['vass', 36], ['tall', 41], ['vass', 65], ['tall', 73], ['vass', 80], ['tall', 107], ['vass', 114], ['tall', 154], ['vass', 160], ['tall', 193], ['vass', 187], ['tall', 211]]) b.dek(t, x);
    for (const x of [18, 23, 31, 38, 55, 63, 85, 92, 99, 117, 124, 142, 164, 170, 183]) b.dek('tang', x, 18);
  });
  rum('sjogrotta', 25, 14, 'vatten', b => {
    b.vatten = 40; b.fyll(0, 0, 25, 1); b.fyll(0, 0, 1, 14); b.fyll(24, 0, 1, 14); b.mark(0, 25); b.start_(3, 3); b.rad(2, 3, '---');
    barOrd(b, 5, 5, 'SOS'); b.manet(12, 10); b.rad(5, 11, '^'); b.rad(10, 11, '^');
    b.rorv(22, 10, 3, { till: { rum: 'vik', ror: 'ut' } }); b.fyll(22, 4, 3, 6);
    b.dek('tang', 4, 12); b.dek('tang', 14, 12); b.dek('tang', 19, 12);
  });
});

bana('2-2', { namn: 'Dykarklockan', tid: 280, musik: 'vatten' }, rum => {
  rum('djup', 196, 14, 'vatten', b => {
    b.vatten = 20; b.mark(0, 196); b.start_(3);
    b.rad(10, 11, 'BB'); b.rad(8, 7, 'ooo'); b.mark(16, 5, 10); b.fyll(18, 0, 3, 4); b.manet(24, 8); b.rad(22, 11, '^^^');
    b.mark(28, 4, 8); b.rad(33, 9, 'oooo'); b.gadda(40, 6); b.manet(38, 9, { fas: 40 }); b.rad(36, 11, '^^^^'); b.rad(43, 5, '?K?');
    // trång grotta med ström
    b.mark(50, 16, 9); b.fyll(50, 0, 16, 5); b.strom(50, 5, 16, 4, -.028, 0); b.rad(54, 6, 'o.o.o.o'); b.rad(58, 8, '^'); b.gadda(70, 6.5, { hugg: 1 });
    b.manet(72, 5); b.manet(77, 9, { fas: 44 }); b.rad(74, 11, '^^^^^'); b.mark(82, 6, 7); b.rad(83, 3, 'oooo');
    b.fyll(92, 4, 12, 2); b.rad(93, 2, 'oooooooooo'); b.gadda(108, 2.2); b.rad(94, 8, '.o.o.o.o'); b.gadda(112, 8); b.manet(100, 9);
    b.eld(109);
    // undervattenspelare
    b.mark(118, 2, 7); b.fyll(124, 0, 2, 7); b.mark(130, 2, 6); b.fyll(136, 0, 2, 8); b.mark(142, 2, 7); b.rad(121, 5, 'o'); b.rad(127, 9, 'o'); b.rad(133, 4, 'o'); b.rad(139, 10, 'o'); b.manet(127, 6); b.manet(133, 7, { fas: 30 }); b.gadda(149, 4); b.rad(120, 11, '^'); b.rad(132, 11, '^^');
    // skafferiet i vraket
    b.dek('vrak', 150, 12); b.bild(151, 6, ['BBBBBBBB', 'B......B', '=.oFFo.B', 'BBBBBBBB']); b.rad(160, 11, '^^');
    b.strom(163, 1, 5, 11, 0, -.05); b.rad(164, 4, 'o'); b.rad(166, 7, 'o'); b.gadda(172, 5, { hugg: 1 }); b.gadda(176, 9, { hugg: 1 }); b.manet(170, 8); b.mark(172, 6, 11);
    b.klocka_(184, { hojd: 8 });
    for (const x of [2, 6, 13, 24, 33, 41, 47, 68, 79, 90, 98, 105, 113, 122, 128, 134, 147, 158, 169, 180, 193]) b.dek('tang', x);
    b.dek('ankare', 45); b.dek('ankare', 115);
  });
});

bana('2-3', { namn: 'Masterna', tid: 240, musik: 'kust' }, rum => {
  rum('hamn', 192, 20, 'kustkvall', b => {
    b.vatten = 15.4 * 16; b.mark(0, 192, 19);
    const skepp = (x, l, d = 13) => { b.fyll(x, d, l, 1, T.BLOCK); b.fyll(x + 1, d + 1, l - 2, 1, T.BLOCK); b.fyll(x + 2, d + 2, l - 4, 1, T.BLOCK); b.dek('skrov', x, d, { l }); };
    const mast = (x, d, topp, rar) => { b.dek('mast', x, d, { topp }); rar.forEach(([y, v, h]) => { b.rad(x - v, y, '-'.repeat(v + h + 1)); b.dek('segel', x - v, y, { l: v + h + 1 }); }); };
    b.mark(0, 11, 13); b.start_(3); b.rad(7, 9, '?'); brygga(b, 11, 4, 13);
    skepp(16, 28); mast(23, 13, 2, [[9, 3, 3], [6, 2, 2], [3, 1, 1]]); b.rad(21, 5, 'ooooo'); b.rad(22, 2, 'oFo'); mast(35, 13, 3, [[10, 2, 4], [6, 3, 3]]); b.fi('krafta', 29, 13); b.fi('klump', 41, 13); b.fi('sugga2', 38, 10); b.rad(33, 5, 'ooo'); b.rad(28, 9, '?=');
    b.lax(42, 60, 58); b.flotte(46, 12, 3, 8, 0, 270); b.rad(49, 8, 'o.o.o'); b.gadda(56, 17); b.rad(46, 17, 'oooooo');
    skepp(60, 24, 12); mast(67, 12, 1, [[8, 3, 2], [5, 1, 4], [2, 2, 2]]); b.rad(66, 4, 'ooo'); b.rad(66, 1, 'oLo'); mast(78, 12, 3, [[8, 4, 3], [5, 2, 1]]); b.fi('ekorre', 80, 8); b.fi('krafta', 72, 12); b.rad(73, 4, '?K?'); b.mygg(86, 7);
    b.eld(63, 12);
    b.flotte(86, 11, 3, 0, -5, 230); b.flotte(92, 6, 3, 0, 5, 230); b.rad(89, 4, 'oo'); b.gadda(94, 17.5); b.mygg(97, 5, { fas: 30 });
    skepp(98, 30); mast(104, 13, 2, [[9, 2, 3], [5, 2, 2]]); mast(114, 13, 1, [[10, 3, 3], [7, 2, 4], [4, 2, 2]]); mast(123, 13, 4, [[8, 3, 2]]); b.fi('krafta', 108, 13); b.fi('krafta', 118, 13); b.fi('sugga', 124, 13); b.fi('klump', 119, 7); b.rad(112, 3, 'ooooo'); b.rad(105, 4, 'S'); b.rad(120, 7, 'ooo');
    b.lax(128, 152, 54); b.faller(131, 12, 2); b.faller(135, 11, 2); b.faller(139, 12, 2); b.flotte(143, 11, 3, 5, 0, 220); b.rad(135, 8, 'oo'); b.rad(145, 7, 'ooo'); b.gadda(140, 17, { hugg: 1 }); b.gadda(150, 17);
    b.mark(153, 39, 13); b.rad(157, 9, '=k='); b.fi('krafta', 161); b.fi('sugga2', 166); b.bild(169, 9, ['...B', '..BB', '.BBB', 'BBBB']);
    b.klocka_(179);
    for (const [t, x] of [['tall', 1], ['vass', 9], ['tall', 155], ['vass', 153], ['tall', 173], ['tall', 189]]) b.dek(t, x);
    for (const x of [14, 45, 52, 58, 88, 95, 130, 137, 148]) b.dek('tang', x, 19);
  });
});

bana('2-4', { namn: 'Fröken Mannas fyr', tid: 240, musik: 'borg' }, rum => {
  rum('fyr', 25, 82, 'fyr', b => {
    b.fyll(0, 0, 2, 82); b.fyll(23, 0, 2, 82); b.fyll(0, 0, 25, 2); b.mark(0, 25, 79); b.start_(4, 79);
    b.stiger = { v: .15, fran: 52 * 16 };
    const g = (x, y, n) => b.rad(x, y, '-'.repeat(n)), f = (x, y, n) => b.fyll(x, y, n, 1, T.BLOCK);
    b.rad(11, 75, '?K?'); g(17, 76, 6); f(8, 73, 6); g(2, 70, 6); b.rad(3, 69, 'ooo'); f(9, 67, 6); g(17, 64, 6); b.rad(18, 63, 'oooo');
    f(8, 61, 7); b.fi('sugga2', 11, 61); g(2, 58, 6); b.flotte(8, 55, 3, 7, 0, 240); b.rad(11, 52, 'ooo'); g(18, 52, 5); b.rad(19, 51, 'ooo');
    f(12, 49, 5); g(5, 46, 5); b.mygg(15, 44, { sicksack: 18 }); f(2, 43, 3); g(8, 41, 4); b.rad(8, 40, 'oooo'); f(14, 38, 9);
    b.eld(20, 38); b.rad(16, 34, '=K=');
    b.faller(10.5, 36, 2); b.faller(6.5, 33, 2); g(2, 30, 4); b.rad(2, 29, 'oooo'); b.visp(11, 26, 4, .024); f(8, 30, 3); f(15, 28, 4); g(20, 25, 3); b.fi('klump', 16, 28);
    b.flotte(16, 23, 3, -10, 0, 250); b.rad(9, 20, 'ooooo'); g(2, 21, 4); f(8, 18, 6); b.fi('sugga2', 10, 18); g(17, 16, 6); b.rad(19, 15, 'ooo'); g(11, 13.0, 3);
    // lampan högst upp
    b.fyll(2, 11, 8, 1); b.fyll(13, 11, 10, 1); b.arena_(0, 11, 'manna', { y0: 2 }); b.arena.lucka = [10, 3];
    b.fi('manna', 18, 11); g(3, 8, 3); g(19, 8, 3);
    for (const y of [74, 62, 50, 34, 22]) b.dek('ventil', y % 4 ? 5 : 18, y); b.dek('fyrlampa', 12, 4);
  });
});
