/* =====================================================================
   MONSTER.JS  –  alla monster (och föremål) i Runväktaren
   ---------------------------------------------------------------------
   Varje monster är en KLASS. Överst i varje klass finns  static stats
   med värdena du kan skruva på. De viktigaste:

     hp          hur många svärdshugg monstret tål
     fart        hur snabbt det går, i pixlar per sekund (en ruta = 16)
     skada       hur mycket det skadar dig (1 = ett hjärta, 0.5 = halvt)
     rackvidd    hur långt bort det upptäcker dig, i pixlar (16 = en ruta)
     bild        vilken figur i grafik.js som ritas
     palett      byt färger på figuren, t.ex. { g: '#c03030' }

   Alla värden som går att använda står i klassen Monster längst upp.

   Så gör du ett nytt monster:
     1. Kopiera en klass som liknar det du vill ha.
     2. Byt namn på klassen och ändra siffrorna i stats.
     3. Ändra beteende() om det ska bete sig annorlunda.
     4. Ge det en siffra i MONSTER_TECKEN längst ner i filen.
     5. Skriv siffran i en karta i rum.js. Klart!

   Vill du bara ändra ett monster i ETT rum? Använd  justera  i rum.js.
   ===================================================================== */

class Monster {
  /* Grundvärden för alla monster. Klasserna längre ner skriver över dem. */
  static stats = {
    hp: 1,               // antal svärdshugg
    fart: 30,            // pixlar per sekund
    skada: 0.5,          // hjärtan per träff
    rackvidd: 64,        // hur långt bort den ser dig (pixlar)
    bild: 'slem',        // figur i grafik.js
    palett: null,        // byt färger, t.ex. { g: '#c03030' }
    vander: 'ingen',     // 'ingen' | 'spegel' (vänster/höger) | 'vrid' (alla håll)
    animFart: 4,         // bildbyten per sekund
    storlek: 16,         // figurens storlek i pixlar (16 = en ruta, 32 = fyra rutor)
    traffyta: 12,        // hur stor kroppen är när den träffas/träffar
    genomVaggar: false,  // true = svävar genom väggar och träd
    knuffbar: true,      // false = svärdet knuffar den inte bakåt
    droppChans: 0.35,    // chans (0–1) att den tappar ett hjärta eller glimmer
    tappar: null,        // föremål den ALLTID tappar, t.ex. 'k' för en nyckel
    engang: false,       // true = kommer inte tillbaka när den är besegrad
    glod: null,          // färg på ett sken runt den, t.ex. '#ffcc55'
    boss: false,         // true = visar en livmätare
    namn: '',            // visas vid livmätaren
  };

  constructor(x, y, justering = {}) {
    this.s = Monster.samlaStats(this.constructor, justering);
    this.x = x;                    // övre vänstra hörnet, i pixlar
    this.y = y;
    this.hp = this.s.hp;
    this.riktning = { x: 0, y: 1 };
    this.vanster = false;          // senast vänd åt vänster?
    this.tid = Math.random() * 10; // för animationen
    this.animTempo = 1;
    this.oskadbar = 0;
    this.knuff = 0;
    this.dod = false;
    this.synlig = true;            // osynliga monster kan inte träffa eller träffas
    this.alfa = 1;
    this.vandraTid = 0;
  }

  /* Slår ihop stats från Monster -> föräldraklass -> klassen -> justering. */
  static samlaStats(klass, justering) {
    const kedja = [];
    for (let k = klass; k && k !== Function.prototype; k = Object.getPrototypeOf(k)) {
      if (Object.prototype.hasOwnProperty.call(k, 'stats')) kedja.unshift(k.stats);
    }
    return Object.assign({}, ...kedja, justering);
  }

  /* ---------- Det här anropas varje bildruta av motorn ---------- */
  uppdatera(dt) {
    this.tid += dt * this.animTempo;
    if (this.oskadbar > 0) this.oskadbar -= dt;
    if (this.knuff > 0) {
      this.knuff -= dt;
      this.flytta(this.kvx * dt, this.kvy * dt);
      return;
    }
    this.beteende(dt);
  }

  /* Monstrets "hjärna". Skriv över den i dina egna klasser. */
  beteende(dt) {
    this.vandra(dt);
  }

  /* ---------- Färdiga hjälpmedel att använda i beteende() ---------- */

  get spelare() { return this.spel.spelare; }
  get mittX() { return this.x + this.s.storlek / 2; }
  get mittY() { return this.y + this.s.storlek / 2; }

