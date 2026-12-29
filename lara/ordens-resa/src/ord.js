// Här ligger de tretton första orden med längre texter, i den här formen. De andra finns i ordlista.js, en rad per ord.
// steg: ord, skrift (hur det skrevs på plats), sprak, plats, lon, lat, tid (text), bet (betydelse), text.
//   via = punkter på vägen dit, bryt = ordet översattes i stället för att lånas, så inga bokstäver följer med.
// gissa: tre fel svar. slakt: samma ord i andra språk, [ord, språk, lon, lat, grupp]. Grupp 1 får en annan färg.
import {lasLista, gissningar} from './sprak.js';
import {SNABBT} from './snabbt.js';
const SVE = {sprak: 'svenska', plats: 'Sverige', lon: 17, lat: 59.7};
const KAP = [[107, -9], [80, -20], [50, -31], [19, -38], [3, -22], [-16, 2], [-20, 20], [-13, 40], [-5, 49.3]];   // sjövägen runt Afrika

const LANGA = [
  {id: 'fonster', tema: 'hem', svar: 'fönster', gissa: ['fenomen', 'fenor', 'fästning'], steg: [
    {ord: 'fenestra', sprak: 'latin', plats: 'Rom', lon: 12.5, lat: 41.9, tid: 'Antiken', bet: 'öppning i väggen', text: 'Romarna kallade öppningen i väggen för fenestra. I rika hus kunde den till och med ha glas.'},
    {ord: 'venster', sprak: 'lågtyska', plats: 'Lübeck', lon: 10.7, lat: 53.9, tid: 'Medeltiden', bet: 'fönster', text: 'Ordet följde med latinet norrut. I Lübeck talade man lågtyska, och där bodde köpmännen i Hansan, som handlade runt hela Östersjön.'},
    {ord: 'fynster', ...SVE, sprak: 'fornsvenska', tid: 'Medeltiden', bet: 'fönster', text: 'Köpmännen tog med sig ordet hit. Här fanns redan ett eget ord, vindöga. Det var ett öga i taket där ljus och vind kom in. Det nya ordet trängde undan det gamla.'},
    {ord: 'fönster', ...SVE, tid: 'I dag', bet: 'fönster', text: 'Vindögat försvann från svenskan men lever kvar i engelskan. Vikingarna tog med sig ordet dit, och det blev window.'}],
   slakt: [['Fenster', 'tyska', 10, 50.5], ['fenêtre', 'franska', 1.5, 46.5], ['finestra', 'italienska', 13.5, 42.2], ['window', 'engelska', -1.5, 53, 1], ['vindu', 'norska', 9, 61.8, 1], ['vindue', 'danska', 9.2, 56, 1]], slakttext: 'De röda orden kommer från fenestra, de blå från vindöga.'},

  {id: 'choklad', tema: 'mat', svar: 'choklad', gissa: ['kokosnöt', 'krokodil', 'sockerkaka'], steg: [
    {ord: 'chocolatl', sprak: 'nahuatl', plats: 'Mexiko', lon: -99.1, lat: 19.4, tid: '1500-talet', bet: 'dryck av kakaobönor', text: 'I Mexiko gjorde man en besk dryck av kakaobönor. Ordet tros komma från nahuatl, aztekernas språk, men forskarna är inte säkra på exakt hur det lät från början.'},
    {ord: 'chocolate', sprak: 'spanska', plats: 'Sevilla', lon: -6, lat: 37.4, via: [[-88, 23], [-60, 30], [-25, 36]], tid: 'Omkring 1600', bet: 'choklad', text: 'Spanskan har inget tl i slutet av ord. Då bytte man ut det mot något som gick att säga: te.'},
    {ord: 'chocolat', sprak: 'franska', plats: 'Paris', lon: 2.35, lat: 48.85, tid: '1600-talet', bet: 'choklad', text: 'Drycken blev en lyx för de rika i Frankrike. På vägen tappade ordet sitt sista e, och t:et på slutet hörs inte.'},
    {ord: 'choklad', ...SVE, tid: '1688', bet: 'choklad', text: 'Ordet är känt i svenskan från 1688. Ingen visste hur det skulle stavas. I gamla texter finns sioccolade, schockolade och choclad.'}],
   slakt: [['chocolate', 'engelska', -1.5, 53], ['cioccolata', 'italienska', 12.5, 42.5], ['Schokolade', 'tyska', 10.5, 51], ['suklaa', 'finska', 26, 63], ['шоколад', 'ryska', 38, 56]]},

  {id: 'kaffe', tema: 'mat', svar: 'kaffe', gissa: ['kasse', 'kappa', 'kanin'], steg: [
    {ord: 'qahwa', skrift: 'قهوة', sprak: 'arabiska', plats: 'Mocka i Jemen', lon: 43.3, lat: 13.3, tid: '1400-talet', bet: 'kaffe, tidigare vin', text: 'I Jemen kokade man en dryck på rostade bönor. Ordet qahwa hade tidigare betytt vin.'},
    {ord: 'kahve', skrift: 'قهوه', sprak: 'turkiska', plats: 'Istanbul', lon: 29, lat: 41, tid: '1500-talet', bet: 'kaffe', text: 'Istanbul fick kaffehus där man drack, pratade och spelade schack. Turkiskan har inget w-ljud, så w blev v.'},
    {ord: 'caffè', sprak: 'italienska', plats: 'Venedig', lon: 12.3, lat: 45.4, via: [[25, 39], [22, 36], [18.5, 40]], tid: '1600-talet', bet: 'kaffe', text: 'Köpmännen i Venedig förde kaffet vidare. H:et försvann och v hårdnade till f.'},
    {ord: 'kaffe', ...SVE, tid: '1600-talet', bet: 'kaffe', text: 'Exakt vilken väg ordet tog hit är inte säkert, flera språk kan ha hjälpts åt. Den förste svensk som vi vet smakade kaffe var Claes Rålamb. Han tyckte att det var beskt.'}],
   slakt: [['coffee', 'engelska', -1.5, 53], ['café', 'franska', 2, 47], ['Kaffee', 'tyska', 10.5, 51], ['kahvi', 'finska', 26, 63], ['кофе', 'ryska', 38, 56]]},

  {id: 'te', tema: 'mat', svar: 'te', gissa: ['tid', 'ett', 'tefat'], steg: [
    {ord: 'tê', skrift: '茶', sprak: 'min nan, en kinesisk dialekt', plats: 'Xiamen', lon: 118.1, lat: 24.5, tid: '1600-talet', bet: 'te', text: 'I hamnen i Xiamen hette drycken te. I stora delar av Kina skrevs ordet med samma tecken men uttalades cha.'},
    {ord: 'thee', sprak: 'nederländska', plats: 'Amsterdam', lon: 4.9, lat: 52.4, via: [[112, 10], ...KAP], tid: 'Omkring 1610', bet: 'te', text: 'Nederländska fartyg seglade med te ända runt Afrika. De handlade med folk från Xiamen, så det blev deras ord som följde med.'},
    {ord: 'te', ...SVE, tid: '1670', bet: 'te', text: 'Svenskan lånade ordet av tyska thee eller franska thé. Stavningen thé syns fortfarande på en del skyltar, men ordlistan har bara te.'}],
   slakt: [['tea', 'engelska', -1.5, 53], ['thé', 'franska', 2, 46.5], ['Tee', 'tyska', 10.5, 50.5], ['чай', 'ryska', 40, 56, 1], ['çay', 'turkiska', 33, 39.5, 1], ['chây', 'persiska', 54, 33, 1], ['chá', 'mandarin', 112, 34, 1]], slakttext: 'Fick man teet över havet heter det te. Kom det landvägen heter det cha.'},

  {id: 'socker', tema: 'mat', svar: 'socker', gissa: ['skärgård', 'sandkaka', 'sarkasm'], steg: [
    {ord: 'śarkarā', skrift: 'शर्करा', sprak: 'sanskrit', plats: 'Indien', lon: 82, lat: 25.6, tid: 'Antiken', bet: 'grus, sedan socker', text: 'Śarkarā betydde grus. När indierna lärde sig koka saften från ett högt gräs till små korn liknade det just grus, och ordet fick en ny betydelse.'},
    {ord: 'shakar', skrift: 'شکر', sprak: 'persiska', plats: 'Persien', lon: 51.7, lat: 32.7, tid: 'Omkring 600', bet: 'socker', text: 'Konsten att göra socker kom till Persien, och ordet följde med.'},
    {ord: 'sukkar', skrift: 'سكر', sprak: 'arabiska', plats: 'Bagdad', lon: 44.4, lat: 33.3, tid: '800-talet', bet: 'socker', text: 'Araberna odlade sockerrör runt Medelhavet. Med odlingarna spreds både varan och ordet.'},
    {ord: 'zucchero', sprak: 'italienska', plats: 'Venedig', lon: 12.3, lat: 45.4, via: [[36, 34], [28, 34], [18.5, 39]], tid: 'Medeltiden', bet: 'socker', text: 'I Venedig var sockret en dyrbar krydda som såldes i små mängder.'},
    {ord: 'sucker', sprak: 'lågtyska', plats: 'Lübeck', lon: 10.7, lat: 53.9, tid: 'Medeltiden', bet: 'socker', text: 'Köpmännen i Hansan sålde socker vidare norrut. O:et på slutet föll bort.'},
    {ord: 'socker', ...SVE, tid: 'Medeltiden', bet: 'socker', text: 'Ordet fanns redan i fornsvenskan, då ofta som soker. Från grus i Indien till en sked i koppen.'}],
   slakt: [['sugar', 'engelska', -1.5, 53], ['sucre', 'franska', 2, 46.5], ['azúcar', 'spanska', -4, 40], ['cukier', 'polska', 20.5, 52], ['sokeri', 'finska', 26, 63]]},

  {id: 'siffra', tema: 'vet', svar: 'siffra', gissa: ['sång', 'sju', 'svärd'], steg: [
    {ord: 'śūnya', skrift: 'शून्य', sprak: 'sanskrit', plats: 'Indien', lon: 75.8, lat: 23.2, tid: '600-talet', bet: 'tom, noll', text: 'Indiska matematiker började räkna med nollan som ett eget tal. De kallade den śūnya, som betyder tom.'},
    {ord: 'ṣifr', skrift: 'صفر', sprak: 'arabiska', plats: 'Bagdad', lon: 44.4, lat: 33.3, bryt: true, tid: '800-talet', bet: 'tom, noll', text: 'Här lånades tanken men inte ordet. Araberna översatte tom till sitt eget språk: ṣifr. Därför följer inga bokstäver med.'},
    {ord: 'cifra', sprak: 'latin', plats: 'Italien', lon: 10.4, lat: 43.7, via: [[36, 34], [26, 34.5], [15, 38.5]], tid: '1200-talet', bet: 'noll', text: 'De nya räknetecknen kom till Europa från araberna. Tecknet för ingenting var så nytt att det måste få ett namn.'},
    {ord: 'cifre', sprak: 'fornfranska', plats: 'Frankrike', lon: 2.35, lat: 48.85, tid: 'Medeltiden', bet: 'noll, sedan siffra', text: 'Snart fick alla räknetecken dela på nollans namn. Ordet användes också om hemlig skrift, och därifrån har vi ordet chiffer.'},
    {ord: 'siffra', ...SVE, tid: '1538', bet: 'siffra', text: 'Ordet är känt i svenskan från 1538. Ännu på 1600-talet kunde det betyda just noll. Vägen hit gick troligen genom tyskan.'}],
   slakt: [['zero', 'engelska', -1.5, 53], ['chiffre', 'franska', 2, 46.5], ['Ziffer', 'tyska', 10.5, 51], ['cyfra', 'polska', 20.5, 52], ['cifra', 'spanska', -4, 40]], slakttext: 'Också engelskans zero kommer från ṣifr. Siffra och zero är samma ord från början.'},

  {id: 'apelsin', tema: 'frukt', svar: 'apelsin', gissa: ['porslin', 'medicin', 'cykel'], steg: [
    {ord: 'Sina', skrift: '中国', sprak: 'äldre namn på Kina', plats: 'Kina', lon: 113.3, lat: 23.1, tid: '1500-talet', bet: 'Kina', text: 'I Kina växte en söt citrusfrukt. Portugisiska sjömän tog med sig sorten till Europa, där man mest kände till sura pomeranser.'},
    {ord: 'appelsina', sprak: 'nederländska', plats: 'Amsterdam', lon: 4.9, lat: 52.4, via: [[112, 10], ...KAP], tid: '1600-talet', bet: 'äpple från Kina', text: 'Vad ska en okänd frukt heta? Nederländarna tog appel, äpple, och satte Sina efter.'},
    {ord: 'appelsine', sprak: 'lågtyska', plats: 'Hamburg', lon: 10, lat: 53.55, tid: '1600-talet', bet: 'apelsin', text: 'I norra Tyskland blev a:et på slutet ett e.'},
    {ord: 'apelsin', ...SVE, tid: '1689', bet: 'apelsin', text: 'Ordet är känt i svenskan från 1689. Få tänker på att de säger Kinaäpple när de köper apelsiner.'}],
   slakt: [['sinaasappel', 'nederländska', 5.5, 51.6], ['апельсин', 'ryska', 38, 56], ['appelsiini', 'finska', 26, 63], ['orange', 'engelska', -1.5, 53, 1], ['naranja', 'spanska', -4, 40, 1], ['portakal', 'turkiska', 33, 39.5, 1]], slakttext: 'De blå orden har andra ursprung. Orange och naranja kommer från Indien, och portakal kommer av Portugal.'},

  {id: 'orkan', tema: 'natur', svar: 'orkan', gissa: ['hurra', 'orkester', 'organ'], steg: [
    {ord: 'hurakán', sprak: 'taino', plats: 'Karibien', lon: -70.5, lat: 18.8, tid: 'Omkring 1500', bet: 'storm', text: 'Tainofolket på de karibiska öarna hade ett ord för de våldsamma stormarna. Spanjorerna hade aldrig varit med om något liknande.'},
    {ord: 'huracán', sprak: 'spanska', plats: 'Sevilla', lon: -6, lat: 37.4, via: [[-62, 26], [-35, 35]], tid: '1500-talet', bet: 'orkan', text: 'Sjömännen tog med sig ordet hem. Tainospråket dog ut, men några av orden lever kvar över hela världen.'},
    {ord: 'orkaan', sprak: 'nederländska', plats: 'Amsterdam', lon: 4.9, lat: 52.4, via: [[-11, 38], [-10, 45], [-4, 49.5]], tid: '1600-talet', bet: 'orkan', text: 'Spanskans h hörs inte, så nederländarna skrev det inte heller.'},
    {ord: 'orkan', ...SVE, tid: '1600-talet', bet: 'orkan', text: 'Många sjöord i svenskan kommer från nederländskan. Senare lånade vi in samma ord en gång till, från engelskan: hurrikan.'}],
   slakt: [['hurricane', 'engelska', -1.5, 53], ['ouragan', 'franska', 2, 46.5], ['Orkan', 'tyska', 10.5, 50.5], ['ураган', 'ryska', 38, 56], ['hurrikaani', 'finska', 26, 63]]},

  {id: 'kiosk', tema: 'sam', svar: 'kiosk', gissa: ['kusk', 'fisk', 'kex'], steg: [
    {ord: 'kushk', skrift: 'کوشک', sprak: 'persiska', plats: 'Persien', lon: 51.7, lat: 32.7, tid: 'Medeltiden', bet: 'palats, paviljong', text: 'En kushk var ett palats eller en vacker paviljong i en trädgård.'},
    {ord: 'köşk', skrift: 'كوشك', sprak: 'turkiska', plats: 'Istanbul', lon: 29, lat: 41, tid: '1500-talet', bet: 'lusthus', text: 'Sultanerna lät bygga små lusthus i sina parker. Tecknet ş uttalas som sj.'},
    {ord: 'kiosque', sprak: 'franska', plats: 'Paris', lon: 2.35, lat: 48.85, via: [[25, 39], [20, 36], [11, 37.8], [5, 42.5]], tid: '1600-talet', bet: 'lusthus', text: 'Européer som reste till Istanbul ville ha likadana lusthus hemma. Ordet kom troligen till franskan genom italienskan.'},
    {ord: 'kiosk', ...SVE, tid: '1711', bet: 'lusthus, sedan kiosk', text: 'I en svensk text från 1711 är kiosk ett litet hus vid en damm, där förnäma turkar sitter och roar sig. Långt senare började man sälja tidningar i sådana hus.'}],
   slakt: [['chiosco', 'italienska', 12.5, 42.5], ['quiosco', 'spanska', -4, 40], ['киоск', 'ryska', 38, 56], ['kioski', 'finska', 26, 63], ['Kiosk', 'tyska', 10.5, 51]]},

  {id: 'pojke', tema: 'man', svar: 'pojke', gissa: ['påse', 'poäng', 'potatis'], steg: [
    {ord: 'poika', sprak: 'finska', plats: 'Åbo', lon: 22.3, lat: 60.5, tid: 'Medeltiden', bet: 'pojke, son', text: 'Finland och Sverige hörde ihop i flera hundra år. Då reste ord åt båda hållen över Östersjön.'},
    {ord: 'poika', ...SVE, sprak: 'fornsvenska', tid: 'Medeltiden', bet: 'pojke', text: 'Ordet kom över redan på medeltiden, men det blev vanligt först på 1500-talet.'},
    {ord: 'pojke', ...SVE, tid: 'I dag', bet: 'pojke', text: 'I dag är det svårt att tro att pojke är ett lånord. Det är ett av få vanliga svenska ord som kommer från finskan.'}],
   slakt: [['poeg', 'estniska', 25.5, 58.6], ['fiú', 'ungerska', 19.3, 47.2]], slakttext: 'Finska, estniska och ungerska är släkt med varandra, men inte med svenska. Poeg och fiú betyder son och pojke.'},

  {id: 'robot', tema: 'vet', svar: 'robot', gissa: ['rabatt', 'rabarber', 'arbete'], steg: [
    {ord: 'robota', sprak: 'tjeckiska', plats: 'Prag', lon: 14.4, lat: 50.1, tid: 'Medeltiden', bet: 'tvångsarbete', text: 'Fattiga bönder måste arbeta gratis åt den som ägde jorden. På tjeckiska hette det robota.'},
    {ord: 'robot', sprak: 'tjeckiska', plats: 'Prag', lon: 14.4, lat: 50.1, tid: '1920', bet: 'konstgjord arbetare', text: 'Författaren Karel Čapek skrev en pjäs om konstgjorda arbetare som gör uppror. Han kallade dem robotar. Det var hans bror Josef som kom på ordet.'},
    {ord: 'robot', sprak: 'engelska', plats: 'London', lon: -.1, lat: 51.5, tid: '1923', bet: 'mekanisk människa', text: 'Pjäsen översattes och spelades i många länder. Nu tänkte folk på maskiner av metall.'},
    {ord: 'robot', ...SVE, tid: '1900-talet', bet: 'robot', text: 'Ordet spreds nästan utan att ändras. När ett ord reser med tidningar och teater hinner det inte slitas på vägen.'}],
   slakt: [['Roboter', 'tyska', 10.5, 51.5], ['робот', 'ryska', 38, 56], ['robotti', 'finska', 26, 63]]},

  {id: 'ketchup', tema: 'mat', svar: 'ketchup', gissa: ['kex', 'karate', 'kamrat'], steg: [
    {ord: 'kê-tsiap', sprak: 'min nan, en kinesisk dialekt', plats: 'Sydkina', lon: 118.4, lat: 24.7, tid: '1600-talet', bet: 'fisksås', text: 'Ordet kommer troligen från södra Kina och betydde sås av inlagd fisk. Någon tomat fanns inte i den.'},
    {ord: 'kicap', sprak: 'malajiska', plats: 'Malacka', lon: 102.3, lat: 2.2, via: [[113, 14]], tid: '1600-talet', bet: 'sås', text: 'Kinesiska handelsmän sålde såsen i Sydostasien. I Indonesien är kecap än i dag namnet på sojasås.'},
    {ord: 'ketchup', sprak: 'engelska', plats: 'London', lon: -.1, lat: 51.5, via: KAP, tid: '1700-talet', bet: 'kryddig sås', text: 'Engelska sjömän ville ha såsen hemma också. De gjorde den på det som fanns: svamp, valnötter eller ansjovis.'},
    {ord: 'ketchup', sprak: 'engelska', plats: 'USA', lon: -75.2, lat: 40, via: [[-15, 49], [-45, 46]], tid: '1800-talet', bet: 'tomatsås', text: 'Först i USA kom tomaten med. Det äldsta kända receptet trycktes 1812.'},
    {ord: 'ketchup', ...SVE, via: [[-45, 47], [-12, 58.8], [3, 59.5]], tid: '1900-talet', bet: 'ketchup', text: 'Såsen har bytt innehåll helt och hållet, men namnet har nästan inte ändrats på fyrahundra år.'}],
   slakt: [['kecap', 'indonesiska', 110, -7.3], ['кетчуп', 'ryska', 38, 56], ['ketsuppi', 'finska', 26, 63], ['Ketchup', 'tyska', 10.5, 51]]},

  {id: 'ombudsman', tema: 'sam', svar: 'ombudsman', ut: true, gissa: ['omelett', 'ombord', 'amiral'], steg: [
    {ord: 'umboðsmaðr', sprak: 'fornnordiska', plats: 'Norden', lon: 10.4, lat: 63.4, tid: 'Medeltiden', bet: 'man med uppdrag', text: 'Alla resor går inte till Sverige. En umboðsmaðr var någon som fått i uppdrag att tala för en annan. Tecknet ð uttalas som th i engelskans this.'},
    {ord: 'ombudsman', ...SVE, tid: '1809', bet: 'företrädare', text: 'Sverige bestämde 1809 att en justitieombudsman skulle vaka över att myndigheterna följer lagen. Det var något nytt i världen.'},
    {ord: 'ombudsman', sprak: 'engelska', plats: 'Storbritannien', lon: -1.2, lat: 52.5, tid: '1959', bet: 'den som granskar makten', text: 'När andra länder ville göra likadant lånade de både idén och ordet. Engelskan har haft det sedan 1959.'}],
   slakt: [['ombudsman', 'franska', 2, 46.5], ['ombudsman', 'polska', 20.5, 52], ['омбудсмен', 'ryska', 38, 56], ['smörgåsbord', 'engelska', -4, 57.5, 1], ['tungsten', 'engelska', -8, 53, 1]], slakttext: 'De blå orden är andra svenska ord som har flyttat in i engelskan. Tungsten är namnet på grundämnet volfram.'},
];
const ALLA = [...LANGA, ...lasLista()]; gissningar(ALLA);
export const ORD = ALLA.filter(o => !SNABBT[o.id]);   // de interaktiva resorna
export const VISSTE = ALLA.filter(o => SNABBT[o.id]).map(o => ({...o, kort: SNABBT[o.id]})).sort((a, b) => a.svar.localeCompare(b.svar, 'sv'));   // snabblistan

export const OM = [
  'Kartan är byggd av bokstäver från de skriftspråk som används i varje land i dag. Linjerna visar ungefär hur orden rest. Ord går från mun till mun, så ingen kan rita den exakta vägen.',
  'Årtalen för svenskan är de äldsta texter där ordet har hittats. Folk kan ha sagt ordet långt tidigare. För en del ord är forskarna oense om ursprunget, och då står det i texten.',
  'Vid många ord står inget årtal för svenskan. Det betyder att vi inte har kontrollerat det i någon ordbok. Vill du veta mer kan du slå upp ordet i Svenska Akademiens ordbok.',
];
export const KALLOR = [
  ['Svensk etymologisk ordbok, Elof Hellquist', 'https://runeberg.org/svetym/'],
  ['Svenska Akademiens ordbok', 'https://www.saob.se/'],
  ['Online Etymology Dictionary', 'https://www.etymonline.com/'],
  ['Wiktionary', 'https://en.wiktionary.org/'],
  ['Fika, glass och godis, Stockholmskällan', 'https://stockholmskallan.stockholm.se/teman/stockholm-ater/fika-glass-och-godis/'],
  ['Kartdata: Natural Earth', 'https://www.naturalearthdata.com/'],
];
