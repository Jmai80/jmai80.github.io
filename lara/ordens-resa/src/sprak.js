// Språken: namn och var på kartan orden börjar. Finns flera platser sprids starterna ut inom området där språket talades.
import {LISTA} from './ordlista.js';
const S = {
  sv: ['svenska', [17, 59.7]], en: ['engelska', [-.5, 51.7]], fr: ['franska', [2.35, 48.85]], de: ['tyska', [11, 50.8]], nl: ['nederländska', [4.9, 52.4]], da: ['danska', [12.5, 55.7]], no: ['norska', [9, 61.8]],
  it: ['italienska', [12.3, 45.4], [11.2, 43.8], [9, 44.5], [14.2, 40.9]], es: ['spanska', [-6, 37.4], [-3.7, 40.4]], pt: ['portugisiska', [-9.1, 38.7]], kt: ['katalanska', [2.2, 41.4]], pl: ['polska', [19.9, 50.1]], cs: ['tjeckiska', [14.4, 50.1]], hu: ['ungerska', [19, 47.5]], sb: ['serbiska', [20.5, 44.8]], hr: ['kroatiska', [16, 45.8]], ru: ['ryska', [37.6, 55.8]], fi: ['finska', [25, 62], [27, 65.5]], et: ['estniska', [25.5, 58.7]],
  is: ['isländska', [-20.3, 64.3]], fn: ['fornnordiska', [10.7, 59.5]], fe: ['fornengelska', [-1.5, 53]], ff: ['fornfranska', [1.5, 47.5]], lt: ['lågtyska', [10.7, 53.9]], go: ['gotiska', [26, 45]], os: ['fornryska', [31.3, 58.5]], sm: ['kildinsamiska', [35, 68]], ry: ['romani', [21, 47], [26, 44.5]], kw: ['walesiska', [-4, 52.4]],
  gd: ['skotsk gäliska', [-5, 57.2]], ir: ['forniriska', [-7.5, 53.3]], fk: ['frankiska', [6, 50.6]], oh: ['fornhögtyska', [10.5, 49]], gl: ['galliska', [3.5, 46.8]], yu: ['kantonesiska', [113.3, 23.1]],
  la: ['latin', [12.5, 41.9], [14.4, 40.8], [11, 44], [-4.8, 37.9], [4.6, 43.7], [16.8, 41], [10.3, 36.9]], ml2: ['medeltidslatin', [11.3, 44.5]], gr: ['grekiska', [23.7, 38], [27.2, 37.6], [22.9, 40.6], [25.1, 35.3], [29.9, 31.2], [15.3, 37.1], [21.6, 37.6]],
  tr: ['turkiska', [29, 41], [32.9, 39.9]], ar: ['arabiska', [44.4, 33.3], [36.3, 33.5], [31.2, 30], [39.8, 21.4], [10.2, 36.8], [-7, 33.5]], fa: ['persiska', [51.7, 32.7], [59.6, 36.3], [52.5, 29.6]], av: ['avestiska', [61, 34]], he: ['hebreiska', [35.2, 31.8]], eg: ['fornegyptiska', [32.6, 25.7]],
  sa: ['sanskrit', [82, 25.6], [77, 28.6], [75.8, 23.2]], hi: ['hindi', [77.2, 28.6], [81, 26.8], [85, 25.5]], ta: ['tamil', [79, 10.8], [80.2, 13]], ml: ['malayalam', [76, 10.5]], dv: ['maldiviska', [73.5, 4.2]], ms: ['malajiska', [102.3, 2.2], [104, 1], [113, -1]], ja: ['japanska', [139.7, 35.7], [135.5, 34.7], [130.5, 33]], tg: ['tungusiska', [105, 60]], nn: ['nentsiska', [70, 67.5]], mm: ['mansiska', [64, 62]],
  wo: ['ett västafrikanskt språk', [-14, 13.5]], kg: ['kikongo', [14.5, -5.5]], sw: ['swahili', [39.3, -5.5]], ht: ['haitisk kreol', [-72.3, 18.8]],
  na: ['nahuatl', [-99.1, 19.4], [-97.5, 17.5], [-96.2, 19.2], [-102, 20.5]], tn: ['taino', [-70.5, 18.8], [-76.5, 20.5], [-66.3, 18.2], [-79.5, 22.3]], tp: ['tupí', [-39, -13], [-46, -23.5], [-44, -3], [-35.5, -8]], qu: ['quechua', [-72, -13.5], [-76.5, -10]], ay: ['aymara', [-68.7, -16.5]], kl: ['grönländska', [-51, 65.5], [-52.5, 69]],
  au: ['guugu yimithirr', [145, -15.4]], dh: ['dharug', [151, -33.8], [149, -32.2]], to: ['polynesiska', [178, -19]], mh: ['marshallesiska', [165.4, 11.6]],
};
const SLAKT = {en: [[-1.5, 53], [-4, 57]], fr: [[2, 46.5]], de: [[10.5, 51]], fi: [[26, 63]], es: [[-4, 40]], it: [[13, 42.5]], da: [[9.3, 56]], is: [[-19, 65]], cs: [[15, 49.8]], pt: [[-8, 40]], pl: [[20.5, 52]], ru: [[38, 56]], hu: [[19.5, 47]], nl: [[5.5, 52.2]], no: [[9, 61.8]], et: [[25.5, 58.7]], tr: [[33, 39.5]]};
const DOD = {fk: 'Medeltiden', oh: 'Medeltiden', gl: 'Antiken', ir: 'Medeltiden', gr: 'Antiken', la: 'Antiken', eg: 'Antiken', av: 'Antiken', lt: 'Medeltiden', ff: 'Medeltiden', fn: 'Medeltiden', fe: 'Medeltiden', ml2: 'Medeltiden'};
export const AMNEN = {frukt: 'Frukt och grönt', mat: 'Mat och dryck', djur: 'Djur', natur: 'Natur', hem: 'Hem och kläder', sam: 'Samhälle', vet: 'Skola och vetenskap', kul: 'Kultur och spel', resa: 'Resor och hav', man: 'Människor och tro'};
const KAP = [[80, -20], [50, -31], [19, -38], [3, -22], [-16, 2], [-20, 20], [-13, 37]], KANAL = [[-10, 45], [-5, 49.2]];
function via([a, b], [c, d], fran, till){   // ungefärliga sjövägar mellan världsdelarna
  const vast = ['pt', 'es', 'en', 'nl', 'fr', 'de', 'da', 'sv'].includes(till), norr = d > 45 ? KANAL : [];
  if (!vast) return;
  if (a < -30 && b < 30) return b < 0 ? [[-28, b + 4], [-26, 22], [-14, 38], ...norr] : [[-60, 29], [-25, 37], ...norr];
  if (['sa', 'hi', 'ta', 'ml', 'dv', 'ms', 'ja', 'yu'].includes(fran)) return [...(a > 125 ? [[132, 29], [120, 22]] : []), ...(a > 105 ? [[111, 8]] : []), ...(a > 95 ? [[96, 3]] : []), [76, 2], ...KAP, ...norr];
  if (['au', 'dh', 'to', 'mh'].includes(fran)) return [...(b > 0 ? [[150, 5], [128, -6]] : b > -20 && a < 160 ? [[142, -9.5], [128, -10]] : [[150, -42], [120, -40]]), ...(b > -20 && a < 170 ? [[100, -14]] : []), ...KAP, ...norr];
  if (['wo', 'kg'].includes(fran)) return [...(b < 0 ? [[3, -3], [-12, 3]] : []), [-20, 18], [-13, 37], ...norr];
  if (fran === 'sw') return [[45, -20], [36, -35], ...KAP.slice(2), ...norr];
}
const rakna = {}, namn = k => S[k][0], ID = s => s.toLowerCase().replace(/[åä]/g, 'a').replace(/ö/g, 'o').replace(/[^a-z]/g, '');
export function lasLista(){
  return LISTA.trim().split('\n').map(rad => { const [tema, st, start, slut, sl] = rad.split('|'); let forra = null;
    const steg = st.split(';').map((s, n, alla) => { const [, kod, ord, br, skrift, bet, tid] = s.match(/^(\w+) ([^\/=@!]+)(!)?(?:\/([^=@]+))?(?:=([^@]+))?(?:@(.+))?$/);
      const P = S[kod].slice(1), nr = n || kod === 'sv' ? 0 : (rakna[kod] = (rakna[kod] ?? -1) + 1), [lon, lat] = forra?.kod === kod ? [forra.lon, forra.lat] : P[nr % P.length], v = forra && via([forra.lon, forra.lat], [lon, lat], forra.kod, kod);
      return forra = {kod, ord, sprak: namn(kod), lon, lat, tid: tid || DOD[kod], ...(skrift && {skrift}), ...(bet && {bet}), ...(br && {bryt: true}), ...(v && {via: v}), text: n ? n === alla.length - 1 ? slut : '' : start}; });
    const svar = steg.at(-1).ord, sett = {};
    const slakt = sl.split(',').filter(Boolean).map(x => { const an = x.endsWith('*'), k = x.slice(0, x.indexOf(' ')), w = x.slice(x.indexOf(' ') + 1).replace('*', ''), p = SLAKT[k] || [S[k][1]], n = sett[k] = (sett[k] ?? -1) + 1; return [w, namn(k), ...p[n % p.length], an ? 1 : 0]; });
    return {id: ID(svar), svar, tema, steg, slakt, ...(sl.includes('*') && {slakttext: 'De röda är samma ord i andra språk. De blå har ett annat ursprung.'})}; });
}
// Fel svar: helst ord med samma begynnelsebokstav och ungefär samma längd
export function gissningar(ORD){
  const fro = s => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h % 97 / 97; };
  for (const o of ORD) o.gissa ??= ORD.filter(x => x !== o && !x.ut && x.svar.slice(0, 5) !== o.svar.slice(0, 5)).map(x => [(x.svar[0] === o.svar[0] ? 0 : 3) + Math.abs(x.svar.length - o.svar.length) * .5 + (x.tema === o.tema ? 0 : 1) + fro(o.svar + x.svar) * 2, x.svar]).sort((a, b) => a[0] - b[0]).slice(0, 3).map(x => x[1]);
}