  /* Avståndet till hjälten (i pixlar). */
  avstand() { return Math.hypot(this.spelare.mittX - this.mittX, this.spelare.mittY - this.mittY); }

  /* Ser monstret hjälten? (inom räckvidden) */
  serSpelaren() { return this.avstand() <= this.s.rackvidd; }

  /* Står hjälten i samma rad eller kolumn? */
  iLinje(marginal = 6) {
    return Math.abs(this.spelare.mittX - this.mittX) <= marginal ||
           Math.abs(this.spelare.mittY - this.mittY) <= marginal;
  }

  /* Riktningen mot hjälten, rakt upp/ner/vänster/höger. */
  riktningMotSpelaren() {
    const dx = this.spelare.mittX - this.mittX, dy = this.spelare.mittY - this.mittY;
    if (Math.abs(dx) > Math.abs(dy)) return { x: Math.sign(dx), y: 0 };
    return { x: 0, y: Math.sign(dy) || 1 };
  }

  /* Flyttar monstret. Svarar true om det krockade med något. */
  flytta(dx, dy) {
    let krock = false;
    if (dx) {
      if (this.kanStaPa(this.x + dx, this.y)) this.x += dx; else krock = true;
      if (dx < 0) this.vanster = true; else if (dx > 0) this.vanster = false;
    }
    if (dy) {
      if (this.kanStaPa(this.x, this.y + dy)) this.y += dy; else krock = true;
    }
    return krock;
  }

  kanStaPa(x, y) {
    const o = (this.s.storlek - this.s.traffyta) / 2;
    return this.spel.ytaFri(x + o, y + o, this.s.traffyta, this.s.traffyta, this.s.genomVaggar);
  }

  /* Går omkring på måfå och byter håll ibland. */
  vandra(dt, fart = this.s.fart) {
    this.vandraTid -= dt;
    if (this.vandraTid <= 0 || !this.vandraRiktning) {
      this.vandraRiktning = this.slumpaRiktning();
      this.vandraTid = 0.6 + Math.random() * 1.6;
    }
    const r = this.vandraRiktning;
    const krock = this.flytta(r.x * fart * dt, r.y * fart * dt);
    this.rata(r.x ? 'y' : 'x', fart * dt);
    this.riktning = r;
    if (krock) this.vandraTid = 0;
  }

  /* Går mot hjälten. Markmonster går rakt (upp/ner/vänster/höger),
     svävande monster går snett. */
  jaga(dt, fart = this.s.fart) {
    const dx = this.spelare.mittX - this.mittX, dy = this.spelare.mittY - this.mittY;
    if (this.s.genomVaggar) {
      const l = Math.hypot(dx, dy) || 1;
      this.flytta((dx / l) * fart * dt, (dy / l) * fart * dt);
      return;
    }
    const axlar = Math.abs(dx) > Math.abs(dy) ? ['x', 'y'] : ['y', 'x'];
    for (const axel of axlar) {
      const d = axel === 'x' ? dx : dy;
      if (Math.abs(d) < 1) continue;
      const steg = Math.sign(d) * fart * dt;
      const krock = axel === 'x' ? this.flytta(steg, 0) : this.flytta(0, steg);
      if (!krock) {
        this.riktning = axel === 'x' ? { x: Math.sign(d), y: 0 } : { x: 0, y: Math.sign(d) };
        this.rata(axel === 'x' ? 'y' : 'x', fart * dt * 0.5);
        return;
      }
    }
    this.vandra(dt, fart); // fast bakom något – prova ett annat håll
  }

  /* Skjuter ett skott rakt i en riktning, t.ex. this.riktning. */
  skjut(riktning, { bild = 'pil', fart = 120, skada = 0.5, blockbar = true } = {}) {
    const vrid = riktning.y < 0 ? 0 : riktning.x > 0 ? 90 : riktning.y > 0 ? 180 : 270;
    this.spel.skapaSkott({
      x: this.mittX, y: this.mittY, vx: riktning.x * fart, vy: riktning.y * fart,
      bild, vrid, skada, blockbar, fran: 'monster',
    });
  }

  /* Kastar något snett mot hjälten. vinkel = hur mycket vid sidan (radianer). */
  kasta(vinkel = 0, { bild = 'sten', fart = 90, skada = 0.5, blockbar = false } = {}) {
    const a = Math.atan2(this.spelare.mittY - this.mittY, this.spelare.mittX - this.mittX) + vinkel;
    this.spel.skapaSkott({
      x: this.mittX, y: this.mittY, vx: Math.cos(a) * fart, vy: Math.sin(a) * fart,
      bild, vrid: 0, skada, blockbar, fran: 'monster', snurrar: true,
    });
  }

