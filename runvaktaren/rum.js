/* =====================================================================
   RUM.JS  –  här bygger du världen
   ---------------------------------------------------------------------
   Varje rum är en karta på 16 tecken i bredd och 11 rader i höjd.
   Varje tecken är en ruta. Rita med tecknen nedan.

   TECKENFÖRKLARING
     Mark       .  mark          ,  dekor (blommor, svamp, vass – beror på tema)
                :  stig          _  stenplattor        =  bro
     Hinder     #  vägg / berg   T  gran               ~  vatten
                b  buske (kan huggas bort med svärdet)
                S  runsten       F  eldfat             D  låst dörr (kräver nyckel)
     Föremål    h  hjärta        g  glimmer            k  nyckel
                +  hjärtbehållare (ett hjärta till)    *  Solstenen (vinner spelet)
     Monster    1  Slemklump     2  Vätte              3  Lyktgubbe
                4  Vätteskytt    5  Stenbagge          9  Bergatrollet
                (vilka siffror som är vilka monster står i monster.js)
     Start      @  där hjälten börjar (bara i startrummet)

   ETT RUM HAR
     namn        visas uppe i hörnet
     tema        färgerna: 'ang', 'skog', 'sjo', 'ruin' eller 'tron'
     karta       11 rader med 16 tecken
     utgangar    vart luckorna i kanten leder: { norr, soder, ost, vast }

   OCH KAN HA (valfritt)
     meddelande  text som visas första gången du går in
     justera     ändra monster bara i det här rummet:
                   justera: { 2: { fart: 60, hp: 4 } }   (alla vättar här)
     narRensat   föremål som dyker upp när alla monster är besegrade:
                   narRensat: { foremal: 'k', x: 7, y: 5 }
                   (x = kolumn 0–15, y = rad 0–10)

   SÅ LÄGGER DU TILL ETT NYTT RUM
     1. Kopiera ett rum nedan och ge det ett nytt id (t.ex. grottan2).
     2. Rita kartan. Lämna en lucka i kanten där du vill gå ut.
     3. Skriv in utgången åt båda hållen:
          i ditt nya rum:      utgangar: { vast: 'sjon' }
          i rummet bredvid:    utgangar: { ..., ost: 'grottan2' }
     4. Luckorna ska ligga på samma rad (öst/väst) eller samma
        kolumn (norr/söder) i båda rummen, så hamnar du rätt.
     5. Ladda om sidan. Blev något fel visas en ruta som säger vad.

   Tips: skriv  #sjon  sist i adressen (index.html#sjon) för att börja
   direkt i ett visst rum när du testar.
   ===================================================================== */

/* ---------- Spelinställningar ---------- */
const SPEL = {
  startRum: 'glantan',
  hjartan: 3,          // hur många hjärtan du börjar med
  spelarFart: 80,      // hur snabbt hjälten går (pixlar per sekund)
  svardSkada: 1,       // hur mycket svärdet skadar
  svardStrale: true,   // svärdet skjuter en stråle när du har fullt liv
  stralFart: 170,      // strålens fart
  oskadbarTid: 1.0,    // sekunder du blinkar och inte kan skadas efter en träff
};

/* ---------- Världen ----------

     [Mörkskogen] ── [Runruinen]
          │               │  (låst dörr norrut till Trollgrottan)
     [ Gläntan  ] ── [  Sjön   ]
*/
const RUM = {
  glantan: {
    namn: 'Gläntan',
    tema: 'ang',
    karta: [
      'TTTTTTT::TTTTTTT',
      'T,.....::.....,T',
      'T..##..::...b..T',
      'T..#...::1.....T',
      'T......::...b,.T',
      'T,.b...:::::::::',
      'T...1...:.1....T',
      'T..,..b.:....#.T',
      'T.......@....##T',
      'T,......,......T',
      'TTTTTTTTTTTTTTTT',
    ],
    utgangar: { norr: 'morkskogen', ost: 'sjon' },
    meddelande: 'Bergatrollet har stulit Solstenen och skogen mörknar. Hitta trollets grotta i nordost!',
  },

  morkskogen: {
    namn: 'Mörkskogen',
    tema: 'skog',
    karta: [
      'TTTTTTTTTTTTTTTT',
      'T+b.T....,..T..T',
      'Tbb.T..T....T..T',
      'T...T..T..3....T',
      'T......TT....T.T',
      'T.,..3......2...',
      'TT...T....T....T',
      'T....T.,..T..,.T',
      'T..TTT....TTT..T',
      'T,.....,.......T',
      'TTTTTTT..TTTTTTT',
    ],
    utgangar: { soder: 'glantan', ost: 'runruinen' },
    meddelande: 'Irrbloss svävar mellan granarna. När de bleknar kan svärdet inte nå dem.',
  },

  sjon: {
    namn: 'Sjön',
    tema: 'sjo',
    karta: [
      'TTTTTTT::TTTTTTT',
      'T,.....::......T',
      'T..~~~~=~~~~...T',
      'T.~~~~~=~~~~~..T',
      'T.~~~~~=~~~~~.4T',
      '...,....:....,.T',
      'T.~~~~~~~=~~~..T',
      'T.~~~~~~~=~~~~.T',
      'T..4~~~~~=~~~..T',
      'T,.......:...2.T',
      'TTTTTTTTTTTTTTTT',
    ],
    utgangar: { vast: 'glantan', norr: 'runruinen' },
    narRensat: { foremal: 'k', x: 7, y: 5 },
    meddelande: 'Vättarna vid sjön vaktar en nyckel. Stå still med ansiktet mot en pil så tar skölden den.',
  },

  runruinen: {
    namn: 'Runruinen',
    tema: 'ruin',
    karta: [
      '#######DD#######',
      '#__,___..___,__#',
      '#_S__#_.__#__S_#',
      '#____#_5__#____#',
      '#.__________,__#',
      '______S__S__2__#',
      '#__,___________#',
      '#_S__#____#__S.#',
      '#____#__5_#__..#',
      '#.____,_____b..#',
      '#######__#######',
    ],
    utgangar: { vast: 'morkskogen', soder: 'sjon', norr: 'trollgrottan' },
    meddelande: 'Dörren norrut är låst. Stenbaggarna rusar rakt fram – kliv åt sidan!',
  },

  trollgrottan: {
    namn: 'Trollgrottan',
    tema: 'tron',
    karta: [
      '################',
      '#F____________F#',
      '#______________#',
      '#___#______#___#',
      '#______9_______#',
      '#______________#',
      '#___#______#___#',
      '#,_____________#',
      '#F____________F#',
      '#_____,________#',
      '#######__#######',
    ],
    utgangar: { soder: 'runruinen' },
    meddelande: 'BERGATROLLET: Vem trampar i min grotta? Solstenen är MIN!',
  },
};
