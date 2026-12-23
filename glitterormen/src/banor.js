// De 24 luckorna. Allt som skiljer dem åt står här.
const NAMN = ['Första kulan','Paket på väg','Fyra färger','Misse vaknar','Lite brådare','Kattens hämnd','Frost på kulorna','Långa ormen','Kallt och kvickt',
  'Två ormar','Femte färgen','Is och tassar','Lucia','Tvillingarna','Brått, brått','Frusen svans','Kattjakten','Dubbelt upp','Sjätte färgen','Snöyra',
  'Två i kylan','Full fart','Uppesittarkväll','Julafton'];
const TIPS = {
  1:'Tryck på kulorna som lyser. Tre lika smäller!',
  2:'Träffa paketen i luften. De har något bra i sig.',
  4:'Katten vill upp i granen! Kasta en kula till den, så leker den med den i stället.',
  7:'Frusna kulor måste tinas. Kasta något intill dem.',
  10:'Två ormar! Håll koll på båda.',
  24:'Allt på en gång. Rädda julen!',
};
const DUBBEL = new Set([10,14,18,21,24]);

// Övningen i lucka 1: ett gult par framför spelaren, ett rött på baksidan och ett gult till som kräver att man byter kula
const OVNING = { rad:[2,0,2,1,1,0,2,1,0,2,1,2,0,2,1,0,0,2,1,1,2,0,1,0], hand:[1,0,2,1] };

export function bana(n, ovning, snall = 0){
  const t = (n - 1) / 23, dubbel = DUBBEL.has(n);
  return {
    n, namn:NAMN[n-1], tips:TIPS[n] || '', dubbel, ovning:ovning && n === 1 ? OVNING : null, snall,
    farger: n < 3 ? 3 : n < 11 ? 4 : n < 19 ? 5 : 6,
    antal: Math.round((n === 1 ? 24 : 32 + 32 * t ** .7) * (dubbel ? .62 - .22 * snall : 1)),       // kulor per orm
    // snall > 0 på telefon: där tar det längre tid att snurra och sikta, så ormen är lite långsammare och har fler par
    fart: (.5 + .17 * t) * (dubbel ? .66 - .28 * snall : 1 - .14 * snall) * (n === 5 || n === 15 || n === 22 ? 1.18 : 1),
    par: (n === 1 ? .56 : .48 - .06 * t) + .28 * snall,                                                          // chans att nästa kula har samma färg
    is: n < 7 ? 0 : [7,9,12,16,20,21,24].includes(n) ? .16 : .05,
    katt: n < 4 ? 0 : [6,12,17,24].includes(n) ? 13 : 22,                        // sekunder mellan besöken
    paket: n < 2 ? 0 : 15,
    varv: dubbel ? 3.5 : 5,
  };
}
