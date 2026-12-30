/* Bokstavstavla att skriva namn på inne i VR. Ritar på en vanlig canvas (1024 bred) och vet inget om 3D.
   Peka med peka(x, y) i canvasens mått, eller stega med flytta(dx, dy). tryck() ger 'klar', 'avbryt' eller null.
   Namn som skrivits i headsetet kommer upp som genvägar, så att man slipper skriva om dem när man turas om.
   Samma kod ligger även i crazy-sander/index.html, som inte har något byggsteg. */
export class Bokstaver {
  constructor(max, typsnitt, f) { this.max = max; this.typsnitt = typsnitt; this.f = f; this.text = ''; this.v = 0; this.k = []; }
  static namn() { try { const a = JSON.parse(localStorage.getItem('vr_namn')); return Array.isArray(a) ? a.filter(x => typeof x === 'string' && x).slice(0, 8) : []; } catch (e) { return []; } }
  static minns(n) { try { localStorage.setItem('vr_namn', JSON.stringify([n, ...Bokstaver.namn().filter(x => x.toLowerCase() !== n.toLowerCase())].slice(0, 8))); } catch (e) {} }
  oppna(extra) {
    this.text = ''; const namn = [...new Set([...Bokstaver.namn(), ...(extra ? [extra] : [])])].slice(0, 4), k = this.k = []; let y = 250;
    if (namn.length) { const b = (944 - 12 * (namn.length - 1)) / namn.length; namn.forEach((n, i) => k.push({ typ: 'namn', t: n, x: 40 + i * (b + 12), y, b, h: 74, r: 0 })); y += 92; }
    [...'ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ-'].forEach((c, i) => k.push({ typ: 'tecken', t: c, x: 40 + (i % 10) * 95.6, y: y + Math.floor(i / 10) * 96, b: 84, h: 84, r: 1 + Math.floor(i / 10) })); y += 296;
    [['avbryt', 'Hoppa över', 250], ['mellan', 'Mellanslag', 250], ['sudda', 'Sudda', 190], ['klar', 'Klar', 218]].reduce((x, [typ, t, b]) => { k.push({ typ, t, x, y, b, h: 88, r: 4 }); return x + b + 12; }, 40); this.hojd = y + 88 + 34; this.v = namn.length ? 0 : k.findIndex(q => q.typ === 'tecken'); this.n = (this.n || 0) + 1;
  }
  get nyckel() { return 'tb' + this.n + '|' + this.text + '|' + this.v; }
  get namnet() { return this.text.trim(); }
  peka(x, y) { const i = this.k.findIndex(q => x > q.x - 6 && x < q.x + q.b + 6 && y > q.y - 6 && y < q.y + q.h + 6); if (i >= 0) this.v = i; return i >= 0; }
  flytta(dx, dy) { const a = this.k[this.v]; if (dx) { const rad = this.k.filter(q => q.r === a.r), i = rad.indexOf(a); this.v = this.k.indexOf(rad[(i + dx + rad.length) % rad.length]); } else if (dy) { const rn = [...new Set(this.k.map(q => q.r))], r = rn[(rn.indexOf(a.r) + dy + rn.length) % rn.length], m = a.x + a.b / 2; this.v = this.k.indexOf(this.k.filter(q => q.r === r).sort((p, q) => Math.abs(p.x + p.b / 2 - m) - Math.abs(q.x + q.b / 2 - m))[0]); } }
  sudda() { this.text = this.text.slice(0, -1); }
  tryck() { const q = this.k[this.v]; if (q.typ === 'avbryt') return 'avbryt'; if (q.typ === 'namn') { this.text = q.t; return 'klar'; } if (q.typ === 'sudda') this.sudda(); else if (q.typ === 'klar') return this.namnet ? 'klar' : null; else if (this.text.length < this.max) { if (q.typ === 'mellan') { if (this.text && !/[ -]$/.test(this.text)) this.text += ' '; } else this.text += !this.text || /[ -]$/.test(this.text) ? q.t : q.t.toLowerCase(); } return null; }
  rita(g, b, h, rubrik) {
    const f = this.f, T = this.typsnitt, rr = (x, y, w, i, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + i, r); g.arcTo(x + w, y + i, x, y + i, r); g.arcTo(x, y + i, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }; g.clearRect(0, 0, b, h); g.fillStyle = f.bg; rr(0, 0, b, this.hojd, 44); g.fill(); g.textBaseline = 'middle'; g.textAlign = 'center'; g.fillStyle = f.rubrik; g.font = `800 58px ${T}`; g.fillText(rubrik, b / 2, 62, b - 80);
    g.fillStyle = f.falt; rr(40, 112, b - 80, 112, 20); g.fill(); g.fillStyle = f.faltText; g.font = `800 76px ${T}`; g.fillText(this.text + (this.text.length < this.max ? '_' : ''), b / 2, 172, b - 130);
    this.k.forEach((q, i) => { const pa = i === this.v, tom = q.typ === 'klar' && !this.namnet; g.globalAlpha = tom ? .4 : 1; g.fillStyle = pa ? f.acc : q.typ === 'klar' ? f.klar : f.rad; rr(q.x, q.y, q.b, q.h, 16); g.fill(); g.fillStyle = pa ? f.paAcc : q.typ === 'klar' ? f.klarText : f.ink; g.font = `800 ${q.typ === 'tecken' ? 56 : 40}px ${T}`; g.fillText(q.t, q.x + q.b / 2, q.y + q.h / 2 + 3, q.b - 18); }); g.globalAlpha = 1;
  }
}