  /* Rätar in monstret mot rutnätet så det inte fastnar i hörn. */
  rata(axel, steg) {
    const mal = Math.round(this[axel] / 8) * 8;
    const d = mal - this[axel];
    if (Math.abs(d) < 0.01) return;
    const flytt = Math.sign(d) * Math.min(Math.abs(d), steg);
    if (axel === 'x' ? this.kanStaPa(this.x + flytt, this.y) : this.kanStaPa(this.x, this.y + flytt)) {
      this[axel] += flytt;
    }
  }

  slumpaRiktning() {
    const alla = [{ x: 1, y: 0 }, { x: -1, y: 0 }, { x: 0, y: 1 }, { x: 0, y: -1 }];
    const fria = alla.filter((r) => this.kanStaPa(this.x + r.x * 2, this.y + r.y * 2));
    const lista = fria.length ? fria : alla;
    return lista[Math.floor(Math.random() * lista.length)];
  }

  /* Motorn anropar den här när svärdet träffar. */
  traffad(skada, franX, franY) {
    if (this.oskadbar > 0 || !this.synlig || this.dod) return false;
    this.hp -= skada;
    this.oskadbar = this.s.boss ? 0.5 : 0.3;
    if (this.s.knuffbar) {
      const l = Math.hypot(franX, franY) || 1;
      this.kvx = (franX / l) * 180;
      this.kvy = (franY / l) * 180;
      this.knuff = 0.16;
    }
    if (this.hp <= 0) {
      this.dod = true;
      this.spel.monsterBesegrat(this);
    } else {
      this.spel.ljud('traff');
    }
    return true;
  }

  /* ---------- Ritning ---------- */
  aktuellRam() {
    return Math.floor(this.tid * this.s.animFart) % Grafik.antalRamar(this.s.bild);
  }

  rita(g) {
    const st = this.s.storlek;
    if (this.s.glod && this.alfa > 0.05) {
      const glans = g.createRadialGradient(this.mittX, this.mittY, 1, this.mittX, this.mittY, st);
      glans.addColorStop(0, this.s.glod + '66');
      glans.addColorStop(1, this.s.glod + '00');
      g.fillStyle = glans;
      g.fillRect(this.mittX - st, this.mittY - st, st * 2, st * 2);
    }
    const val = { palett: this.s.palett };
    if (this.s.vander === 'spegel') val.spegel = this.vanster;
    if (this.s.vander === 'vrid') {
      const r = this.riktning;
      val.vrid = r.y < 0 ? 0 : r.x > 0 ? 90 : r.y > 0 ? 180 : 270;
    }
    if (this.oskadbar > 0 && Math.floor(this.oskadbar * 24) % 2) val.vit = true;
    const b = Grafik.bild(this.s.bild, this.aktuellRam(), val);
    const skak = this.skakning ? Math.round(Math.sin(this.tid * 60) * this.skakning) : 0;
    g.globalAlpha = this.alfa;
    g.drawImage(b, Math.round(this.x + (st - b.width) / 2) + skak, Math.round(this.y + (st - b.height) / 2));
    g.globalAlpha = 1;
  }
}

/* =====================================================================
   SLEMKLUMP – långsam och ofarlig. Går omkring på måfå.
   ===================================================================== */
class Slemklump extends Monster {
  static stats = {
    hp: 1,
    fart: 22,
    skada: 0.5,
    bild: 'slem',
    animFart: 3,
    droppChans: 0.3,
  };

  beteende(dt) {
    this.vandra(dt);
  }
}

/* =====================================================================
   VÄTTE – vandrar omkring men springer mot dig när du kommer nära.
   ===================================================================== */
class Vatte extends Monster {
  static stats = {
    hp: 2,
    fart: 30,
    jaktFart: 50,      // hur snabbt den springer när den har sett dig
    rackvidd: 64,      // fyra rutor
    skada: 0.5,
    bild: 'vatte',
    vander: 'spegel',
    animFart: 6,
  };

  beteende(dt) {
    if (this.serSpelaren()) this.jaga(dt, this.s.jaktFart);
    else this.vandra(dt);
  }
}

/* =====================================================================
   VÄTTESKYTT – en vätte med pilbåge (ärver från Vätte).
   Stannar, siktar och skjuter när du står i samma rad eller kolumn.
   Tips: stå still och vänd dig mot pilen så tar skölden den.
   ===================================================================== */
