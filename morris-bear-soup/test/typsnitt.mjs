// skriver ut spelets bokstäver så att typsnitt.py kan göra ett webbtypsnitt av dem
import { readFileSync, writeFileSync } from 'fs';
const s = readFileSync('src/typsnitt.js', 'utf8'), a = s.indexOf('const G = {'), b = s.indexOf('const KARTA'); const RADER = new Function(s.slice(a, b) + 'return RADER;')(); writeFileSync('/tmp/bokstaver.json', JSON.stringify(RADER)); console.log(Object.keys(RADER).length, 'tecken');
