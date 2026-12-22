/* Banorna. hus() bygger pelare och bjälklag; delar som rör varandra sitter ihop. */
const PB = .5, BH = .34; let nr = 0;
export const TAPET = ['medalj', 'rand', 'blom', 'kakel', 'grid', 'prick', 'skog'];
function hus(x, fack, van, o = {}) {
  const ut = [], xs = [x]; for (const f of fack) xs.push(xs.at(-1) + f); let y = 0; const mat = o.mat || 'betong', stal = new Set(o.stal || []), utan = new Set(o.utan || []);
  van.forEach((h, v) => {
    const n = o.bredd?.[v] || [0, fack.length]; for (let i = n[0]; i <= n[1]; i++) { const k = `${v}${'abcdefgh'[i]}`; if (utan.has(k)) continue; ut.push({ id: (o.id || '') + k, x: xs[i], y: y + h / 2, w: PB, h, mat: stal.has(k) ? 'stal' : mat }); }
    y += h; const nn = n; for (let i = nn[0]; i < nn[1]; i++) { const a = xs[i] - (i === nn[0] ? PB / 2 : 0), b = xs[i + 1] + (i === nn[1] - 1 ? PB / 2 : 0); ut.push({ id: `${o.id || ''}${v}${'ABCDEFGH'[i]}`, x: (a + b) / 2, y: y + BH / 2, w: b - a, h: BH, mat: stal.has(`${v}${'ABCDEFGH'[i]}`) ? 'stal' : mat, rum: { t: TAPET[(nr++ * 3 + v + i * 2) % TAPET.length], w: b - a, h, tak: v === van.length - 1 } }); } y += BH;
  }); return ut;
}
function torn(x, b, n, h, o = {}) { const ut = [], m = o.mat || 'tegel', id = o.id || 't'; const w = b / 2 - .05; for (const s of [-1, 1]) ut.push({ id: `${id}0${s < 0 ? 'v' : 'h'}`, x: x + s * (w / 2 + .05), y: h / 2, w, h, mat: m }); for (let i = 1; i < n; i++) { const k = 1 - .25 * i / n; ut.push({ id: id + i, x, y: h * i + h / 2, w: b * k, h, mat: m }); } return ut; }
const vaxthus = (x, w = 2.6) => ({ typ: 'vaxthus', x, w, h: 2.1 }), tomte = x => ({ typ: 'tomte', x, w: .7, h: 1.25 }), epa = x => ({ typ: 'epa', x, w: 3.2, h: 1.35 }), dass = x => ({ typ: 'dass', x, w: 1.2, h: 2.1 });
export const BANOR = [
  { namn: 'Garaget', linje: 1.7, max: 3, guld: 1, delar: hus(-3.5, [4], [2.6], { mat: 'tra' }), skydd: [vaxthus(5)], tomt: [-6.5, 3.4], tips: 'Tryck på en vägg för att sätta en laddning. Tryck sedan ner handtaget.' },
  { namn: 'Skorstenen', linje: 2.6, max: 3, guld: 1, delar: torn(4, 1.7, 11, 1), skydd: [vaxthus(8.4), dass(-10.8)], tomt: [-9.8, 6.8], tips: 'Skorstenen faller åt det håll där du tar bort stödet.' },
  { namn: 'Trevåningshuset', linje: 4.2, max: 6, guld: 2, delar: hus(-7, [3, 3, 3], [2.7, 2.6, 2.6]), skydd: [vaxthus(8)], losore: [{ typ: 'badkar', x: -5.5, y: 3.4, w: 1.5, h: .6 }, { typ: 'tv', x: .4, y: 6.35, w: .8, h: .65 }], tomt: [-11.5, 6.5], tips: 'Tryck på en laddning igen för att den ska smälla lite senare.' },
  { namn: 'Två skorstenar', linje: 2.9, max: 5, guld: 2, delar: [...torn(-2.4, 1.5, 9, 1, { id: 'a' }), ...torn(2.4, 1.5, 9, 1, { id: 'b' })], skydd: [vaxthus(0, 1.9)], tomt: [-12, 12], tips: 'Gunvor har ställt växthuset mitt emellan.' },
  { namn: 'Vattentornet', linje: 4.4, max: 5, guld: 2, delar: [...hus(-4.4, [2.4, 2.4], [2.8, 2.8, 2.4]), { id: 'tank', x: -2, y: 10.47, w: 6, h: 2.9, mat: 'tank' }], skydd: [vaxthus(8.6)], tomt: [-12, 7] },
  { namn: 'Trappan', linje: 4.4, max: 6, guld: 1, delar: hus(-7.4, [2.6, 2.6, 2.6, 2.6], [2.6, 2.5, 2.5, 2.5], { bredd: [[0, 4], [0, 3], [0, 2], [0, 1]] }), skydd: [vaxthus(8.2)], losore: [{ typ: 'soffa', x: -2, y: 6.2, w: 1.8, h: .7 }], tomt: [-12, 6.8] },
  { namn: 'Smala huset', linje: 4.8, max: 6, guld: 4, delar: hus(-2.5, [2.5, 2.5], [2.6, 2.5, 2.5, 2.5, 2.5]), skydd: [vaxthus(9.4, 2.2), dass(-10.4)], losore: [{ typ: 'piano', x: -1.2, y: 9.2, w: 1.4, h: 1.1 }], tomt: [-9.6, 8.2] },
  { namn: 'Stålstommen', linje: 5, max: 7, guld: 3, delar: hus(-7.6, [3.2, 3.2, 3.2], [2.7, 2.6, 2.6, 2.6], { stal: ['0b', '1c'] }), skydd: [vaxthus(8.6)], losore: [{ typ: 'badkar', x: -2.8, y: 6.4, w: 1.5, h: .6 }], tomt: [-12, 7.1], tips: 'Blåa pelare är av stål. Dem biter ingenting på.' },
  { namn: 'Huset på pelare', linje: 4.2, max: 6, guld: 2, delar: hus(-6.4, [2.4, 2.4, 2.4], [3.2, 2.5, 2.5], { utan: ['0a', '0d'] }), skydd: [vaxthus(7.6)], losore: [{ typ: 'tv', x: -5.2, y: 4.0, w: .8, h: .65 }, { typ: 'soffa', x: -.4, y: 7, w: 1.8, h: .7 }], tomt: [-12, 6.1] },
  { namn: 'Fabriken', linje: 4.2, max: 7, guld: 2, delar: [...hus(-10, [3.4, 3.4], [3, 2.8], { mat: 'tegel' }), ...torn(2.6, 1.7, 11, 1.05, { id: 's' })], skydd: [vaxthus(7.4)], tomt: [-12, 5.9] },
  { namn: 'Porten', linje: 4.6, max: 8, guld: 3, delar: [...hus(-7.2, [2.6], [2.6, 2.5, 2.5], { id: 'v' }), ...hus(4.6, [2.6], [2.6, 2.5, 2.5], { id: 'h' }), { id: 'bro', x: 0, y: 8.45, w: 8.7, h: .34, mat: 'tra' }], skydd: [tomte(0)], tomt: [-12, 12], tips: 'Tomten har stått där i sexton generationer, säger Gunvor.' },
  { namn: 'Miljonprogrammet', linje: 5.6, max: 9, guld: 3, delar: hus(-7.8, [2.6, 2.6, 2.6, 2.6], [2.6, 2.5, 2.5, 2.5, 2.5], { stal: ['1c'] }), skydd: [vaxthus(9.4)], losore: [{ typ: 'piano', x: -1.2, y: 9.3, w: 1.4, h: 1.1 }, { typ: 'badkar', x: -6.5, y: 6.2, w: 1.5, h: .6 }], tomt: [-12, 7.9] },
];
/** Huset som rivs om och om igen bakom startskärmen */
export const VISNING = { namn: '', linje: 0, max: 9, guld: 9, delar: hus(-4.6, [3, 3, 3], [2.7, 2.6, 2.6, 2.6]), skydd: [], tomt: [-20, 20], losore: [{ typ: 'badkar', x: -3, y: 6.35, w: 1.5, h: .6 }, { typ: 'tv', x: 2.9, y: 3.4, w: .8, h: .65 }, { typ: 'piano', x: 0, y: 9.35, w: 1.4, h: 1.1 }] };