class Vatteskytt extends Vatte {
  static stats = {
    hp: 2,
    fart: 26,
    rackvidd: 144,          // nio rutor – ser långt
    skottIntervall: 2.0,    // sekunder mellan skotten
    skottFart: 120,
    skottSkada: 0.5,
    siktTid: 0.4,           // hur länge den står still innan den skjuter
    palett: { r: '#3d7a3a', R: '#6fb35a' },  // grön mössa
  };

  beteende(dt) {
    this.nedkylning = (this.nedkylning ?? 1) - dt;
    if (this.sikta > 0) {
      this.sikta -= dt;
      this.skakning = 0.6;
      if (this.sikta <= 0) {
        this.skakning = 0;
        this.skjut(this.riktning, { bild: 'pil', fart: this.s.skottFart, skada: this.s.skottSkada });
        this.nedkylning = this.s.skottIntervall;
      }
      return;
    }
    if (this.nedkylning <= 0 && this.serSpelaren() && this.iLinje(8)) {
      this.riktning = this.riktningMotSpelaren();
      if (this.riktning.x) this.vanster = this.riktning.x < 0;
      this.sikta = this.s.siktTid;
      return;
    }
    this.vandra(dt);
  }
}

/* =====================================================================
   LYKTGUBBE – svävande irrbloss. Flyger genom träd och väggar
   och bleknar bort ibland. När den är osynlig kan den inte träffas.
   ===================================================================== */
class Lyktgubbe extends Monster {
  static stats = {
    hp: 2,
    fart: 26,
    rackvidd: 96,
    skada: 0.5,
    bild: 'lyktgubbe',
    genomVaggar: true,
    synligTid: 2.6,      // sekunder synlig
    osynligTid: 1.4,     // sekunder osynlig
    animFart: 8,
    glod: '#ffb84a',
  };

  beteende(dt) {
    this.fas = (this.fas ?? Math.random() * 2) + dt;
    const varv = this.s.synligTid + this.s.osynligTid;
    const t = this.fas % varv;
    const blek = 0.35; // sekunder att blekna in/ut
    if (t < this.s.synligTid) {
      this.alfa = Math.min(1, t / blek, (this.s.synligTid - t) / blek);
      this.synlig = this.alfa > 0.5;
    } else {
      this.alfa = 0.12;
      this.synlig = false;
    }
    if (this.serSpelaren()) {
      this.jaga(dt);
    } else {
      this.flytta(Math.cos(this.tid * 0.9) * this.s.fart * dt, Math.sin(this.tid * 1.7) * this.s.fart * 0.7 * dt);
    }
  }
}

/* =====================================================================
   STENBAGGE – tålig. Rusar rakt mot dig när du står i samma rad
   eller kolumn. Krockar den blir den yr en stund.
   ===================================================================== */
class Stenbagge extends Monster {
  static stats = {
    hp: 3,
    fart: 20,
    rusFart: 135,      // farten när den rusar
    rackvidd: 128,
    yrTid: 1.0,        // sekunder den står still efter en krock
    skada: 1,
    bild: 'stenbagge',
    vander: 'vrid',
    animFart: 5,
  };

  beteende(dt) {
    if (this.yr > 0) {
      this.yr -= dt;
      this.skakning = this.yr > 0 ? 1 : 0;
      this.animTempo = 0;
      return;
    }
    if (this.rusar) {
      this.animTempo = 3;
      const krock = this.flytta(this.riktning.x * this.s.rusFart * dt, this.riktning.y * this.s.rusFart * dt);
      if (krock) {
        this.rusar = false;
        this.yr = this.s.yrTid;
        this.spel.skaka(0.15, 1);
        this.spel.ljud('duns');
      }
      return;
    }
    this.animTempo = 1;
    if (this.serSpelaren() && this.iLinje(6)) {
      this.riktning = this.riktningMotSpelaren();
      this.rusar = true;
      return;
    }
    this.vandra(dt);
  }
}

/* =====================================================================
   BERGATROLLET – bossen. Går mot dig, kastar stenar och rusar
   ibland genom grottan. Blir argare när den har halva livet kvar.
   ===================================================================== */
class Bergatroll extends Monster {
  static stats = {
    hp: 12,
    fart: 22,
    skada: 1,
    rackvidd: 999,
    storlek: 32,
    traffyta: 26,
    bild: 'troll',
    animFart: 3,
    knuffbar: false,
    engang: true,
    droppChans: 0,
    tappar: '*',            // Solstenen
    boss: true,
    namn: 'Bergatrollet',
    kastIntervall: 2.4,     // sekunder mellan attackerna
    stenAntal: 3,           // stenar per kast
    stenFart: 85,
    stenSkada: 0.5,
    stenSpridning: 0.35,    // hur utspridda stenarna är
    rusFart: 115,
    argFaktor: 1.4,         // hur mycket snabbare den blir vid halvt liv
  };

