// All text i utställningen. Ändra här om du vill rätta eller lägga till något.
// ar: när riktningen var som störst. vagg: färgen på väggen och skylten. ljusVagg: mörk text på ljus vägg.

export const VERK = ['impressionism', 'postimpressionism', 'symbolism', 'expressionism', 'kubism', 'futurism', 'surrealism'];

// Rubrikerna i tidslinjen. rad och ar säger var de står.
export const PERIODER = [{namn: 'Ljus, känsla och drömmar', ar: 1874.5, rad: 2}, {namn: 'Formerna bryts upp', ar: 1919, rad: 1.5}];

export const RIKTNINGAR = {
  impressionism: {
    namn: 'Impressionism', ar: [1874, 1886], vagg: '#a8b8cf', ljusVagg: true, ram: 'guld', iBestamd: 'impressionismen',
    storst: 'Störst 1874–1886',
    text: 'Impressionisterna ville fånga ett ögonblick innan ljuset hann ändra sig. De målade med korta, synliga penseldrag och klara färger, ofta utomhus. När gruppen ställde ut i Paris 1874 hånade en kritiker Claude Monets <i>Impression, soluppgång</i>. Skällsordet blev rörelsens namn.',
    konstnarer: ['Claude Monet', 'Berthe Morisot', 'Camille Pissarro', 'Edgar Degas', 'Auguste Renoir', 'Mary Cassatt', 'Alfred Sisley'],
    vidare: {mal: 'postimpressionism', namn: 'Vidare till postimpressionismen'},
    sverige: 'I konstnärskolonin i Grez söder om Paris målade bland andra Julia Beck, Carl Larsson och Karl Nordström utomhus på 1880-talet.',
    reglage: {dag: {namn: 'Tid på dygnet', fran: 'Gryning', till: 'Skymning', text: 'Monet målade samma motiv om och om igen i olika ljus. Dra i reglaget och se samma flod bli en ny tavla.'}},
  },
  postimpressionism: {
    namn: 'Postimpressionism', ar: [1886, 1905], vagg: '#e2b24c', ljusVagg: true, ram: 'tra', iBestamd: 'postimpressionismen', fran: 'impressionism',
    storst: 'Störst 1886–1905',
    text: 'Postimpressionisterna började i impressionismens ljusa färger men gick åt varsitt håll. De var ingen grupp. Namnet, som betyder ”efter impressionismen”, blev känt först 1910, när kritikern Roger Fry ställde ut dem i London.',
    egen: ['Fyra vägar vidare', 'Vincent van Gogh sökte känslan, Paul Cézanne de fasta formerna och Paul Gauguin symbolerna. Georges Seurat byggde på vetenskap, och kring honom växte en egen rörelse: nyimpressionismen.'],
    konstnarer: ['Vincent van Gogh', 'Paul Cézanne', 'Paul Gauguin', 'Georges Seurat', 'Émile Bernard', 'Henri de Toulouse-Lautrec'],
    sverige: 'Ivan Aguéli studerade för Émile Bernard i Paris och målade små landskap i enkla, klara färgfält.',
    vidare: {mal: 'nyimpressionism', namn: 'Vidare till nyimpressionismen'},
    reglage: {malare: {namn: 'Målare', gogh: 'van Gogh', cezanne: 'Cézanne', gauguin: 'Gauguin',
      textGogh: 'Dalen som av Vincent van Gogh: tjocka drag som virvlar och starka färger mot varandra. Byt målare och se samma plats förändras.',
      textCezanne: 'Dalen som av Paul Cézanne: korta, sneda drag bygger upp berget och träden som av klossar.',
      textGauguin: 'Dalen som av Paul Gauguin: stora, platta färgfält med mörka konturer. Färgerna behöver inte stämma med verkligheten.'}},
    punkter: {
      gogh: ['van Gogh', 'Vincent van Gogh målade cypresser, sädesfält och natthimlar i södra Frankrike. Han kom dit 1888 och dog bara två år senare.'],
      cezanne: ['Cézanne', 'Paul Cézanne målade berget Sainte-Victoire om och om igen. Hans sätt att bygga med färgytor blev en grund för kubismen.'],
      gauguin: ['Gauguin', 'Paul Gauguin målade hellre ur minnet och fantasin än efter naturen. Därför räknas han också till symbolisterna.'],
      stilleben: ['Äpplena', 'Paul Cézanne målade äpplen, krukor och dukar i många år. Han brydde sig mer om former och balans än om hur frukten såg ut på riktigt.'],
    },
  },
  nyimpressionism: {
    namn: 'Nyimpressionism', ar: [1886, 1906], vagg: '#bccb6e', ljusVagg: true, ram: 'vit', iBestamd: 'nyimpressionismen', fran: 'postimpressionism',
    storst: 'Störst 1886–1906',
    text: 'Nyimpressionismen är en gren av postimpressionismen, men till skillnad från den var den en riktig grupp med en gemensam metod. Georges Seurat byggde sina tavlor av rena färger efter sin tids färgforskning. <i>En söndagseftermiddag på ön La Grande Jatte</i> visades 1886, och samma år gav kritikern Félix Fénéon rörelsen dess namn.',
    egen: ['Varför en egen ism?', 'Impressionisterna ville fånga ett ögonblick och målade ofta snabbt. Nyimpressionisterna ville nästan tvärtom: de arbetade långsamt i ateljén, planerade varje färg och sökte ordning och stillhet. Motiven liknar varandra, men tanken bakom är en annan.'],
    konstnarer: ['Georges Seurat', 'Paul Signac', 'Camille Pissarro', 'Henri-Edmond Cross', 'Charles Angrand', 'Théo van Rysselberghe'],
    reglage: {
      prickar: {namn: 'Prickarnas storlek', fran: 'Små', till: 'Stora', text: 'Kisa eller backa, så flyter prickarna ihop till färger som inte finns på duken.'},
      kisa: {namn: 'Kisa'},
      lupp: {namn: 'Färglupp', duk: 'På duken', oga: 'I ögat'},
    },
    punkter: {pointillism: ['Läs skylten', '<b>Pointillism</b> är namnet på tekniken: små prickar av ren färg, tätt intill varandra. Apelsinen är målad med röda och gula prickar, och lila i skuggan. På håll blandar ögat rött och gult till orange.']},
    illustration: {pointillism: 'En apelsin målad med prickar. En förstoring visar att det orange består av röda och gula prickar.'},
  },
  symbolism: {
    namn: 'Symbolism', ar: [1886, 1900], vagg: '#3b355c', ljusVagg: false, ram: 'guld', iBestamd: 'symbolismen',
    storst: 'Störst 1886–1900',
    text: 'Symbolisterna målade det som inte syns: drömmar, längtan, myter och rädslan för döden. En svan eller en vallmo betyder något mer än sig själv. Rörelsen började bland franska poeter, och 1886 skrev Jean Moréas dess manifest i tidningen <i>Le Figaro</i>.',
    konstnarer: ['Gustave Moreau', 'Odilon Redon', 'Arnold Böcklin', 'Pierre Puvis de Chavannes', 'Paul Gauguin', 'Fernand Khnopff', 'Edvard Munch'],
    vidare: {mal: 'svensk-symbolism', namn: 'Vidare till den svenska symbolismen'},
    reglage: {drom: {namn: 'Drömdjup', fran: 'Vaken', till: 'Drömmer', text: 'Tryck på sakerna i bilden för att se vad de betyder. Sjunk djupare och håll ett öga på månen.'}},
    punkter: {
      oga: ['Ögat', 'Odilon Redon ritade ögon som svävade som ballonger. Blicken vänds inåt, mot drömmen.'],
      svan: ['Svanen', 'Skönhet och längtan, men också döden. Enligt en gammal myt sjunger svanen vackrast precis innan den dör.'],
      lilja: ['Liljan', 'Den vita liljan står för renhet. Den hör till gamla bilder av jungfru Maria, och symbolisterna lånade den därifrån.'],
      vallmo: ['Vallmon', 'Sömn, dröm och död. I de grekiska myterna hör blomman till sömnens gud, Hypnos.'],
      on: ['Cypresserna', 'Kyrkogårdens träd kring Medelhavet. Arnold Böcklin lät dem växa på <i>Dödens ö</i>, som han målade första gången 1880.'],
      sfinx: ['Sfinxen', 'Hälften kvinna, hälften lejon och full av gåtor. Gustave Moreau målade hur hon möter Oidipus 1864.'],
    },
  },
  'svensk-symbolism': {
    namn: 'Svensk symbolism', ar: [1890, 1900], vagg: '#f2d07c', ljusVagg: true, ram: 'tra', iBestamd: 'den svenska symbolismen', fran: 'symbolism',
    storst: 'Störst 1890–1900',
    text: 'Runt 1890 kom många svenska konstnärer hem från år ute i Europa. De sökte ett måleri för det nordiska ljuset: sommarkvällen, skymningen och den blå natten. Landskapet skulle bära en känsla, inte bara likna en plats. Richard Bergh talade om det moderna stämningslandskapet.',
    konstnarer: ['Richard Bergh', 'Karl Nordström', 'Nils Kreuger', 'Eugène Jansson', 'Prins Eugen', 'Tyra Kleen', 'Olof Sager-Nelson'],
    reglage: {skymning: {namn: 'Ljuset', fran: 'Sommarkväll', till: 'Natt', text: 'Vänd dig om. Här finns staden, tallskogen, molnet, fästningen och näcken, och varje plats har en historia.'}},
    punkter: {
      jansson: ['Blåmålaren', 'Eugène Jansson bodde på Söders höjder och målade utsikten över Riddarfjärden i skymning och natt. Han kallades blåmålaren. Se <i>Riddarfjärden i Stockholm</i>, 1898.'],
      skogen: ['Skogen', 'Prins Eugen målade raka tallstammar mot en glödande himmel i <i>Skogen</i>, 1892. Skogen blev en bild av en stämning, och av något som kändes svenskt.'],
      molnet: ['Molnet', 'Ett stort moln över en kulle, nästan ingenting mer. Prins Eugen målade motivet i två versioner, 1895 och 1896.'],
      varberg: ['Varbergsskolan', 'Richard Bergh, Nils Kreuger och Karl Nordström arbetade tillsammans i Varberg 1893–1896. De förenklade formerna, inspirerade av Gauguin och van Gogh. Nordström målade fästningen 1893.'],
      stromkarlen: ['Strömkarlen', 'Ernst Josephson målade näcken som spelar vid forsen redan på 1880-talet. Nationalmuseum sa nej till en version, och då köpte prins Eugen den.'],
    },
  },
  expressionism: {
    namn: 'Expressionism', ar: [1905, 1920], vagg: '#b63a2d', ljusVagg: false, ram: 'svart', iBestamd: 'expressionismen',
    storst: 'Störst 1905–1920',
    text: 'Känslan bestämmer färgen. Hus lutar, ansikten blir gröna och himlen brinner, eftersom målaren upplever dem så. I Dresden bildades gruppen Die Brücke 1905 och i München Der Blaue Reiter 1911. Edvard Munch och Vincent van Gogh var förebilder.',
    konstnarer: ['Ernst Ludwig Kirchner', 'Gabriele Münter', 'Franz Marc', 'Wassily Kandinsky', 'Emil Nolde', 'Erich Heckel', 'Karl Schmidt-Rottluff'],
    sverige: 'Sigrid Hjertén och Isaac Grünewald tog med sig de starka färgerna hem från Henri Matisses målarskola i Paris.',
    reglage: {kansla: {namn: 'Känsla', fran: 'Lugn', till: 'Ångest', text: 'Längst till vänster ser gatan ut som på ett fotografi. Dra åt höger, så målas den som den känns.'}},
    punkter: {
      brucke: ['Die Brücke, Dresden 1905', 'Fyra unga arkitekturstudenter, bland dem Ernst Ludwig Kirchner, ville slå en bro till framtidens konst. Storstaden blev ett av gruppens stora motiv.'],
      reiter: ['Der Blaue Reiter, München 1911', 'Franz Marc målade blå hästar, för honom hade färgen en andlig betydelse. Wassily Kandinsky och Gabriele Münter hörde till samma krets.'],
    },
  },
  kubism: {
    namn: 'Kubism', ar: [1907, 1914], vagg: '#93866f', ljusVagg: true, ram: 'svart', iBestamd: 'kubismen',
    storst: 'Störst 1907–1914',
    text: 'Pablo Picasso och Georges Braque slutade måla saker från ett enda håll. De visade dem från flera sidor samtidigt och byggde upp dem av kantiga fält. Namnet kommer från kritikern Louis Vauxcelles, som 1908 tyckte att husen i Braques tavlor såg ut som kuber.',
    konstnarer: ['Pablo Picasso', 'Georges Braque', 'Juan Gris', 'Fernand Léger', 'Jean Metzinger', 'María Blanchard'],
    sverige: 'Gösta Adrian-Nilsson, känd som GAN, blandade kubism med futurism och expressionism.',
    reglage: {
      synvinklar: {namn: 'Antal synvinklar', text: 'Ett: allt syns från en plats, som på ett foto. Fem: du ser bordet framifrån, uppifrån och från sidorna på samma gång.'},
      fas: {namn: 'Fas', analytisk: 'Analytisk', syntetisk: 'Syntetisk', textAnalytisk: 'Analytisk kubism, omkring 1909–1912: motivet bryts ner i bitar och färgerna dämpas till brunt och grått.', textSyntetisk: 'Syntetisk kubism, från 1912: klara färger och inklistrade papper, som tidningar och tapeter.'},
    },
  },
  futurism: {
    namn: 'Futurism', ar: [1909, 1916], vagg: '#dd7c3a', ljusVagg: true, ram: 'svart', iBestamd: 'futurismen',
    storst: 'Störst 1909–1916',
    text: 'Futuristerna i Italien älskade fart, maskiner och storstad. De ville måla själva rörelsen och ritade därför samma ben, hjul och ljus flera gånger, med kraftlinjer som skär genom bilden. Rörelsen började med ett manifest av poeten Filippo Tommaso Marinetti 1909.',
    konstnarer: ['Umberto Boccioni', 'Giacomo Balla', 'Carlo Carrà', 'Gino Severini', 'Luigi Russolo'],
    reglage: {fart: {namn: 'Fart', fran: 'Stilla', till: 'Full fart', text: 'Längst till vänster står allt still. Dra åt höger, så delar farten upp bilden.'}},
    punkter: {
      hast: ['Hästen', 'En häst som springer har inte fyra ben utan tjugo, skrev de futuristiska målarna 1910. Så ser den ut för ögat när den far förbi.'],
      manifest: ['Manifestet', 'Marinettis manifest trycktes på förstasidan av den franska tidningen <i>Le Figaro</i> den 20 februari 1909. Där ville han göra upp med Italiens gamla museer.'],
      krig: ['Skuggsidan', 'Futuristerna hyllade också kriget. Boccioni dog i militärtjänst 1916, och Marinetti stödde senare Mussolinis fascism.'],
    },
  },
  surrealism: {
    namn: 'Surrealism', ar: [1924, 1939], vagg: '#84b5ae', ljusVagg: true, ram: 'tra', iBestamd: 'surrealismen',
    storst: 'Störst 1924–1939',
    text: 'Surrealisterna litade mer på drömmen än på förnuftet, inspirerade av Sigmund Freuds tankar om det undermedvetna. De lät slumpen sätta ihop saker som inte hör ihop och målade dem gärna så noga att de ser verkliga ut. Poeten André Breton skrev rörelsens manifest i Paris 1924.',
    konstnarer: ['Max Ernst', 'Joan Miró', 'René Magritte', 'Salvador Dalí', 'Leonora Carrington', 'Meret Oppenheim'],
    sverige: 'Halmstadgruppen bildades 1929 och målade surrealistiskt på 1930-talet.',
    reglage: {
      drom: {namn: 'Drömlogik', fran: 'Vaken', till: 'Dröm', text: 'Slumpen var ett verktyg. Låt den para ihop två saker som aldrig har träffats.'},
      mote: {namn: 'Nytt möte'},
    },
  },
};

