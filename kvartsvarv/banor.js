'use strict';
/* Åtta fyrar, från midnatt till soluppgång. Fröna är valda av test/sok.js så att allt går att nå och inget är en återvändsgränd. */
const BANOR = [
  { namn: 'Första fyren', fro: 2, hojd: 9, flugor: 3, spro: 0, rank: 1, bred: 1 },
  { namn: 'Andra fyren', fro: 1009, hojd: 13, flugor: 4, spro: 0, rank: 1, bred: 2 },
  { namn: 'Tredje fyren', fro: 2014, hojd: 16, flugor: 4, spro: 0, rank: 2, bred: 1 },
  { namn: 'Fjärde fyren', fro: 3007, hojd: 18, flugor: 5, spro: .15, rank: 2, bred: 2 },
  { namn: 'Femte fyren', fro: 4251, hojd: 21, flugor: 5, spro: .2, rank: 2, bred: 1 },
  { namn: 'Sjätte fyren', fro: 5569, hojd: 23, flugor: 6, spro: .25, rank: 3, bred: 2 },
  { namn: 'Sjunde fyren', fro: 7148, hojd: 26, flugor: 6, spro: .25, rank: 3, bred: 1 },
  { namn: 'Åttonde fyren', fro: 8704, hojd: 30, flugor: 7, spro: .3, rank: 3, bred: 2 },
];
if (typeof module !== 'undefined') module.exports = BANOR;