  beteende(dt) {
    const arg = this.hp <= this.s.hp / 2 ? this.s.argFaktor : 1;
    this.klocka = (this.klocka ?? 1.5) - dt * arg;
    this.lage = this.lage || 'gar';
    this.skakning = 0;

    if (this.lage === 'gar') {
      this.jaga(dt, this.s.fart * arg);
      if (this.klocka <= 0) {
        this.attacker = (this.attacker || 0) + 1;
        this.lage = this.attacker % 3 === 0 ? 'laddar' : 'kastar';
        this.klocka = this.lage === 'laddar' ? 0.7 : 0.5;
      }
    } else if (this.lage === 'kastar') {
      if (this.klocka <= 0) {
        const n = this.s.stenAntal + (arg > 1 ? 2 : 0);
        for (let i = 0; i < n; i++) {
          const vinkel = (i - (n - 1) / 2) * this.s.stenSpridning;
          this.kasta(vinkel, { bild: 'sten', fart: this.s.stenFart, skada: this.s.stenSkada });
        }
        this.spel.ljud('kast');
        this.lage = 'gar';
        this.klocka = this.s.kastIntervall;
      }
    } else if (this.lage === 'laddar') {
      this.skakning = 1.5;
      if (this.klocka <= 0) {
        const dx = this.spelare.mittX - this.mittX, dy = this.spelare.mittY - this.mittY;
        const l = Math.hypot(dx, dy) || 1;
        this.rus = { x: dx / l, y: dy / l };
        this.lage = 'rusar';
        this.klocka = 1.6;
        this.spel.ljud('rus');
      }
    } else if (this.lage === 'rusar') {
      const krock = this.flytta(this.rus.x * this.s.rusFart * arg * dt, this.rus.y * this.s.rusFart * arg * dt);
      if (krock || this.klocka <= 0) {
        this.spel.skaka(0.4, 3);
        this.spel.ljud('duns');
        this.lage = 'yr';
        this.klocka = 1.0;
      }
    } else if (this.lage === 'yr') {
      if (this.klocka <= 0) { this.lage = 'gar'; this.klocka = this.s.kastIntervall; }
    }
  }

  aktuellRam() {
    if (this.lage === 'kastar' || this.lage === 'laddar' || this.lage === 'rusar') return 1;
    return super.aktuellRam();
  }

  rita(g) {
    super.rita(g);
    if (this.lage === 'kastar') { // en sten ovanför huvudet
      g.drawImage(Grafik.bild('sten'), Math.round(this.mittX - 4), Math.round(this.y - 6));
    }
  }
}

/* =====================================================================
   MONSTER_TECKEN – vilken siffra i rum.js som blir vilket monster.
   Lägg till din nya klass här med en ledig siffra (0–9).
   ===================================================================== */
const MONSTER_TECKEN = {
  '1': Slemklump,
  '2': Vatte,
  '3': Lyktgubbe,
  '4': Vatteskytt,
  '5': Stenbagge,
  '9': Bergatroll,
};

/* =====================================================================
   FÖREMÅL – saker att plocka upp. Tecknet används i rum.js.
   tag() körs när hjälten plockar upp föremålet.
   ===================================================================== */
const FOREMAL = {
  'h': {
    namn: 'Hjärta', bild: 'hjarta',
    tag(spel) { spel.spelare.hela(1); spel.ljud('hjarta'); },
  },
  'g': {
    namn: 'Glimmer', bild: 'glimmer',
    tag(spel) { spel.spelare.glimmer += 1; spel.ljud('plock'); },
  },
  'k': {
    namn: 'Nyckel', bild: 'nyckel', glittrar: true,
    tag(spel) { spel.spelare.nycklar += 1; spel.ljud('nyckel'); spel.visaText('Du hittade en nyckel! Den öppnar en låst dörr.', 3.5); },
  },
  '+': {
    namn: 'Hjärtbehållare', bild: 'hjartbehallare', glittrar: true,
    tag(spel) {
      spel.spelare.maxHp += 1;
      spel.spelare.hp = spel.spelare.maxHp;
      spel.ljud('fanfar');
      spel.visaText('Ett nytt hjärta! Du tål mer nu.', 3.5);
    },
  },
  '*': {
    namn: 'Solstenen', bild: 'solsten', glittrar: true,
    tag(spel) { spel.vinn(); },
  },
};