export const OM = {
  rubrik: 'Om utställningen',
  stycken: [
    'Tavlorna och världarna är nya bilder, ritade av datorn i stilarnas anda. Inget av dem är en kopia av ett riktigt konstverk.',
    'Här finns rörelser i europeiskt måleri från 1874 till andra världskriget. Varje riktning har egna konstnärer, en tid då den var som störst och en idé som syns så tydligt att det går att bygga en värld av den. Därför saknas mycket, till exempel realism, fauvism och dadaism.',
    'Några riktningar hör ihop. Från impressionismen kommer man vidare till postimpressionismen, och därifrån till nyimpressionismen. Från symbolismen leder en port till den svenska symbolismen.',
    'Årtalen visar när riktningen var som störst. Gränserna är ungefärliga, och många konstnärer rörde sig mellan flera riktningar.',
  ],
  kallor: [
    ['Impressionism, The Met', 'https://www.metmuseum.org/essays/impressionism-art-and-modernity'],
    ['De åtta utställningarna, Frankrikes kulturdepartement', 'https://www.culture.gouv.fr/en/Thematic/Museums/Les-musees-en-France/Collections-of-museums-in-France/Discover-the-collections/Impressionist-exhibitions'],
    ['Konstnärskolonin i Grez, Linda Fagerström', 'https://lindafagerstrom.substack.com/p/i-franska-grez-oppnades-nya-bildvarldar'],
    ['Seurat och nyimpressionismen, The Met', 'https://www.metmuseum.org/essays/georges-seurat-1859-1891-and-neo-impressionism'],
    ['Postimpressionism, Tate', 'https://www.tate.org.uk/art/art-terms/p/post-impressionism'],
    ['Postimpressionism, National Gallery', 'https://www.nationalgallery.org.uk/paintings/glossary/post-impressionist'],
    ['Futurism, Tate', 'https://www.tate.org.uk/art/art-terms/f/futurism'],
    ['Symbolism, The Met', 'https://www.metmuseum.org/essays/symbolism'],
    ['Det är vackrast när det skymmer, Thielska Galleriet', 'https://thielskagalleriet.se/wp-content/uploads/2024/09/vaggtexter-till-det-ar-vackrast-nar-det-skymmer-1.pdf'],
    ['Eugène Jansson, Nationalmuseum', 'https://artsandculture.google.com/asset/KwGulB0GFnI72g'],
    ['Näcken av Ernst Josephson, Nationalmuseum', 'https://artsandculture.google.com/asset/SQGw1mkndb5HpA'],
    ['Tyra Kleen, Svenskt kvinnobiografiskt lexikon', 'https://skbl.se/en/article/TyraKleen'],
    ['Prins Eugen, Waldemarsudde', 'https://waldemarsudde.se/en/?p=718'],
    ['Expressionism, MoMA', 'https://www.moma.org/momaorg/shared/flattened_pages/moma_learning/themes/expressionism/'],
    ['Brücke 1905–1913, Moderna Museet', 'https://www.modernamuseet.se/stockholm/en/?p=154352'],
    ['Matisses svenska elever, Moderna Museet', 'https://www.modernamuseet.se/malmo/en/?p=42037'],
    ['Kubism, The Met', 'https://metmuseum.org/en/essays/cubism'],
    ['GAN, SVT Kultur', 'https://www.svt.se/kultur/gan-sven-harrys-konstmuseum'],
    ['Surrealism, The Met', 'https://www.metmuseum.org/essays/surrealism'],
    ['Halmstadgruppen, Mjellby konstmuseum', 'https://www.halmstad.se/en/upplevaochgora/kultur/konst/mjellbykonstmuseum/samlingen/halmstadgruppen/halmstadgruppenshistoria.6670.html'],
  ],
};
